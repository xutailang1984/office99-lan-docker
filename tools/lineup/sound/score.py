"""Original score  ·  Roof at Nine  ·  40 bars, five 14-second phrases."""
from studio import *
from mido import MidiFile,MidiTrack,Message,MetaMessage
from collections import defaultdict
b=14/32
tracks={k:silent(70)for k in ['lead','brass','chords','pulse','bells','drums']}
parts={'lead':{'violin':-.24,'flute':-.1,'picc':.1},'brass':{'trump':.28,'horn':.2,'brass':.36,'fanfare':.33,'bones':.13},
 'chords':{'viola':.15},'pulse':{'spicc':-.48,'pizz':-.57,'cello':.31,'bass':-.04},'bells':{'harp':-.31,'glock':.47,'marimba':.35}}
offset={'violin':.083,'viola':.068,'trump':.036,'horn':.055,'brass':.023,'bones':.017,'fanfare':.013,'flute':.06,'picc':.031,'cello':.027,'spicc':.036,'harp':.012}
notes=[]
count=defaultdict(int)
def play(ins,m,at,beats,velocity=1,delay=0):
 if m<1:return
 group=next(v for v,o in parts.items()if ins in o)
 alt=(count[ins]%2)>0
 count[ins]+=1
 a=tone(ins,m,alt)
 length=beats*b
 attack={'trump':.017,'violin':.024,'viola':.035,'horn':.024,'flute':.025}.get(ins,.001)
 release=.12 if group in ('brass','lead','chords') else .069
 if group=='bells':release=min(.47,length*.43)
 start=at*b+delay-offset.get(ins,.005)+rng.uniform(-.009,.009)
 piece=edge(a[:round((length+release*.48)*R)].copy(),attack,min(length*.37,release))
 vel=velocity*rng.uniform(.938,1.024)
 gain=db(-24.1)*vel
 paste(tracks[group],piece,start,gain,parts[group][ins]+rng.uniform(-.04,.04))
 notes.append((ins,at,beats,m,vel))
perc={'kick':36,'boom':35,'snare':38,'snare2':40,'ghost':37,'rim':39,'chick':54,'shake':70,'crash':49,'cymbal':51,'bells':84,'tri':81,'swell':57}
def drum(name,at,v=1,pos=0,duration=1,k=1):
 a=rig(raw(name),k,duration,.00045,min(.26,duration*.4))
 paste(tracks['drums'],a,at*b+rng.uniform(-.004,.004),db(-23)*v,pos)
 count[name]+=1
 notes.append(('percussion',at,.12,perc[name],v))
# Concert pitches. The eight-bar theme is passed between desks, ornaments and brass.
chords={
 'F':(29,48,53,57,60,65,69),'C':(36,48,52,55,60,64,67),'D':(38,45,50,53,57,62,65),
 'B':(34,46,50,53,58,62,65),'Am':(33,45,48,52,57,60,64),'A':(33,45,49,52,57,61,64),
 'G':(31,46,50,55,58,62,67),'E':(36,48,52,58,60,64,70),'Eb':(39,46,51,55,58,63,67)
}
changes=[
 ['F','C','D','B','F','G','B','C'],
 ['F','Am','B','C','D','Am','G','C'],
 ['D','B','G','A','D','C','B','A'],
 ['B','C','Am','D','G','Am','B','C'],
 ['D','B','F','C','G','B','C','F']]
tunes=[
 ['0:69:1 1:72:.5 1.5:74:1 2.5:72:.5 3:69:.5 3.5:67:.5',
 '0:67:1.5 1.5:64:.5 2:67:.75 3:72:.5 3.5:76:.5',
 '0:77:1.5 1.5:76:.5 2:74:.5 2.5:72:.5 3:69:.8',
 '0:70:1 1:69:.5 1.5:65:1.3 3:62:.5 3.5:65:.5',
 '0:69:.75 1:72:.5 1.5:77:1 2.5:76:.5 3:72:.8',
 '0:74:.75 1:70:.5 1.5:67:.75 2.5:65:.5 3:67:.85',
 '0:65:1 1:70:.5 1.5:74:1.3 3:72:.5 3.5:70:.5',
 '0:67:.75 1:64:.5 1.5:67:1 3:72:.65'],
 ['0:77:.75 1:76:.5 1.5:72:.6 2.5:69:.5 3:72:.75',
 '0:76:.8 1:72:.4 1.5:69:1 2.5:67:.5 3:69:.9',
 '0:70:.65 1:74:.38 1.5:77:.75 2.5:79:.3 3:77:.7',
 '0:76:1.3 1.5:72:.4 2:67:.38 2.5:69:.36 3:72:.75',
 '0:74:.72 1:77:.42 1.5:81:1.25 3:79:.55 3.5:77:.4',
 '0:76:1 1:72:.33 1.5:69:.9 2.5:72:.42 3:76:.8',
 '0:74:1 1:70:.4 1.5:67:1 3:70:.5 3.5:74:.4',
 '0:76:1 1:79:.4 1.5:76:.96 2.5:72:.5 3:67:.5 3.5:64:.4'],
 ['0:62:.6 1:65:.32 1.5:69:.88 3:74:.8',
 '0:70:.45 .5:69:.4 1:65:.45 1.5:62:.7 2.5:65:.5 3:70:.7',
 '0:67:1.3 1.5:70:.46 2:74:.8 3:70:.88',
 '0:69:.66 1:64:.35 1.5:61:.66 2.5:64:.36 3:69:.8',
 '0:74:.45 .5:72:.41 1:69:.4 1.5:65:.8 2.5:69:.5 3:74:.9',
 '0:76:.95 1:72:.48 1.5:67:1.25 3:72:.75',
 '0:77:.95 1:74:.5 1.5:70:.87 2.5:69:.47 3:65:.75',
 '0:64:1 1:69:.5 1.5:73:1.35 3:76:.65'],
 ['0:77:1.35 1.5:74:.47 2:70:.84 3:74:.72',
 '0:76:.78 1:74:.5 1.5:72:1.65 3.5:67:.44',
 '0:69:1 1:72:.5 1.5:76:1.35 3:72:.9',
 '0:74:1.35 1.5:69:.5 2:65:.87 3:69:.8',
 '0:70:1 1:69:.49 1.5:67:1.2 3:62:.45 3.5:65:.4',
 '0:69:1 1:72:.5 1.5:76:1.1 3:72:.8',
 '0:74:.94 1:77:.45 1.5:82:1.3 3:81:.5 3.5:77:.5',
 '0:79:1 1:76:.5 1.5:72:.9 2.5:67:.47 3:72:.8'],
 ['0:69:1 1:74:.48 1.5:77:1.32 3:76:.45 3.5:74:.45',
 '0:70:1.38 1.5:74:.48 2:77:.93 3:79:.85',
 '0:81:1.35 1.5:79:.45 2:77:.45 2.5:76:.45 3:72:.84',
 '0:76:.88 1:72:.48 1.5:67:.88 2.5:69:.48 3:72:.82',
 '0:74:.9 1:77:.5 1.5:79:1.1 3:77:.83',
 '0:77:1.4 1.5:74:.42 2:70:.69 3:74:.75',
 '0:76:.85 1:74:.45 1.5:72:.75 2.5:67:.4 3:72:.84',
 '0:77:2.8']
]
mark('score',os.getpid(),0,40)
for section in range(5):
 for j,chord in enumerate(changes[section]):
  bar=section*8+j
  down=bar*4
  last=bar==39
  root,*v=chords[chord]
  soft=section==3 and j<5
  play('bass',root,down,2.2 if not last else 3.2,.94)
  play('viola',v[1],down,3.75 if not last else 2.7,.38)
  play('horn',v[2],down,1.34 if bar%2 else 2.87,.33 if soft else .46)
  if bar%2==0 or section in (3,4):play('violin',v[4],down,2.8,.25)
  if last:
   for n in [53,60,69,72]:play('violin',n,down,2.62,.28)
   play('bones',41,down,.92,.5)
  if not last:
   play('bass',root+7,down+2,.93,.62)
   for t,step in [(0,0),(1.5,1),(2.48,0),(3.5,2)]:
    if soft and t in (1.5,2.48):continue
    play('cello',root+[12,19,24][step],down+t,.44,.76 if t==0 else .46)
   for pattern in ([.5,1,1.5,2.5,3,3.49] if section!=3 else [.48,1.5,2.5,3.48]):
    ins='pizz' if section==3 or (section==1 and pattern>1.5) else 'spicc'
    play(ins,v[{.5:2,1:3,1.5:4,2.5:2,3:3}.get(pattern,3)],down+pattern,.405,.43)
   if section in (0,2,4) and (j%2==1 or j==0):
    for t in (0,1.5,3):
     play('brass',v[1],down+t,.51,.52 if t==0 else .39)
     play('bones',root+12,down+t,.47,.53 if t==0 else .37)
   if section==2:
    for ii,q in enumerate([2,3,4,5,3,4,5,4]):
     play('marimba',v[q],down+ii*.5,.4,.39 if ii%2==0 else .25)
  if section==3 or j in (1,5) or last:
   for ii,k in enumerate([0,1,2,3,4,5]):
    play('harp',v[k]+(12 if section==3 or last else 0),down+ii*(.177 if last else .25),1.41,.37 if not last else .54)
  for phrase in tunes[section][j].split():
   off,key,duration=map(float,phrase.split(':'));key=int(key)
   at=down+off
   attack=.87 if off%1==0 else .71
   if section==0:
    play('trump' if duration>=.6 else 'fanfare',key,at,duration,attack*.82)
    play('violin',key,at,duration,attack*.68)
    if off==0:play('glock',key+12,at,1.27,.13)
   if section==1:
    play('picc' if duration<.57 else 'flute',key,at,duration,attack*.98)
    play('marimba',key-12,at,duration+.25,attack*.77)
    if j%2==0 and off==0:play('fanfare',key-12,at,duration,.37)
   if section==2:
    play('brass' if duration<.71 else 'horn',key,at,duration,attack*.83)
    play('spicc',key+12 if key<=69 else key,at,duration,attack*.79)
    if off==0 or off==1.5:play('fanfare',key,at,duration,.41)
   if section==3:
    play('flute',key,at,duration,attack)
    play('harp',key-12,at,duration+.24,attack*.67)
    if off in (0,1.5):play('glock',key+12,at,duration+.49,.13)
   if section==4:
    play('violin',key,at,duration,attack*.82)
    play('trump' if duration>.7 else 'fanfare',key,at,duration,attack*.72)
    play('horn',key-12,at,duration,attack*.71)
    if off==0:play('glock',key+12,at,duration+.42,.13)
  if j==0 or last:
   drum('crash' if section!=3 else 'bells',down,.54 if section!=3 else .34,-.37,3.05)
   drum('boom',down,.94 if not soft else .44,0,1.7)
  if last:continue
  if section in (2,4) and j==6:
   drum('cymbal',down+.03,.34,-.18,1.25)
  if j==7:
   drum('swell',down+1.35,.31,.42,1.72,1.16)
   for idx in range(4):drum('ghost' if idx%2 else 'snare2',down+3+idx*.25,.23+idx*.07,-.08,.32,.91+idx*.04)
  if soft:
   drum('rim',down+.5,.4,.32,.43)
   drum('rim',down+2.5,.28,-.32,.43,1.22)
  else:
   for t in ([0,1.5,2.44,3.5] if section==2 else [0,1.5,2] if bar%2==0 else [0,2.5]):
    drum('kick',down+t,1.17 if t in(0,2) else .76,0,.53,.97)
    if t==0 or (t==2 and section in (2,4)):drum('boom',down+t+.017,.79,.02,.65,.676)
   for t in [1,3]:
    drum('snare' if t==3 else 'snare2',down+t,.71 if t==1 else .84,-.04,.43,.916)
    if section in (1,2,4):drum('rim',down+t+.011,.49,.12,.28,1.26)
   if bar%2==1:drum('ghost',down+2.75,.25,.06,.26,1.12)
  for t in [.5,1.5,2.5,3.5]:
   drum('chick' if t==3.5 else 'shake',down+t,.10 if t==1.5 else .139,.49 if t<2 else -.49,.23,1.17 if t==3.5 else 1.02)
  if bar%4==1:drum('tri',down+2.49,.16,.47,1.29)
 mark('arrangement',bar+1,40,'events',len(notes))
# Archive editable MIDI with enough timing resolution to reopen in a DAW.
midi=MidiFile(ticks_per_beat=960)
cfg=MidiTrack()
cfg.append(MetaMessage('set_tempo',tempo=437500))
cfg.append(MetaMessage('time_signature',numerator=4,denominator=4))
cfg.append(MetaMessage('key_signature',key='F'))
midi.tracks.append(cfg)
for i,(name,preset) in enumerate(dict(violin=48,flute=73,picc=72,trump=56,horn=60,brass=61,fanfare=56,bones=57,viola=41,percussion=0,spicc=48,pizz=45,cello=42,bass=32,harp=46,glock=10,marimba=12).items()):
 tr=MidiTrack()
 tr.append(MetaMessage('track_name',name=name));ch=i%16
 if i>=16:tr.append(MetaMessage('midi_port',port=1))
 if i!=9:tr.append(Message('program_change',program=preset,channel=ch))
 ev=[]
 for n,t,l,key,v in notes:
  if n!=name:continue
  ev.extend([(round(t*960),1,key,int(min(126,v*105+16))),(round((t+l)*960),0,key,0)])
 old=0
 for at,typ,key,v in sorted(ev):
  tr.append(Message('note_on' if typ else 'note_off',note=key,velocity=v,time=at-old,channel=ch))
  old=at
 midi.tracks.append(tr)
midi.save(audio/'Office99.mid')
mix=silent(70)
for n,x in tracks.items():
 gain,cut,amount={'lead':(-.45,112,.48),'brass':(-1.86,87,.43),'chords':(-.8,89,.57),'pulse':(.1,39,.19),'bells':(.2,95,.43),'drums':(2.1,34,.15)}[n]
 y=effect(x,HighpassFilter(cut),PeakFilter(320,-1.15,.78),Compressor(threshold_db=-24,ratio=1.62,attack_ms=23,release_ms=143))
 y=room(y,amount,.68)
 y*=db(gain)
 save('stem-'+n,y)
 mix+=y
 mark('mix',n)
mix=effect(mix,HighpassFilter(30),PeakFilter(1850,-1.1,1),HighShelfFilter(8100,.86),Compressor(threshold_db=-17,ratio=1.53,attack_ms=28,release_ms=139))
for boundary in (14,28,42,56):
 # Brief breath at each cut before the next section, while leaving the pickup alive.
 t=np.linspace(0,1,round(.34*R)); end=boundary*R
 mix[end-len(t):end]*=(1-.32*np.sin(np.pi*t)**2)[:,None]
mix=master(edge(mix,.012,.66),-17.4,-2.7)
q=analyze(mix)
mark('orchestration',q)
save('score',mix)
sout(mix,audio/'score.mp3','192k')
dfile('orchestra.json',dict(name="九点的天台",bars=40,tempo=60/b,parts=count,events=len(notes),takes=sorted(records),mix=q))
