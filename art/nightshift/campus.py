"""Punch-clock plaza, modular files, workstations and the sky-rail campus."""
from forge import *
import random
rng=random.Random(99)
AQUA='28ccb9'; ORANGE='ff7e35'; COBALT='3769c4'; BERRY='ec3961'; CORAL='fa5741'
def clock(z,y,r,normal=1):
    # Flat face around local Z. Set the transform externally for each facade.
    for k,(rr,d,c,m) in enumerate([(1.1,0,INK,METAL),(1.03,.031,GOLD,METAL),(.925,.064,CREAM,GLOW),(.811,.083,JADE,PAINT)]):
        rod((0,y,z-d),(0,y,z-d-.033),rr*r,c,m,32)
    for i in range(12):
        a=tau*i/12
        l=.134 if i%3 else .216
        box((.674*r*sin(a),y+.674*r*cos(a),z-.126),(.044*r,l*r,.019),GOLD if i%3 else HONEY,HOT,.004,rot('Z',-a))
    # Store the two hand pivots in the free UV channel. Animate all four dials
    # in the same surface as the light without spawning extra nodes per clock.
    for i,scale in enumerate([.434,.638]):
        region=start_region()
        depth=z-.157-i*.035
        rod((0,y,depth),(0,y+r*scale,depth),.045*r,CREAM if i else HONEY,GLOW,8,.021*r)
        rod((0,y+r*scale*.71,depth),(0,y+r*scale,depth),.072*r,AQUA if i else CORAL,HOT,6,.005*r)
        finish_region(region,.108+i*.071)
    badge((0,y,z-.218),r*.108,CORAL,PAINT,'Z',12,.031)
def frame(p,size,color):
    box(p,size,INK,METAL,.017)
    x,y,z=p;w,h,d=size
    box((x,y,z-.02),(w-.075,h-.07,d),color,PAINT,.011)
def handle(x,y,z,width=.29):
    for s in SIDES:box((x+s*width*.416,y,z-.028),(.034,.041,.067),BRASS,METAL,.01)
    rod((x-width*.5,y,z-.063),(x+width*.5,y,z-.063),.022,HONEY,METAL,7)
def drawer(x,y,z,w,h,c,row,small=False):
    box((x,y,z),(w,h,.065),c,PAINT,.028)
    box((x,y+.122*h,z-.034),(.357*w,.16*h,.021),INK,METAL,.008)
    box((x,y+.122*h,z-.049),(.309*w,.116*h,.018),CREAM,PAINT,.006)
    box((x-.22*w,y+.122*h,z-.05),(.054,.107*h,.019),[AQUA,ORANGE,CREAM][row%3])
    if small:box((x,y-.093*h,z-.057),(.312*w,.033,.035),BRASS,METAL)
    else:handle(x,y-.103*h,z-.041,.3*w)
def walls():
    group('archive',(-5.6,0,-4))
    joint('Face')
    box((0,1.25,0),(2.994,2.49,.249),INK,PAINT,.046)
    for side in range(2):
        local((0,0,0),'Y',pi*side)
        for i in range(3):
            x=(i-1)*.976
            for j in range(3):
                drawer(x,.446+.762*j,-.137,.94,.719,('225064','29617a','378799')[(i+j*2)%3],i+j,True)
        for s in SIDES:
            box((1.459*s,1.26,-.13),(.067,2.357,.054),STEEL,METAL,.021)
        box((0,2.429,-.102),(2.962,.143,.216),TEAL,METAL,.041)
        box((0,2.436,-.213),(2.81,.026,.016),MINT,GLOW)
        box((0,.112,-.149),(2.932,.12,.066),INDIGO,METAL,.016)
        for s in SIDES:
            for i in range(3):box((s*(1.01+i*.11),.119,-.185),(.063,.089,.016),GOLD if i!=1 else RED,PAINT,.004,rot('Z',-.46))
    local()
    joint('Struts',(0,0,-2.5))
    for s in SIDES:
        box((s*1.311,1.245,0),(.152,2.427,.473),BRASS,METAL,.045)
        box((s*1.306,1.249,0),(.081,2.367,.495),GOLD,METAL,.019)
        for sign in SIDES:
            for h in [.284,1.25,2.216]:
                box((s*1.308,h,sign*.25),(.263,.324,.115),INDIGO,PAINT,.046)
                box((s*1.308,h,sign*.302),(.129,.103,.044),MINT,HOT,.012)
    joint('Fault',(0,0,0))
    for side in range(2):
        local((0,0,0),'Y',pi*side)
        for s in SIDES:
            box((0,1.22,-.207),(3.025,.119,.027),CORAL,GLOW,.009,rot('Z',s*.43))
            box((s*.435,.873,-.266),(.344,.07,.344),PAPER,CLOTH,.021,rot('X',.28))
    local()
    joint('Frame',(4.1,0,0))
    for s in SIDES:
        box((s*1.35,1.25,0),(.296,2.5,.42),COBALT,PAINT,.065,rounds=2)
        for a in SIDES:
            box((s*1.35,1.36,a*.199),(.102,1.92,.068),INK,METAL,.022)
            box((s*1.35,1.39,a*.241),(.04,1.81,.02),MINT,HOT)
        for y in [.18,2.289]:box((s*1.35,y,0),(.294,.289,.446),BRASS,METAL,.045)
    for s in SIDES:
        joint('Left' if s<0 else 'Right',(4.1+s*.60,0,0))
        box((0,1.212,0),(1.19,2.362,.281),TEAL,PAINT,.061,rounds=2)
        for a in SIDES:
            box((0,1.674,.146*a),(1.023,.922,.04),INK,METAL,.015)
            box((0,1.674,.171*a),(.941,.837,.037),'3270a0',GEM,.013)
            for i in range(3):box((.32-i*.233,1.674,.197*a),(.109 if i!=1 else .041,.786,.015),'549ace',PAINT,.005,rot('Z',-.21))
            for h in [.511,1.12,2.269]:box((0,h,.154*a),(1.055,.065,.04),BRASS,METAL,.016)
            for i in range(3):
                for sign in SIDES:
                    box((s*(.33-.308*i),.81+.053*sign,a*.154),(.045,.155,.041),MINT,GLOW,.011,rot('Z',s*sign*.672))
            box((-s*.509,1.004,a*.181),(.086,.33,.093),HONEY,METAL,.027)
def core():
    group('timepiece',(2.28,0,-3.86))
    joint('Lamp')
    box((0,.265,0),(3,.39,3),INK,METAL,.151,rounds=2)
    box((0,.454,0),(2.984,.12,2.984),BRASS,METAL,.046)
    box((0,1.677,0),(2.866,2.392,2.866),JADE,PAINT,.19,rounds=2)
    box((0,2.861,0),(2.989,.271,2.989),INK,METAL,.12,rounds=2)
    box((0,2.992,0),(2.835,.06,2.835),GOLD,METAL,.023)
    lathe((0,3.01,0),[(0,1.31),(.055,1.29),(.151,1.08),(.17,.714),(.252,.52)],[JADE,INK,TEAL,BRASS,INK],METAL,16)
    for s in SIDES:
        for d in SIDES:
            rod((s*1.307,.42,d*1.307),(s*1.307,2.81,d*1.307),.17,INK,METAL,10)
            rod((s*1.395,.618,d*1.395),(s*1.395,2.646,d*1.395),.071,HONEY,HOT,10)
    for n in range(4):
        local((0,0,0),'Y',n*pi/2)
        box((0,1.692,-1.409),(2.4,2.127,.111),TEAL,PAINT,.046)
        for y in [.581,2.759]:box((0,y,-1.464),(2.489,.074,.06),HONEY,HOT,.029)
        for s in SIDES:
            for j in range(4):
                x=s*(1.029-.097*(j%2))
                box((x,.881+j*.129,-1.475),(.113,.045,.06),GOLD,METAL,.009,rot('Z',s*.33))
            for i in range(3):box((s*(.857+.087*i),2.368-i*.105,-1.492),(.141,.061,.022),CREAM,PAINT,.01,rot('Z',s*-.806))
        clock(-1.451,1.73,.808)
        box((0,.72,-1.492),(.892,.144,.107),INK,METAL,.024)
        for j in range(9):
            region=start_region()
            box(((j-4)*.085,.72,-1.552),(.046,.069,.024),MINT,HOT,.009)
            finish_region(region,.282+j*.027)
    local()
    joint('Alert',(0,0,3.86))
    for i in range(4):
        local((0,0,0),'Y',i*pi*.5)
        for h in [.41,2.883]:
            box((0,h,-1.524),(2.921,.106,.075),CORAL,HOT,.018)
            for s in SIDES:
                for k in range(3):
                    box((s*(.84+k*.188),h,-1.568),(.074,.126,.018),CREAM if k==1 else INK,PAINT,0,rot('Z',s*.436))
        box((0,2.639,-1.572),(.79,.215,.104),INDIGO,PAINT,.046)
        for k in range(3):box(((k-1)*.212,2.641,-1.626),(.16,.112,.019),RED if k!=1 else ORANGE,HOT)
    local()
    joint('Crown',(0,3.38,0))
    lathe((0,0,0),[(-.24,.012),(.093,.39),(.236,.396),(.633,.019)],[ORANGE,GOLD,HONEY,PAPER],GLOW,6,None,False)
    arc((0,.157,0),.655,.036,HONEY,GLOW,A=rot('X',.247))
    for s in SIDES:
        for j in range(3):blade((s*.35,.059+j*.105,0),(s*(.862-j*.107),.323+j*.169,0),.109-j*.015,GOLD if j!=1 else CREAM,GLOW)
def stations():
    for i,(kind,c) in enumerate([('storage',AQUA),('supply',CORAL),('recycle','7abe54'),('craft',COBALT),('upgrade',ORANGE)]):
        group('counter',(-6.2+i*2.32,0,.1))
        joint(kind)
        box((0,.149,0),(1.555,.243,.867),INK,METAL,.089)
        box((0,.602,0),(1.62,.855,.951),TEAL,PAINT,.076,rounds=2)
        box((0,1.019,0),(1.648,.149,.991),c,PAINT,.062,rounds=2)
        box((0,1.092,0),(1.536,.056,.887),CREAM,PAINT,.023)
        for s in SIDES:
            for x in SIDES:
                box((x*.769,.601,s*.412),(.119,.722,.144),c,PAINT,.041)
            for j in range(4):box((s*.808,.711-j*.068,.02),(.031,.026,.46),INK)
            for u in SIDES:
                box((.351*u,.585,s*.467),(.636,.603,.047),INK,PAINT,.021)
                box((.351*u,.585,s*.496),(.543,.484,.047),c,PAINT,.021)
                box((.351*u,.653,s*.522),(.219,.063,.038),HONEY,METAL,.018)
            box((0,.253,s*.499),(1.397,.038,.039),MINT,GLOW,.007)
        if kind=='storage':
            for j in range(7):
                x=-.49+.158*j
                h=.238+.066*(j%3)
                box((x,1.111+h/2,.06),(.13,h,.455),[CORAL,GOLD,COBALT,AQUA][j%4],CLOTH,.022)
                for s in SIDES:
                    box((x,1.17,s*.234+.06),(.083,.049,.012),PAPER)
                    badge((x,1.26,s*.233+.06),.023,INK,METAL,'Z',7,.009)
            for s in SIDES:box((s*.61,1.266,.047),(.061,.326,.643),INK,METAL,.022)
        elif kind=='supply':
            box((.359,1.363,.119),(.677,.508,.469),CORAL,PAINT,.102,rounds=2)
            box((.359,1.30,-.079),(.506,.386,.145),INK,METAL,.061)
            for n in range(3):badge((.191+n*.152,1.547,-.122),.039,MINT if n==1 else HONEY,GLOW,'Z',10)
            lathe((.34,1.12,-.254),[(0,.091),(.127,.125),(.146,.116)],[CREAM,PAPER,BRASS],PAINT,14)
            arc((.451,1.193,-.241),.048,.017,BRASS,METAL,A=rot('X',pi/2),n=12)
            for j in range(2):
                box((-.35,1.198+j*.152,.02),(.505,.151,.424),GOLD if j else JADE,PAINT,.036)
                box((-.35,1.198+j*.152,-.201),(.26,.074,.017),PAPER)
        elif kind=='recycle':
            box((0,1.114,.051),(1.21,.113,.62),INK,METAL,.044)
            for s in SIDES:box((s*.549,1.207,.051),(.118,.24,.615),c,PAINT,.034,rot('Z',-.377*s))
            for j in range(3):
                box((-.31+.302*j,1.219+.044*j,.022),(.211,.204,.062),[PAPER,COBALT,HONEY][j],CLOTH,0,rot('Z',.31-.28*j))
                box((-.31+.302*j,1.262+.044*j,.054),(.136,.026,.032),TEAL,PAINT)
            for s in SIDES:
                for j in range(3):box((j*.22-.22,1.191+s*.036,.035),(.122,.033,.032),GOLD,GLOW,.013,rot('Z',s*.57))
        elif kind=='upgrade':
            box((0,1.32,.278),(1.284,.434,.114),INDIGO,METAL,.051)
            # Back display, visible from the four starting pads.
            box((0,1.334,.342),(1.095,.309,.035),TEAL,PAINT,.013)
            for j in range(3):
                x=(j-1)*.307
                for s in SIDES:
                    box((x+s*.055,1.381,.366),(.147,.052,.044),HONEY,HOT,.012,rot('Z',-s*.669))
                box((x,1.293,.362),(.066,.137,.042),MINT,GLOW,.009)
            for j in range(8):badge((-.519+.148*j,1.448,.207),.024,c,GLOW,'Z',8)
            for x in [-.36,.22]:
                rod((x,1.172,.17),(x,1.361,.17),.043,BRASS,METAL,9)
                arc((x,1.375,.17),.089,.033,HONEY,METAL,2.371,7.062,12,rot('X',-pi/2))
            for j in range(3):box((-.369+j*.313,1.179,-.203),(.242,.107,.21),c if j!=0 else BRASS,PAINT,.029)
        else:
            box((0,1.139,0),(1.208,.044,.668),TEAL,PAINT,.019)
            for j in range(7):box((-.488+j*.16,1.164,0),(.023,.026,.624),MINT)
            for j in range(4):box((0,1.162,-.24+j*.16),(1.141,.026,.023),MINT)
            for j in range(3):
                rod((.3,1.17+j*.037,.06),(.30,1.2+j*.037,.06),.17,BRASS,METAL,9)
def hands():
    group('shift',(-3.49,0,2.1))
    for s in SIDES:
        joint('glove'+('L' if s<0 else 'R'),(s*.23,.467,0))
        lathe((0,0,0),[(-.42,.129,.139,s*.082,.206),(-.263,.127,.129,s*.046,.121),(-.149,.098,.111,s*.029,.071),(-.074,.091,.103,0,.011),(-.017,.078,.078,0,-.015)],[INK,TEAL,JADE,TEAL,INK],CLOTH,16)
        for y,r,c in [(-.196,.126,ORANGE),(-.156,.117,CREAM),(-.107,.111,INK),(-.078,.116,BRASS),(-.058,.107,INK)]:
            lathe((s*.022,y,-y*.512),[(-.017,r,r*1.065),(0,r+.004,r*1.093),(.015,r,r)],c,METAL if c==BRASS else SILK,16)
        oval((0,.029,-.022),(.092,.092,.089),INK,SILK,14,8)
        for j in range(4):
            x=s*(j-1.5)*.037
            y=.087-.01*(j-1)**2
            path([(x,.021,.018),(x,y,.019),(x,y+.014,-.048),(x,y-.015,-.092)],.023,'2c405c',SILK,8)
            box((x,y+.011,-.027),(.031,.021,.047),TEAL if j!=1 else BRASS,PAINT,.009)
        oval((-s*.071,.051,-.041),(.038,.069,.046),STEEL,SILK,9,6,rot('Z',-.427*s))
        box((0,.014,.059),(.12,.081,.041),TEAL,PAINT,.018)
        for a in SIDES:box((a*.021,.016,.084),(.055,.013,.014),MINT,HOT,.004,rot('Z',a*.609))
    # A bright desk stapler with a smiling hinge and a little star sticker.
    joint('Binder',(0,.638,.01))
    box((0,-.057,-.364),(.249,.083,.97),INK,PAINT,.036,rounds=3)
    box((0,-.012,-.362),(.204,.025,.892),BRASS,METAL,.012)
    box((0,-.015,.063),(.222,.239,.204),WINE,PAINT,.068,rounds=3)
    box((0,-.109,.123),(.195,.164,.207),INK,PAINT,.059,rounds=2)
    for s in SIDES:
        rod((s*.094,.058,.053),(s*.151,.058,.053),.082,INK,METAL,16,.078,.012)
        rod((s*.151,.058,.053),(s*.162,.058,.053),.05,BRASS,METAL,14)
        rod((s*.162,.058,.053),(s*.166,.058,.053),.028,MINT,GLOW,14)
    joint('Lid',(0,.748,.11))
    box((0,.028,-.441),(.262,.153,.927),CORAL,PAINT,.068,rounds=4)
    box((0,-.026,-.898),(.231,.206,.113),CORAL,PAINT,.048,rounds=2)
    box((0,.006,-.439),(.269,.021,.801),HONEY,METAL,.009)
    box((0,.091,-.538),(.189,.055,.588),WINE,PAINT,.026,rounds=2)
    box((0,.109,-.554),(.157,.038,.509),INK,SILK,.017,rounds=2)
    for j in range(8):
        box((0,.129,-.378-j*.046),(.137,.013,.018),AQUA if j in [1,2] else STEEL,PAINT,.006)
    box((0,.039,.012),(.146,.082,.029),WINE,PAINT,.013)
    for s in SIDES:oval((s*.034,.053,.029),(.009,.012,.004),HONEY,HOT,8,4)
    path([(-.026,.033,.031),(-.012,.021,.031),(.0,.018,.031),(.012,.021,.031),(.026,.033,.031)],.004,PAPER,GLOW,6)
    for s in SIDES:
        for i in range(3):
            box((s*.131,.047,-.254-i*.041),(.008,.059,.018),INK,PAINT,.003,rot('X',-.45))
    badge((0,.105,-.139),.073,CREAM,PAINT,'Y',20,.005)
    local((0,.114,-.139),'X',pi/2)
    panel([(0,.055),(.016,.015),(.046,0),(.016,-.014),(0,-.055),(-.016,-.014),(-.046,0),(-.016,.015)],0,.005,CORAL)
    local()
walls();core();stations();hands()
def boulevard():
    # The outside skyline is a single, non-interactive draw beyond the tidal boundary.
    group('city',(0,-2,12))
    joint('Skyline')
    for i in range(63):
        a=i*tau/63
        R=161+rng.random()*19
        # Grid-aligned facades avoid noisy diagonals against the skyline.
        local((R*sin(a),-5,R*cos(a)),'Y',round(a/(pi*.5))*pi*.5)
        y=rng.uniform(13,46) if i%7 else 56
        w=rng.uniform(7,16)
        c=rng.choice(['465fa2','456dac','8e8ed2','418bc3','5f98bd'])
        box((0,y*.5,0),(w,y,12),c,CLOTH)
        box((0,y+.1,0),(w+1.2,1.1,13.3),CREAM if i%3 else AQUA)
        if i%4==0:
            box((0,y+1,0),(w*.7,4,8.4),mix(c,ICE,.31))
            box((0,y+3.9,0),(w*.46,2,6),mix(c,INDIGO,.21))
        if i%3!=0:
            box((0,y+.94,0),(w*.74,2.44,9),mix(c,INK),PAINT)
            box((0,y+4,0),(1.1,6,1.1),STEEL,METAL)
            box((0,y+7,0),(1.5,1.5,1.5),CORAL,HOT)
        for j in range(1,int(y/3.17)):
            lit=rng.choice([False,False,True])
            tint=rng.choice([HONEY,AQUA,ICE]) if lit else mix(c,INDIGO)
            box((0,j*3.17,-5.73),(w*.82,1.41,1.47),tint,GLOW if lit else CLOTH)
            if i%4==3:
                box((w*.41,j*3.17,0),(2.6,1.38,10.),mix(c,ICE,.34))
        for s in SIDES:
            box((s*w*.202,.456*y,-6.19),(1.,y*.914,1.15),c)
    local()
    group('grounds',(0,0,6.1))
    joint('Palm')
    path([(0,0,0),(.043,.89,.09),(.212,1.953,.122),(.101,2.72,.018)],.1,'af6842',CLOTH,9,[.291,.18,.159,.129])
    for i in range(4):
        y=.58*i+.39
        rod((.012+i*.046,y,.06),(.022+i*.046,y+.081,.06),.214-i*.014,'874842',CLOTH,8,.205-i*.015)
    for i in range(12):
        a=i*2.39996
        local((.099,2.601,.019),'Y',a)
        h=.397+(i%3)*.27
        l=2.33-.36*(i%4)
        n=8
        v=[]
        for j in range(n):
            t=j/(n-1);w=.38*sin(t*3.10)+.018
            v.extend([(l*t,h*sin(t*2.98)-.323*t*t-.096*abs(k),k*w) for k in [-1,0,1]])
        faces=[(j*3+k,j*3+k+3,j*3+k+4,j*3+k+1) for j in range(n-1) for k in range(2)]
        geom(v,faces,[mix('066c79','9eda64',(j//3)/(n-1)) for j in range(3*n)],CLOTH)
        geom([(x,y-.021,z) for x,y,z in v],[tuple(reversed(f)) for f in faces],'207677',CLOTH)
    local()
    for s in SIDES:oval((s*.21,2.49,.129),(.164,.214,.221),'fe9150',PAINT,9,5)
    joint('Leaves',(3,0,0))
    for i in range(13):
        a=2.40*i
        local((cos(a)*.34,0,sin(a)*.34),'Y',-a)
        blade((-.12,0,0),(.42,(.52+.53*rng.random()),.05),.165,['44ad79','66c875','148379','97da68'][i%4],CLOTH,-.07)
    local()
    for i in range(3):
        oval((.31*i-.34,.73-.19*(i%2),.154),(.118,.165,.116),GOLD if i==1 else CORAL,PAINT,7,4)
# Four different silhouettes share one opaque draw per animated office cart.
def assistant(kind):
    heavy=kind in ['carrier','chief']
    small=kind=='runner'
    width=.54 if heavy else .402
    body='254a68'
    # Delivery wheels, brass hubs, protective bumpers.
    for side in SIDES:
        for d in (SIDES if heavy else [0]):
            z=d*.269
            rod((side*(width-.144),.22,z),(side*(width+.056),.22,z),.213,INK,PAINT,8)
            rod((side*(width+.05),.22,z),(side*(width+.077),.22,z),.136,BRASS,METAL,8)
            rod((side*(width+.077),.22,z),(side*(width+.092),.22,z),.073,AQUA,GLOW,6)
    box((0,.359,0),(width*1.84,.263,1.05 if heavy else .634),body,PAINT,.066)
    if heavy:
        box((0,.53,0),(1.043,.197,1.059),GOLD,METAL,.062)
        box((0,.669,0),(.974,.211,1.034),AQUA,PAINT,.065)
        box((0,.71,.28),(.78,.454,.604),TEAL,PAINT,.086)
        for i in range(3):
            box((0,.938+i*.057,.29-i*.017),(.648,.067,.497),CREAM if i!=1 else BRASS,CLOTH,.017)
        for side in SIDES:
            box((side*.469,.839,.302),(.157,.34,.58),ICE,GLOW,.045)
    h=.963 if heavy else .746
    front=-.211 if heavy else -.035
    lathe((0,h,front),[(-.34,.219),(-.194,width*.904),(.023,width),(.203,width*.898),(.252,width*.63)],[BRASS,AQUA,AQUA,AQUA,CREAM],PAINT,10)
    box((0,h,front-width*.782),(width*1.7,.316,.194),INK,PAINT,.067)
    for s in SIDES:
        eye=front-width*.782-.098
        oval((s*.136,h+.019,eye),(.045,.078,.024),PAPER,HOT,6,4,rot('Z',s*.241))
        badge((s*width,h+.016,front),.143,BRASS,METAL,'X',8,.055*s)
        badge((s*(width+.065),h+.016,front),.086,ICE,HOT,'X',7,.014*s)
    if small:
        lathe((0,h+.187,front),[(-.02,.363),(.076,.447),(.142,.37),(.244,.24),(.283,.015)],[GOLD,AQUA,TEAL,AQUA,GOLD],METAL,10)
        blade((0,h+.405,front+.277),(0,h+.324,front-.316),.116,HONEY,METAL)
        for s in SIDES:box((s*.19,h+.373,front+.036),(.097,.066,.344),CREAM,PAINT,.027,rot('Y',s*.29))
    elif kind=='glider':
        # Paper wings and an offset beret identify the ranged unit from above.
        lathe((0,h+.189,front),[(-.01,.343),(.073,.399),(.205,.278),(.346,.102),(.421,.053)],[GOLD,TEAL,AQUA,ICE,HONEY],PAINT,9)
        oval((0,h+.612,front),(.084,.084,.084),HONEY,HOT,7,4)
        for s in SIDES:
            pts=[(s*.345,h+.058,.03),(s*.673,h+.446,.47),(s*.193,h+.261,.318)]
            stack([pts,[(x,y-.051,z) for x,y,z in pts]],PAPER,SILK,False)
            rod(pts[0],pts[1],.034,GOLD,METAL,6,.012)
            rod(pts[1],pts[2],.032,AQUA,GLOW,6)
    elif kind=='chief':
        lathe((0,h+.182,front),[(-.032,.428),(.041,.506),(.212,.374),(.312,.073)],[AQUA,BRASS,GOLD,HONEY],METAL,9)
        for i in range(5):
            a=i*tau/5.
            rod((.29*cos(a),h+.263,front+.29*sin(a)),(.472*cos(a),h+.508,front+.472*sin(a)),.109,GOLD,METAL,5,.024,smooth=False)
        oval((0,h+.499,front),(.167,.226,.167),ICE,HOT,7,4,smooth=False)
    else:
        box((0,h+.261,front),(.813,.143,.716),TEAL,PAINT,.047)
        box((0,h+.345,front),(.638,.091,.545),AQUA,GLOW,.031)
        for side in SIDES:
            rod((side*.327,h+.315,front-.078),(side*.327,h+.537,front+.041),.053,GOLD,METAL,7)
        rod((-.329,h+.537,front+.041),(.329,h+.537,front+.041),.075,CREAM,PAINT,8)

def league():
    for name,at in [('tower',-6),('core',-1),('inhibitor',4),('runner',7.6),('glider',9.45),('carrier',11.38),('chief',13.47),('ward',15.3)]:
        group('league',(at,0,6))
        joint(name)
        if name in ['runner','glider','carrier','chief']:
            assistant(name)
            continue
        if name=='ward':
            rod((0,0,0),(0,1.436,0),.077,GOLD,METAL,8,.121)
            oval((0,1.467,0),(.34,.296,.345),AQUA,GLOW,8,5)
            arc((0,1.46,0),.377,.036,HONEY,A=rot('X',.673),n=14)
            continue
        wide=1.48 if name=='tower' else 1.75
        lathe((0,0,0),[(.089,wide),(.289,wide*1.124),(.503,wide*1.015),(.613,wide*.875),(.733,wide*.832)],
            [INK,TEAL,BRASS,CREAM,INK],METAL,8,smooth=False)
        high=2.88 if name=='tower' else 1.73 if name=='core' else 1.01
        lathe((0,0,0),[(.682,wide*.716),(.911,wide*.732),(high,wide*.524),(high+.142,wide*.826)],
               [TEAL,COBALT if name=='core' else TEAL,INK,GOLD],METAL,8,smooth=False)
        for j in range(4):
            a=j*pi*.5+pi*.25
            local((0,0,0),'Y',a)
            box((0,(high+.73)*.5,-wide*.527),(.627,high-.24,.554),CREAM,PAINT,.137)
            box((0,(high+.73)*.5,-wide*.721),(.346,high-.383,.222),AQUA,PAINT,.077)
            if name!='inhibitor':blade((0,high-.3,-.816),(0,high+1.07,-1.177),.346,AQUA,METAL)
        local()
        # A clock halo, a crown and four corner brackets distinguish the three
        # objectives in a high camera shot, even with team colours removed.
        if name=='tower':
            lathe((0,high+.148,0),[(0.,1.12),(.096,1.269),(.186,1.186),(.229,1.143)],[INK,BRASS,GOLD,TEAL],METAL,12)
            for k in range(12):
                local((0,0,0),'Y',k*pi/6.)
                box((0,high+.383,-1.028),(.116 if k%3==0 else .066,.047,.229 if k%3==0 else .133),PAPER if k%3==0 else GOLD,HOT)
        elif name=='core':
            for k in range(6):
                local((0,0,0),'Y',k*pi/3.)
                blade((0,high,-1.19),(0,high+1.058,-1.858),.439,BRASS,METAL)
                rod((0,high+.379,-1.324),(0,high+.761,-1.594),.116,GOLD,HOT,6,.043)
        else:
            for k in range(4):
                local((0,0,0),'Y',k*pi*.5+.7854)
                box((0,high+.241,-1.431),(.523,.352,.265),GOLD,METAL,.071)
                box((0,high+.44,-1.427),(.27,.093,.246),AQUA,HOT,.042)
        local()
        r=.529 if name=='tower'  else .931 if name=='core' else .57
        lathe((0,high+.75,0),[(-.63*r,.19*r),(.09*r,r),(.56*r,.75*r),(1.298*r,.015)],[TEAL,AQUA,ICE,CREAM],GLOW,6,None,False)
        for k in range(2):arc((0,high+.836,0),r+.287+k*.06,.048,BRASS if k else AQUA,GLOW if not k else METAL,n=16,A=rot('Z',.454-k*.847))
    group('league',(0,0,11.83))
    joint('Turf')
    for k in range(12):
        a=k*2.4
        local((.29*sin(a),0,.29*cos(a)),'Y',-a)
        blade((0,.011,0),(.48,(.76+.4*rng.random()),0),.26,['298f77','36bc86','76bb5c','10716b'][k%4],CLOTH,-.06)
    local()
    joint('Gate',(0,0,11.97))
    lathe((0,0,0),[(0,.77),(.122,.984),(.192,.921),(.224,.877)],[INK,BRASS,CREAM,TEAL],PAINT,16)
    for j in range(12):
        a=j*tau/12
        local((0,0,0),'Y',a)
        box((0,.22,-.747),(.049 if j%3==0 else .023,.024,.147 if j%3==0 else .085),AQUA,GLOW,.007)
    local()
    for r in [.361,.842]:arc((0,.225,0),r,.012,GOLD,METAL,n=32)
    for s in SIDES:box((s*.115,.224,-.049),(.039,.024,.43),AQUA,GLOW,.01,rot('Y',s*.839))
boulevard();league()

def stadium():
    # Solid cover on the exact footprint of a server wall. The two sides
    # of the modular archive have turquoise spines, tabs and a brass cap.
    group('boulevard',(0,0,19))
    joint('Stack')
    box((0,.966,0),(7.945,1.93,7.945),INDIGO,PAINT,.29)
    box((0,.28,0),(8,.52,8),TEAL,PAINT,.191)
    box((0,1.945,0),(7.947,.294,7.947),BRASS,METAL,.102)
    box((0,2.31,0),(7.951,.528,7.951),CREAM,PAINT,.203)
    box((0,2.541,0),(7.272,.124,7.272),JADE,PAINT,.048)
    box((0,2.617,0),(6.57,.108,6.57),TEAL,PAINT,.036)
    for i in range(4):
        local((0,0,0),'Y',i*pi*.5)
        for x in [-2.681,0,2.681]:
            box((x,1.188,-3.965),(2.46,1.247,.071),JADE,PAINT,.029)
            box((x,1.464,-4.046),(.973,.163,.091),GOLD,METAL,.023)
        box((0,2.72,-2.981),(4.391,.114,.157),HONEY,METAL,.034)
        for j in range(3):
            box((-1.42+j*1.42,2.734,-2.361),(.724,.104,.544),AQUA if j==0 else COBALT,PAINT,.042)
    local()
    for side in SIDES:
        box((side*.614,2.719,0),(.407,.115,2.486),GOLD,METAL,.043,rot('Y',side*.758))
    joint('Parterre',(9,0,0))
    for j in range(4):
        local((j*.76-.89,.012,rng.uniform(-.47,.25)),'Y',rng.uniform(-pi,pi))
        for k in range(4):
            a=k*tau/4
            blade((0,.0,0),(.781*sin(a),rng.uniform(.29,.758),.84*cos(a)),.267,['249e78','51b56f','177e78','9ed966'][k],CLOTH,.09)
        if j%2==0:
            oval((0,.541,0),(.178,.243,.175),BERRY if j else HONEY,PAINT,6,4)
            oval((.198,.448,.204),(.117,.155,.134),ORANGE,PAINT,5,3)
    local()
    joint('Beacon',(-4,0,2))
    lathe((0,0,0),[(0,.82),(.172,.821),(.296,.52),(.482,.462)],[TEAL,BRASS,CREAM,TEAL],METAL,8)
    for i in range(4):
        local((0,0,0),'Y',pi*i*.5)
        blade((0,.43,-.349),(0,1.437,-.679),.196,JADE,METAL)
    local()
    oval((0,1.084,0),(.487,.687,.475),ICE,GLOW,8,5)
    arc((0,1.151,0),.62,.077,GOLD,METAL,n=14,A=rot('Z',-.418))
stadium()
