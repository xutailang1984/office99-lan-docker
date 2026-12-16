"""Each sound has a transient, material layers and a separate resonant tail.
Times are anchored to visible action marks in the Office99 story or combat event."""
from studio import *
from collections import defaultdict
sources={}
layers={}
archives={}
for short,name in [('O','202-more-sound-effects'),('M','100-cc0-metal-and-wood-sfx'),('K','50-rpg-sound-effects'),('R','80-cc0-rpg-sfx'),('F','og')]:
 z=zipfile.ZipFile(work/(name+'.zip'))
 archives[name]=z
 for key in z.namelist():
  path=Path(key)
  if path.suffix.lower() in ('.wav','.ogg'):
   base=path.stem.split('_48kHz')[0].split('_s0')[0]
   sources[short+':'+base.lower()]=(name,key)
def expand(code):
 if code[0] in 'skdc' and code[1:].isdigit():return 'O:'+dict(s='stationery',k='kitchen',d='drink',c='camera')[code[0]]+'_'+code[1:].zfill(2)
 if code[0] in 'hwib' and code[1:].isdigit():return 'F:'+dict(h='healing',w='wind',i='ice',b='water')[code[0]]+' spell impact '+code[1:]
 if code.startswith('punch'):return 'F:impact_punch_heavy_00'+code[-1]
 if code.startswith('tap'):return 'F:impact_punch_medium_00'+code[-1]
 return code[:2]+code[2:].lower() if len(code)>2 and code[1]==':' else code
@functools.lru_cache(maxsize=118)
def retrieve(n):
 code=expand(n)
 if code in sources:
  name,key=sources[code];x=wavsource(io.BytesIO(archives[name].read(key)))
  x=crop(x,.027,.002)
  return x/max(.0001,level(x))
 if ':' in n:
  ins,m=n.split(':')
  return tone(ins,int(m))
 return raw(n)
# The dry track is voiced before the room. The short-time spectral balance steers
# a soft shelf so a soft ceramic decay can ring out after a sharp initial tap.
from scipy.ndimage import uniform_filter1d,maximum_filter1d
coloration={}
recipes={
 # center (Hz), presence, shelf (dB), upper band trigger, attack, room send
 'stock':(530,-.9,-2.55,.131,.0032,.91),
 'machine':(434,-1.55,-3.3,.085,.0041,.84),
 'ceramic':(700,-.6,-2.28,.077,.0045,.73),
 'pedal':(258,-1.18,-3.46,.083,.0037,.83),
 'air':(622,-.52,-2.62,.132,.007,.87),
 'tune':(570,-.62,-2.17,.063,.0039,.79),
 'water':(387,-.59,-2.69,.123,.0055,.863),
}
def material(name):
 for key,names in (
 ('stock','page reject tear ticket unfold film paperhit parcel cut'),
 ('ceramic','porcelain beans cup0 cup1 cup2 sip lostcup'),
 ('pedal','pressure rush crush stop stamp shoulder hit seal snap'),
 ('air','swing hop return express step vent tension'),
 ('water','squeegee split wake'),
 ('tune','imprint bulb sweep0 sweep1 sweep2 freeze mic station echo channel unlock twang0 twang1 twang2'),
 ):
  if name in names.split():return key
 return 'machine'
def polish(name,a,trigger):
 # Linked stereo control. Causal crossover avoids pre-ringing. Smooth transitions
 # over 12 ms, with a 34 ms release. Adapt only the bright part of each event.
 def power(a):
  return np.maximum(0,uniform_filter1d(np.mean(a*a,axis=1,dtype='d'),round(.013*R)))
 bright=signal.sosfilt(signal.butter(3,3870,'highpass',output='sos',fs=R),a,axis=0)
 ratio=power(bright)/(power(a)+.0000012)
 strength=np.clip(np.log2(np.maximum(.0001,ratio/trigger))*.42,0,1)
 amount=maximum_filter1d(strength,round(.009*R))
 coef=np.exp(-1/(R*.034))
 slow=signal.lfilter([1-coef],[1,-coef],amount)
 amt=uniform_filter1d(np.maximum(amount,slow),round(.012*R)).astype('f')
 # Crossfade original and high-shelf paths with one envelope for both channels.
 gentle=effect(a,HighShelfFilter(3550,-6.4))
 coloration[name]['strongest']=round(float(amt.max()),3)
 return a+(gentle-a)*amt[:,None]

def design(name,duration,*events,space=.55,send=.285,low=13600,high=43,tilt=0):
 # Arguments per layer are source, start in ms, level, tape speed,
 # placement in stereo and optionally an offset, time limit and filters.
 a=silent(duration)
 kind=material(name)
 hz,presence,shelf,trigger,soft,room_gain=recipes[kind]
 coloration[name]=dict(profile=kind,attackMs=round(soft*1e3,1),shelfDb=shelf+tilt,threshold=trigger)
 rows=[]
 for n,start,vol,f,balance,*rest in events:
  rows.append([n,start,vol,f,balance]+rest)
  off,limit,lo,hi=(rest+[None]*4)[:4]
  x=retrieve(n)
  if f<0:x=x[::-1]
  bright=n.startswith(('s','c','M:metal','M:tools','K:metal','R:lock','R:chain','h','tri'))
  attack=soft*(1.41 if bright else .69)
  piece=rig(x[round((off or 0)*R):],abs(f),min(limit or 1.45,duration-start/1000),attack,.057)
  if not len(piece):raise ValueError(n)
  if f<0:edge(piece,.047,.018)
  if lo:piece=effect(piece,LowpassFilter(lo))
  if hi:piece=effect(piece,HighpassFilter(hi))
  paste(a,piece,start/1000,db(vol-18),balance)
 a=effect(a,HighpassFilter(high),LowpassFilter(low),PeakFilter(hz,1.07,.78),PeakFilter(3260,presence,.927),
          HighShelfFilter(4980,tilt+shelf))
 a=polish(name,a,trigger)
 a=effect(a,Compressor(threshold_db=-20,ratio=2.1,attack_ms=7.4,release_ms=102.))
 a=room(a,send*room_gain,space)
 edge(a,.0027,min(.152,duration*.186))
 # A generous transient budget for knocks, a quieter limit for repeatable cues.
 target={'ceramic':-18.4,'air':-19.7,'tune':-18.7,'stock':-18.1,'machine':-18,'water':-18.8,'pedal':-16.3}[kind]
 if name in ('cut','step','ratchet','beans','mic'):target-=.75
 a*=min(db(target)/level(a),db(-4.65 if kind=='pedal' else -5.38)/peak(a))
 # Balance the three-note phrases without truncating short transients.
 for prefix,goal in (('cup',-20.75),('sweep',-20.95),('twang',-21.1)):
  if name.startswith(prefix):
   f=goal+.29*int(name[-1])-pyln.Meter(R).integrated_loudness(a)
   a*=min(db(f),db(-4.65)/peak(a))
 assert peak(a)>.02 and np.isfinite(a).all(),name
 layers[name]=rows
 bankFX[name]=a
 save(name,a)
bankFX={}
mark('foley',os.getpid(),0,10)
design('page',.51,('K:bookFlip2',0,-2,.76,.06,.014,.32,7100),('s15',31,-3,1.11,-.14,0,.31),('R:book_04',47,-3,.79,.27,0,.368),('K:bookPlace1',68,-2,1.24,.04,0,.244),high=98)
design('seal',.67,('s17',0,0,.89,.046),('M:wood_hit_03',7,-3,.932,-.1),('K:bookPlace2',16,-2,.787,.07),('marimba:60',24,-8,1,.051),('s18',19,-6,1.14,-.09))
design('reject',.81,('K:cloth3',0,-4,1.14,-.4),('w1',0,-4,1.14,.06,.11,.53,4900),('s15',130,-1,.79,.33),('R:book_02',73,-6,.73,.14,.051,.47,5120),('tap4',174,-2,.81,.26))
design('ratchet',.39,('R:lock_02',0,-4,.72,.24,0,.18,5600),('M:metal_hit_03',9,-4,.66,-.07,0,.192),('M:wood_hammer_01',31,-1,1.09,-.1),('R:lock_03',76,-5,.73,.18,0,.173,5700))
design('stamp',1.25,('M:wood_slam_04',0,0,.759,.04),('s18',6,-3,1.17,.1),('punch3',5,1,.84,-.06),('s35',21,-4,.91,.19),('boom',22,-.5,.88,-.04),('s9',47,-6,1.28,-.31),('M:metal_sheet_01',79,-9,.57,.29),('K:bookPlace2',110,-6,.81,.25),('marimba:50',41,-7,1,-.06,0,.47),send=.43,space=.72)
design('imprint',.92,('h9',0,-9,.91,.31),('glock:77',18,-11,1,.06),('marimba:65',0,-2,1,-.04),('harp:72',63,-1,1,-.22),('s14',4,-4,.93,.13))
design('tear',.65,('s32',0,-7,.67,-.18,0,.34,5700),('R:book_02',12,-2,.84,-.2,0,.46),('s10',47,-5,.737,.25,0,.35,6400),('s15',83,-1,1.14,.18,0,.29),('K:bookClose',172,-3,.93,-.08),high=98)
mark('material',1,10,'printer')
design('stand',.54,('M:metal_spring_01',0,-5,.74,-.2,0,.32,5210),('M:tools_04',17,-2,.71,.24,0,.31),('K:bookPlace3',38,-2,.77,-.14),('R:lock_03',87,-5,.83,.14),('k5',129,-4,.96,.07))
design('frame',.43,('c2',0,-1,.79,.03),('M:wood_hit_03',9,-3,1.31,.21),('R:item_gem_02',55,-9,.72,-.26),('s17',18,-3,.78,-.14))
design('film',.79,('s39',0,-3,.68,-.28,0,.34,6140),('s12',104,-5,.81,.24,0,.257,5320),('c1',256,-5,.815,.12,0,.36),('K:bookPlace1',285,-3,1.075,.08),('k23',28,-5,.91,-.134,.051,.437),('s14',51,-2,.94,.06),tilt=-1.34)
design('bulb',1.03,('h6',0,-9,.87,0,.1,.77,5200),('violin:72',0,-4,1,-.19,.1,.44),('glock:77',289,-9,1,.37),('h9',357,-10,.982,.41),('harp:65',24,-3,.99,.07))
for i,n in enumerate([65,69,72]):
 design('sweep'+str(i),.82,('c1',0,-5,.85,-.2),('h4',4,-9,.91+.057*i,.09,.04,.49,5200),('harp:'+str(n),19,-1,1,.33),('marimba:'+str(n),57,-6,1,-.21),('w1',32,-6,1.46,.28,.09,.32),('K:bookFlip3',33,-7,.83,-.08))
design('freeze',.91,('i3',0,-7,.82,-.16,.19,.46),('M:metal_hit_03',11,-7,.83,-.22),('tap2',0,0,.89,0),('harp:77',14,-4,1,.2),('glock:77',60,-10,.84,-.09),send=.38)
mark('material',2,10,'lecturer')
design('tray',.73,('k17',0,-2,.93,.04),('M:metal_open_01',25,-5,.79,-.2),('K:bookPlace1',127,-1,.91,.32),('s17',198,-3,.93,-.04))
design('staple',.41,('s35',0,-2,.914,-.043,0,.249,6940),('K:bookPlace2',13,0,1.11,.14),('M:metal_spring_01',57,-8,.76,.26,0,.179,6000),('s14',54,-5,1.21,.28),('rim',7,-4,1.18,.03,0,.187),send=.14)
design('paperhit',.36,('s19',0,-5,.747,.14,0,.192,6560),('K:bookPlace3',12,-1,.967,-.16),('s17',24,-1,1.1,.12),('tap0',0,-4,.93,0),send=.18)
design('gear',.83,('s39',0,0,.76,-.08),('M:tools_04',66,-4,.97,-.36,0,.42),('M:metal_sheet_04',217,-6,.78,.28),('s17',271,-1,.92,.1),('rim',283,-3,.88,0),('k5',216,-5,1.18,-.15))
design('unfold',.66,('R:book_03',0,-5,.729,-.21),('s10',44,-5,.83,.26),('K:bookFlip1',89,-3,.77,.29),('s15',61,-1,1.21,.07),('K:cloth1',124,-2,.88,0))
mark('material',3,10,'stapler')
design('binder',.46,('k3',0,-2,.93,.02),('R:lock_01',19,-4,.744,.24),('M:metal_spring_02',52,-6,.857,-.3,0,.21,5400),('M:wood_hit_03',16,-1,1.057,-.073),('K:bookPlace1',28,-2,.91,.11))
design('tension',.79,('R:chain_02',0,-7,.645,-.28,0,.4,5600),('K:clothBelt',37,-5,.97,.27),('cello:50',12,-2,.98,.11),('pizz:62',87,-3,1,.26))
design('hop',.69,('K:footstep04',0,-1,.81,-.36),('K:cloth3',27,-4,1.38,-.12),('w4',46,-5,1.45,.32,.1,.39,5500),('pizz:60',53,-2,1,.24))
for i,n in enumerate([62,65,69]):
 design('twang'+str(i),.78,('pizz:'+str(n+12),0,1,1,-.04),('harp:'+str(n),10,0,1,.2),('M:metal_spring_01',14,-9,.71+.085*i,.25,0,.28,5100),('s17',0,-5,1.03,-.29),('tap3',16,-8,.97,.12),send=.31)
design('snap',.63,('R:lock_03',12,-5,.769,.19),('punch2',3,-1,.91,-.19),('M:wood_cracking_03',44,-7,.78,.18,0,.28,4400),('M:wood_hit_03',9,-3,.88,.042),('K:bookPlace2',24,-4,1.12,.072))
mark('material',4,10,'archer')
design('ticket',.51,('s29',0,-5,.79,-.12,0,.33,6130),('K:bookFlip1',11,-3,.935,.27),('s14',8,-1,.889,-.12),('R:book_01',96,-5,1.08,.31),('s17',124,-2,.98,.13))
design('express',.69,('K:cloth4',0,-2,1.19,-.47),('w2',0,0,1.29,.18,.079,.48,5400),('s9',42,-6,1.29,.45),('R:book_04',102,-7,1.03,.436,0,.451,5360),send=.398,tilt=-1.87)
design('return',.75,('s10',0,-4,.872,.3),('w1',0,-3,1.3,-.26,.04,.4,5300),('K:cloth2',246,-2,1.23,-.43),('marimba:65',291,-4,1,-.42))
design('parcel',.68,('s37',0,-4,.772,-.28),('M:wood_close_01',68,-1,.97,.07),('s17',122,-2,1.07,.2),('K:bookPlace2',46,-2,1.14,-.09))
design('rush',.89,('punch0',0,1,.89,0),('M:wood_breaking_01',14,-3,.83,.19,0,.41),('s15',32,-5,.98,-.26),('s38',78,-4,1.14,.3),('kick',12,0,1.07,.05),('R:book_02',121,-6,1.13,.37),('M:wood_slam_04',39,-2,.83,-.09),send=.38)
mark('material',5,10,'courier')
design('socket',.49,('M:tools_04',0,-3,.862,-.13,0,.239),('M:metal_spring_02',18,-7,.67,.21,0,.261,5900),('M:metal_hit_03',51,-2,.766,.03),('kick',19,-3,1.14,0),('k5',24,-2,.91,-.047),('R:lock_02',86,-5,.92,.14))
design('latch',.55,('M:metal_close_01',0,-4,.78,.16),('R:lock_03',22,-4,.77,-.15),('k5',29,-2,1.16,.12),('M:wood_hammer_01',71,-3,.887,-.061))
design('valve',.79,('k19',0,-3,1.012,-.24,0,.287),('M:tools_08',30,-6,.87,.21,0,.283),('h2',99,-9,.786,.32,.07,.356,4980,1300),('s13',84,-3,.96,.063,.13,.27),('k17',10,-2,.948,-.08,.03,.428))
design('pressure',1.07,('M:metal_sheet_03',0,-5,.656,-.21),('boom',0,0,.9,.02),('punch2',11,0,.91,-.14),('w5',14,-3,1.08,.26,.16,.66,6700),('h2',67,-8,.766,.12,.07,.56,6200,861),('M:metal_slam_01',18,-2,.733,-.09),('M:metal_falling_01',181,-7,.69,.32,.04,.58,6580),send=.34)
design('vent',.72,('h2',0,-6,.91,.12,.03,.38,6610,1250),('w3',0,-2,1.28,.26,.05,.45,5650),('K:footstep07',92,-5,.78,.39),('s13',22,-3,1.17,-.22,.13,.39))
mark('material',6,10,'mechanic')
design('porcelain',.72,('k10',0,-1,.887,.16,.049,.31,7310),('k13',25,-5,.83,-.12,0,.285),('k1',6,-3,1.08,-.022,0,.32),('marimba:65',26,-6,1,.04,0,.47),('k4',102,-7,.93,-.13,.04,.42),high=91,send=.22)
design('beans',.38,('M:wood_hit_03',0,-3,1.18,.13,0,.21),('K:bookPlace2',21,-4,1.29,-.14),('marimba:65',16,-3,1,.07),('k13',37,-6,.839,.11,0,.19))
for i,n in enumerate([65,69,72]):
 design('cup'+str(i),.94,('k9',0,-1,.758+i*.089,-.11,.042,.351),('d2',37,-4,.95+i*.096,.18,0,.27),('harp:'+str(n),7,-2,1,.13),('k1',23,-4,1.05+i*.08,-.04,0,.33),('marimba:'+str(n+12),38,-8,1,-.27),('glock:'+str(n+12),67,-12,.998,.21,0,.533,5650),send=.31)
design('sip',.66,('d1',0,-2,1.21,-.11),('k1',68,-6,.77,.17,0,.29),('pizz:65',53,-6,1,.24),('d3',94,-4,1.07,.11))
design('lostcup',.67,('k1',0,-1,1.04,.26),('k15',76,-6,.89,-.14),('marimba:55',62,-1,1,0),('k4',21,-11,.76,.046,0,.42))
mark('material',7,10,'barista')
design('mic',.44,('s3',0,-2,.746,-.12),('R:lock_02',8,-5,.759,.06),('marimba:65',17,-5,1,.14),('s17',14,-4,.97,.063))
design('station',.84,('marimba:65',0,0,1,-.26),('picc:77',8,-9,1,-.11),('marimba:72',104,-1,1,.23),('picc:84',108,-9,1,.29),('pizz:60',15,-4,1,.098))
design('lock',.63,('R:lock_03',0,-3,.764,.11),('R:chain_02',20,-5,.654,-.15),('M:metal_close_01',61,-4,.728,.22),('cello:46',32,-3,1,.1),('k5',59,-3,1.04,-.082))
design('unlock',.96,('K:metalClick',0,-4,.883,-.13),('R:lock_02',13,-5,.87,.22),('R:chain_01',39,-6,.813,-.31),('h1',43,-5,1.09,.34,0,.55,6800),('glock:77',66,-10,1,.122),('harp:72',27,-2,1,-.19),('marimba:65',9,-4,1,.029),send=.37)
design('channel',1.03,('s24',0,-2,1,.04),('horn:60',8,-4,1,-.29,0,.43),('brass:65',92,-5,1,.37),('harp:69',149,-2,1,.19),('h9',114,-8,1.1,-.21,.09,.53,4700))
design('echo',.89,('tap0',0,-2,1.01,.09),('marimba:72',8,0,1,.23),('picc:84',21,-8,1,-.18),('h4',22,-11,.99,.31),('marimba:72',128,-7,1,-.45))
mark('material',8,10,'broadcaster')
design('cabinet',.76,('M:metal_open_01',0,-3,.8,-.19),('k18',24,-3,.712,.26),('K:bookPlace3',117,-3,.85,.16),('M:tools_04',182,-6,.84,-.29),('M:wood_close_01',96,-3,.82,.08))
design('drawer',.53,('M:metal_hit_03',4,-3,.771,.14),('k17',24,-3,1.14,-.11,0,.336),('R:lock_02',56,-4,.807,.13),('tap2',5,-2,.82,-.06),('M:wood_close_01',86,-3,1.119,-.11))
design('shoulder',.7,('punch1',0,0,.826,.14),('M:wood_slam_02',8,-2,.755,-.04),('M:metal_close_01',29,-4,.81,.14),('rim',27,-4,.893,-.03),('M:wood_hammer_01',5,-3,1,.04))
design('rollers',.86,('k24',0,-2,1.22,-.34),('k23',12,-2,1.04,.32),('M:metal_spring_02',67,-8,.67,.06),('s12',167,-5,.75,.17),('K:bookFlip1',189,-6,.834,.34),('k19',101,-4,.967,.034))
design('crush',1.28,('M:metal_slam_01',0,1,.79,-.08),('M:metal_sheet_02',8,-3,.747,.22),('boom',12,1,.88,0),('punch0',4,-1,.9,.07),('k18',36,-4,.91,-.22),('M:tools_04',114,-6,.78,.31,0,.58),('s9',125,-6,1.1,-.43),('k3',286,-9,.82,.36),('M:wood_close_01',59,-3,.71,-.074),send=.46,space=.72)
mark('material',9,10,'guardian')
design('squeegee',.85,('K:cloth3',0,-4,.87,-.27),('b1',12,-2,1.13,.24,.06,.61,6500),('s13',57,-3,1.21,.01,.202,.392),('s18',189,-8,.89,.29))
design('paddle',.58,('k17',0,0,.92,.1),('M:wood_hit_04',38,-3,.823,-.2),('M:metal_spring_01',76,-7,.75,.21),('marimba:62',17,-4,1,.22),('k5',41,-3,.79,.048))
design('stop',.88,('M:wood_breaking_02',0,-6,.68,.11,0,.392,4880),('punch1',5,0,.867,.09),('M:metal_spring_02',22,-8,.67,-.21,0,.23,5700),('R:chain_03',62,-10,.773,.19),('K:bookClose',45,-4,1,.26),('M:wood_hammer_01',12,-2,.83,-.077),('M:metal_slam_01',56,-4,.89,.12))
design('split',1.34,('b2',3,-2,.99,-.58,.07,.77,8100),('w2',0,-4,1.07,.04,.03,.83,4400),('b4',36,-4,.84,.58,.04,.81,7900),('kick',113,-2,.95,0),('K:cloth4',125,-4,.77,.27),('k3',226,-5,.79,.51),send=.46)
design('wake',.77,('b5',0,-3,1.19,.46,.09,.45),('K:cloth2',25,-3,1.07,-.39),('M:wood_hit_03',28,-3,.97,-.01),('d4',83,-4,.93,.146))
design('step',.35,('K:footstep03',0,0,1,.13),('K:cloth1',2,-8,1.46,-.18),send=.16)
design('swing',.47,('K:cloth3',0,-2,1.24,-.24),('w4',0,-4,1.78,.38,.16,.25,4300))
design('hit',.49,('tap2',0,0,.956,.04),('M:wood_hit_03',7,-4,1.09,-.14),('K:bookPlace1',32,-5,.93,.05),('s18',12,-4,1.26,-.015))
design('cut',.83,('s15',0,-4,1.13,-.26),('w1',0,-8,1.56,.12,.02,.34,5100),('R:book_04',29,-3,.88,.44),('pizz:65',41,-2,1,.28),('marimba:72',140,-3,1,-.2))
mark('material',10,10,'custodian',len(bankFX))
# Sequencing is shared by the animation, the stereo reel and the app.
keys={
'printer':['page','seal','reject','stamp','ratchet','imprint'],
'lecturer':['freeze','stand','film','sweep0','frame','bulb'],
'stapler':['gear','tray','unfold','gear','staple','paperhit'],
'archer':['tension','binder','hop','twang0','twang1','snap'],
'courier':['ticket','express','parcel','rush','return','tear'],
'mechanic':['latch','socket','vent','pressure','valve','shoulder'],
'barista':['sip','porcelain','beans','cup0','cup1','cup2'],
'broadcaster':['mic','station','unlock','channel','lock','echo'],
'guardian':['drawer','shoulder','cabinet','crush','rollers','latch'],
'custodian':['wake','squeegee','paddle','split','stop','wake']
}
def sync(bad):
 return {
 'printer':[(.37,'page',.79),(.847,'seal',1),(1.89,'reject',.87),(2.24,'hit',.61),(3.23,'ratchet',.62,.96),(3.66,'ratchet',.65,1.12),(4.24,'stamp',.59 if bad else 1.24)]+([(3.277,'tear',.93)] if bad else [(4.32,'imprint',.65)]),
 'lecturer':[(.38,'stand',.83),(.78,'frame',.71),(1.88,'film',.71),(2.42,'frame',.54),(3.015,'bulb',.39),(3.50,'sweep0',.77),(4.08,'sweep1',.69),(4.66,'sweep2',.71)]+([] if bad else [(4.12,'freeze',.94),(4.73,'freeze',.62,1.15)]),
 'stapler':[(.27,'tray',.91),(.7,'latch',.57),(3.04,'gear',.77),(3.87 if bad else 4.83,'unfold',.91)]+[y for i,v in enumerate([.92,1.75,2.54,3.39]+([] if bad else [3.91,4.43])) for y in [(v,'staple',.8,.92+i*.034),(v+.26,'paperhit',.58,.96+i*.033)]]+([] if bad else [(3.84,'paperhit',.34,1.29),(4.36,'paperhit',.37,1.31),(4.88,'paperhit',.39,1.33)]),
 'archer':[(.44,'hop',.64),(1.025,'binder',.92),(1.35,'tension',.71),(1.705,'snap',.54),(1.927,'hop',.74),(2.285,'twang0',.6),(2.554,'step',.81),(2.96,'tension',.68),(3.33,'twang0',.81),(3.86,'twang1',.84),(4.375,'twang2',.87)]+([]if bad else[(3.574,'snap',.71,1.1),(4.581,'snap',.81,.86)]),
 'courier':[(.46,'ticket',.75),(.666,'express',.89),(1.174,'step',.76),(1.57,'hit',.53 if bad else .9),(2.21,'parcel',.92),(2.965,'express',.77,1.21),(3.413,'rush',.72 if bad else 1.15)]+([(3.595,'lock',.91),(4.41,'tear',.72)]if bad else[(4.136,'return',1.12),(4.659,'ticket',.62,1.39)]),
 'mechanic':[(.585,'socket',.78,.86),(1.097,'socket',.9,1.11),(1.38,'valve',.62),(2.01,'vent',.82)]+([(2.466,'step',.76)]if bad else [(2.389,'latch',.81)])+[(2.997,'valve',.78,.76),(3.596,'pressure',1.18)]+([]if bad else [(3.97,'shoulder',.79),(4.151,'vent',.86),(4.732,'step',.69)]),
 'barista':[(.45,'porcelain',.73),(1.086,'cup0',.8),(1.812,'beans',.69,.91),(1.988,'beans',.72,1.19),(2.473,'sip',.71),(2.984,'paperhit',.4),(3.12,'porcelain',.48),(3.49,'cup0',.93)]+([(3.879,'lostcup',.84)]if bad else[(4.11,'cup1',.99),(4.73,'cup2',1.02)]),
 'broadcaster':[(.221,'mic',.76),(.403,'station',.7),(1.248,'hit',.65),(3.121,'channel',.73)]+([(1.776,'mic',.73),(2.29,'lock',.93)]if bad else[(1.53,'lock',.74),(2.379,'unlock',1.03),(4.149,'hit',.87),(4.383,'echo',.89)]),
 'guardian':[(.27,'cabinet',.78),(.656,'drawer',.64,.92),(1.04,'drawer',.74,1.04),(1.418,'drawer',.79,1.18),(1.988,'swing',.72),(2.523,'shoulder',.92),(3.08,'cabinet',.68),(3.34,'rollers',.69),(3.787,'rollers',.73,1.31),(4.162,'crush',.65 if bad else 1.22)]+([]if bad else[(4.295,'latch',.64)]),
 'custodian':[(.186,'squeegee',.75),(1.013,'squeegee',.61,1.137),(1.87,'paddle',.83)]+([(2.47,'step',.6),(2.836,'step',.57)] if bad else[(2.26,'swing',.68),(2.604,'stop',.97)])+[(3.353,'latch',.71,.94),(3.562,'split',1.09),(4.152,'wake',.89),(4.378,'wake',.65,1.33)]
 }
events=[{k:sorted(x) for k,x in sync(bad).items()} for bad in (False,True)]
mark('sequence',sum(len(s)for part in events for s in part.values()))
sourceList={}
for n in sorted({row[0]for v in layers.values()for row in v}):
 code=expand(n)
 if code in sources:sourceList[n]=list(sources[code])
dfile('foley.json',dict(cues=keys,events=events,layers=layers,coloration=coloration,assets=dict(sorted(sourceList.items())),instrumentFiles=sorted(records)))
# Gapless local MP3 bank with silence margins to isolate compressed sample tails.
index={};strips=[]
cursor=0
for name,x in bankFX.items():
 pad=silent(.072)
 strips.extend([pad,x,pad]);cursor+=len(pad)
 index[name]=[cursor/R,len(x)/R]
 cursor+=len(x)+len(pad)
fx=np.concatenate(strips)
data=sout(fx,audio/'bank.mp3','192k')
score=base64.b64encode((audio/'score.mp3').read_bytes()).decode()
file=repo/'docs/lineup/assets/sound.js'
file.write_text('/* Office99 · Roof at Nine and action sounds · see SOUND.md */\nglobalThis.O99_SOUND='+json.dumps(dict(index=index,events=events,cues=keys,fx=data,score=score),separators=(',',':'))+';\n')
ids=list(keys)
mp=read('score')
actions=silent(70)
for lane in range(5):
 base=lane*14
 paste(actions,bankFX['cut'],base+.025,.47,-.06)
 paste(actions,bankFX['frame'],base+7.761,.43,.08)
 for side in range(2):
  voice=ids[2*lane+side]
  for idx,offset in enumerate([1.5,7.75]):
   for at,name,volume,*tape in events[idx][voice]:
    piece=speed(bankFX[name],tape[0]if tape else 1)
    paste(actions,piece,base+offset+at,volume,-.7 if not side else .7)
# The paired version can sum two simultaneous transients on one side.
actions=master(actions,pyln.Meter(R).integrated_loudness(actions),-2.85)
save('foley',actions)
from scipy.ndimage import maximum_filter1d
# Music ducking looks 14 ms ahead. Release 160 ms, under 3.6 dB gain reduction.
peak_env=maximum_filter1d(np.max(abs(actions),axis=1),int(.035*R))
env=signal.lfilter([1-np.exp(-1/(R*.16))],[1,-np.exp(-1/(R*.16))],peak_env).astype('f')
duck=10**(-np.minimum(3.6,(.31*peak_env+.69*env)*7.8)/20)
score_print=mp*duck[:,None]*db(-4.)
stem=effect(actions,Compressor(threshold_db=-18,ratio=1.72,attack_ms=7,release_ms=120))
mix=effect(score_print+stem*db(-.25),HighpassFilter(30),Compressor(threshold_db=-12,ratio=1.48,attack_ms=27,release_ms=127))
mix=master(edge(mix,.007,.18),-16.3,-2.65)
mix*=db(-1.28)
save('reel',mix)
stats=dict(mix=analyze(mix),action=analyze(stem),score=analyze(score_print),individual=len(bankFX),
           cues=sum(len(v)for e in events for v in e.values()),layers=sum(len(y)for y in layers.values()),bytes=file.stat().st_size)
# Simulate the loss of bass and stereo on a small speaker. This is not a device test.
mono=effect(mix,HighpassFilter(250),LowpassFilter(9600)).mean(axis=1)
sf.write(audio/'small-speaker.wav',mono,R)
stats['simMonoLufs']=pyln.Meter(R).integrated_loudness(mono)
dfile('mix.json',stats)
mark('mix',stats)
