"""Offline 48 kHz stems. Real instrument attacks, room and mix. No runtime synthesizer."""
from pathlib import Path
import numpy as np, os, json, io, zipfile, time, functools, hashlib, subprocess, base64,sys
import soundfile as sf
from scipy import signal
from pedalboard import Pedalboard, Compressor, Reverb, Limiter, PeakFilter, HighpassFilter, LowpassFilter, HighShelfFilter
import pyloudnorm as pyln
from datetime import datetime,timezone
here=Path(__file__).resolve().parent
repo=here.parents[2]
work=Path(os.environ["LINEUP_DEPS"])/'audio'
audio=work/'print'
audio.mkdir(exist_ok=True)
results=Path(os.environ['LINEUP_OUTPUT'])/'sound'
results.mkdir(exist_ok=True)
dest=Path(os.environ.get('LINEUP_DELIVERY',results.parents[1]/'deliverables'))
dest.mkdir(exist_ok=True)
R=48000
rng=np.random.default_rng(9911)
def mark(*args):
 print(datetime.now(timezone.utc).isoformat(timespec="seconds"),*args,flush=True)
def filename(name):
 return audio/(name+'.wav')
def db(d):return 10**(d/20)
def decibels(x):return float(20*np.log10(max(float(x),.00000001)))
def peak(a):return np.max(abs(a))
def silent(seconds):return np.zeros((round(R*seconds),2),'f')
def save(n,a):sf.write(filename(n),a,R,subtype='FLOAT')
def read(n):return sf.read(filename(n),dtype="float32",always_2d=True)[0]
def effect(a,*fx):
 return Pedalboard(list(fx))(a.T.copy(),R).T.copy()
def room(a,amount=.2,space=.61):
 # Deliberately separate the early sound from the room return.
 b=effect(a,HighpassFilter(220),LowpassFilter(10300),Reverb(room_size=space,damping=.56,wet_level=.52,dry_level=0,width=.98))
 a[880:]+=b[:-880]*amount
 return a
def edge(a,start=.003,end=.02):
 for inward,duration in ((True,start),(False,end)):
  n=min(len(a),round(R*duration))
  if n<1:continue
  u=np.linspace(0,.5*np.pi,n,dtype="float32")
  if inward:a[:n]*=np.sin(u[:,None])**2
  else:a[-n:]*=np.cos(u[:,None])**2
 return a
def crop(x,v=.011,lead=.003):
 p=np.where(np.abs(x).max(axis=1)>peak(x)*v)[0]
 assert len(p)
 return x[max(0,p[0]-int(lead*R)):].copy()
def pan(x,s):
 m=x.mean(axis=1,keepdims=True)
 width=1-abs(s)*.84
 return (m+(x-m)*width)*np.array([np.sqrt(1-s),np.sqrt(1+s)],'f')
def paste(dst,x,at,gain=1,balance=0):
 offset=round(at*R);a=max(0,-offset);b=max(0,offset)
 count=min(len(x)-a,len(dst)-b)
 if count<=0:return
 v=x[a:a+count]
 dst[b:b+count]+=(pan(v,balance) if balance else v)*gain
def speed(x,k):
 if k==1:return x
 # A windowed polyphase resampler preserves transients at noninteger pitch ratios.
 from fractions import Fraction
 q=Fraction(1/k).limit_denominator(350)
 return signal.resample_poly(x,q.numerator,q.denominator,axis=0).astype("float32")
def level(x):
 # RMS of loudest 40 ms window, independent of leading silence or long tail.
 n=1920
 if len(x)<n:return float(np.sqrt(np.mean(x*x)))
 return float(np.sqrt((x[:len(x)//n*n]**2).reshape((-1,n,2)).mean(axis=(1,2)).max()))
def rig(x,k=1,duration=1,attack=.0008,release=.04):
 a=speed(x[:int((duration*k+.04)*R)],k)
 return edge(a[:round(duration*R)].copy(),attack,release)
def analyze(x):
 mono=x.mean(axis=1,dtype='float64')
 energy=np.mean(x*x,axis=0)
 tp=max(peak(signal.resample_poly(x[j:j+R*5],4,1,axis=0)) for j in range(0,len(x),5*R))
 return {k:round(float(v),3)for k,v in dict(duration=len(x)/R,samplePeakDb=decibels(peak(x)),truePeak4xDb=decibels(tp),
  lufs=pyln.Meter(R).integrated_loudness(x),lrCorrelation=np.corrcoef(x.T)[0,1],
  monoPowerRatioDb=decibels(np.sqrt(np.mean(mono**2)/energy.mean()))).items()}
def master(a,target=-16,ceiling=-1.8):
 cur=pyln.Meter(R).integrated_loudness(a)
 a=a*db(target-cur)
 if decibels(peak(a))>ceiling:
  # Smooth look-ahead envelope with 4 ms advance and 75 ms recovery.
  from scipy.ndimage import maximum_filter1d,uniform_filter1d
  b=maximum_filter1d(np.max(abs(a),axis=1),int(R*.009))
  g=np.minimum(1,db(ceiling)/np.maximum(b,1e-5))
  g=uniform_filter1d(g,int(R*.004))
  h=signal.lfilter([1-np.exp(-1/(R*.075))],[1,-np.exp(-1/(R*.075))],1-g).astype('f')
  a*=np.minimum(g,1-h)[:,None]
 a*=min(db(ceiling+.15)/peak(a),db(target-pyln.Meter(R).integrated_loudness(a)))
 return a.astype("float32")
def wavsource(f):
 x,r=sf.read(f,dtype="float32",always_2d=True)
 if r!=R:x=signal.resample_poly(x,R,r,axis=0)
 return x if x.shape[1]==2 else np.repeat(x,2,axis=1)
records=set()
@functools.lru_cache(maxsize=175)
def raw(name):
 records.add(name)
 a=crop(wavsource(work/(name+'.wav')),.023)
 return a/max(.00001,level(a))
bank={}
for tag in json.loads((here/'samples.json').read_text())['wav']:
 if '_' not in tag:continue
 ins,n,*var=tag.split('_')
 if var:continue
 key='C C# D D# E F F# G G# A A# B'.split().index(n[:-1])+(int(n[-1])+(1 if ins=="harp" else 2))*12
 bank.setdefault(ins,{})[key]=tag
@functools.lru_cache(maxsize=272)
def tone(ins,mid,alt=False):
 rec=bank[ins]
 note=min(rec,key=lambda x:abs(x-mid))
 file=rec[note]+('_b' if alt and (work/(rec[note]+'_b.wav')).exists() else '')
 a=raw(file)
 k=2**((mid-note)/12)
 return speed(a[:int(R*2.78*k)],k)
def sout(a,fn,bitrate='176k'):
 p=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','pipe:0','-map_metadata','-1','-codec:a','libmp3lame','-b:a',bitrate,'-write_xing','1',str(fn)],input=a.astype('<f').tobytes(),check=True)
 return base64.b64encode(fn.read_bytes()).decode()
def dfile(n,rows):
 (results/n).write_text(json.dumps(rows,ensure_ascii=False,indent=1)+'\n')
