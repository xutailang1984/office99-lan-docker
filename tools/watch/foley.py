"""Cues for the FPS camera. Print mono layers for stable spatial panning.
The game supplies the existing gain, priority, near/far, cadence and direction.
"""
import json, io, functools, hashlib, re, zipfile, os, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy import signal
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lineup/sound'))
from studio import (R,silent,tone,raw,edge,crop,paste,room,effect,mark,level,rig,speed,
    db,peak,decibels,HighpassFilter,LowpassFilter,HighShelfFilter,Compressor,
    PeakFilter,wavsource,work,repo)
from get_samples import zips
out=Path(os.environ['WATCH_ROOT'])/'work/mix/sfx'
evidence=Path(os.environ['WATCH_ROOT'])/'evidence/sound'
out.mkdir(parents=True,exist_ok=True)
(out/'desk').mkdir(exist_ok=True)
client=repo/'client/audio/sfx'
ref=json.loads((client/'manifest.json').read_text())['cues']
packs={}
items={}
for group,folder in [('r','50-rpg-sound-effects'),('o','202-more-sound-effects'),('m','100-cc0-metal-and-wood-sfx'),('w','og')]:
    src=work/(folder+'.zip')
    assert hashlib.sha256(src.read_bytes()).hexdigest()==zips[folder][1]
    z=packs[group]=zipfile.ZipFile(src)
    for f in z.namelist():
        if Path(f).suffix.lower() not in ['.wav','.ogg']:continue
        tag=Path(f).stem.split('_48kHz')[0].split('_s0')[0].lower()
        items[group+':'+tag]=f
fx=Path(os.getenv('WATCH_FX',repo/'.runtime/portraits-20261213/deliverables/Office99-audio.zip'))
if fx.suffix=='.zip':
    shared=zipfile.ZipFile(fx)
    def lookup(key):return shared.read('fx/'+key+'.flac')
else:
    def lookup(key):return (fx/(key+'.flac')).read_bytes()
@functools.lru_cache(maxsize=222)
def sample(key):
    if key[0]=='@':v=wavsource(client/key[1:])
    elif key.startswith('='):
        n=key[1:].split('-')
        v=tone(n[0],int(n[1])) if len(n)>1 else raw(n[0])
    elif ':' in key:v=wavsource(io.BytesIO(packs[key[0]].read(items[key.lower()])))
    else:v=wavsource(io.BytesIO(lookup(key)))
    v=crop(v,.019,.002)
    return v/max(.0001,level(v))

def voice(*layers,seconds=.62,lowpass=8900,boost=0):
    x=silent(seconds)
    for name,ms,gain,rate,*extra in layers:
        hold=extra[0] if extra else seconds-ms*.001
        offset=extra[1] if len(extra)>1 else 0.
        s=sample(name)
        a=rig(s[round(offset*R):],rate,hold,.0028,min(.096,.29*hold))
        paste(x,a,ms*.001,db(gain))
    # Short transient protection before the material body. No oscillator bed.
    x=effect(x,HighpassFilter(52),PeakFilter(238,1.07,.78),PeakFilter(3280,-1.7,.93),
        HighShelfFilter(4550,-4.6+boost,.71),LowpassFilter(lowpass))
    x*=.24/max(.0001,level(x))
    x=effect(x,Compressor(-15,2.15,7,96))
    x=room(x,.06,.29)
    return edge(x,.0021,.064)
def high(x):
    v=np.mean(x,axis=1).astype(np.float64)
    f=np.fft.rfft(v)
    return float(10*np.log10((np.abs(f[round(5500*len(v)/R):])**2).sum()/max(.00001,(np.abs(f)**2).sum())+1e-12))
def output(x,name,distant=False):
    if distant:
        x=effect(x,HighpassFilter(98),LowpassFilter(2950),HighShelfFilter(2300,-2.8))
        x=room(x,.21,.68)
    x=x.mean(axis=1)
    end=np.flatnonzero(abs(x)>peak(x)*.0018)
    assert len(end)>0,name
    x=x[:min(len(x),end[-1]+700)]
    x[-min(540,len(x)):]*=np.linspace(1,0,min(540,len(x)))
    x=signal.resample_poly(x,2,3).astype(np.float32)
    tp=np.max(np.abs(signal.resample_poly(x,4,1)))
    x*=min((.67 if distant else .84)/tp,.20/max(.000001,level(np.repeat(x[:,None],2,axis=1))))
    assert np.isfinite(x).all() and .01<peak(x)<.96,name
    sf.write(out/name,x,32000,'PCM_16')
    return dict(file=name,bytes=(out/name).stat().st_size,sec=round(len(x)/32000,3),
                peak=round(decibels(peak(x)),2),hf=round(high(np.repeat(signal.resample_poly(x,3,2)[:,None],2,axis=1)),2))
# Instrumental pauses leave speech and incoming enemy swings space.
def choose(k,j):
    alt=j%2
    rate=[1.,.941,1.057,.984][j%4]
    foot='r:footstep0'+str([4,7,3,0][j%4])
    paper='r:bookflip'+str(1+j%3)
    cloth='r:cloth'+str(1+j%3)
    wood='m:wood_hit_0'+str(1+j%3)
    water='w:water spell impact '+str([1,2,4,5][j%4])
    metal='m:metal_sheet_0'+str(1+j%3)
    recipes={
      'step':[(foot,0,0,.89*rate,.22),(cloth,15,-10,1.26,.18),(wood,13,-12,1.28,.11)],
      'step_lawn':[(foot,0,0,.80*rate,.26),(cloth,7,-8,.86,.27),(paper,36,-14,1.68,.16)],
      'step_jetty':[(foot,0,-3,.84*rate,.24),(wood,4,-5,1.12,.18),(water,32,-12,1.41,.30,.04)],
      'land':[(foot,1,-2,.76*rate,.32),('=kick',0,-3,.84,.35),('r:dropleather',29,-7,.86,.31)],
      'swim':[(water,0,0,1.04*rate,.39,.047),('wake',44,-9,.92,.38),('=ghost',6,-13,.61,.18)],
      'reel':[('r:metalclick',0,-3,1.28*rate,.088),('ratchet',7,-6,1.38,.116)],
      'spool':[('rollers',0,-3,1.12*rate,.36),(cloth,18,-5,.71,.28)],
      'sonar':[('=marimba-76',0,-2,1.,.32),('=harp-71',12,-8,1.,.53)],
      'metal_catch':[(metal,2,-6,1.12*rate,.36),('unlock',0,-3,1.,.45),('=harp-74',67,-7,1.)],
      'snag':[('tension',3,-4,.86*rate,.28),(wood,0,-7,.74,.25)],
      'splash':[(water,0,0,.98*rate,.56,.054),('wake',13,-6,1.08,.42),('=kick',33,-13,1.27,.31)],
      'break':[('split',0,0,.87*rate),('crush',42,-8,1.05)],
      'impact':[('paperhit',0,-3,rate,.24),(wood,12,-4,.85,.31)],
      'reload':[('binder',0,0,rate,.35),('latch',205,-2,1.1,.33)],
      'reload_insert':[('r:metallatch',1,-3,.84*rate,.22),('staple',9,-9,.98,.19)],
      'equip':[('r:beltHandle'+str(alt+1),0,-1,rate,.28),(cloth,12,-5,1.25,.25),('latch',55,-12,1.36,.18)],
      'cast':[('sweep1',5,-5,1.04*rate,.34),('rollers',45,-7,1.38,.37),(cloth,0,-8,1.36,.33)],
      'hook':[('ratchet',5,-4,1.04*rate,.25),('=pizz-69',0,-6,1.,.26),('=marimba-74',70,-7,1.,.35)],
      'swing':[('sweep'+str(j%3),0,-1,1.22*rate,.32),(cloth,2,-3,1.26,.31)],
      'dry':[('r:metalclick',1,-4,.73*rate,.14),('r:bookclose',8,-7,1.54,.13)],
      'hit':[('paperhit',0,0,1.24*rate,.165),('=marimba-59',12,-7,1.,.19)],
      'weak':[('stamp',0,-2,1.33,.25),('=marimba-69',14,-4,1.,.26),('=harp-74',77,-8,1.,.28)],
      'kill':[('seal',0,-5,1.05,.34),('=pizz-62',2,-6,1.,.38),('=marimba-69',35,-4,1.,.44),('=harp-74',101,-5,1.,.56)],
      'hurt':[('shoulder',0,-5,.83*rate,.34),('=boom',2,-3,.92,.48),('r:dropleather',12,-4,.76,.28)],
      'phase':[('=marimba-66',0,0,1.,.57),('=harp-69',125,-3,1.,.58),('=marimba-74',310,-1,1.,.72),('=glock-86',317,-15,.96,.7)],
      'repair':[('ratchet',3,-4,.94*rate,.44),('socket',120,-2,1.14,.39),('=harp-66',242,-10,1.,.48)],
      'aid':[(cloth,0,-2,.96*rate,.43),('tear',120,-6,1.26,.28),('=harp-62',190,-7,1.,.58)],
      'collect':[(paper,0,-4,1.06*rate,.28),('=pizz-66',63,-3,1.,.39),('=harp-69',144,-6,1.,.54)],
      'paper_land':[('paperhit',0,-1,.83*rate,.22),(paper,24,-4,1.21*rate,.23),(cloth,67,-8,1.21,.22),('=kick',0,-9,1.33,.2)],
      'wind_claw':[(cloth,0,-2,.82*rate,.21),('snap',24,-7,.84*rate,.18),('shoulder',8,-6,1.3,.18)],
      'wind_roll':[('rollers',0,-5,1.19*rate,.28),('ratchet',41,-4,.83*rate,.21),(metal,180,-13,.76,.17)],
      'wind_coffee':[('porcelain',0,-5,.91*rate,.19),(water,71,-3,.81,.35,.047),('=ghost',24,-7,1.13,.36)],
      'wind_tide':[(water,0,-4,1.34*rate,.29,.041),('wake',42,-6,1.45,.26),('=pizz-57',0,-11,.78,.24)],
      'wind_press':[('cabinet',0,-6,.78*rate,.37),('gear',41,-3,1.03*rate,.29),('=boom',43,-7,1.21,.36)],
      'gate':[('rollers',2,-4,.97*rate,.56),('cabinet',14,-3,1.04,.50),('r:metallatch',384,-6,.92,.33)],
      'alarm':[('=horn-57',3,-5,1.,.54),('=marimba-62',.5,-3,1.,.33),('=pizz-57',254,-4,.93,.41)],
      'clear':[('=harp-62',0,-3,1.,.76),('=pizz-66',95,0,1.,.56),('=marimba-69',200,-3,1.,.68),('=harp-76',352,-4,1.,.83)],
    }
    return recipes[k]

# Original foley bundles for each office prop. Avoid interchangeable pitch-shifts.
stamps={'carbine':('staple','binder','paperhit'),'pistol':('stamp','latch','ticket'),
        'smg':('snap','staple','gear'),'lmg':('ratchet','imprint','rollers'),
        'shotgun':('crush','frame','binder'),'doublebarrel':('stand','crush','cabinet'),
        'rifle':('imprint','gear','snap'),'dmr':('seal','tray','ratchet')}
overlays={'impact_wood':'m:wood_hit_02','impact_barricade':'cabinet',
          'impact_metal':'m:metal_sheet_04','impact_partition':'film','impact_copier':'tray',
          'impact_glass':'porcelain','impact_creature':'shoulder','impact_hard':'o:stationery_03',
          'impact_armor':'frame','impact_weak':'bulb','charge_copier':'station',
          'break_wood':'tear','break_partition':'split','break_copier':'tray','break_glass':'lostcup',
          'break_barricade':'cabinet','break_metal':'m:metal_sheet_02',
          'paper_wave':'page','paper_throw':'ticket','broadcast':'mic','motor_start':'rollers',
          'archive_open':'drawer','archive_rummage':'page','net_close':'unfold','duck':'hop',
          'stamp':'imprint','highfive':'r:cloth2','coffee_share':'porcelain'}
strength={'step':.89,'step_lawn':.94,'step_jetty':.94,'land':.71,'hit':.59,
          'kill':.64,'weak':.67,'hurt':.74,'equip':.47,'reel':.4,'swim':.76,
          'phase':.66,'aid':.51,'repair':.66,'collect':.51,'gate':.68,'alarm':.77,'clear':.69}
baseline={}
def original(k,j,far):
    v=ref[k]
    src=v.get('far' if far else 'near',[]) or v['near']
    old='@'+src[j%len(src)]
    if not far: baseline.setdefault(k,[]).append(round(high(sample(old)),2))
    rate=[1.,.94,1.04][j%3]
    if k in stamps:
        a,b,c=stamps[k]
        soft=k in ['smg','pistol','carbine']
        return [(a,1,-2,.94*rate,.19),(b,35,-7,1.16*rate,.21),
                (c,14,-7,.84,.23),('=kick',5,-3 if soft else -1,.96 if soft else .84,.29),
                (old,4,-8.7 if soft else -6.4,.85,.298),
                ('o:stationery_'+str(1+j%3).zfill(2),21,-11,1.22,.124)]
    if k.startswith('reload_'):
        part=stamps.get(k[7:],['latch','ratchet','drawer'])
        return [(old,0,-5,.99,1.08),(part[1],8,-4,1.21*rate,.26),
                (part[0],225,-6,.85,.32),('r:bookFlip2',95,-9,1.1,.2)]
    return [(old,0,-2,.95*rate,1.16),(overlays[k],12,-4 if k.startswith('impact') else -3,.9*rate,.56)]
profiles=json.loads(re.search('const PROFILES = (.+)',(repo/'client/survival/audio.gd').read_text()).group(1))
winds=['wind_claw','wind_roll','wind_coffee','wind_tide','wind_press','paper_land']
extra=[*winds,'step_lawn','step_jetty','repair','aid','collect','gate','clear','alarm']
kinds=list(dict.fromkeys([*ref,*profiles,*extra]))
cue={}
stats=[]
design={}
for idx,k in enumerate(kinds):
    src=ref.get(k,{})
    data=cue[k]={field:src[field] for field in ['priority','cooldown_ms','pitch_min','pitch_max'] if field in src}
    data.setdefault('priority',50)
    data.setdefault('cooldown_ms',100 if k.startswith('step') else 72 if k.endswith(('hit','weak')) else 60)
    data.setdefault('pitch_min',.981)
    data.setdefault('pitch_max',1.019)
    data['gain']=strength.get(k,.84 if k in stamps else .69 if k.startswith('break') else .62 if k.startswith('impact') else .54)
    if k in winds:
        data.update(priority=63,cooldown_ms=164,gain=.39 if k in ['wind_roll','wind_claw','paper_land'] else .52)
    variants=4 if k.startswith('step') or k=='wind_claw' or k in ['swim','splash'] else 1 if k in ['phase','alarm','clear','collect','sonar','gate'] else 3 if k in stamps else 2
    for bucket,n in [('near',variants),('far',1 if k in stamps or k in winds or src.get('far') or k in ('broadcast','motor_start','stamp','paper_wave','gate') else 0)]:
        data[bucket]=[]
        for j in range(n):
            distant=bucket=='far'
            rel='desk/'+k+'-'+('f' if distant else str(j))+'.wav'
            if k in ref:layers=original(k,j,distant)
            else:layers=choose(k,j)
            seconds=1.28 if k in ['phase','clear'] else .96 if k.startswith('reload') else .44 if k in stamps else .82
            printed=voice(*layers,seconds=seconds,lowpass=8200 if k in stamps else 9850,boost=-1.5 if k in stamps or k.startswith('impact') else .0)
            row=output(printed,rel,distant)
            row.update(cue=k,bucket=bucket)
            stats.append(row)
            data[bucket].append(rel)
            design[rel]=layers
    if (idx+1)%9==0:mark('foley',idx+1,'/',len(kinds),len(stats),'variations')
manifest={'version':2,'voice_limit':24,'cues':cue}
(out/'manifest.json').write_text(json.dumps(manifest,indent=1)+'\n')
attack=[r['hf']for r in stats if r['bucket']=='near' and r['cue'] in stamps]
a0=[v for k in stamps for v in baseline[k]]
assert len(a0)==len(attack)
record=dict(cues=len(cue),variations=len(stats),bytes=sum(v['bytes'] for v in stats),
    maxPeakDb=max(v['peak']for v in stats),decodedSeconds=round(sum(v['sec']for v in stats),2),
    quantileHF=[round(n,2)for n in np.percentile([s['hf']for s in stats],[5,50,95])],
    pairCount=len(attack),oldStartsBand=float(np.median(a0)),newStartsBand=float(np.median(attack)),originalNear=baseline)
(evidence/'foley.json').write_text(json.dumps(dict(**record,files=stats,sources=design),indent=2)+'\n')
mark('READY',record)
