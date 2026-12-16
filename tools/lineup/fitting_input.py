"""Rebuild this visual comparison from the original Office99 review bundle.

Read only named files, without evaluating either HTML file. Short cue timing,
model plans and the 60-second audition are checked before they are reused.
"""
import base64
import hashlib
import io
import json
import os
import re
from pathlib import Path
from zipfile import ZipFile
import soundfile as sf

base=Path(os.environ['LINEUP_PREVIOUS']).resolve(strict=True)
work=Path(os.environ['LINEUP_DEPS']).resolve()
out=Path(os.environ['LINEUP_OUTPUT']).resolve()
dest=Path(os.environ['LINEUP_DELIVERY']).resolve()
assert base not in (work,out,dest)
root=Path(__file__).resolve().parents[2]
ref=work/'ref'
for name in ('assets/sound.js','foley.js','heroes.js','tests.js'):
    path=Path('docs/lineup')/name
    now,previous=(root/path).read_bytes(),(ref/path).read_bytes()
    if name=='heroes.js':
        # Only the ten paragraphs under the model viewer describe the new shapes.
        prose=rb"(?m)^ body:'[^'\n]*',$"
        assert len(re.findall(prose,now))==len(re.findall(prose,previous))==10
        now,previous=(re.sub(prose,b'',text) for text in (now,previous))
    assert now==previous,str(path)+' changed'
assert (root/'tools/lineup/practice.js').read_bytes()==(ref/'tools/lineup/practice.js').read_bytes()
sha=lambda data: hashlib.sha256(data).hexdigest()

def save(file,data):
    file.parent.mkdir(parents=True,exist_ok=True)
    if file.exists():
        assert not file.is_symlink() and file.read_bytes()==data,file
    else:
        file.write_bytes(data)

def manifest(z):
    result={}
    for line in z.read('SHA256SUMS').decode('utf8').splitlines():
        h,name=line.split('  ',1)
        result[name]=h
    assert len(result)==len(z.namelist())-1
    return result

def read(z,checks,name):
    data=z.read(name)
    assert sha(data)==checks[name],name
    return data

with ZipFile(base/'Office99-models.zip') as z:
    checks=manifest(z)
    for tier in ['studio','light']:
        for file in ['crew.json','studs.json']:
            name='Blender/'+tier+'/'+file
            save(work/'oldgeo'/name,read(z,checks,name))
    print('Two baseline lattices verified')

with ZipFile(base/'Office99-audio.zip') as z:
    checks=manifest(z)
    load=lambda n:read(z,checks,n)
    for key in ('foley','flac','mix','orchestra','spotlight'):
        save(out/'sound'/(key+'.json'),load('evidence/'+key+'.json'))
    match=json.loads(load('evidence/audio-match.json'))
    score=json.loads(load('evidence/foley.json'))
    assert len(score['layers'])==64
    assert load('evidence/samples.json')==(root/'tools/lineup/sound/samples.json').read_bytes()
    save(work/'audio/CC0-sources.txt',load('evidence/CC0-sources.txt'))
    for name in ['take.json','mix.json']:
        save(work/'baseline-vertical'/name,load('vertical/'+name))
    sources=['masters/'+k for k in ('score','foley','reel','spotlight','spotlight-fx')]
    sources+=['vertical/vertical']+['fx/'+sound for sound in score['layers']]
    for i,key in enumerate(sources,1):
        assert re.fullmatch(r'(?:masters|vertical|fx)/[-A-Za-z0-9_]+',key)
        samples,rate=sf.read(io.BytesIO(load(key+'.flac')),dtype='float32')
        assert rate==48000 and samples.ndim==2 and samples.shape[1]==2
        file=work/'audio/print'/(key.split('/')[1]+'.wav')
        file.parent.mkdir(parents=True,exist_ok=True)
        if file.exists():
            assert not file.is_symlink()
            saved,hz=sf.read(file,dtype='float32')
            assert hz==rate and (saved==samples).all(),file
        else:
            sf.write(file,samples,rate,subtype='FLOAT')
        if i%10==0:print('Audio',i,'/',len(sources))

html=(base/'Office99-compare.html').read_text(encoding='utf8')
data=json.loads(html.partition('globalThis.O99_COMPARE=')[2].partition(';</script>')[0])
# An audio A/B edition contains two takes. The newer visuals share one take.
blob=base64.b64decode(data['audioTake'] if 'audioTake' in data else data['ab'][1],validate=True)
file=next(row for row in match['files'] if row['name']=='review-current.mp3')
ids=list(match['segments'])
assert [row['id'] for row in data['rosters']]==ids==list(score['cues'])
assert file['sha256']==sha(blob) and file['seconds']==60
assert (match['duration'],match['phrase'],match['preroll'])==(6,5.6,.16)
save(work/file['name'],blob)
record=dict(file={**file,'seconds':int(file['seconds'])},ids=ids,phrase=5.6,preroll=.16,duration=6)
report=out/'audio-current.json'
if report.exists():
    assert not report.is_symlink() and json.loads(report.read_text())==record
else:
    save(report,json.dumps(record,indent=2).encode())
for leaf in ('Office99-theme.mp3','Office99-mix.m4a','Office99-audio.zip'):
    save(dest/leaf,(base/leaf).read_bytes())
print('Ready',len(ids),'chapters,',file['sha256'])
