"""Time the original 48 kHz recordings against each new contact rather than stretching the print master."""
from pathlib import Path
import sys,os,csv,math,functools,json
sys.dont_write_bytecode=True
root=Path(os.environ.get('CAMPUS_DIR','.runtime/campus-20261214')).resolve()
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lineup'/'sound'))
os.environ['LINEUP_DEPS']=str(root/'work')
os.environ['LINEUP_OUTPUT']=str(root/'evidence')
(root/'work'/'audio').mkdir(exist_ok=True)
from studio import *
from scipy.ndimage import maximum_filter1d,uniform_filter1d
source=root/'work'/'tracks'
@functools.lru_cache(maxsize=120)
def layer(name):
 p=source/(name+'.flac')
 assert sf.info(str(p)).samplerate==R
 return wavsource(p)
tag=sys.argv[1] if len(sys.argv)>1 else 'crew'
rows=[]
def place(master,name,at,vol=1,speedup=1,pos=0):
 rows.append(dict(at=round(at,4),name=name,gain=round(vol,3),rate=round(speedup,4),position=round(pos,3)))
 paste(master,speed(layer('fx/'+name),speedup),at,vol,pos)

def score105():
 music=silent(105)
 for n in ['lead','brass','chords','bells','pulse','drums']:
  stem=layer('stems/stem-'+n)
  intro={'lead':.32,'chords':1.0,'pulse':.97,'brass':.18,'bells':.95,'drums':.7}[n]
  for i in range(10):
   clip=stem[7*i*R:7*(i+1)*R].copy()
   window=clip[:int(3.5*R)].copy()
   paste(music,edge(window,.009,.091),i*10.5,intro)
   paste(music,edge(clip,.005,.045),i*10.5+3.5,1.0 if n not in ('lead','bells','brass')else .87)
  mark('arranged',n)
 music=effect(music,HighpassFilter(34),PeakFilter(1710,-1.1,1),Compressor(threshold_db=-17,ratio=1.53,attack_ms=28,release_ms=139))
 return master(edge(music,.018,.68),-18.5,-3.6)
if tag=='crew':
 music=score105()
 actions=silent(105)
 for entry in csv.DictReader((source/'solo-cues.csv').open()):
  ts=float(entry['seconds']);i=int(ts/7)
  if entry['actor']=='Chapter':continue
  at=i*10.5+3.5+(ts-7*i-1.4)*1.25
  place(actions,entry['sound'],at,float(entry['gain']),float(entry['speed'])*.974,float(entry['pan']))
 for i,key in enumerate(['page','film','tray','hop','ticket','socket','porcelain','mic','drawer','paddle']):
  place(actions,'cut',10.5*i+.017,.24,.94,.16)
  place(actions,key,10.5*i+1.08,.32,.89,.22)
  place(actions,'swing',10.5*i+3.37,.235,.82,-.13)
else:
 show=json.loads((root/'evidence'/('takes-'+tag+'.json')).read_text())
 seconds=show['frames']/show['fps']
 music=layer('masters/score')[:round(seconds*R)].copy()*db(-1.5)
 actions=silent(seconds)
 for entry in show['sounds']:
  place(actions,entry['name'],entry['at'],entry['volume'],entry['pitch']*.97,entry['pan'])
mark('cues',len(rows))
fx=effect(edge(actions,.012,.33),HighpassFilter(41),HighShelfFilter(4700,-1.4,.67),PeakFilter(3310,-.67,.96),PeakFilter(312,1.0,.9),Compressor(threshold_db=-17.2,ratio=1.61,attack_ms=9,release_ms=104))
pk=maximum_filter1d(np.abs(fx).max(axis=1),int(.042*R))
v=np.exp(-1/(R*.163))
env=signal.lfilter([1-v],[1,-v],pk).astype('f')
duck=uniform_filter1d(np.minimum(4.12,(.37*pk+.63*env)*10.24),int(.018*R))
printBus=fx*db(-.5)+music*db((-3.6-duck)[:,None])
mix=effect(printBus,HighpassFilter(32),HighShelfFilter(8600,-.52,.66),Compressor(threshold_db=-14.1,ratio=1.38,attack_ms=22,release_ms=132))
mix=master(edge(mix,.012,.37),-16.6,-2.65)
info=analyze(mix)
assert info['truePeak4xDb']< -1.45 and len(rows)>0
mark(tag,info)
sf.write(str(root/'work'/'movies'/(tag+'.flac')),mix,R,subtype='PCM_24')
(root/'evidence'/(tag+'-mix.json')).write_text(json.dumps(dict(summary=info,cues=rows),ensure_ascii=False,indent=2)+'\n')
