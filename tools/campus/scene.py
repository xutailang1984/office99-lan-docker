"""Rebuild a completely editable rooftop from the renderer export in fabrication.mjs."""
from pathlib import Path
from collections import defaultdict
from mathutils import Matrix, Vector
from datetime import datetime, timezone
from math import sin,cos,floor,pi
import bpy,sys,json,os,numpy as np

sys.dont_write_bytecode = True
work = Path(os.environ.get('CAMPUS_DIR','.runtime/campus-20261214')).resolve()/'work'
source = work/'sources'
path = source/'Godot'
plan = json.loads((path/'garden.json').read_text())
slab = (path/'surfaces.bin').read_bytes()
descriptor = {key:(n,offset,unit) for key,n,offset,unit in plan['parts']}
def progress(*args):
    print(datetime.now(timezone.utc).isoformat(timespec='seconds'), *args, flush=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
scene = bpy.context.scene
scene.name = 'Office99 · 天台花园'
scene.unit_settings.system = 'METRIC'
scene.render.engine='BLENDER_EEVEE'
scene.render.resolution_percentage=100
scene.render.resolution_x=1600
scene.render.resolution_y=1000
scene.view_settings.view_transform='Standard'
scene.view_settings.exposure=.54
scene.render.fps=30
scene.world=bpy.data.worlds.new('Skylight')
scene.world.color=(.46,.54,.68)
if bpy.app.version<(5,0,0):
    scene.world.use_nodes=True
nodes=scene.world.node_tree.nodes
nodes.get('Background').inputs['Color'].default_value=(.44,.52,.68,1)
nodes.get('Background').inputs['Strength'].default_value=.72
mat=bpy.data.materials.new('Office99 • original vertex pigments')
if bpy.app.version<(5,0,0):
    mat.use_nodes=True
att=mat.node_tree.nodes.new('ShaderNodeVertexColor')
att.layer_name='Pigment'
bs=mat.node_tree.nodes.get('Principled BSDF')
mat.node_tree.links.new(att.outputs[0],bs.inputs['Base Color'])
bs.inputs['Roughness'].default_value=.79

def collection(label,parent=None):
    col=bpy.data.collections.new(label)
    (parent if parent else scene.collection).children.link(col)
    return col

def node(name,geo,group,owner=None):
    o=bpy.data.objects.new(name,geo)
    group.objects.link(o)
    if owner:
        o.parent=owner
    if not geo:
        o.empty_display_type='PLAIN_AXES'
        o.empty_display_size=.41
    return o

def bc(p):
    return p[0],-p[2],p[1]

def mesh(name,coords,indices,tints):
    m=bpy.data.meshes.new(name)
    m.from_pydata(coords,[],indices)
    colors=np.array(tints,dtype='float32')/255.
    colors=np.where(colors<.04045,colors/12.92,((colors+.055)/1.055)**2.4)
    out=np.ones((len(colors),4),dtype='float32')
    out[:,:3]=colors
    col=m.color_attributes.new(name='Pigment',type='BYTE_COLOR',domain='POINT')
    col.data.foreach_set('color',out.ravel())
    m.color_attributes.active_color=col
    m.materials.append(mat)
    m.update()
    return m

def tint(c):
    return ((c >> 16)&255,(c>>8)&255,c&255)

def team_color(c,side):
    r,g,b=c
    if side and g>r*1.32 and g>=50 and b>r*1.21:
        row=[0xffb095,0xf14044,0xa2253c] if side=='bot' else [0x78e4ff,0x168afa,0x184585]
        return tint(row[0 if g>197 else 1 if g>95 else 2])
    return c

tiles=collection('01 · 地面与绿化')
obj=collection('02 · 试招道具')
fort=collection('03 · 建筑与机房')
neutral=collection('04 · 中立机械')
minions=collection('05 · 兵线')
characters=collection('06 · 场上英雄与陪练')
layout=collection('07 · 逻辑边界参考')
studio=collection('08 · 灯光和相机')
# Tile meshes are chunked without joining any of the individual solids.
grouped=defaultdict(list)
for q in plan['blocks']:
    x,y,z,w,h,d,col,r,detail,bright=q
    category=('外景' if max(abs(x),abs(z))>66 else '铺装' if not h else '细节' if detail else '绿化与办公设施')
    grouped[category,floor(x/16),floor(z/16)].append(q)
corners=((-1,-1),(1,-1),(1,1),(-1,1))
sub={}
for i,((label,a,b),rows) in enumerate(sorted(grouped.items())):
    if label not in sub:
        sub[label]=collection(label,tiles)
    coords=[];indices=[];tints=[]
    for x,y,z,w,h,d,col,r,detail,bright in rows:
        start=len(coords)
        for sign in ([1,-1] if h else [1]):
            for u,v in corners:
                dx=u*w/2
                dz=-v*d/2
                coords.append((x+cos(r)*dx+sin(r)*dz,-z+sin(r)*dx-cos(r)*dz,y+h*sign/2))
                tints.append(tint(col))
        indices.append(tuple(start+k for k in range(4)))
        if h:
            indices.append(tuple(start+k for k in (7,6,5,4)))
            for j in range(4):
                u=start+j;v=start+((j+1)%4)
                indices.append((u,u+4,v+4,v))
    key=f'{label} {a:+02d}.{b:+02d}'
    entry=node(key,mesh(key,coords,indices,tints),sub[label])
    entry['Office99 / game pieces']=len(rows)
    if i%64==0:
        progress('building',i,len(grouped),label)

cache={}
def surface(key,team=None):
    if not key.startswith('league__'):
        team=None
    tag=key+'_'+team if team else key
    if tag in cache:
        return cache[tag]
    n,offset,unit=descriptor[key]
    orig=np.ndarray(shape=(n,13),dtype='uint8',offset=offset,buffer=slab)
    coords=orig[:,:6].copy().view('<i2').astype(np.float64)/unit
    c=coords[:,[0,2,1]]
    c[:,1]*=-1
    shades=orig[:,9:12].tolist()
    if team:
        shades=[team_color(q,team) for q in shades]
    values=mesh(tag,c.tolist(),np.arange(n).reshape(-1,4).tolist(),shades)
    cache[tag]=values
    return values

axis=Matrix.Rotation(pi/2,4,'X')
def apply(o,packed):
    m=Matrix([packed[i:i+4] for i in range(0,16,4)]).transposed()
    o.matrix_local=axis@m@axis.inverted()

for rec in plan['units']:
    art=rec['art']
    group={'hero':characters,'minion':minions,'tower':fort,'core':fort,'camp':neutral,'lane':neutral,'prop':obj}[rec['kind']]
    key=rec['title']+' '+str(rec['id'])
    parent=node(key,None,group)
    parent.location=bc((rec['x'],0,rec['z']))
    parent['Office99 / id']=rec['id']
    parent['Office99 / type']=art
    parent['Office99 / side']=rec['side']
    if rec['kind']=='hero':
        parent.rotation_euler.z=rec['face']
        parent.scale=(rec['size'],)*3
        for k,values in plan['actors'][art]:
            name='studio__'+art+'__'+k
            m=surface(name)
            part=node(key+' · '+k,m,group,parent)
            apply(part,values)
    else:
        for k,values in rec['parts']:
            part=node(key+' · '+k,surface(k+'@0',rec['side']),group,parent)
            xform=values[:]
            xform[12]-=rec['x'];xform[14]-=rec['z']
            apply(part,xform)

# Actual staged damaged geometries are preserved as unlinked, reusable datablocks.
for k in descriptor:
    if '@' in k and not k.endswith('@0'):
        m=surface(k)
        m.use_fake_user=True
for i,v in enumerate(plan['walls']):
    frame=node('静态碰撞 '+str(i),None,layout)
    frame.location=bc((v['x'],.63,v['z']))
    frame.empty_display_type='CUBE'
    frame.empty_display_size=1
    frame.scale=(v['w']*.5,v['h']*.5,.63)
for i,v in enumerate(plan['grass']):
    frame=node('Grass '+str(i)+' '+v['role'],None,layout)
    frame.location=bc((v['x'],.31,v['z']))
    frame.empty_display_type='CUBE'
    frame.empty_display_size=1
    frame.scale=(v['w']*.5,v['h']*.5,.31)
for i,v in enumerate(plan['sites']):
    frame=node('Camp '+str(i)+' '+v.get('title',v['kind']),None,layout)
    frame.location=bc((v['x'],.4,v['z']))
    frame.empty_display_type='CIRCLE'
    frame.empty_display_size=1.5 if not v.get('boss') else 4.
    frame['Owner']=v.get('owner') or 'neutral'
    frame['First spawn (s)']=v.get('start',240)
    frame['Base reload (s)']=v.get('delay',120)
    for attr,n in v.get('stats',{}).items():
        frame[attr]=n
for i,p in enumerate(plan['jumps']):
    marker=node(str(i+1)+' · '+p[0],None,layout)
    marker.empty_display_type='SPHERE'
    marker.empty_display_size=.56
    marker.location=bc((p[1]['x'],.28,p[1]['z']))
    marker['Description']=p[2]
for i,lane in enumerate(plan['lanes']):
    curve=bpy.data.curves.new('Lane '+str(i),type='CURVE')
    curve.dimensions='3D'
    path_data=curve.splines.new('POLY')
    path_data.points.add(len(lane)-1)
    for a,p in enumerate(lane):
        path_data.points[a].co=(p['x'],-p['z'],.5,1)
    node(['档案长廊','跨河连廊','快递大道'][i],curve,layout)
layout.hide_render=True
layout.hide_viewport=True
for name,xyz,energy,color in [('Main',(-11,8,20),2.57,(1,.88,.75)),('Rim',(14,-5,9),.99,(.74,.93,1))]:
    data=bpy.data.lights.new(name,'SUN')
    data.energy=energy;data.angle=.139;data.color=color
    data.use_shadow=name=='Main'
    lamp=node(name,data,studio)
    lamp.location=bc(xyz)
    lamp.rotation_euler=(-lamp.location).to_track_quat('-Z','Y').to_euler()
shots=[]
def view(name,x,z,scale,az,angle):
    ca=bpy.data.cameras.new(name)
    ca.type='ORTHO'
    ca.ortho_scale=scale
    ca.clip_end=500
    camera=node(name,ca,studio)
    focal=Vector(bc((x,0 if scale>70 else 1,z)))
    camera.location=focal+130*Vector((cos(angle)*sin(az),-cos(angle)*cos(az),sin(angle)))
    camera.rotation_euler=(focal-camera.location).to_track_quat('-Z','Y').to_euler()
    shots.append(camera)
    return camera
view('全图',0,0,218,.001,1.545)
view('审计蟹池',-20,-30,15.5,.55,.853)
view('分拣花园',-39.7,-2.7,16.92,3.13,.924)
view('核心机房',-51,51,26.46,.29,.811)
scene.camera=view('试验花园',-36.96,7.36,22.65,.228,.952)
scene.render.image_settings.file_format='PNG'
scene.render.filepath='//garden.png'
for window in bpy.data.screens:
    for a in window.areas:
        if a.type=='VIEW_3D':
            a.spaces.active.shading.color_type='VERTEX'
            a.spaces.active.shading.type='SOLID'
            a.spaces.active.overlay.show_overlays=False
            a.spaces.active.region_3d.view_perspective='CAMERA'
note=bpy.data.texts.new('使用说明')
note.write('Office99　天台花园\n数字前缀用于区分各类物件。在相机列表选中相机可查看五个取景。\n地面按 16 个单位一组分区。编辑模式指向方块后按 L 可以选择独立实体。\n每个单位有一个父物体，位置对应浏览器地图。移动父物体即可移动整件。\n打开数据面板可按名称切换受损网格，@3、@1、@4、@2 对应人物四层掉块。\n碰撞参考集合默认隐藏。试玩的实际碰撞由共享地图 plan.js 管理。')
scene['game_units']=len(plan['units'])
scene['garden_blocks']=len(plan['blocks'])
scene['surface_count']=len(cache)
dest=source/'Blender'/'Office99-garden.blend'
progress('scene-ready',len(scene.objects),len(cache),len(shots))
bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)
progress('saved',dest.name,dest.stat().st_size)
