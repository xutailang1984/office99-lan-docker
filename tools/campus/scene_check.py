"""Read the saved blend back in a fresh process and render the authored cameras."""
from pathlib import Path
from datetime import datetime,timezone
import bpy,os,json,collections
root=Path(os.environ.get('CAMPUS_DIR','.runtime/campus-20261214')).resolve()
source=root/'work'/'sources'/'Blender'
proof=root/'evidence'
bpy.ops.wm.open_mainfile(filepath=str(source/'Office99-garden.blend'),load_ui=False,use_scripts=False)
s=bpy.context.scene
objects=[a for a in s.objects if 'Office99 / id' in a]
assert len(objects)==s['game_units']==189
ids=[a['Office99 / id'] for a in objects]
assert len(set(ids))==189
assert all(len(u.children)>0 for u in objects)
assert s['garden_blocks']==sum(x.get('Office99 / game pieces',0) for x in s.objects)==41463
assert len([n for n in s.objects if n.type=='CAMERA'])==5
assert len([m for m in bpy.data.meshes if '@' in m.name and m.use_fake_user])>160
for x in s.objects:
    if x.type=='MESH':
        assert x.data.color_attributes.active_color and x.data.color_attributes.active_color.name=='Pigment'
assert len([m for m in bpy.data.libraries if m.filepath])==0
data=dict(objects=len(s.objects),units=len(objects),game_blocks=s['garden_blocks'],cameras=5,mesh_datablocks=len(bpy.data.meshes),
          stages=len([m for m in bpy.data.meshes if m.use_fake_user]),asset_counts=collections.Counter(o['Office99 / type'] for o in objects))
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=95
s.render.resolution_percentage=80
if hasattr(s,'eevee'):
    s.eevee.taa_render_samples=16
for f,cam in [('courtyard','试验花园'),('crab','审计蟹池'),('relay','分拣花园'),('core','核心机房'),('map','全图')]:
    if os.environ.get('SELECTION') and f not in os.environ['SELECTION'].split(','):
        continue
    s.camera=bpy.data.objects[cam]
    print('render',cam,datetime.now(timezone.utc),flush=True)
    dest=proof/('blender-'+f+'.jpg')
    s.render.filepath=str(dest)
    bpy.ops.render.render(write_still=True)
    assert dest.stat().st_size>8000
    data[f]=dest.name
(proof/'blender.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print('BLENDER_MAP_OK',len(objects),len(bpy.data.meshes))
