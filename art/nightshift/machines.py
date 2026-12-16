"""Clockwork colleagues. One pivot-local mesh per gameplay joint.
The movable covers and weak-point objects always belong to the simulation rig.
"""
from forge import *
CORAL='fa5251'; TAM='ed7427'; AQUA='13c5ca'; BONE='ffffe1'; PINK='f33f6e'
def bolt(x,y,z,w=.026,cc=BRASS):
    badge((x,y,z),w,cc,METAL,'Z',6,.021)
def slit(x,y,z,w,h,c):
    box((x,y,z),(w,h,.021),c,PAINT,.01)
def eyes(x,y,z,wide=.13,s=1.):
    for side in SIDES:
        a=rot('Z',side*.354)
        oval((x+side*wide,y,z),(.098*s,.048*s,.021*s),RED,GLOW,10,5,a)
        oval((x+side*wide,y,z-.011*s),(.055*s,.022*s,.021*s),HONEY,HOT,8,4,a)
        box((x+side*wide,y+.077*s,z+.012*s),(.224*s,.038*s,.043*s),INK,METAL,.013,a)
def shoe(s):
    return 'L' if s<0 else 'R'
def gears(p,r,c):
    rod(p,off(p,(0,0,-.052)),r,c,METAL,16)
    for i in range(8):
        a=i*tau/8
        box(off(p,(r*cos(a),r*sin(a),-.02)),(r*.415,r*.312,.068),c,METAL,.009,rot('Z',a))
    badge(off(p,(0,0,-.06)),r*.67,INK,METAL,'Z',12,.016)
    badge(off(p,(0,0,-.085)),r*.34,CREAM,METAL,'Z',6,.017)
def stackpaper(x,y,z,size,n):
    for j in range(n):
        box((x+.02*sin(j*5),y+.051*j,z),(size,.047,size*.79),[CREAM,BONE,'ffc780'][j%3],CLOTH,.009,rot('Y',.21*sin(j*3.8)))
    for i in range(3):box((x-.04,y+.051*(n-1)+.026,z-(.106-i*.061)),(.43*size,.008,.019),WINE if i==0 else STEEL)
def crab(boss):
    group('boss_crab' if boss else 'crab',(-5.2 if boss else -2.5,0,-1.2))
    joint('Torso',(0,.43,0))
    c=CORAL if boss else AQUA
    d=WINE if boss else TEAL
    lathe((0,0,0),[(-.246,.29,.279),(-.189,.431,.362),(-.065,.508,.428),(.076,.537,.435),(.183,.476,.367),(.251,.33,.315)],
          [INK,TEAL,INK,d,c,c],PAINT,20)
    lathe((0,.098,0),[(-.02,.55,.459),(.001,.558,.469),(.035,.54,.466)],[BRASS,GOLD,HONEY],METAL,18)
    box((0,.18,.024),(1.07,.214,.741),c,PAINT,.096,rounds=2)
    box((0,.29,.024),(.985,.063,.695),d,METAL,.029)
    box((0,.308,.028),(.876,.023,.641),BRASS,METAL,.009)
    box((0,.037,-.411),(.57,.157,.088),INK,PAINT,.038)
    for i in range(-3,4):
        box((i*.067,.021,-.466),(.036,.06-abs(i)*.006,.019),CREAM if i%2 else GOLD,PAINT,.008,rot('Z',.12*i))
    for s in SIDES:
        rod((s*.306,.147,-.304),(s*.257,.371,-.405),.064,INK,METAL,10,.052)
        oval((s*.24,.369,-.412),(.147,.128,.112),d,PAINT)
        oval((s*.24,.374,-.442),(.127,.099,.114),INK,GEM)
        oval((s*.223,.376,-.539),(.068,.048,.029),HONEY,HOT,12,6,rot('Z',s*.42))
        box((s*.224,.467,-.481),(.304,.065,.135),c,PAINT,.028,rot('Z',s*.32))
        bolt(s*.32,.50,-.553,.024,GOLD)
        for i in range(3):
            x=s*(.356+i*.056)
            blade((x,.139,.18),(x*1.26,.271+i*.05,.305),.066,GOLD if i==1 else c)
    for s in SIDES:
        for i in range(3):
            z=-.22+.23*i
            joint('Leg'+shoe(s)+str(i),(s*.4,.33,z))
            oz=(i-1)*.106
            oval((s*.082,0,0),(.105,.12,.103),INK,METAL,9,5)
            rod((s*.073,.025,0),(s*.34,.019,oz),.079,STEEL,METAL,8,.046)
            path([(s*.252,.039,oz),(s*.354,.092,oz),(s*.422,-.029,oz),(s*.44,-.221,oz),(s*.367,-.338,oz)],
                 0,[BRASS,c,c,d,INK],PAINT,8,[.032,.084,.085,.047,.006])
            badge((s*.381,.024,oz-.078),.043,BRASS,METAL,'Z',7,.022)
            badge((s*.381,.024,oz-.104),.023,INK,METAL,'Z',6,.011)
        joint('Claw'+shoe(s),(s*.42,.43,-.32))
        rod((0,0,0),(s*.194,.039,-.419),.102,INK,METAL,12,.084)
        oval((s*.142,.04,-.228),(.141,.144,.178),BRASS,METAL,12,6)
        oval((s*.16,.058,-.481),(.215,.185,.217),c,PAINT,16,8,rot('Y',-.15*s))
        path([(s*.122,.046,-.491),(.018*s,.062,-.618),(-s*.028,.07,-.731),(.005*s,.092,-.843),(.086*s,.108,-.906)],0,
             [c,c,TAM,CREAM,BONE],PAINT,10,[.124,.104,.087,.063,.004],.855)
        for t in [0,1]:
            xx=s*(.064-.018*t)
            blade((xx,.064,-.678-.085*t),(xx+.069*s,.077,-.712-.085*t),.031,CREAM)
        for i in range(3):
            box((s*(.094+i*.051),.225,-.494+i*.008),(.029,.022,.121),HONEY,PAINT,.008,rot('Y',-.34*s))
        v=s*.16
        badge((v,.053,-.681),.092,INK,METAL,'Z',12,.031)
        badge((v,.053,-.714),.068,GOLD,METAL,'Z',8,.018)
        badge((v,.053,-.736),.04,d,PAINT,'Z',6,.008)
        joint('Pincer'+shoe(s),(s*.69,.47,-.78))
        path([(s*-.02,.008,-.009),(s*.072,.028,-.158),(s*.045,.069,-.302),(-s*.037,.072,-.381),(-s*.121,.076,-.44)],0,
             [d,c,c,CREAM,BONE],PAINT,10,[.078,.109,.084,.064,.005],.9)
        blade((s*.018,.04,-.237),(-s*.059,.062,-.287),.039,CREAM)
    if not boss:return
    joint('PaperStack',(0,.77,.08))
    stackpaper(0,.019,0,.695,4)
    box((.033,.192,0),(.759,.041,.572),TAM,PAINT,.012,rot('Y',-.102))
    box((-.16,.216,.27),(.272,.024,.099),GOLD,PAINT,.007)
    for s in SIDES:
        box((s*.241,.251,.019),(.047,.05,.527),INK,METAL,.017)
    joint('AuditStamp',(0,1.02,-.05))
    lathe((0,0,0),[(-.136,.285,.247),(-.092,.35,.282),(-.055,.361,.289),(.043,.353,.281),(.077,.269,.235),(.118,.168,.165),(.172,.081),(.366,.054),(.394,.086)],
          [WINE,PINK,GOLD,CORAL,WINE,RED,BRASS,INK,GOLD],PAINT,16)
    oval((0,.443,0),(.209,.109,.177),CORAL,PAINT,16,8)
    for r,y,d in [(.32,-.11,.8),(.275,.061,.85)]:
        lathe((0,y,0),[(0,r,r*d),(.02,r,r*d)],GOLD,METAL,18)
    star((0,.443,-.177),.068,HONEY,HOT)
    badge((0,-.144,0),.223,RED,PAINT,'Y',18,.011)
    # Twin telescopic struts and an illuminated ribbon remain visible as
    # the auditor lifts its stamp. Their extension is driven by the live joint.
    for s in SIDES:
        rod((s*.179,-.129,.124),(s*.179,-.418,.124),.036,BRASS,METAL,8)
        rod((s*.179,-.184,.124),(s*.179,-.228,.124),.041,HONEY,HOT,8)
        rod((s*.179,-.267,.124),(s*.179,-.302,.124),.038,AQUA,HOT,8)
    joint('PowerCoils',(0,.78,.06))
    for s in SIDES:
        for j in range(2):
            x=s*.39;z=-.171+j*.37
            rod((x,.028,z),(x,.484,z),.067,INDIGO,METAL,10)
            for k in range(5):
                y=.10+.071*k
                rod((x,y,z),(x,y+.035,z),.097,GOLD if k%2 else MINT,METAL if k%2 else HOT,10)
            oval((x,.476,z),(.077,.081,.076),MINT,HOT,9,5)
def wheels(w,d):
    for s in SIDES:
        for i in range(2):
            joint('Wheel'+shoe(s)+str(i),(s*w,.2,(2*i-1)*d))
            rod((-s*.137,0,0),(s*.127,0,0),.201,INK,SILK,14,.201,.036)
            rod((s*.099,0,0),(s*.134,0,0),.157,STEEL,METAL,14)
            rod((s*.137,0,0),(s*.149,0,0),.101,GOLD,METAL,8)
            rod((s*.15,0,0),(s*.16,0,0),.055,INK,METAL,6)
def appliance(who,x,cy,c):
    group(who,(x,0,2.2))
    joint('Torso',(0,cy,0))
    for s in SIDES:
        for f in SIDES:
            y=-cy+.225
            rod((s*.42,y+.134,f*.407),(s*.823,y,f*.409),.113,INK,METAL,8)
    if who=='boss_printer':
        box((0,-.083,0),(1.732,1.159,1.33),TEAL,PAINT,.159,rounds=2)
        box((0,.207,0),(1.795,.79,1.41),CREAM,PAINT,.134,rounds=3)
        box((0,-.222,-.62),(1.398,.341,.275),INK,PAINT,.109)
        for i in range(10):box((-.518+i*.113,-.097,-.751),(.073,.085,.051),STEEL,METAL,.016)
        box((0,.255,-.691),(1.093,.328,.15),NIGHT,PAINT,.059)
        eyes(0,.245,-.779,.246,1.64)
        for s in SIDES:
            for i in range(3):box((s*.9,.097+i*.083,.122),(.023,.038,.474),JADE,METAL,.009)
            badge((s*.677,.252,-.724),.061,RED if s>0 else MINT,GLOW,'Z',10)
        joint('PrinterLid',(0,1.73,.12))
        box((0,.031,-.026),(1.886,.159,1.592),AQUA,PAINT,.071,rounds=2)
        box((0,.121,-.026),(1.486,.052,1.075),TEAL,PAINT,.022)
        for i in range(4):
            box((0,.181+i*.123,.044+i*.054),(1.32-i*.18,.066,.551),CREAM,PAINT,.026,rot('X',-.42))
        joint('OutputPaper',(0,.78,-.82))
        box((0,0,-.18),(1.096,.039,.548),PAPER,CLOTH,.011)
        for j in range(3):box((0,.024,-.312+.093*j),(.836,.009,.031),RED if j==0 else INK)
        joint('JamDoor',(0,1.07,.88))
        box((0,0,0),(1.027,.587,.071),TEAL,METAL,.025)
        box((0,.073,.065),(.343,.078,.057),BRASS,METAL,.021)
        wheels(.90,.47)
    elif who=='boss_shredder':
        box((0,0,0),(1.616,1.512,1.397),INDIGO,PAINT,.164,rounds=2)
        box((0,.416,-.013),(1.731,.581,1.478),CORAL,PAINT,.124,rounds=2)
        box((0,.766,0),(1.802,.138,1.49),INK,METAL,.06)
        box((0,.858,-.081),(1.42,.056,.196),BRASS,METAL,.023)
        box((0,.891,-.081),(1.226,.046,.114),NIGHT,PAINT,.013)
        box((0,.375,-.694),(1.402,.327,.208),NIGHT,PAINT,.092)
        eyes(0,.379,-.807,.28,1.73)
        box((0,-.296,-.659),(1.502,.599,.201),NIGHT,PAINT,.076)
        for i in range(-4,5):
            x=i*.157
            panel([(x-.068,-.554),(x,-.403),(x+.066,-.554)],-.774,.083,CREAM,METAL,.012)
        joint('Teeth',(0,.82,-.83))
        for i in range(-4,5):
            x=i*.158
            panel([(x-.077,.221),(x,-.047-.074*(i%2)),(x+.077,.221)],0,.10,GOLD if i%3==0 else BONE,METAL,.009)
        for s in SIDES:
            joint('MotorCover'+shoe(s),(s*.965,1.12,.1))
            box((0,0,0),(.081,.53,.632),CORAL,METAL,.036)
            for j in range(3):box((s*.044,.136-j*.14,0),(.036,.058,.381),INK)
        joint('FeedPaper',(0,2.06,-.08))
        box((0,.192,0),(.96,.71,.054),PAPER,CLOTH,.017)
        for j in range(4):box((-.044,.405-.111*j,-.031),(.682-j*.072,.045,.012),RED if j==0 else INDIGO)
        wheels(.84,.47)
    elif who=='boss_coffee_boiler':
        lathe((0,0,0),[(-.626,.563),(-.534,.744,.61),(-.365,.796,.662),(.313,.81,.648),(.49,.767,.591),(.62,.506,.499)],[INK,BRASS,'993929','d87430',BRASS,INK],METAL,22)
        for y in [-.437,.367]:lathe((0,y,0),[(0,.81,.67),(.077,.814,.675)],GOLD,METAL,20)
        for s in SIDES:
            arc((s*.62,.043,0),.355,.073,BRASS,METAL,A=rot('X',pi/2),n=14)
            oval((s*.32,.17,-.613),(.186,.124,.086),INK,PAINT)
            oval((s*.313,.174,-.692),(.125,.055,.027),HONEY,HOT,10,5,rot('Z',s*.26))
        joint('ValveCover',(0,cy,-.797))
        box((0,0,0),(.454,.451,.075),WINE,METAL,.036)
        gears((0,0,-.056),.158,BRASS)
        joint('WorkArm',(0,cy+.80,-.4))
        lathe((0,0,.361),[(-.238,.374),(-.104,.573),(-.047,.517),(.073,.211),(.209,.14)],[INK,GOLD,RED,BRASS,INK],METAL,18)
        path([(0,0,.272),(0,0,-.22),(0,.19,-.664),(0,.095,-.901)],0,[INK,BRASS,BRASS,GOLD],METAL,14,[.164,.139,.152,.22])
        badge((0,.08,-.916),.177,INK,METAL,'Z',14,.058)
        badge((0,.08,-.976),.117,TAM,HOT,'Z',12,.008)
        for i in range(3):
            oval((.416+.076*i,.242+.175*i,.154),(.106+i*.02,.128,.13),CREAM,SILK,8,5)
        wheels(.832,.4)
    elif who=='boss_stamp_press':
        box((0,-.021,0),(1.589,1.209,1.21),'633178',PAINT,.16,rounds=2)
        box((0,.155,-.493),(1.377,.555,.334),PINK,PAINT,.121)
        box((0,.15,-.664),(1.107,.306,.148),NIGHT,PAINT,.069)
        eyes(0,.158,-.751,.218,1.41)
        for s in SIDES:
            box((s*.657,.236,.293),(.212,1.474,.19),GOLD,METAL,.049)
            joint('ValveCover'+('Left' if s<0 else ''),(s*.933,cy,0))
            box((0,0,0),(.075,.455,.548),WINE,PAINT,.032)
            for j in range(3):box((s*.054,.13-j*.134,0),(.061,.046,.317),GOLD,METAL,.021)
        box((0,.89,.268),(1.516,.192,.291),PINK,METAL,.069)
        for s in SIDES:
            rod((s*.516,.89,.268),(s*.516,.89,-.361),.062,GOLD,METAL,9)
            rod((s*.516,.90,-.361),(s*.516,1.37,-.361),.061,WINE,METAL,9)
        joint('WorkArm',(0,cy+.80,-.4))
        for s in SIDES:
            rod((s*.516,-.206,.039),(s*.516,.432,.039),.037,BRASS,METAL,8)
        box((0,-.245,0),(1.26,.184,1.032),GOLD,METAL,.071)
        box((0,-.357,0),(1.147,.165,.917),WINE,PAINT,.064)
        lathe((0,0,0),[(-.177,.45),(-.064,.386),(.131,.136),(.483,.124),(.598,.319),(.696,.277)],RED,PAINT,16)
        arc((0,.469,0),.142,.048,GOLD,METAL,n=16)
        star((0,-.054,-.394),.136,HONEY,HOT)
        wheels(.832,.4)
crab(True);crab(False)
for i,(name,y,c) in enumerate([('boss_shredder',1.1,RED),('boss_printer',1.03,TEAL),('boss_stamp_press',.92,PINK),('boss_coffee_boiler',.92,TAM)]):
    appliance(name,-5.4+i*3.6,y,c)
for i,who in enumerate(['paper_drone','stamp_bat']):
    group(who,(.06+i*2.39,0,-1.37))
    c=CREAM if i==0 else CORAL
    joint('Torso',(0,.48,0))
    oval((0,0,0),(.197,.159,.37),INK,PAINT,10,6)
    oval((0,.07,-.213),(.167,.113,.179),c,PAINT,10,5)
    oval((0,.086,-.384),(.076,.051,.035),MINT if i==0 else GOLD,HOT,8,5)
    for s in SIDES:
        joint('Wing'+shoe(s),(s*.18,.50,0))
        for j in range(3):
            start=(0,.037-j*.033,-.22+j*.164)
            tip=(s*(.659-.1*j),.19-.06*j,.156+j*.165)
            blade(start,tip,.164-j*.029,[c,c,BRASS][j],PAINT)
    if i:
        joint('Stamp',(0,.29,0))
        rod((0,0,0),(0,-.136,0),.082,BRASS,METAL,8)
        box((0,-.17,0),(.451,.124,.37),c,PAINT,.024)
    else:
        joint('Nozzle',(0,.41,-.35))
        rod((0,0,0),(0,0,-.16),.08,TEAL,METAL,10,.056)
