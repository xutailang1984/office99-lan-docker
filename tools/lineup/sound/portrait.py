"""35 s portrait comparison. Play one track from the new drill, not both."""
from studio import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
folder=Path(sys.argv[1])
data=json.loads((folder/'take.json').read_text())
fps,frames,chapter=data['fps'],data['frames'],data['chapter']
assert fps==30 and frames==1050 and len(data['sceneKeys'])==10 and R%fps==0
duration=frames/fps
# Keep complete phrases including the closing F. A two-bar cut per actor.
score=read('score')
music=np.concatenate([edge(score[a*R:b*R].copy(),.007,.066) for a,b in ((0,14),(42,49),(56,70))])
assert len(music)==R*duration
sound=silent(duration)
cues=[]
for item in data['sceneKeys']:
 part=silent((chapter+19)/fps)
 start=item['start']
 for e in item['cues']:
  at=(e['frame']-start)/fps
  assert data['release']<=e['frame']-start<chapter
  piece=speed(read(e['name']),e['pitch'])
  balance=np.clip(e['x']*.062,-.4,.4)
  paste(part,piece,at,e['volume'],balance)
  cues.append(dict(id=item['id'],name=e['name'],frame=e['frame'],sample=e['frame']*(R//fps)))
 vol=pyln.Meter(R).integrated_loudness(part)
 # Keep a heavier low end for the press and cabinet, and tame stacked notes.
 offset={'printer':.85,'guardian':.77,'mechanic':.65,'barista':-.22,'archer':-.34,'broadcaster':-.35}.get(item['id'],0)
 amount=min(3.2,max(-4.1,-22.1-vol+offset))
 paste(sound,edge(part,.003,.241),start/fps,db(amount))
 mark(item['id'],len(item['cues']),round(vol,2),round(amount,2))
a=effect(edge(sound,.005,.094),HighpassFilter(33),PeakFilter(2650,-.48,.82),Compressor(threshold_db=-15.4,ratio=1.6,attack_ms=10,release_ms=124))
a=master(a,-20.75,-3.45)
peak_env=maximum_filter1d(np.max(abs(a),axis=1),round(R*.032))
v=np.exp(-1/(R*.166))
env=signal.lfilter([1-v],[1,-v],peak_env)
duck=uniform_filter1d(np.minimum(4.35,(.34*peak_env+.66*env)*10.5),int(.023*R))
music=effect(music,HighShelfFilter(5100,-2.8))*10**((np.float32(-6.2)-duck.astype('f'))[:,None]/20)
mix=effect(music+a,HighpassFilter(32),Compressor(threshold_db=-14,ratio=1.41,attack_ms=21,release_ms=149))
mix=master(edge(mix,.007,.14),-17.8,-3.39)
save('vertical',mix)
stats=dict(mix=analyze(mix),fx=analyze(a),cueCount=len(cues),cues=cues)
assert stats['mix']['truePeak4xDb']< -2 and stats['mix']['lrCorrelation']>.1
(folder/'mix.json').write_text(json.dumps(stats,indent=2)+'\n')
mark('portrait',stats['mix'],len(cues))
