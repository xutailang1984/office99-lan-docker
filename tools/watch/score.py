"""Original score for Office99. Print cyclic stereo stems and an editable MIDI.
32 bars per shift, 100 BPM, common downbeat. All instruments are sampled.
"""
from pathlib import Path
import sys, os, json, math, hashlib, time
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lineup/sound'))
from studio import (R,silent,tone,raw,edge,paste,room,effect,master,mark,
                    level,rig,sout,analyze,records,db,HighpassFilter,LowpassFilter,
                    HighShelfFilter,Compressor,PeakFilter)
import numpy as np, soundfile as sf
import mido
home=Path(os.environ['WATCH_ROOT'])
dest=home/'work/mix/music'
stems=home/'work/master'
doc=home/'evidence/sound'
for d in (dest,stems,doc): d.mkdir(exist_ok=True,parents=True)
b=.6
rng=np.random.default_rng(1041)
# Chord voicings from the bass upwards. Common change points during crossfades.
D=(38,45,54,57,62,64,69)
A=(37,45,52,57,61,64,71)
Bm=(35,42,50,54,59,62,66)
G=(31,43,50,55,59,62,69)
E=(40,47,52,55,59,62,66)
F=(30,42,52,57,61,64,69)
Em=(40,47,50,55,59,64,67)
A7=(33,45,52,55,57,61,64)
Bs=(35,47,52,54,59,62,66)
chords=[D,A,Bm,G,Em,F,G,A7, D,F,G,A,E,G,A7,A7,
        Bm,F,G,D,Em,Bs,G,A7, G,D,Em,Bm,G,A7,D,A7]
numbers=dict(pizz=45,spicc=48,harp=46,marimba=12,horn=60,flute=73,
             glock=9,bass=43,viola=41,violin=40,cello=42)
perc=dict(kick=36,boom=41,rim=37,ghost=38,snare=38,snare2=40,shake=70,chick=42,
          bells=54,crash=49,swell=55,tri=81,cymbal=51)
early=dict(violin=.066,horn=.042,flute=.047,viola=.058,cello=.042,bass=.043)
pan=dict(violin=-.27,viola=.19,cello=.32,bass=-.03,horn=.13,flute=-.12,
         spicc=-.44,pizz=-.31,marimba=.32,harp=-.24,glock=.44,rim=.24,shake=-.31,chick=.37)
notes=[]
def play(inst,key,beat,hold,weight,spread=None):
    a=tone(inst,key,(len(notes)%3)==0) if inst in numbers else raw(inst)
    sustain=inst in early
    attack=.031 if sustain else .0014
    release=min(.22 if sustain else .073,hold*b*.37)
    if inst in ['harp','glock','marimba']:release=min(.41,hold*b*.42)
    # Keep expressive attack transients. Slightly anticipate bowed entries.
    sample=edge(a[:int(R*(hold*b+release*.7))].copy(),attack,release)
    gain=weight/max(.0001,level(sample))
    at=beat*b-early.get(inst,.003)+rng.uniform(-.007,.007)
    balance=pan.get(inst,0.) if spread is None else spread
    for shift in [-seconds,0.,seconds]:paste(mix,sample,at+shift+tail,gain,balance)
    notes.append((inst,key,beat,hold,weight))
def hit(inst,t,level,d=.63):
    play(inst,perc[inst],t,d,level)
def phrase(inst,k,melody,weight,length=.87):
    for offset,key,beats in melody:play(inst,key,4*k+offset,beats*length,weight*(1.03 if offset%1==0 else .9))
# Two answering, syncopated four-note phrases. Leave breathing room for foley.
call=[
 [(0,66,.7),(.75,69,.24),(1,71,1.2),(2.5,69,.41),(3,66,.85)],
 [(.5,64,1),(1.5,61,.5),(2,64,1.65)],
 [(0,62,.5),(.5,66,.84),(1.5,69,.46),(2,71,1.),(3,74,.82)],
 [(.5,71,1.25),(2,69,.75),(3,67,.62)],
 [(0,64,.88),(1,66,.5),(1.5,67,1.2),(3,71,.45)],
 [(0,69,1.6),(2.5,66,.5),(3.25,64,.48)],
 [(0,62,.4),(.5,67,.9),(1.5,71,.5),(2,74,1.35)],
 [(0,73,.8),(1,71,.43),(1.5,69,1.3),(3,64,.55)]]
answer=[
 [(0,74,1.4),(1.5,76,.5),(2,78,.9),(3.25,76,.5)],
 [(0,73,.67),(.75,74,.5),(1.5,73,.37),(2,69,1.6)],
 [(0,71,1.),(1,74,.44),(1.5,78,1.1),(3,79,.75)],
 [(0,76,1.55),(2,73,.8),(3,69,.7)],
 [(0,71,.4),(.5,76,1.1),(2,74,.92),(3,71,.5)],
 [(.5,67,1.6),(2.5,71,.46),(3,74,.55)],
 [(0,73,1.4),(2,71,.72),(3,69,.5)],
 [(.5,64,1.6)]]
def daytime(k,c):
    t=k*4
    # The busy worktable, warm harp and brushed mallets against plucked strings.
    play('cello',c[0]+12,t,.86,.21)
    play('bass',c[0],t,1.55,.23)
    play('pizz',c[1]+12,t+2,.84,.26)
    for j in (2,3,4):
        play('harp',c[j],t+.38+(j-2)*.086,2,.162)
        if k%4!=3:play('pizz',c[j]+12,t+2.70+(j-2)*.04,.47,.112)
    if k<8 or k>=24:
        melody=call[k%8] if k<8 else answer[k%8]
        if k>=24:
            melody=[(off,c[(i+3)%4+3]+12,ln) for i,(off,key,ln) in enumerate(melody)]
        phrase('marimba',k,melody,.53,1.03)
        if k%4 in (0,2):phrase('harp',k,melody,.155,1.28)
    elif k<16:
        phrase('flute',k,answer[k-8],.335,.98)
        for i in range(2):play('marimba',c[4+i],t+1.5+i*2,.66,.205)
    else:
        play('viola',c[2],t,3.87,.165)
        play('violin',c[4],t+.53,2.9,.142)
        for i,j in enumerate((2,4,6,5,3)):
            play('harp',c[j],t+[0,.5,1.5,2.6,3.29][i],1.1,.28)
        if k%2:play('glock',c[4]+24,t+2.5,1.22,.055)
    if k%8 in (0,1,2,4,5):hit('kick',t,.167)
    for i in [1,3]:
        hit('rim',t+i+.04,.067 if i==1 else .096)
        hit('shake',t+i+.52,.047)
    if k%8==7:hit('swell',t+2,.046,1.97)

def returning(k,c):
    t=4*k
    # Cello strokes mimic the clock, then short climbing figures take over.
    for j in (0,1,2,3):
        play('cello',c[0]+12 if j%2==0 else c[1]+12,t+j,.53,.255 if j%2 else .334)
        hit('rim',t+j+.02,.097 if j%2 else .071)
        if j!=3 or k%4!=3:play('spicc',c[3]+(12 if j%2 else 0),t+j+.50,.42,.184)
    play('viola',c[2],t,3.6,.212)
    play('bass',c[0],t,2.8,.235)
    if k%4==2:
        for i in range(4):play('harp',c[3+i]+12,t+i*.5,1.72,.32)
    elif k%4==3:
        play('glock',c[5]+12,t,1.8,.066)
        hit('swell',t+2,.11,2.1)
    else:
        for j in (0,1,2):
            play('marimba',c[4+j],t+[.0,.74,1.51][j],.97,.355-j*.037)
    if k%8>2:
        play('horn',c[3],t,1.42,.25)
        play('horn',c[4],t+2,1.72,.22)
    hit('kick',t,.297)
    hit('ghost',t+1.50,.091)
    hit('boom',t+2.51,.23)

def night(k,c):
    t=k*4
    play('bass',c[0],t,3.82,.42)
    play('cello',c[1],t+.04,2.52,.31)
    for j,key in enumerate([c[2],c[3],c[4]]):
        play('spicc',key,t,.61,.193)
        play('spicc',key,t+1.5,.52,.145)
        if k%4!=3:play('spicc',key,t+2.75,.41,.172)
    for pos in [0.,1.5,3.]:
        hit('boom',t+pos,.22 if pos else .408,1.18)
    if k%8==0:hit('crash',t,.077,2.2)
    if k%8 in (0,1,4,5,6):
        play('horn',c[3],t,1.34,.29)
        play('horn',c[4],t+1.51,.7,.247)
        play('horn',c[5],t+2.75,1.22,.283)
    if k%8 in (2,3,6,7):
        play('violin',c[4]+12,t,1.49,.24)
        play('violin',c[3]+12,t+1.50,2.42,.26)
        play('viola',c[2],t+.05,3.4,.20)
        play('harp',c[5],t+2.55,1.3,.23)
    if 8<=k<16 or k>=24:
        for j in range(4):
            hit('ghost',t+j+.5,.085)
            play('marimba',c[4+j%2],t+.35+j,.75,.21)
    if k%4==3:hit('swell',t+2,.126,2.)
def tension(k,c):
    t=4*k
    for pos,weight in [(0,.46),(1.51,.24),(2,.37),(3.25,.235)]:
        hit('kick',t+pos,weight)
    hit('boom',t+.5,.29)
    for pos in [1.,3.]:hit('snare2',t+pos,.28)
    for j in range(8):
        hit('chick' if j%2 else 'shake',t+j*.5,.067 if j%2 else .105,.38)
    if k%2:hit('ghost',t+2.69,.145)
    if k%4==3:
        hit('snare',t+3.5,.225)
        hit('rim',t+3.75,.125)
        hit('swell',t+1.9,.108,2.)
def midi(name):
    m=mido.MidiFile(ticks_per_beat=480)
    m.tracks.append(mido.MidiTrack([mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(100))]))
    for ch,ins in enumerate(sorted({i[0] for i in notes})):
        track=mido.MidiTrack()
        track.name=ins
        channel=9 if ins in perc else list(numbers.keys()).index(ins)+(1 if list(numbers.keys()).index(ins)>=9 else 0)
        if ins in numbers:track.append(mido.Message('program_change',channel=channel,program=numbers[ins]))
        events=[]
        for inst,n,t,d,v in notes:
            if inst!=ins:continue
            tick=round(t*480)
            events.extend([(tick,n,min(123,round(v**.52*152))),(tick+min(146 if inst in perc else 2000,round(480*d)),n,0)])
        current=0
        for tick,n,v in sorted(events):
            track.append(mido.Message('note_on' if v else 'note_off',channel=channel,note=n,velocity=v,time=tick-current))
            current=tick
        m.tracks.append(track)
    m.save(str(stems/(name+'.mid')))
results={}
for name,recipe,count in [('day',daytime,32),('return',returning,32),('night',night,32),('rush',tension,8)]:
    mark('score',name,count,'bars')
    tail=4.8
    seconds=count*4*b
    notes=[]
    mix=silent(seconds+tail*2)
    for k in range(count):recipe(k,chords[k])
    midi(name)
    room(mix,.206 if name=='day' else .249,.51 if name=='day' else .64)
    mix=effect(mix,HighpassFilter(41),PeakFilter(310,-1.18,.94),HighShelfFilter(4300,-3.8,.78),
               LowpassFilter(12700),Compressor(-6,1.72,22,153))
    out=master(mix[round(tail*R):round((tail+seconds)*R)],-18.8 if name!='rush' else -20.4,-2.8)
    # Remove discontinuities on the sample loop without a gap in the beat.
    edge(out,.0014,.0014)
    stats=analyze(out)
    assert stats['monoPowerRatioDb']>-4 and stats['truePeak4xDb']<-.65
    sf.write(str(stems/(name+'.flac')),out,R,subtype='PCM_24')
    outpath=dest/(name+'.mp3')
    sout(out,outpath,'160k')
    stats.update(bytes=outpath.stat().st_size,sha=hashlib.sha256(outpath.read_bytes()).hexdigest(),bars=count,notes=len(notes))
    results[name]=stats
    mark(name,stats)
    (doc/'score.json').write_text(json.dumps({'stems':results,'used':sorted(records)},indent=2)+'\n')
