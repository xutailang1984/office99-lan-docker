"""Match whole action phrases by gain only. Measure all decoded outputs again."""
from energy import R, read, lufs, db, signal, sf, np, os, Path, subprocess, json
from hashlib import sha256

work=Path(os.environ['LINEUP_DEPS'])
out=Path(os.environ['LINEUP_OUTPUT'])
deliver=Path(os.environ['LINEUP_DELIVERY'])
names=list(json.loads((out/'sound/foley.json').read_text())['events'][0])
audition=['printer','stapler','mechanic','barista']
before=read(work/'old/masters/spotlight-fx.flac')
after=read(work/'audio/print/spotlight-fx.wav')
assert before.shape==after.shape==(70*R,2) and len(names)==10
section=6*R
def peak(x):
    return db(np.max(abs(signal.resample_poly(x,4,1,axis=0)))**2)
def track(x,j):
    start=round((7*j+1.4)*R)
    part=x[start:start+round(5.6*R)].copy()
    part[:96]*=np.linspace(0,1,96)[:,None]
    part[-1200:]*=np.linspace(1,0,1200)[:,None]
    return np.pad(part,((round(.16*R),round(.24*R)),(0,0)))
def encode(parts,f,options):
    x=np.concatenate(parts,axis=0)
    cmd=['ffmpeg','-v','error','-nostdin','-y','-f','f32le','-ar',str(R),'-ac','2','-i','pipe:0',*options,str(f)]
    subprocess.run(cmd,input=x.astype('<f4').tobytes(),check=True)
    data=subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-f','f32le','-ac','2','-ar',str(R),'pipe:1'])
    y=np.frombuffer(data,dtype='<f4').reshape((-1,2))
    assert -1<=len(y)-len(x)<1024
    delta=abs(len(y)-len(x))
    pk=peak(y)
    assert pk< -1.5
    assert len(y)>=len(x)
    return dict(name=f.name,sha256=sha256(f.read_bytes()).hexdigest(),truePeak4x=round(pk,3),tailFrames=delta,seconds=len(x)/R), [
        lufs(y[k*section:(k+1)*section]) for k in range(len(parts))]
pairs=[]
matches={}
for j,h in enumerate(names):
    parts=[track(x,j) for x in (before,after)]
    gain=[lufs(x) for x in parts]
    target=min([-21.0]+[v-2.9-peak(x) for v,x in zip(gain,parts)])
    pair=[x*10**((target-v)/20.) for v,x in zip(gain,parts)]
    assert all(abs(lufs(x)-target)<.08 for x in pair)
    pairs.append(pair)
    matches[h]=dict(start=j*6,target=round(target,3),offsetDb=[round(target-v,3)for v in gain])
a,b=[encode([p[i] for p in pairs],work/('review-'+label+'.mp3'),['-c:a','libmp3lame','-b:a','256k']) for i,label in enumerate(('previous','current'))]
c=encode([x for h in audition for x in pairs[names.index(h)]],deliver/'Office99-AB.m4a',
         ['-c:a','aac','-b:a','320k','-movflags','+faststart','-metadata','title=天台夜班 · 纸张、订书、机械与瓷杯 · 先旧后新'])
for j,h in enumerate(names):
    matches[h]['mp3']=[round(t[1][j],3)for t in (a,b)]
for j,h in enumerate(audition):
    matches[h]['aac']=[round(t,3)for t in c[1][j*2:j*2+2]]
    matches[h]['aacStart']=12*j
delta=max(abs(m[k][0]-m[k][1])for m in matches.values() for k in ('mp3','aac') if k in m)
print('max decoded loudness mismatch',delta)
assert delta<.2
checks=dict(duration=6,phrase=5.6,preroll=.16,segments=matches,maxDeltaLufs=round(delta,3),files=[t[0] for t in (a,b,c)])
(out/'audio-match.json').write_text(json.dumps(checks,indent=2)+'\n')
old,new=[json.loads((out/('audio-'+n+'.json')).read_text()) for n in ('previous','new')]
check={}
for key in ('clips','web','masters'):
    v,w=old[key],new[key]
    assert v.keys()==w.keys()
    diff={k:round(w[k]['treble']-v[k]['treble'],3) for k in v}
    if key!='masters':
        assert len(diff)==64 and max(diff.values())<0
    check[key]=dict(count=len(diff),lower=sum(d<0 for d in diff.values()),minDb=min(diff.values()),maxDb=max(diff.values()),medianDb=round(float(np.median(list(diff.values()))),3),deltaDb=diff)
print('4 kHz and up / total power',[(k,c['lower'],c['count'],c['medianDb']) for k,c in check.items()])
(out/'audio-criterion.json').write_text(json.dumps(check,indent=2)+'\n')
