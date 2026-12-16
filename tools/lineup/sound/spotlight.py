"""Solo cut. Anchor a hero to each four-bar phrase. Keep the character at screen center in the mix."""
from studio import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from functools import lru_cache

sheet=json.loads((results/'foley.json').read_text())
cues=sheet['events'][0]
assert len(cues)==10
@lru_cache(70)
def layer(name):
 return read(name)

# Follow the moving prop, not the lane's fixed left/right split.
spatial={
 'printer':[-.12,.14,-.15,.28,-.12,-.13,.22,.24],
 'lecturer':[-.26,.12,-.21,.152,-.17,-.06,.10,.16,.28,.30],
 'archer':[-.27,.2,-.18,.29,-.14,-.33,-.18,-.13,-.14,-.38,.2,.42,.16],
 'courier':[-.39,-.13,.10,.32,.41,.28,.28,-.09,-.39],
 'mechanic':[-.19,-.19,-.14,-.19,.14,.13,.26,.32,.15,-.26],
 'barista':[-.38,-.18,-.26,-.25,-.19,-.1,-.28,-.14,.14,.42],
 'broadcaster':[-.32,-.15,.12,.142,.1,.03,.23,.24],
 'guardian':[-.3,-.21,-.21,-.19,-.11,.11,-.08,-.28,.28,.08,.1],
 'custodian':[-.23,-.11,-.03,.22,.24,.1,.02,-.25,.25],
}
medium={'staple':-.18,'paperhit':.25,'gear':-.21,'tray':-.22,'unfold':-.23}
actions=silent(70)
rows=[]
for i,(id,items) in enumerate(cues.items()):
 base=i*7
 paste(actions,layer('cut'),base+.014,.22,0)
 for j,(t,name,vol,*x) in enumerate(items):
  at=round(base+1.4+t,5)
  pitch=x[0] if x else 1
  pos=medium.get(name,-.18) if id=='stapler' else spatial[id][min(j,len(spatial[id])-1)]
  paste(actions,speed(layer(name),pitch),at,vol,pos)
  rows.append(dict(actor=id,name=name,sec=at,rate=pitch,gain=vol,pan=pos))
 mark(id,len(items),'at',base)
actions=edge(actions,.02,.3)
# The little bookend at each four-bar cut has no combat meaning.
a=effect(actions,HighpassFilter(42),PeakFilter(2900,-.5,.88),Compressor(threshold_db=-17.2,ratio=1.57,attack_ms=8,release_ms=96))
save('spotlight-fx',actions)
peak_env=maximum_filter1d(np.abs(a).max(axis=1),int(.039*R))
v=np.exp(-1/(R*.167))
env=signal.lfilter([1-v],[1,-v],peak_env)
duck=uniform_filter1d(np.minimum(3.55,(.43*peak_env+.57*env)*9.2),int(.021*R))
music=read('score')*(10**((-4.55-duck)/20)).astype('f')[:,None]
mix=effect(a*db(.52)+music,HighpassFilter(31),Compressor(threshold_db=-13.9,ratio=1.4,attack_ms=23,release_ms=135))
mix=master(edge(mix,.006,.261),-16.2,-2.85)
mix*=db(-1.54)
stats=analyze(mix)
assert stats['truePeak4xDb']< -1.65
save('spotlight',mix)
dfile('spotlight.json',dict(mix=stats,events=rows))
mark('solo mix',stats)
