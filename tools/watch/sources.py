"""Archive only the production assets listed here, independently of any play data."""
import os, json, hashlib, zipfile
from pathlib import Path
root = Path(__file__).resolve().parents[2]
home = Path(os.environ['WATCH_ROOT']).resolve()
assert home.parent==root/'.runtime' and home.name.startswith('watch-')
work, ev, dest = home/'work', home/'evidence', home/'deliverables'
lib=root/'art/watch'
files={}
def add(src,key):
    assert key not in files and not src.is_symlink() and src.is_file()
    v=src.read_bytes()
    if src.suffix in ('.json','.mjs','.md','.py','.txt'):
        assert b'/Users/' not in v and b'WATCH_TEST_DATA' not in v, src
    files[key]=v
for tier in ('studio','balanced','light'):
    for item in ('crew.blend','crew.glb','crew.json','studs.json'):
        add(work/'models'/tier/item, 'Blender/'+tier+'/'+item)
for name in ('day','return','night','rush'):
    for ext in ('.flac','.mid'):
        add(work/'master'/(name+ext),'Music/'+name+ext)
for item in ('build.py','paths.py','fieldkit.py','cover.webp','CC0-sources.txt'):
    add(lib/item, 'Source/art/watch/'+item)
for item in ('art/campus/hero-inputs.zip','art/nightshift/profiles.json'):
    add(root/item,'Source/'+item)
add(root/'tools/lineup/gridwork.py','Source/tools/lineup/gridwork.py')
add(ev/'models.json','Blender/models.json')
for name in ('score','foley','foley-pins'):
    add(ev/'sound'/(name+'.json'),'Audio/'+name+'.json')
bundle=dest/'Office99-守夜/Game'
for f in ('NOTICE.md','web/audio/sfx/SOURCES.md','web/audio/sfx/office45/SOURCES.md','web/audio/sfx/LICENSE-KENNEY.txt',
          'web/platform/icons/LICENSE-feather','third-party-licenses/OFL.txt','third-party-licenses/GODOT_COPYRIGHT.txt',
          'third-party-licenses/GAME-ICONS-ATTRIBUTION.md','server/node_modules/ws/LICENSE','bin/LICENSE'):
    add(bundle/f,f)
add(work/'mix/sfx/manifest.json','Audio/manifest.json')
manifest=json.loads((lib/'sound/bank.json').read_text())
bank=(lib/'sound/desk.bin').read_bytes()
assert hashlib.sha256(bank).hexdigest()==manifest['sha256'] and len(manifest['files'])==197
for name,(pos,size) in manifest['files'].items():
    assert name.startswith('desk/') and name.endswith('.wav') and '..' not in name
    add(work/'mix/sfx'/name,'Audio/'+name)
    assert files['Audio/'+name]==bank[pos:pos+size]
files['说明.txt']="""办公守夜   /   模型与录音室母带
这份文件便于检查模型、配色和声音。游戏启动程序另在试玩包中。

Blender
  studio 为精细版，balanced 为均衡版，light 为流畅版。
  每档均有原始场景 crew.blend、交付模型 crew.glb、部件清单 crew.json 和方块排布 studs.json。
  各部件使用自身的局部坐标，按角色和部件名选中后用小键盘斜杠单独查看。游戏中通过 Godot 关节挂点装配，动作、灯光和特效由游戏驱动。
  Source 内保存建模脚本及其输入，原画面封面取自引擎。
Music
  day 白天外勤、return 涨潮返程、night 夜间守点、rush 压力加层。24 位 48 kHz 立体声 FLAC，另有 MIDI 乐谱。
  rush 会随守点压力加入。游戏里能在设置中调节音乐和音效。
Audio
  desk 内的 WAV 和浏览器声音库逐条比对。manifest.json 给出事件名和不同距离用的录音。
  采样说明见 NOTICE.md、Source/art/watch/CC0-sources.txt、Audio/foley-pins.json。
""".encode()
out=dest/'Office99-美术与原声.zip'
files['SHA256SUMS']=''.join(hashlib.sha256(data).hexdigest()+'  '+name+'\n' for name,data in sorted(files.items())).encode()
pending=out.with_suffix('.part')
with zipfile.ZipFile(pending,'x',zipfile.ZIP_DEFLATED,compresslevel=6) as arc:
    for k,v in sorted(files.items()):arc.writestr('Office99-美术与原声/'+k,v)
with zipfile.ZipFile(pending) as arc:assert arc.testzip() is None
if out.exists():
    previous=json.loads((ev/'source-assets.json').read_text())
    assert hashlib.sha256(out.read_bytes()).hexdigest()==previous['sha256']
pending.replace(out)
proof=dict(archive=out.name,files=len(files),bytes=out.stat().st_size,sha256=hashlib.sha256(out.read_bytes()).hexdigest())
(ev/'source-assets.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n')
print(proof)
