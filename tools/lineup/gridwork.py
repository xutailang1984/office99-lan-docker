"""Solid assembly on a lattice. Each call puts down, paints or removes a run of cubes.
Coordinates are in 32 mm studs (half-studs in the close model). Y up, facing -Z.
No curve sampling, surface voxelization, smooth normals or procedural surface noise.
"""
import bpy
import json
import numpy as np
from hashlib import sha256

def linear(c):
    return (c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)

def tint(hexcode,a):
    col=[max(0,min(255,round(int(hexcode[k:k+2],16)*a))) for k in [0,2,4]]
    return ''.join('%02x'%i for i in col)

def bc(pos):return (pos[0],-pos[2],pos[1])
class Lattice:
    def __init__(self,tier,detail=1):
        assert detail in (1,2)
        self.fine=tier=='studio'
        self.scale=(2 if self.fine else 1)*detail
        self.pitch=.032/self.scale
        self.compact=False
        self.blocks=[]
        self.inks=[('000000',0)]
        self.keys={}
    def index(self,c,m):
        if c is None:return 0
        key=c,m
        if key not in self.keys:
            assert len(c)==6
            self.keys[key]=len(self.inks)
            self.inks.append(key)
        return self.keys[key]
    def block(self,x0,y0,z0,x1,y1,z1,c,m=.16):
        low=[int(round(v*self.scale)) for v in (x0,y0,z0)]
        high=[int(round(v*self.scale)) for v in (x1,y1,z1)]
        assert x1>x0 and y1>y0 and z1>z0, (x0,y0,z0,x1,y1,z1)
        for a in range(3): high[a]=max(low[a]+1,high[a])
        self.blocks.append((low,high,self.index(c,m)))
    def center(self,x,y,z,w,h,d,c,m=.16):
        self.block(x-w*.5,y-h*.5,z-d*.5,x+w*.5,y+h*.5,z+d*.5,c,m)
    def slab(self,y0,y1,rx,rz,c,m=.16,cut=0,x=0,z=0):
        # Stackable octagonal footprints with deliberate one-, two- or three-brick returns.
        if not cut:
            self.block(x-rx,y0,z-rz,x+rx,y1,z+rz,c,m);return
        assert rx>cut and rz>cut
        self.block(x-rx,y0,z-rz+cut,x+rx,y1,z+rz-cut,c,m)
        step=2 if cut>3 else 1
        for i in range(0,cut,step):
            h=min(step,cut-i)
            for side in (-1,1):
                u=rz-cut+i
                self.block(x-rx+i+h,y0,z+(u if side>0 else -u-h),
                           x+rx-i-h,y1,z+(u+h if side>0 else -u),c,m)
    def plate(self,x,y,z,w,h,d,c,m=.16,cut=1):
        # Frontal plaques, lenses, pockets. Corners are discrete returns, not bevels.
        self.center(x,y,z,w,h-2*cut,d,c,m)
        for j in range(cut):
            for s in (-1,1):
                self.center(x,y+s*(h/2-cut+j+.5),z,w-2*(j+1),1,d,c,m)
    def steps(self,points,size,c,m=.16):
        # A run of specified blocks. Used for folds, handles, cables and straps.
        for p in points:self.center(*p,*size,c,m)
    def stud(self,x,y,z,c,m=.48,r=1):
        self.center(x,y,z,4*r,2*r,r,c,m)
        self.center(x,y,z,2*r,4*r,r,c,m)
    def matrices(self):
        lo=np.min([t[0] for t in self.blocks],axis=0)-2
        hi=np.max([t[1] for t in self.blocks],axis=0)+2
        a=np.zeros(tuple(hi-lo),dtype=np.uint16)
        for p,q,ink in self.blocks:
            a[tuple(slice(i,j)for i,j in zip(p-lo,q-lo))]=ink
        return lo,a
    def faces(self,name):
        lo,a=self.matrices()
        cells=int(np.count_nonzero(a))
        assert cells>0,name
        occ=a!=0
        # Exposed faces only, with two-sample occlusion on the outer layer.
        # Merge rectangles only within the same material, shade, plane and facing.
        quads=[]
        pixels=0
        for ax in range(3):
            u=(ax+1)%3;v=(ax+2)%3
            for sg in (-1,1):
                blocked=np.roll(occ,-sg,axis=ax)
                visible=occ & ~blocked
                pixels+=int(visible.sum())
                near=np.zeros_like(a)
                for axis in (() if self.compact else (u,v)):
                    for sign in (-1,1):
                        near+=np.roll(blocked,sign,axis=axis)
                keys=(np.where(visible,a*5+near,0)).transpose((ax,u,v)).copy()
                rows=np.nonzero(keys.any(axis=(1,2)))[0]
                for k in rows:
                    plane=keys[k]
                    # Scan only occupied lines and combine parallel runs.
                    prev={}
                    for i in np.nonzero(plane.any(axis=1))[0]:
                        row=plane[i]
                        breaks=np.flatnonzero(row[1:]!=row[:-1])+1
                        for left,right in zip(breaks[:-1],breaks[1:]):
                            token=int(row[left])
                            if token==0:continue
                            key=(left,right,token)
                            f=prev.get(key)
                            if f is not None and f[3]==i:
                                f[3]=int(i)+1
                            else:
                                f=[ax,sg,int(k)+(sg>0),int(i)+1,int(i),int(left),int(right),token]
                                quads.append(f);prev[key]=f
        q=np.asarray(quads,dtype=np.int32)
        n=len(q)
        assert int(np.sum((q[:,3]-q[:,4])*(q[:,6]-q[:,5])))==pixels
        assert 0<n<16384,(name,n)
        xyz=np.zeros((n,4,3),np.int32)
        axis=q[:,0];u=(axis+1)%3;v=(axis+2)%3
        k=np.arange(n)
        xyz[k,:,axis]=q[:,2:3]
        xyz[k,:,u]=q[:,[4,3,3,4]]
        xyz[k,:,v]=q[:,[5,5,6,6]]
        xyz[q[:,1]<0]=xyz[q[:,1]<0,::-1]
        xyz+=lo
        coords=xyz.reshape(-1,3)[:,[0,2,1]].astype('f')
        coords[:,1]*=-1
        coords*=self.pitch
        palette=np.asarray([[linear(int(col[j:j+2],16)/255)for j in (0,2,4)]+[float(m)] for col,m in self.inks],np.float32)
        selected=palette[q[:,7]//5]
        rgb=np.ones((n,4),dtype='f')
        shade=np.array([1.,.81,.68,.61,.56],dtype='f')[q[:,7]%5]
        shade[selected[:,3]>.81]=1
        rgb[:,:3]=selected[:,:3]*shade[:,None]
        uv=np.full((n,2),.5,dtype='f');uv[:,0]=selected[:,3]
        mesh=bpy.data.meshes.new(name)
        total=4*n
        mesh.vertices.add(total)
        mesh.vertices.foreach_set('co',np.ascontiguousarray(coords).ravel())
        mesh.loops.add(total)
        mesh.loops.foreach_set('vertex_index',np.arange(total,dtype=np.int32))
        mesh.polygons.add(n)
        mesh.polygons.foreach_set('loop_start',np.arange(0,total,4,dtype=np.int32))
        mesh.polygons.foreach_set('use_smooth',np.zeros(n,dtype=np.bool_))
        mesh.update(calc_edges=True)
        pigment=mesh.color_attributes.new(name='Pigment',domain='POINT',type='FLOAT_COLOR')
        pigment.data.foreach_set('color',np.repeat(rgb,4,axis=0).ravel())
        response=mesh.uv_layers.new(name='Response')
        response.data.foreach_set('uv',np.repeat(uv,4,axis=0).ravel())
        mesh.update()
        normals=np.empty(3*n,'f');mesh.polygons.foreach_get('normal',normals)
        assert np.allclose(np.max(np.abs(normals.reshape(-1,3)),axis=1),1.,atol=1e-5)
        assert np.allclose(np.sum(np.abs(normals.reshape(-1,3)),axis=1),1.,atol=1e-5)
        return mesh,dict(pitch=self.pitch,cells=cells,exposed=pixels,quads=n,operations=len(self.blocks),
           bands=int(occ.any(axis=(0,2)).sum()),palette=len(self.inks)-1,gridOrigin=lo.tolist(),gridSize=list(a.shape),
           latticeSha256=sha256(a.tobytes()).hexdigest(),flat=True)
    def serial(self):
        return dict(ink=self.inks,scale=self.scale,blocks=self.blocks)

class Bench:
    def __init__(self,tier,out):
        self.tier=tier
        self.out=out
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bpy.context.preferences.filepaths.save_version=0
        bpy.context.scene.unit_settings.system='METRIC'
        self.mat=bpy.data.materials.new('Pigment')
        self.mat.use_nodes=True
        tree=self.mat.node_tree
        bs=tree.nodes.get('Principled BSDF')
        vc=tree.nodes.new('ShaderNodeVertexColor')
        vc.layer_name='Pigment'
        vc.location=(-535,340)
        tree.links.new(vc.outputs['Color'],bs.inputs['Base Color'])
        bs.inputs['Roughness'].default_value=.76
        self.models={};self.objs=[];self.collections={}
        self.runs={}
    def add(self,id,part,at,g,station):
        if id not in self.collections:
            c=bpy.data.collections.new(id)
            bpy.context.scene.collection.children.link(c)
            self.collections[id]=c
        name=id+'__'+part
        mesh,stats=g.faces(name)
        mesh.materials.append(self.mat)
        obj=bpy.data.objects.new(name,mesh)
        self.collections[id].objects.link(obj)
        obj.location=bc([a+b for a,b in zip(at,station)])
        obj['anchor']=part;obj['voxel_pitch']=g.pitch
        obj['voxel_count']=stats['cells'];obj['exposed_faces']=stats['exposed']
        self.objs.append(obj)
        info=self.models.setdefault(id,dict(meshes=0,triangles=0,anchors=[],voxel={}))
        assert part not in info['anchors']
        info['anchors'].append(part);info['meshes']+=1;info['triangles']+=stats['quads']*2
        info['voxel'][part]=stats
        self.runs[name]=dict(anchor=at,**g.serial())
    def export(self,name="crew",destination=None,plans=True):
        for screen in bpy.data.screens:
            for area in screen.areas:
                if area.type=='VIEW_3D':
                    a=area.spaces.active
                    a.shading.color_type='VERTEX';a.shading.show_cavity=True
                    a.shading.cavity_type='WORLD';a.overlay.show_overlays=False
                    a.region_3d.view_distance=16.5
                    a.region_3d.view_location=(0.,0.,1.2)
                    a.region_3d.view_rotation=(.817,.571,.038,.058)
        self.out.mkdir(parents=True,exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=str(self.out/(name+'.blend')),compress=True)
        for o in self.objs:o.location=(0,0,0)
        bpy.ops.export_scene.gltf(filepath=str((destination or self.out)/(name+'.glb')),export_format='GLB',export_yup=True,
            export_materials='NONE',export_vertex_color='ACTIVE',export_active_vertex_color_when_no_material=True,
            export_cameras=False,export_animations=False,export_texcoords=True,export_normals=True)
        (self.out/(name+'.json')).write_text(json.dumps(self.models,indent=2)+'\n')
        if plans:(self.out/'studs.json').write_text(json.dumps(self.runs,separators=(',',':'))+'\n')
        print('PACK',self.tier,len(self.models),len(self.objs),sum(r['triangles']for r in self.models.values()),flush=True)

# The Watch uniform, showroom, and battle share the exact same brick plan.
# Verify the archived plan before consuming any part or changing resolution.
def hero_plans(root, source):
    from zipfile import ZipFile
    assert source in ('studio','light')
    with ZipFile(root/'art/campus/hero-inputs.zip') as library:
        key=f'Blender/{source}/studs.json'
        raw=library.read(key)
        manifest=dict(row.split('  ')[::-1] for row in library.read('SHA256SUMS').decode().splitlines())
        assert sha256(raw).hexdigest()==manifest[key]
    return json.loads(raw)


def hero_lattice(p, part, source, mm, compact=False):
    g=Lattice(source)
    if part=='Face':mm=16 if compact else mm/2
    g.scale=32/mm
    g.pitch=mm/1000
    g.inks=p['ink']
    g.compact=compact
    if g.scale==p['scale']:
        g.blocks=p['blocks']
    else:
        ratio=g.scale/p['scale']
        # In the far camera a fraction of a brick must not expand into a
        # new protrusion. Retain the silhouette for very thin joints.
        simplified=[]
        for a,b,ink in p['blocks']:
            lo=[round(q*ratio) for q in a]
            hi=[max(l+1,round(q*ratio)) for l,q in zip(lo,b)]
            g.blocks.append((lo,hi,ink))
            if all(l<round(q*ratio) for l,q in zip(lo,b)):
                simplified.append((lo,hi,ink))
        if compact and part not in ('Face','Head','Pointer','Orrery') and any(r[2] for r in simplified):
            g.blocks=simplified
    return g
