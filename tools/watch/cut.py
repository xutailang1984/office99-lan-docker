"""Mix a frame-accurate print from the original stems, with the game's own foley."""
from pathlib import Path
import os,sys,json,subprocess,math,io,collections
import numpy as np, soundfile as sf
from scipy import signal
home=Path(os.environ['WATCH_ROOT'])
work=home/'work'
repo=Path(__file__).resolve().parents[2]
lib=repo/'art/watch/sound'
sys.path.insert(0,str(repo/'tools/lineup/sound'))
from studio import (db,mark,edge,master,analyze,R,silent)
reel=work/'footage'
evidence=home/'evidence'
deliver=home/'deliverables'
timeline=json.loads((reel/'cue.json').read_text())
n=timeline['frames']
fps=timeline['fps']
T=n/fps
assert n==1728 and fps==30 and timeline['capture'] and R==48000
bank=json.loads((lib/'bank.json').read_bytes())
samples=(lib/'desk.bin').read_bytes()
def stem(k):
    a,s=sf.read(work/'master'/(k+'.flac'),dtype='float32')
    assert s==R
    return a
def lerp(points):return np.interp(np.arange(round(T*R))/R,*zip(*points)).astype('float32')
mark('Sound edit',n,len(timeline['events']))
day=stem('day')[:int(R*T)]
homecoming=stem('return')[:len(day)]
night=stem('night')[:len(day)]
rush=np.tile(stem('rush'),(3,1))
# Change parts on the downbeat at 100 BPM. A final two-bar tag resolves back home.
a=lerp([(0,1),(18.55,1),(19.8,0),(52.55,0),(53.61,1),(56.42,1),(57.5,0)])
b=lerp([(0,0),(18.7,0),(19.6,1),(37.8,1),(38.9,0)])
c=lerp([(0,0),(37.73,0),(38.65,1),(51.9,1),(53.66,0)])
r=lerp([(0,0),(24,0),(25,.27),(27.3,.43),(28.8,0),(37.92,0),(39,.54),(47.4,.62),(48.9,.2),(51,0)])
day[round(52.8*R):]=stem('day')[round(69.6*R):round(74.4*R)]
score=(a[:,None]*day+b[:,None]*homecoming+c[:,None]*night+r[:,None]*rush)*db(-2.4)
effect=silent(T)
duck=np.ones(len(effect),'f')
counter=collections.Counter()
for frame,k,gain,pan in timeline['events']:
    group=bank['cues'][k]['near']
    key=group[counter[k]%len(group)]
    counter[k]+=1
    start,length=bank['files'][key]
    x,s=sf.read(io.BytesIO(samples[start:start+length]),dtype='float32')
    x=signal.resample_poly(x,R,s)
    t=round(frame*R/fps)
    end=min(len(effect),t+len(x))
    ch=(np.pi/4)*(1+pan)
    x=x[:end-t]*db(gain-2.65)
    effect[t:end]+=x[:,None]*np.array([math.cos(ch),math.sin(ch)])
    if gain>=-6.5:
        lo=max(0,t-round(.029*R))
        hi=min(len(effect),t+round(.41*R))
        side=np.interp((np.arange(lo,hi)-t)/R,[-.029,0,.10,.41],[1,.58,.61,1])
        duck[lo:hi]=np.minimum(duck[lo:hi],side)
out=master(edge(score*duck[:,None]+effect,.105,.54),-16.8,-2.65)
info=analyze(out)
assert info['truePeak4xDb']<-1. and info['monoPowerRatioDb']>-4.2
info['events']=dict(counter)
(evidence/'sound/edit.json').write_text(json.dumps(info,indent=2)+'\n')
sf.write(work/'picture.wav',out,R,subtype='PCM_24')
mark('Mix OK',info['duration'],info['lufs'],info['truePeak4xDb'])
dest=deliver/'守到天亮.mp4'
subprocess.run(['ffmpeg','-hide_banner','-nostdin','-y','-loglevel','error','-progress','pipe:1',
 '-framerate',str(fps),'-i',str(reel/'%05d.jpg'),'-i',str(work/'picture.wav'),
 '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,fade=t=in:d=0.26,fade=t=out:st=57.1:d=0.5',
 '-c:v','libx264','-preset','medium','-crf','16','-threads','7','-pix_fmt','yuv420p','-colorspace','bt709',
 '-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-ar','48000',
 '-movflags','+faststart','-metadata','title=办公守夜 · 守到天亮  /  引擎内编排展示',str(dest)],check=True)
mark('Film ready',dest.name,dest.stat().st_size)
