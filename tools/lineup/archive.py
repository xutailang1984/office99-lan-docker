"""Authoring packages only. Never include an account, live data, raw third-party sample archive, or workstation paths."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED
from hashlib import sha256
from datetime import datetime, timezone
from io import BytesIO, StringIO
import csv
import json
import os
import sys
import numpy as np
import soundfile as sf
from mido import MidiFile

tool = Path(__file__).resolve().parent
repo = tool.parents[1]
docs = repo/'docs'/'lineup'
out = Path(os.environ['LINEUP_OUTPUT']).resolve()
work = Path(os.environ['LINEUP_DEPS']).resolve()
dest = Path(os.environ.get('LINEUP_DELIVERY',out.parent/'deliverables')).resolve()
geo = Path(os.environ.get('LINEUP_GEOMETRY',work/'geometry')).resolve()
dest.mkdir(parents=True,exist_ok=True)
audio = work/'audio'/'print'
load = lambda p: json.loads(p.read_text())
sound = out/'sound'
sheets = load(sound/'foley.json')
identities = list(sheets['cues'])
assert len(identities)==10
assert len(sheets['layers'])==64
assert list(sheets['events'][0])==identities
stats = {}

def stamp(*msg):
    print(datetime.now(timezone.utc).isoformat(timespec='seconds'),*msg,flush=True)

def add(z,name,blob,stored=False):
    assert '..' not in name.split('/') and not name.startswith('/') and name not in z.namelist()
    if isinstance(blob,Path):
        assert blob.is_file() and not blob.is_symlink(), blob
        blob=blob.read_bytes()
    if isinstance(blob,str):
        blob=blob.encode('utf8')
    if name.endswith(('.json','.csv','.html','.txt','.md','.js','.py','.mjs','.gd','.sh')):
        assert not any(k in blob for k in (b'/Users/',b'127.0.0.1:8199',b'BEGIN PRIVATE KEY')), name
    # Fixed timestamps keep hashes stable on repeat exports of the same input.
    entry=ZipInfo(name,date_time=(2026,12,13,0,0,0))
    entry.external_attr=0o100644<<16
    z.writestr(entry,blob,compress_type=ZIP_STORED if stored else ZIP_DEFLATED,compresslevel=5 if not stored else None)

def licenses(z):
    add(z,'SOUND.md',docs/'SOUND.md')
    if os.environ.get('LINEUP_PREVIOUS') and (audio.parent/'CC0-sources.txt').is_file():
        add(z,'evidence/CC0-sources.txt',audio.parent/'CC0-sources.txt')
    else:
        with ZipFile(audio.parent/'og.zip') as files:
            add(z,'evidence/CC0-sources.txt',files.read('LICENSES.txt'))
    add(z,'evidence/foley.json',sound/'foley.json')
    add(z,'evidence/orchestra.json',sound/'orchestra.json')
    add(z,'evidence/samples.json',tool/'sound'/'samples.json')

def finish(z):
    hashes=''.join(sha256(z.read(n)).hexdigest()+'  '+n+'\n' for n in sorted(z.namelist()))
    add(z,'SHA256SUMS',hashes)

def create(name,fn):
    target=dest/('Office99-'+name+'.zip')
    partial=work/('Office99-'+name+'.zip.part')
    stamp('Start',target.name)
    with ZipFile(partial,'w') as z:
        fn(z)
        finish(z)
    with ZipFile(partial) as z:
        assert z.testzip() is None
        entries=z.namelist()
        assert len(entries)==len(set(entries))
        manifest=z.read('SHA256SUMS').decode().splitlines()
        assert len(entries)==len(manifest)+1
        for row in manifest:
            digest,key=row.split('  ',1)
            assert sha256(z.read(key)).hexdigest()==digest,key
        if name=='models':
            assert len([k for k in entries if k.endswith('.glb')])==20
            assert len([k for k in entries if k.endswith('.blend')])==2
            assert len([k for k in entries if k.endswith('/studs.json')])==2
            assert len([k for k in entries if k.endswith('.wav')])==64
        else:
            assert len([k for k in entries if k.endswith('.flac')])==75+int('vertical/take.json' in entries)
    os.replace(partial,target)
    stats[name]=dict(files=len(entries),bytes=target.stat().st_size,sha256=sha256(target.read_bytes()).hexdigest())
    stamp('Verified',name,stats[name])

def cue_csv(solo):
    rows=[]
    if solo:
        events=load(sound/'spotlight.json')['events']
        for e in events:
            rows.append((e['sec'],e['actor'],'Combo',e['name'],e['gain'],e['rate'],e['pan']))
        for i in range(10):
            rows.append((7*i+.014,'Chapter','Solo','cut',.22,1,0))
    else:
        for lane in range(5):
            base=14*lane
            rows.extend([(base+.025,'Chapter','Pair','cut',.47,1,-.06),
                         (base+7.761,'Chapter','Pair','frame',.43,1,.08)])
            for side in range(2):
                actor=identities[2*lane+side]
                for idx,offset in enumerate([1.5,7.75]):
                    for t,n,gain,*rate in sheets['events'][idx][actor]:
                        rows.append((round(base+offset+t,6),actor,('Combo','Counter')[idx],n,gain,rate[0] if rate else 1,-.7 if not side else .7))
    assert len(rows)==(117 if solo else 206)
    assert all(0<=t<70 and key in sheets['layers'] for t,_,_,key,*_ in rows)
    text=StringIO()
    writer=csv.writer(text,lineterminator='\n')
    writer.writerow(['seconds','actor','take','sound','gain','speed','pan'])
    writer.writerows(sorted(rows))
    return text.getvalue()

def pack_audio(z):
    licenses(z)
    add(z,'README.md',tool/'sound'/'README.md')
    for name in ('mix','spotlight'):
        add(z,'evidence/'+name+'.json',sound/(name+'.json'))
    for report in ('audio-match','audio-new','audio-previous','audio-criterion','media'):
        if (out/(report+'.json')).is_file():
            add(z,'evidence/'+report+'.json',out/(report+'.json'))
    for item in sorted((tool/'sound').glob('*')):
        if item.suffix in ('.py','.json','.txt'):
            add(z,'source/tools/lineup/sound/'+item.name,item)
    mid=audio/'Office99.mid'
    midi=MidiFile(mid)
    assert len(midi.tracks)==18 and sum(1 for event in midi if event.type=='note_on')==1741
    add(z,'Office99.mid',mid)
    add(z,'cues.csv',cue_csv(False))
    add(z,'solo-cues.csv',cue_csv(True))
    parts=[('masters',s) for s in ('score','foley','reel','spotlight','spotlight-fx')]
    short=out/'vertical'
    if (short/'mix.json').is_file() and (short/'status.json').is_file():
        log=load(short/'status.json')
        take=load(short/'take.json')
        assert log['label']=='done' and log['done']==take['frames']==1050 and not log['errors']
        assert take['fps']==30 and len(take['sceneKeys'])==10
        for item in ('take.json','mix.json'):
            add(z,'vertical/'+item,short/item)
        cue_ids=[(k['id'],e['frame'],e['name'])for k in take['sceneKeys'] for e in k['cues']]
        assert cue_ids==[(e['id'],e['frame'],e['name'])for e in load(short/'mix.json')['cues']]
        parts.append(('vertical','vertical'))
    parts+=[('stems',p.stem) for p in sorted(audio.glob('stem-*.wav'))]
    parts+=[('fx',n) for n in sheets['layers']]
    checks={}
    for i,(where,name) in enumerate(parts,1):
        samples,sr=sf.read(audio/(name+'.wav'),always_2d=True,dtype='float32')
        assert sr==48000 and samples.shape[1]==2 and np.isfinite(samples).all()
        assert 0.0001<np.max(np.abs(samples))<.96, name
        if where!='fx':
            assert len(samples)==sr*(35 if where=='vertical' else 70)
        sink=BytesIO()
        sf.write(sink,samples,sr,format='FLAC',subtype='PCM_24')
        sink.seek(0)
        restored,rate=sf.read(sink,dtype='float32')
        assert rate==sr and restored.shape==samples.shape
        delta=float(np.max(np.abs(samples-restored)))
        assert delta<=.00000013, (name,delta)
        key=where+'/'+name+'.flac'
        add(z,key,sink.getvalue(),True)
        checks[key]=dict(frames=len(samples),peak=float(np.max(abs(samples))),maxDelta=delta)
        if i<=11 or i%16==0 or i==len(parts):
            stamp('FLAC',i,len(parts),name,delta)
    (sound/'flac.json').write_text(json.dumps(checks,indent=2)+'\n')
    add(z,'evidence/flac.json',sound/'flac.json')

def pack_models(z):
    view=work/'viewer'
    licenses(z)
    add(z,'README.md',tool/'ASSETS.md')
    add(z,'evidence/geometry.json',docs/'geometry.json')
    add(z,'evidence/motions.json',out/'motions.json')
    for audit in ('geometry-audit.json','joint-audit.json'):
        if (out/audit).is_file():
            add(z,'evidence/'+audit,out/audit)
    for proof in ('motion_check','viewer','godot_check'):
        log=out/(proof+'.log')
        assert 'ERROR:' not in log.read_text()
        add(z,'evidence/'+proof+'.txt',log)
    for name in ('project.godot','stage.gd','stage.tscn','voxel.gdshader','markers.json'):
        src=view/name
        if name!='markers.json':
            assert src.read_bytes()==(tool/'viewer'/name).read_bytes()
        add(z,'Godot/'+name,src)
    for sound_id in sheets['layers']:
        add(z,'Godot/voice/'+sound_id+'.wav',view/'voice'/(sound_id+'.wav'))
    for tier in ('studio','light'):
        for ext in ('json','blend'):
            add(z,'Blender/'+tier+'/crew.'+ext,geo/tier/('crew.'+ext),ext=='blend')
        add(z,'Blender/'+tier+'/studs.json',geo/tier/'studs.json')
        manifest=view/tier/'motions.json'
        add(z,'Godot/'+tier+'/motions.json',manifest)
        for id,record in load(manifest).items():
            src=view/tier/(id+'.glb')
            assert sha256(src.read_bytes()).hexdigest()==record['sha256']
            add(z,'Godot/'+tier+'/'+id+'.glb',src)
            stamp(tier,id,record['meshCount'])
    for f in ['blender.py','gridwork.py','portraits.py','costumes.py','animate.js','rig.js','paint.js','aura.js','signature.js','story.js','pack.mjs',
              'package.json','package-lock.json','motion_check.gd','godot_check.gd','readback.py','build.sh']:
        add(z,'source/tools/lineup/'+f,tool/f)
    for f in ['heroes.js','assets/THREE-LICENSE.txt']:
        add(z,'source/docs/lineup/'+f,docs/f)
    if (out/'viewer/ten.jpg').exists():
        add(z,'evidence/ten.jpg',out/'viewer/ten.jpg',True)

if __name__=='__main__':
    for key,fn in [('audio',pack_audio),('models',pack_models)]:
        if len(sys.argv)==1 or key in sys.argv[1:]:
            create(key,fn)
    assert stats
    (out/'archives.json').write_text(json.dumps(stats,indent=2)+'\n')
