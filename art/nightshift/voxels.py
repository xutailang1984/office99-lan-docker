"""Voxelize Blender solids in joint-local space. No runtime voxelizer.
Retain one indexed surface for each authored pivot, including moving tags.
"""
from pathlib import Path
import ctypes as ct
import sys, os, tempfile, subprocess, json
import numpy as np
import bpy
from collections import defaultdict

_tmp = None
_lib = None
def compiler():
    global _tmp,_lib
    if _lib is not None:
        return _lib
    path = os.environ.get("OFFICE99_VOX_LIB")
    if not path:
        _tmp = tempfile.TemporaryDirectory(prefix="office99-voxel-build-")
        library = Path(_tmp.name) / ('voxels.dylib' if sys.platform=='darwin' else 'voxels.so')
        args = [os.environ.get('CXX','c++'),'-O3','-std=c++17','-fPIC',
                '-dynamiclib' if sys.platform=='darwin' else '-shared',str(Path(__file__).with_suffix('.cc')),'-o',str(library)]
        subprocess.run(args,check=True)
        path=str(library)
    _lib=ct.CDLL(path)
    _lib.vox_build.argtypes=[ct.c_void_p]*3+[ct.c_int]+[ct.c_void_p]*3
    _lib.vox_build.restype=ct.c_int
    return _lib

TIER=os.environ.get('OFFICE99_TIER','studio')
SPEC=json.loads(Path(__file__).with_name('profiles.json').read_text())[TIER]
if TIER!='studio' and not os.environ.get('OFFICE99_VOX_OUT'):
    raise ValueError('A secondary profile must have its own output folder')

def pitch(pack,title):
    name,part=title.split('__')
    if pack in ('crew','squad','staff'):
        return base_pitch(pack,title)
    # Preserve independent clock controls and small emissive marks.
    ratio=SPEC['geometry'][pack]
    if name in ('timepiece','shift') or (name=='league' and part=='Gate'):
        ratio=min(ratio,1.25)
    return base_pitch(pack,title)*ratio

def base_pitch(pack,title):
    name,part=title.split('__')
    if pack=='squad':
        if part=='Head':return SPEC['overview']/1000.
        if part in ('Torso','Press','Lens'):return SPEC['overviewTorso']/1000.
        return SPEC['overviewJoints']/1000.
    if pack in ('crew','staff'):
        if os.environ.get('OFFICE99_FINE_CONTROL')=='1':
            # Calibration only. Build both meshes with the same lighting
            # normal filter, palette, animation anchors and joint grouping.
            if not os.environ.get('OFFICE99_VOX_OUT'):
                raise ValueError('A comparison must have its own output folder')
            if part=='Head':return .0125
            if part=='Torso':return .01875
            return .020 if part in ('Lens','Press','Saucer','Archive','Skiff','Baffle') else .021
        # Eyes, brows and mouth use half steps. Keep the pose pivots exact.
        if part=='Head':return SPEC['head']/1000.
        if part=='Torso':return SPEC['torso']/1000.
        if part in ('Lens','Press','Saucer','Archive','Skiff','Baffle'):return SPEC['props']/1000.
        return SPEC['joints']/1000.
    if pack=='details':return .022 if name=='fixtures' else .014
    if pack=='campus':
        if name=='timepiece':return .028
        if name=='city':return .90
        if name=='shift':return .010
        if name=='grounds':return .138 if part=='Palm' else .072
        if name=='league':return .015 if part=='Gate' else .088 if part=='Turf' else .073
        if name=='boulevard':return .142
        if name=='counter':return .026
        return .046
    if pack=='machines':return .027 if name=='boss_crab' else .036 if name.startswith('boss') else .044
    if pack=='kit':return .0095
    if pack=='props':return .028
    if pack=='district':return .135 if part=='Canopy' else .068
    if pack=='field':return .039
    if pack=='arcade':return .142 if name=='arcade' else .053
    if pack=='flair':return .045
    if pack=='distance':return .105
    raise KeyError(pack)

def make_grid(part):
    # Curved source solids have occasional concave caps. Use Blender's own
    # tessellation so stars, shields and lapels close along their actual edge.
    positions=np.asarray(part['verts'],np.float32)
    tags=np.asarray(part['surf'],np.float32)
    pigment=np.asarray(part['pigment'],np.float32)
    mesh=bpy.data.meshes.new('Voxel_Source')
    mesh.from_pydata(part['verts'],[],part['faces'])
    mesh.calc_loop_triangles()
    tris=np.empty((len(mesh.loop_triangles),3),np.int32)
    mesh.loop_triangles.foreach_get('vertices',tris.ravel())
    bpy.data.meshes.remove(mesh)
    start=np.asarray(part['solids']+[len(positions)],np.int32)
    indices=np.searchsorted(start,tris[:,0],side='right')-1
    order=np.argsort(indices,kind='stable')
    tris=tris[order]
    counts=np.bincount(indices,minlength=len(start)-1)
    counts=np.stack([np.cumsum(counts)-counts,counts],axis=1).astype(np.int32)
    classes=defaultdict(list)
    palette=[(0,0,0,1)]
    uv=[(0,.5)]
    lookup={}
    ids=np.empty(len(positions),np.uint32)
    for k,(a,b) in enumerate(zip(start,start[1:])):
        if b<=a or counts[k,1]==0:continue
        tag=round(float(tags[a,1]),4)
        # The face, hands of the clock and strands of hair deform independently.
        # Never subtract their volume from the rigid supporting shape.
        layer=tag if tag in (.09,.175,.246,.34,.72,.108,.179) else .5
        classes[layer].append(k)
        colors=pigment[a:b,:3]
        avg=np.mean(colors,axis=0)
        # Drawing primitives often have a height gradient. Preserve intentional
        # multi-colour bands, discard the redundant gradient on a single solid.
        unit=colors/np.maximum(.0001,colors.max(axis=1,keepdims=True))
        varied=np.ptp(unit,axis=0).max()>.18
        if not varied or len(colors)<=5:
            swatches=[(slice(a,b),avg)]
        else:
            tones,inv=np.unique(colors,return_inverse=True,axis=0)
            swatches=[(a+np.where(inv.reshape(-1)==i)[0],value) for i,value in enumerate(tones)]
        for ii,color in swatches:
            key=tuple(np.rint(color*10000).astype(int))+(round(float(tags[a,0]),3),tag)
            if key not in lookup:
                lookup[key]=len(palette)
                palette.append((*color,1.))
                uv.append(tags[a])
            ids[ii]=lookup[key]
    return positions,tris,counts,classes,ids,np.array(palette,np.float32),np.array(uv,np.float32)

point_type=np.dtype([('xyz','f4',(3,)),('id','u4')])
face_type=np.dtype([('p','i4',(3,)),('axis','i4'),('sign','i4'),('w','i4'),('h','i4'),('paint','u4'),('ao','f4',(4,)),('normal','f4',(4,3))])
assert face_type.itemsize==96 and point_type.itemsize==16

def voxelize(pack,title,data,scale=1.):
    verts,tri,pieces,layers,ids,pig,uv=make_grid(data)
    cell=float(pitch(pack,title))*scale
    # Smallest isolated anchors (pins, clips) still need a stable silhouette.
    span=np.ptp(verts,axis=0)
    cell=min(cell,float(max(span))/6.)
    while np.prod(np.ceil(span/cell)+8)>18000000 or max(span)/cell>1650:
        cell*=1.12
    arrays=[]
    cells=polys=0
    facial_factor=.5
    if pack in ('crew','staff') and title.endswith('__Head'):
        facial_factor=1./(SPEC['head']//8)
    for layer,items in layers.items():
        multiplier=1.
        if pack in ('crew','staff','squad') and layer in (.09,.175,.246):
            multiplier=facial_factor
        unit=cell*multiplier
        sub=np.ascontiguousarray(pieces[items],np.int32)
        points=np.empty(len(verts),point_type)
        points['id']=ids
        origin=np.floor(verts.min(0)/unit).astype(np.int32)-3
        points['xyz']=verts/unit-origin
        dims=np.ceil(points['xyz'].max(0)).astype(np.int32)+4
        ptr=ct.c_void_p()
        stats=np.zeros(2,np.int32)
        quads=compiler().vox_build(points.ctypes.data,tri.ctypes.data,sub.ctypes.data,len(sub),
                                    dims.ctypes.data,ct.byref(ptr),stats.ctypes.data)
        if quads==0 and len(layers)>1:continue
        if quads<=0:raise ValueError((title,quads,layer,cell,dims))
        cells+=int(stats[0]);polys+=int(stats[1])
        result=np.frombuffer((ct.c_char*(quads*face_type.itemsize)).from_address(ptr.value),dtype=face_type)
        xyz=np.tile((result['p']+origin)[:,None,:],(1,4,1))
        u=(result['axis']+1)%3;v=(result['axis']+2)%3
        rows=np.arange(quads)
        for k in (1,2):xyz[rows,k,u]+=result['w']
        for k in (2,3):xyz[rows,k,v]+=result['h']
        # Prove a nondegenerate, axis-aligned grid before applying sublayer offsets.
        assert np.all((np.ptp(xyz,axis=1)>0).sum(axis=1)==2), title
        assert np.all(result['w']*result['h']>0) and int((result['w']*result['h']).sum())==stats[1], title
        rgba=np.repeat(pig[result['paint']][:,None,:],4,axis=1)
        shade=result['ao'].copy()
        light=uv[result['paint'],0]>.81
        shade[light]=1.
        rgba[:,:,:3]*=shade[:,:,None]
        norm=result['normal'].copy()
        norm/=np.maximum(np.linalg.norm(norm,axis=2,keepdims=True),.001)
        flip=result['sign']<0
        xyz[flip]=xyz[flip,::-1];rgba[flip]=rgba[flip,::-1];norm[flip]=norm[flip,::-1]
        surface=np.repeat(uv[result['paint']],4,axis=0)
        position=xyz.reshape(-1,3).astype(np.float32)*unit
        # Keep independent animation layers on separate sublattices. Moving
        # only the front plane left coplanar top and side faces at rest.
        if pack in ('crew','staff','squad','campus'):
            shift={.09:.091,.175:-.145,.246:.183,.34:.069,.72:-.081,
                   .108:.072,.179:-.085}.get(layer,0.)
            position+=np.float32(shift*unit)
            if multiplier!=1.:
                position[:,1]+=unit*(.31+int(facial_factor<.5))
        arrays.append((position,rgba.reshape(-1,4),surface,norm.reshape(-1,3)))
    if not arrays:raise ValueError(title+' has no occupied cells')
    xyz,rgba,response,normals=(np.ascontiguousarray(np.concatenate(group),np.float32) for group in zip(*arrays))
    mesh=bpy.data.meshes.new(title)
    count=len(xyz)
    mesh.vertices.add(count);mesh.vertices.foreach_set("co",xyz.ravel())
    mesh.loops.add(count);mesh.loops.foreach_set('vertex_index',np.arange(count,dtype=np.int32))
    mesh.polygons.add(count//4);mesh.polygons.foreach_set('loop_start',np.arange(0,count,4,dtype=np.int32))
    mesh.update(calc_edges=True)
    mesh.polygons.foreach_set("use_smooth",np.ones(count//4,dtype=np.bool_))
    mesh.normals_split_custom_set_from_vertices(normals)
    pig=mesh.color_attributes.new(name='Pigment',domain='POINT',type='FLOAT_COLOR')
    pig.data.foreach_set('color',rgba.ravel())
    uv_layer=mesh.uv_layers.new(name='Response')
    uv_layer.data.foreach_set('uv',response.ravel())
    mesh.update()
    return mesh,{'pitch':round(cell,7),'cells':cells,'exposed':polys,'quads':count//4,'layers':len(arrays),
                 **({'face_divisor':round(1./facial_factor)} if facial_factor<.5 else {})}
