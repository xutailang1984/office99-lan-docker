"""Package only explicitly inventoried Office99 art, scene sources and previews."""
from pathlib import Path
import os,zipfile,hashlib
here=Path(__file__).resolve().parent
out=Path(os.environ.get('CAMPUS_DIR','.runtime/campus-20261214')).resolve()
source=out/'work'/'sources'
hero=Path(os.environ.get('O99_BODIES','art/campus/hero-inputs.zip'))
target=out/'deliverables'/'Office99-studio.zip'
files={'README.md':(here/'STUDIO.md').read_bytes()}
def add(file,name):
    assert file.is_file() and not file.is_symlink() and name not in files
    files[name]=file.read_bytes()
for sub,names in [('Blender',['Office99-garden.blend','crew.blend','crew.glb','crew.json','studs.json']),('Godot',['project.godot','gallery.tscn','gallery.gd','garden.json','surfaces.bin'])]:
    for name in names:
        path=Path(sub)/name
        add(source/path,str(path))
add(source/'THREE-LICENSE.txt','THREE-LICENSE.txt')
for name in ['campus.glb','machines.glb']:
    add(Path('client/nightshift/assets')/name,'Originals/'+name)
for name in ['blender-courtyard','blender-map','blender-crab','blender-relay','blender-core','godot-dent','godot-overview','godot-guardian','godot-tower','garden','cold','ember','door','ferry','gate','coin','ford','brush','clinic-whole','clinic-printer','play-chain-expanded']:
    add(out/'evidence'/(name+'.jpg'),'参考画面/'+name+'.jpg')
with zipfile.ZipFile(hero) as z:
    for tier in ('studio','light'):
        for name in ['crew.blend','crew.json','studs.json']:
            key='Blender/'+tier+'/'+name
            files[key]=z.read(key)
hashes={n:hashlib.sha256(b).hexdigest() for n,b in files.items()}
files['SHA256SUMS']=''.join(hashes[n]+'  '+n+'\n' for n in sorted(files)).encode()
with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for n,b in sorted(files.items()):
        it=zipfile.ZipInfo(n,(2026,12,15,0,0,0));it.external_attr=0o100644<<16
        z.writestr(it,b,compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(target) as z:
    assert z.testzip() is None and len(z.namelist())==len(files)
    for n,h in hashes.items():
        assert hashlib.sha256(z.read(n)).hexdigest()==h
print(target.name,len(files),'members',target.stat().st_size,'bytes',hashlib.sha256(target.read_bytes()).hexdigest())
