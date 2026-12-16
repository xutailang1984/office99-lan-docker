"""Mesh drawing tools for the Nightshift workshop. Y up, nose towards -Z.
Each named rigid piece is exported with its local animation pivot at the origin.
COLOR_0 stores linear pigment, UV0 stores optical response and emission.
"""
from math import pi, sin, cos, sqrt, atan2, radians, tau
from mathutils import Vector as V, Matrix as M
import bpy, json, math, os
from voxels import voxelize
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
SRC=ROOT/'art/nightshift'
OUT=ROOT/'client/nightshift/assets'
OUT.mkdir(parents=True,exist_ok=True)
NIGHT='101829'; INK='19253b'; INDIGO='293758'; STEEL='49607d'; STEAM='82a6b8'
BRASS='d49148'; GOLD='f5c867'; HONEY='ffdf95'; CREAM='f4e7cc'; PAPER='fff6e5'
MINT='63ebd0'; JADE='167a7c'; TEAL='205063'; RED='ec5447'; WINE='962c47'
LILAC='a489fc'; ICE='92deff'; SKIN='f5ba91'; LIP='b95359'; INK2='241f39'
# Matte, silk, porcelain, brass and glass. Values after 0.80 glow in-game.
CLOTH=.06; SILK=.26; PAINT=.43; METAL=.66; GEM=.79; GLOW=.88; HOT=.98
SIDES=(-1,1)
def col(c):
    if type(c)!=str:return tuple(c)
    a=[int(c[i:i+2],16)/255 for i in [0,2,4]]
    return tuple(t/12.92 if t<=.04045 else ((t+.055)/1.055)**2.4 for t in a)
def tint(c,k):
    return tuple(min(1,max(0,a*k)) for a in col(c))
def mix(a,b,f=.5):
    return tuple(x*(1-f)+y*f for x,y in zip(col(a),col(b)))
def off(p,q):return tuple(V(p)+V(q))
def lerp(p,q,k):return tuple(V(p).lerp(V(q),k))
def xyz(p):return p[0],-p[2],p[1]
def rot(axis,t):return M.Rotation(t,3,axis)
def basis_y(a,b):
    n=(V(b)-V(a)).normalized()
    x=V((0,0,1)) if abs(n.z)<.95 else V((0,1,0))
    x=n.cross(x).normalized()
    return M((x,n,x.cross(n))).transposed()
def vmat():
    mat=bpy.data.materials.get("Pigment")
    if mat: return mat
    mat=bpy.data.materials.new("Pigment")
    mat.use_nodes=True
    n=mat.node_tree.nodes
    bs=n.get('Principled BSDF')
    vc=n.new('ShaderNodeVertexColor')
    vc.layer_name="Pigment"
    vc.location=-560,330
    mat.node_tree.links.new(vc.outputs['Color'],bs.inputs['Base Color'])
    bs.inputs['Roughness'].default_value=.38
    return mat
parts={}; groups={}; offset=(0,0,0); part=None; transform=M.Identity(3); pos=V((0,0,0)); current=None
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version=0
    bpy.context.scene.unit_settings.system='METRIC'
    bpy.context.scene.view_settings.view_transform='AgX'
def group(name,at=(0,0,0)):
    global offset,current
    offset=at
    current=name
    if name not in groups:
        groups[name]=bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(groups[name])
def joint(name,at=(0,0,0)):
    global part,transform,pos
    tag=current+'__'+name
    assert tag not in parts, tag
    part=parts[tag]=dict(verts=[],solids=[],faces=[],pigment=[],surf=[],smooth=[],group=current,at=off(at,offset))
    transform=M.Identity(3);pos=V((0,0,0))
def local(at=(0,0,0),axis='Y',angle=0):
    global transform,pos
    transform=rot(axis,angle);pos=V(at)
def geom(points,faces,color,m=PAINT,smooth=False):
    i=len(part['verts'])
    part['solids'].append(i)
    vv=[transform@V(p)+pos for p in points]
    part['verts'].extend([xyz(p) for p in vv])
    if callable(color): cols=[color(p,k) for k,p in enumerate(points)]
    elif isinstance(color,list):cols=color
    else:cols=[color]*len(vv)
    part['pigment'].extend([col(c)+(1.,) for c in cols])
    part['surf'].extend([(m,1.-.5)]*len(vv))
    for f in faces:
        part['faces'].append(tuple(j+i for j in f))
        part['smooth'].append(smooth)
def start_region():
    return len(part['surf'])
def finish_region(start,tag):
    for i in range(start,len(part['surf'])):
        part['surf'][i]=(part['surf'][i][0],tag)
def stack(rings,c,m=PAINT,smooth=True,closed=True,shade=True):
    n=len(rings[0]); l=len(rings)
    assert all(len(r)==n for r in rings)
    faces=[]
    for k in range(l-1):
        for j in range(n):
            a=k*n+j;b=k*n+(j+1)%n
            faces.append((a,a+n,b+n,b))
    if closed:faces.extend([tuple(range(n)),tuple(reversed(range(n*(l-1),n*l)))])
    cc=[]
    for k in range(l):
        for j in range(n):
            pigment=c[k] if type(c)==list else c
            if shade: pigment=tint(pigment,.76+.30*k/(l-1))
            cc.append(pigment)
    geom([p for r in rings for p in r],faces,cc,m,smooth)
def lathe(p,levels,c,m=PAINT,n=16,A=None,smooth=True,shade=True):
    rings=[]
    for row in levels:
        y,r=row[:2];z=row[2] if len(row)>2 else r
        dx=row[3] if len(row)>3 else 0; dz=row[4] if len(row)>4 else 0
        rings.append([off(p,(A or M.Identity(3))@V((dx+r*cos(i*tau/n),y,dz+z*sin(i*tau/n)))) for i in range(n)])
    stack(rings,c,m,smooth,shade=shade)
def oval(p,r,c,m=PAINT,n=12,h=7,A=None,smooth=True):
    x,y,z=r
    levels=[]
    for j in range(h+1):
        t=(j/h-.5)*(pi-.07)
        levels.append((sin(t)*y,x*cos(t),z*cos(t)))
    lathe(p,levels,c,m,n,A,smooth)
def rod(a,b,r,c,m=PAINT,n=10,r2=None,bevel=0,smooth=True):
    d=(V(b)-V(a)).length
    if d<1e-6:return
    s=r if r2==None else r2
    levels=[(0,r),(d,s)]
    if bevel>0:
        f=min(bevel,r*.75,s*.75,d*.4)
        levels=[(0,r-f),(f,r),(d-f,s),(d,s-f)]
    lathe(a,levels,c,m,n,basis_y(a,b),smooth)
def box(p,size,c,m=PAINT,b=.0,A=None,rounds=1):
    x,y,z=[a*.5 for a in size]
    r=min(b,x*.9,y*.9,z*.9)
    if r<=.00001:
        rings=[[(X,Y,Z) for X,Z in [(-x,-z),(x,-z),(x,z),(-x,z)]] for Y in (-y,y)]
    else:
        rings=[]
        for Y,e in [(-y,r*.8),(-y+r,0),(y-r,0),(y,r*.8)]:
            ring=[]
            for j in range(4):
                start=j*pi/2
                X=(x-r)*(1 if j in (0,3) else -1)
                Z=(z-r)*(1 if j<2 else -1)
                for j2 in range(rounds+1):
                    a=start+j2*pi/2/rounds
                    ring.append((X+cos(a)*(r-e),Y,Z+sin(a)*(r-e)))
            rings.append(ring)
    stack([[off(p,(A@V(q) if A else q)) for q in row] for row in rings],c,m,False)
def path(points,r,c,m=PAINT,n=8,radii=None,squash=1.0,guide=(0,0,1),smooth=True):
    rings=[]; prev=None
    for i,pt in enumerate(points):
        direction=(V(points[min(i+1,len(points)-1)])-V(points[max(0,i-1)])).normalized()
        side=direction.cross(V(guide))
        if side.length<.0001: side=direction.cross(V((0,1,0)))
        if prev is not None and side.dot(prev)<0:side=-side
        side.normalize();prev=side
        front=side.cross(direction)
        w=r if radii is None else radii[i]
        rings.append([V(pt)+side*(cos(a*tau/n)*w)+front*(sin(a*tau/n)*w*squash) for a in range(n)])
    stack(rings,c,m,smooth)
def arc(p,r,t,c,m=METAL,start=0,end=tau,n=32,A=None,depth=6):
    ring=[]
    for j in range(n+1):
        a=start+(end-start)*j/n
        loc=V((r*cos(a),0,r*sin(a)))
        ring.append(off(p,A@loc if A else loc))
    path(ring,t,c,m,depth,guide=tuple(A@V((0,1,0))) if A else (0,1,0))
def badge(p,r,c,m=METAL,axis='Z',n=6,h=.022):
    d={'Y':(0,h,0),'Z':(0,0,-h),'X':(h,0,0)}[axis]
    rod(p,off(p,d),r,c,m,n,smooth=n>8)
def panel(outline,z,depth,c,m=PAINT,bevel=0):
    yy=sum(p[1] for p in outline)/len(outline); xx=sum(p[0] for p in outline)/len(outline)
    def ring(q,s):return [(xx+(x-xx)*s,yy+(y-yy)*s,q) for x,y in outline]
    rows=[ring(z-depth/2,1),ring(z+depth/2,1)]
    if bevel:rows=[ring(z-depth/2,.91),ring(z-depth/2+bevel,1),ring(z+depth/2-bevel,1),ring(z+depth/2,.91)]
    stack(rows,c,m,False,shade=False)
def blade(a,b,w,c,m=PAINT,bend=0):
    p=V(a); q=V(b)
    d=q-p
    g=(1,0,0) if abs(d.normalized().z)>.92 else (0,0,1)
    path([p,p+d*.25+V((bend*.5,0,0)),p+d*.58+V((bend,0,0)),q],0,c,m,6,[w*.28,w,w*.83,.002],.24,g,False)
def star(p,s,c,m=GLOW,ratio=1):
    local(p)
    panel([(0,s),(.19*s,.16*s),(s*ratio,0),(.19*s,-.16*s),(0,-s),(-.19*s,-.16*s),(-s*ratio,0),(-.19*s,.16*s)],0,.012,c,m)
    local()
def bake(name):
    totals={}
    preview=os.environ.get("OFFICE99_VOX_GROUP","")
    density=float(os.environ.get("OFFICE99_VOX_SCALE",1.))
    palette=vmat()
    all_ob=[]
    for title,d in parts.items():
        if not d['verts']: continue
        if preview and d['group'] not in preview.split(','):continue
        mesh,stats=voxelize(name,title,d,density)
        mesh.materials.append(palette)
        obj=bpy.data.objects.new(title,mesh)
        groups[d['group']].objects.link(obj)
        obj.location=xyz(d['at'])
        obj['anchor']=title.split('__')[1]
        obj['color_space']='linear RGB / UV.x surface response'
        obj['voxel_pitch']=stats['pitch']
        obj['voxel_count']=stats['cells']
        obj['exposed_faces']=stats['exposed']
        all_ob.append(obj)
        t=totals.setdefault(d['group'],{'meshes':0,'triangles':0,'anchors':[]})
        t['meshes']+=1;t['triangles']+=stats['quads']*2
        t['anchors'].append(obj['anchor'])
        t.setdefault('voxel',{})[obj['anchor']]=stats
        if len(all_ob)%16==0:print('MESH',name,len(all_ob),title,stats,flush=True)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                a=area.spaces.active
                a.shading.color_type='VERTEX';a.shading.show_cavity=True
                a.shading.cavity_type='WORLD';a.overlay.show_overlays=False
                a.region_3d.view_distance=20
                a.region_3d.view_rotation=(.80,.6,0,0)
    work=Path(os.environ.get("OFFICE99_VOX_OUT",str(SRC)))
    output=work if work!=SRC else OUT
    if preview or os.environ.get('OFFICE99_FINE_CONTROL')=='1' or os.environ.get('OFFICE99_TIER','studio')!='studio':
        if work.resolve() in (SRC.resolve(),OUT.resolve()):
            raise ValueError('Use an isolated path for calibration builds')
    work.mkdir(parents=True,exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(work/(name+'.blend')),compress=True)
    # Runtime instances only need the pivot-local triangles, not the workbench placement.
    for obj in all_ob:obj.location=(0,0,0)
    bpy.ops.export_scene.gltf(filepath=str(output/(name+'.glb')),export_format='GLB',export_yup=True,
        export_materials='NONE',export_vertex_color='ACTIVE',export_active_vertex_color_when_no_material=True,
        export_cameras=False,export_animations=False,export_texcoords=True,export_normals=True)
    (work/(name+'.json')).write_text(json.dumps(totals,indent=2)+'\n')
    print('PACK',name,len(all_ob),sum(d['triangles'] for d in totals.values()),(output/(name+'.glb')).stat().st_size)
    parts.clear();groups.clear()
