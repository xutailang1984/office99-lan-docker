"""The late shift. The same employee badge recurs in all ten professions.
Blender library assembled in the neutral pivot pose, with one mesh per joint.
"""
from forge import *
art = [
    # uniform, lapel, hair, light, skin, silhouette
    ('stapler','ed9730','9f3629','42304a','ffef98','bd734f','visor'),
    ('courier','17c5be','11617e','e1f6ea','5bffec','d2886b','wind'),
    ('printer','c83b66','631946','422448','ff97c7','f6b890','minister'),
    ('guardian','326bca','183266','a7dcff','83e9ff','ae6142','rook'),
    ('barista','fb7f83','913951','6e3443','ffd895','ffd0a3','flower'),
    ('archer','86bc36','246250','132f3e','beff9a','cd8864','leaf'),
    ('mechanic','ec6928','8e301e','e9c082','ffcb48','995134','welder'),
    ('lecturer','8964f6','392478','e9e5ff','7ef7ff','f5c4b0','eclipse'),
    ('custodian','139a9c','243759','263956','a4ffeb','ceb291','tide'),
    ('broadcaster','c96de7','5d3a98','452356','fbaeff','ae5d49','wave'),
    ('fisherman','237e91','1b4656','372534','84ffde','ebac7f','agent')
]
def fringe(hair,style,accent):
    short=style in ['rook','agent','welder','visor','tide']
    lathe((0,0,0),[(-.075,.247,.201,0,.047),(.084,.284,.235,0,.028),(.22,.273,.238,0,.025),(.31,.17,.175,0,.01),(.34,.045)],hair,SILK,18)
    for k in range(13):
        a=(k-6)*.232
        x=.228*sin(a);z=-.218*cos(a)
        y=.24+cos(a*2)*.04
        end=.08+sin(a*3+.6)*.05-.13*abs(a)**2
        if abs(a)<.91: end=max(end,.096+sin(a*5+.9)*.035)
        if not short and abs(a)>1.10:end-=.146
        path([(x*.55,y+.03,z*.54),(x-.035,y-.053,z*.94),(x+.04,y*.41,z-.034),
              (x+.07+.028*sin(a),end,z-.025)],0,tint(hair,.8+(k%4)*.12),SILK,7,[.038,.084,.063,.003],.68)
    if style in ['minister','eclipse','flower','wave','wind','leaf']:
        for s in SIDES:
            locks=start_region()
            path([(.20*s,.12,.04),(.24*s,-.13,.12),(.26*s,-.31,.23),(.40*s,-.48,.46),(.45*s,-.68,.43)],0,
                [hair,hair,hair,mix(hair,accent,.28),accent],SILK,8,[.096,.136,.13,.103,.004],.72)
            finish_region(locks,.34)
def face(style,hair,skin,accent,glint):
    if style in ['rook','welder','wind','tide']:
        lathe((0,0,0),[(-.26,.116,.123),(-.16,.207,.203),(.05,.255,.24),(.18,.226,.2),(.255,.11)],INK,METAL,14)
        for s in SIDES:
            brow=start_region()
            path([(.022*s,.004,-.238),(.12*s,.045,-.214),(.21*s,.093,-.141)],0,glint,HOT,6,[.013,.033,.009],.61)
            finish_region(brow,.09)
            panel([(.035*s,-.097),(.24*s,.007),(.211*s,-.117),(.098*s,-.225)],-.179,.055,accent,METAL,.012)
            rod((.214*s,.02,0),(.305*s,.02,0),.117,BRASS,METAL,12,.09)
        panel([(0,.147),(.047,.092),(0,-.12),(-.047,.092)],-.245,.027,GOLD,METAL)
    else:
        lathe((0,0,0),[(-.241,.062,.069,0,-.072),(-.189,.149,.136,0,-.04),(-.081,.211,.199,0,-.018),
             (.026,.228,.23),(.17,.235,.225),(.245,.185,.175),(.299,.085,.095)],skin,CLOTH,22)
        for s in SIDES:
            x=s*(.110 if style in ["minister","agent"] else .104)
            eyes=start_region()
            oval((x,-.015,-.206),(.057,.046,.019),CREAM,CLOTH,10,5,rot('Y',-s*.43))
            oval((x,-.015,-.22),(.034,.046,.017),INK2,SILK,12,6)
            oval((x,-.024,-.231),(.020,.024,.010),mix(glint,INDIGO,.46),GEM,10,5)
            oval((x-.009,.000,-.239),(.010,.012,.007),PAPER,GLOW,8,4)
            path([(.044*s,.003,-.231),(.087*s,.032,-.22),(.139*s,.031,-.192),(.19*s,.047,-.153)],0,INK2,SILK,6,[.006,.014,.014,.001])
            finish_region(eyes,.09)
            brow=start_region()
            path([(.048*s,.063,-.223),(.105*s,.088,-.208),(.173*s,.08,-.16)],0,INK2,CLOTH,5,[.006,.012,.002])
            finish_region(brow,.175)
            if style in ['flower','eclipse','visor']:
                oval((.141*s,-.075,-.185),(.032,.012,.009),mix(skin,LIP,.41),CLOTH,10,4,rot('Y',-s*.6))
            if style=='visor':
                for k in range(3):
                    oval(((.096+.019*k)*s,-.065+.01*(k%2),-.204+.011*k),(.004,.006,.004),tint(skin,.55),CLOTH,5,3)
            oval((.216*s,-.035,.025),(.056,.092,.052),skin,CLOTH,8,5)
            rod((.236*s,-.106,-.03),(.236*s,-.182,-.03),.009,GOLD,METAL,6)
            oval((.236*s,-.19,-.03),(.026,.045,.023),glint,GEM,6,4,smooth=False)
        oval((0,-.074,-.218),(.023,.028,.022),tint(skin,.95),CLOTH,8,5)
        smile=.024 if style in ['flower','wave','visor'] else .011
        mouth=start_region()
        path([(-.054,-.142+smile,-.202),(-.012,-.143,-.207),(.026,-.14,-.207),(.054,-.147+smile*1.3,-.201)],.008,LIP,CLOTH,6)
        finish_region(mouth,.246)
        if style=='wave':
            rod((-.226,-.064,.001),(-.129,-.168,-.177),.012,INDIGO,METAL,6)
            oval((-.121,-.161,-.189),(.032,.023,.032),INK,SILK,8,4)
        if style=='minister':
            for s in SIDES:arc((s*.109,-.015,-.246),.080,.007,BRASS,METAL,0,tau,15,rot('X',pi/2),5)
            rod((-.03,.001,-.244),(.03,.001,-.244),.007,GOLD,METAL,6)
        fringe(hair,style,accent)
def hat(style,accent,shadow,glint):
    # Headgear is authored above the eye line for a foreshortened game camera.
    if style in ['visor','agent','rook','welder']:
        lathe((0,.0,0),[(.179,.31,.28),(.226,.33,.315),(.32,.294,.28),(.381,.22,.2),(.41,.045)],accent if style!='rook' else INK,PAINT,16)
        lathe((0,.14,0),[(.03,.305,.288),(.065,.345,.31),(.10,.31,.29)],INK,SILK,16)
        if style in ['visor','agent']:
            oval((.02,.19,-.216),(.33,.03,.26),shadow,PAINT,18,5,rot('X',-.12))
            badge((0,.285,-.31),.063,GOLD,METAL,'Z',6)
            star((0,.284,-.341),.047,CREAM)
            if style=='visor':
                for s in SIDES: blade((s*.28,.24,0),(s*.44,.44,.32),.069,GOLD,METAL)
        elif style=='rook':
            for s in SIDES:
                panel([(s*.03,.13),(s*.14,.31),(s*.34,.39),(s*.255,.105),(s*.055,.071)],-.231,.116,accent,METAL,.02)
                blade((s*.2,.23,-.05),(s*.39,.63,.09),.106,CREAM,METAL)
            star((0,.236,-.322),.126,GOLD,METAL,.65)
        else:
            for s in SIDES:
                for r,z,c in [(.127,-.259,BRASS),(.096,-.28,INK),(.064,-.303,glint)]:badge((.129*s,.183,z),r,c,GLOW if c==glint else METAL,'Z',12)
    if style=='minister':
        lathe((0,0,0),[(.215,.33,.29),(.253,.38,.34),(.325,.296,.264),(.51,.27,.24),(.556,.335,.31)],shadow,SILK,10)
        for y,r in [(.287,.338),(.52,.306)]:arc((0,y,0),r,.022,GOLD)
        star((0,.403,-.28),.13,glint,GEM)
        for s in SIDES:
            rod((s*.22,.387,0),(s*.59,.434,0),.026,GOLD,METAL)
            rod((s*.59,.425,0),(s*.59,.05,0),.02,GOLD,METAL,8,.013)
            rod((s*.59,.13,0),(s*.59,-.093,0),.034,RED,SILK,8,.071)
    if style=='eclipse':
        tilt=rot('X',-.14)@rot('Z',.13)
        lathe((0,.255,.04),[(-.04,.34,.33),(-.016,.65,.54),(.027,.682,.544),(.059,.37,.342),(.19,.295,.27,.06,.04),(.291,.13,.12,.176,.10),(.32,.04,.04,.29,.14)],shadow,SILK,24,tilt)
        for r,y,t,c in [(.62,.262,.018,GOLD),(.347,.311,.018,glint),(.29,.39,.032,accent)]:arc((0,y,.03),r,t,c,GLOW if c==glint else METAL,A=tilt)
        arc((0,.294,.24),.557,.023,GOLD,METAL,-.5,pi+.49,28,rot('X',-1.32))
        for i in range(5):
            a=(i-2)*.64
            star((sin(a)*.56,.294+cos(a)*.55,.12),.095 if i==2 else .054,glint,GLOW,.59)
        star((0,.392,-.329),.121,HONEY)
        for i in [0,1]:blade((.33,.257,0),(.71+i*.08,.76-i*.26,.26),.092,glint if i else accent,SILK,.064)
    if style=='flower':
        oval((0,.295,.084),(.395,.205,.361),CREAM,CLOTH,16,8,rot('Z',-.18))
        lathe((0,.22,0),[(0,.302,.3),(.064,.335,.315)],accent,SILK,16)
        for i in range(6):
            t=tau*i/6
            oval((-.253+.08*cos(t),.29+.08*sin(t),-.253),(.07,.051,.031),RED,SILK,8,5,rot('Z',t))
        badge((-.253,.29,-.285),.051,GOLD,GEM,'Z',10)
    if style=='wind' or style=='leaf':
        lathe((0,0,0),[(.085,.28,.276),(.206,.321,.318),(.353,.226,.21,0,.054),(.42,.068,.086,0,.2)],shadow,CLOTH,14)
        for s in SIDES:
            for i in range(3):
                blade((s*.16,.15,-.1+i*.071),(s*(.44-i*.09),.36+i*.11,.30),.08,[accent,glint,GOLD][i],SILK,.07*s)
        star((0,.218,-.329),.10,GOLD,METAL,.63)
    if style=='tide':
        lathe((0,.17,0),[(-.03,.331),(.03,.493),(.105,.372),(.224,.055)],JADE,PAINT,20)
        arc((0,.204,0),.49,.02,HONEY)
        blade((0,.28,.0),(.12,.65,.19),.084,glint)
    if style=='wave':
        arc((0,.01,0),.32,.039,BRASS,METAL,0,pi,18,rot('X',-pi/2))
        for s in SIDES:
            for x,r,c in [(.233,.168,shadow),(.307,.147,accent),(.39,.11,INK),(.426,.075,glint)]:
                rod((s*x,.003,0),(s*(x+.057),.003,0),r,c,GLOW if c==glint else METAL,12)
            for i in range(3):
                rod((s*(.24+.062*i),.10,.02),(s*(.29+.09*i),.46-.09*i,.02),.026,glint if i==0 else GOLD,GLOW,6,.014)
def coat(heavy,style,c,k,glint):
    w=.45 if heavy else .34
    blouse=CREAM if style in ['minister','flower','eclipse','agent'] else k
    lathe((0,0,0),[(-.511,w*.81,.177),(-.32,w*.84,.194),(-.159,w*.70,.174),(.13,w*.98,.214),(.276,w*1.09,.217),(.355,w*.75,.163),(.406,.138,.126)],
        [k,k,c,c,blouse,blouse,k],CLOTH,16)
    lathe((0,.274,0),[(.06,.128),(.33,.119)],INK,SILK,12)
    lathe((0,0,0),[(-.279,.875*w,.207),(-.234,.91*w,.216),(-.158,.838*w,.194)],INK,SILK,14)
    badge((0,-.214,-.207),.073,BRASS,METAL,'Z',8)
    star((0,-.211,-.239),.056,glint,GLOW)
    for s in SIDES:
        # Broad lapels read as a V at low resolution.
        panel([(s*.018,.065),(s*.191,.37),(s*(w+.028),.292),(s*.221,.155),(s*.262,.136),(s*.057,-.14)],-.198,.06,k if style!='agent' else INK,CLOTH,.012)
        path([(s*.074,-.117,-.235),(s*.198,.142,-.237),(s*.177,.278,-.23),(s*.212,.351,-.222)],.013,BRASS,METAL,6)
        # Split lined tails: arc across X, progressively flare towards the hem.
        if style not in ['rook','welder','tide']:
            l={'minister':.91,'eclipse':1.04,'flower':.71,'wind':.7,'agent':.47,'wave':.8}.get(style,.57)
            for j in range(3):
                cloth=start_region()
                pts=[]
                for t in [0,.22,.58,.91,.96,1.0]:
                    row=[]
                    for h in range(4):
                        a=.13+(j+h/3)*.751
                        rad=w*(.77+.85*t*t)+.019*cos(a*8)
                        row.append((s*rad*sin(a),-.13-l*t*(.82+.18*sin(a*2.16+.2)**2),rad*.73*cos(a)+.25*t*t))
                    pts+=row
                faces=[(i*4+u,i*4+u+1,i*4+u+5,i*4+u+4) for i in range(5) for u in range(3)]
                geom(pts,faces,[k if r<12 else c if r<16 else GOLD if r<20 else k for r in range(24)],SILK,True)
                finish_region(cloth,.72)
    for i in range(3):badge((.0,.05-.069*i,-.221),.015,GOLD,METAL,'Z',6)
    if style in ['agent','wind','welder','visor','tide']:
        lathe((0,.35,0),[(-.097,.272,.248),(.017,.32,.261),(.104,.213,.185)],RED if style in ['agent','wind'] else c,SILK,13)
        if style=='agent':
            box((0,.032,.256),(.476,.574,.225),TEAL,CLOTH,.063)
            box((0,.067,.388),(.375,.265,.098),INK,PAINT,.035)
            for s in SIDES:box((s*.14,.052,.442),(.033,.205,.015),BRASS,METAL,.004)
            star((0,.083,.455),.121,glint,HOT)
        if style=='wind':
            box((0,.093,.287),(.62,.658,.338),'88404a',CLOTH,.072)
            box((0,.095,.475),(.491,.465,.065),BRASS,METAL,.021)
            box((0,.111,.511),(.404,.353,.05),CREAM,PAINT,.015)
            for s in SIDES:rod((0,.072,.542),(.2*s,.24,.542),.021,WINE,PAINT,5)
    if style=='leaf':
        for i in range(3):blade((.11,.25,.22),(.327+i*.15,.83-i*.025,.384),.06,glint if i==1 else c)
    if style in ['rook','welder','tide']:
        for s in SIDES:
            rod((s*.279,.234,0),(s*.571,.234,0),.139,k,METAL,12,.166)
            panel([(s*.047,.068),(s*.129,.427),(s*.371,.566),(s*.472,.438),(s*.320,.286)],-.165,.134,c,METAL,.026)
        for i in range(3):
            width=w*(1.-.1*i)
            panel([(-width,.285-i*.158),(-width*.77,.14-i*.147),(0,.043-i*.149),(width*.77,.14-i*.147),(width,.285-i*.158),(0,.185-i*.149)],-.251+i*.013,.10,c if i==0 else k,METAL,.02)
        star((0,.159,-.325),.131,glint,HOT)
    if style=='eclipse':
        for s in SIDES:
            blade((s*.203,.103,.167),(s*.576,.65,.341),.132,k,SILK)
            path([(s*.04,.15,.241),(s*.33,.29,.273),(s*.551,.597,.312)],.021,GOLD,METAL)
        star((0,.177,.263),.20,glint,HOT)
    if style=='flower':
        panel([(-.185,.046),(-.307,-.558),(.31,-.558),(.174,.046)],-.249,.03,CREAM,CLOTH)
        badge((0,-.36,-.267),.105,BRASS,METAL,'Z',12)
        star((0,-.36,-.291),.076,PAPER)
    if style in ['wave','minister','agent','visor']:
        box((-.13,-.051,-.248),(.119,.163,.015),CREAM,PAINT,.006,rot('Z',.112))
        box((-.13,-.006,-.259),(.107,.036,.01),c)
        box((-.135,-.061,-.26),(.084,.012,.01),INK)
def limb(s,c,k,heavy,style,leg,fore=False,player=False):
    if leg:
        r=.156 if heavy else .124
        if not fore:
            lathe((0,0,0),[(-.374,.82*r,r),(-.23,.91*r,1.05*r),(-.06,1.12*r,1.22*r),(.11,1.01*r,1.05*r)],k if heavy else INDIGO,CLOTH,11)
        if fore:
            y=0
            lathe((0,y,0),[(-.34,r*.73,r*.85),(-.20,r*.92,r*1.08),(-.09,r*1.07,r*1.13),(.04,r*.89,r)],INK,SILK,11)
            if heavy:box((0,y-.1,-r*.78),(r*1.57,.247,.121),c,METAL,.049)
            lathe((0,y,0),[(-.119,r*1.12,r*1.18),(-.088,r*1.11,r*1.17)],GOLD,METAL,10)
            h=-.43 if player else -.34
            lathe((0,y+h,-.068),[(.013,r*1.02,.22),(.063,r*1.18,.251),(.128,r*1.15,.216),(.195,r*.81,.127,0,.065)],[INK,STEEL,k,INK],SILK,12)
        return
    r=.193 if heavy else .126
    if not fore:
        lathe((0,0,0),[(-.342,r*.80),(-.226,r),(-.055,r*1.23),(.07,r*1.13),(.122,r*.72)],c,CLOTH,12)
        oval((0,.025,0),(r*1.38,.153,r*1.46),k if not heavy else c,METAL if heavy else SILK,11,5)
        arc((0,-.052,0),r*1.189,.014,GOLD,METAL,n=12,depth=5)
        if heavy:
            blade((0,.017,.018),(s*.34,.234,.164),.129,c,METAL)
            badge((0,.033,-.24),.074,GOLD,METAL)
    if fore:
        y=0
        lathe((0,y,0),[(-.26,.72*r),(-.17,r*1.10),(-.05,r*1.16),(.05,r*.80)],k if not heavy else STEEL,PAINT,11)
        lathe((0,y-.19,0),[(-.028,r*1.04),(.022,r*1.09)],BRASS,METAL,11)
        oval((0,y-.282,-.018),(r*.84,.13,r),INK,SILK,10,6)
        oval((-s*.08,y-.258,-.071),(.045,.074,.049),BRASS,METAL,8,4)
def signature(who,c,k,glint,heavy):
    if who=='lecturer':
        joint('Lens',(.841,1.54,.075))
        box((.0,.0,.10),(.571,.436,.833),k,PAINT,.087,rounds=2)
        box((.0,.051,.127),(.601,.317,.72),CREAM,PAINT,.061,rounds=2)
        for i in range(4):
            box((0,.23,-.01+i*.083),(.357,.032,.048),GOLD if i==3 else INK,METAL,.009)
        for t in [-1,1]:
            rod((t*.291,.036,.119),(t*.372,.036,.119),.181,BRASS,METAL,14)
            rod((t*.365,.036,.119),(t*.383,.036,.119),.123,c,GLOW,14)
            blade((t*.20,.15,.08),(t*.34,.705,.50),.08,GOLD,METAL,.057*t)
        for a,b,r,s,co,mat in [(-.29,-.55,.246,.161,INK,METAL),(-.54,-.67,.2,.185,GOLD,METAL),(-.655,-.955,.167,.251,c,PAINT),(-.949,-1.04,.305,.308,BRASS,METAL),(-1.04,-1.125,.273,.22,INK,METAL)]:
            rod((0,.022,a),(0,.022,b),r,co,mat,16,s,.016)
        oval((0,.022,-1.107),(.192,.192,.091),glint,HOT,16,8)
        arc((0,.02,-1.03),.405,.016,glint,GLOW,A=rot('X',pi/2))
        for s in SIDES:
            joint('Stand'+('L' if s<0 else 'R'),(.841+s*.12,1.36,-.605))
            rod((0,0,0),(0,-1.26,0),.051,k,METAL,9,.032)
            oval((0,-1.257,0),(.096,.04,.097),GOLD,METAL)
    elif who=='printer':
        joint('Press',(0,1.40,0))
        for y,x,z,t,colr in [(-.69,1.412,.91,.152,WINE),(-.60,1.47,.956,.072,BRASS),(-.496,1.36,.872,.164,c),(-.396,1.177,.693,.06,k)]:
            box((0,y,-.716),(x,t,z),colr,METAL,.03)
        for s in SIDES:rod((s*.47,-.38,-.67),(s*.47,-.091,-.67),.073,BRASS,METAL,12)
        rod((-.569,-.097,-.67),(.569,-.097,-.67),.092,k,SILK,12)
        star((0,-.468,-1.19),.149,HONEY)
    elif who=='guardian':
        joint('Archive',(-.74,1.48,0))
        for j,(q,co) in enumerate([(1.,GOLD),(.93,k),(.805,c)]):
            panel([(-.125+.52*q,.5*q),(-.125,.677*q),(-.125-.52*q,.5*q),(-.125-.453*q,-.70*q),(-.125,-1.11*q),(-.125+.454*q,-.70*q)],-.307-.064*j,.112,co,METAL,.023)
        for y in [-.33,.0,.33]:box((-.125,y,-.523),(.604,.207,.06),INK,METAL,.023)
        for y in [-.33,.0,.33]:box((-.125,y,-.564),(.235,.054,.076),GOLD,METAL,.022)
        star((-.125,-.693,-.512),.17,glint,GLOW,.66)
    elif who=='barista':
        joint('Saucer',(-.5,1.48,0))
        lathe((0,-.548,-.25),[(-.04,.21),(0,.433),(.04,.455)],BRASS,METAL,20)
        for i in range(3):
            x=(i-1)*.208
            lathe((x,-.49,-.314),[(0,.075),(.132,.095),(.148,.076)],CREAM,PAINT,12)
            badge((x,-.344,-.314),.068,WINE,CLOTH,'Y',12,.01)
    elif who=='archer':
        joint('Ribbon',(-.5,1.48,0))
        for s in SIDES:
            path([(0,-.53,-.21),(0,-.53+s*.34,-.26),(0,-.53+s*.73,-.208),(0,-.53+s*1.14,.063),(0,-.53+s*1.37,.01)],0,
                [GOLD,k,c,HONEY,glint],METAL,8,[.069,.105,.092,.054,.006],1.,(1,0,0))
            rod((0,-.53+s*1.18,.052),(0,-.53,.278),.013,glint,GLOW,5)
        oval((0,-.535,-.305),(.073,.11,.11),glint,HOT,8,5)
    elif who=='custodian':
        joint('Skiff',(0,0,0))
        lathe((0,0,0),[(.08,.526,.588),(.21,.884,.822),(.34,.92,.857),(.485,.84,.817),(.58,.623,.685)],[INK,INK,BRASS,c,CREAM],METAL,20)
        arc((0,.23,0),.891,.034,glint,HOT,n=22)
        for k2 in range(8):
            a=tau*k2/8
            box((.84*cos(a),.419,.8*sin(a)),(.07,.158,.332),k,METAL,.024,rot('Y',-a))
        joint('Baffle',(-.74,1.23,-.3))
        panel([(-.34,.432),(-.453,-.377),(0,-.737),(.453,-.377),(.34,.432),(0,.581)],0,.103,c,METAL,.023)
        star((0,-.103,-.074),.326,glint,GLOW,.72)
    elif who=='courier':
        for i in range(3):
            joint('Tail'+str(i),(.17,1.04-i*.15,.48+i*.23))
            path([(-.06,.1,-.19),(.035,.017,-.024),(.007,-.083,.158)],0,RED if i<2 else HONEY,SILK,6,[.125,.112,.107 if i<2 else .004],.29,(0,1,0))
    if who in ['lecturer','printer']: return
    joint('Prop',(.74 if heavy else .5,.93,-.30))
    if who=='barista':
        lathe((0,0,-.105),[(-.19,.109),(-.141,.152),(.116,.19),(.18,.207),(.207,.191)],[BRASS,k,CREAM,GOLD,CREAM],PAINT,16)
        arc((.20,.03,-.11),.103,.025,GOLD,METAL,A=rot('X',pi/2))
        badge((0,.201,-.105),.174,'643132',SILK,'Y',18,.012)
        star((0,.012,-.289),.081,RED)
    elif who=='broadcaster':
        rod((0,0,.206),(0,0,-.51),.107,k,METAL,14,.384,.035)
        rod((0,0,-.51),(0,0,-.60),.411,BRASS,METAL,20,.42,.03)
        badge((0,0,-.597),.338,INK,METAL,'Z',17)
        arc((0,0,-.628),.224,.035,glint,HOT,A=rot('X',pi/2))
        star((0,0,-.648),.151,glint)
    elif who=='mechanic':
        rod((0,-.65,-.20),(0,.591,-.21),.075,k,METAL,10,.106)
        arc((0,.816,-.21),.283,.125,GOLD,METAL,pi*.76,pi*2.24,14,rot('X',-pi*.5),8)
        badge((0,.407,-.302),.102,glint,GLOW)
    elif who=='stapler':
        box((0,.05,-.377),(.312,.288,1.20),c,METAL,.085)
        for s in SIDES:
            path([(0,.08,-.706),(s*.381,.107,-.866),(s*.7,.076,-.758),(s*.97,.182,-.463)],0,[INK,k,GOLD,CREAM],METAL,7,[.101,.13,.087,.017])
            rod((s*.97,.182,-.463),(0,.126,.012),.013,glint,GLOW,5)
        star((0,.051,-.998),.118,HONEY)
    elif who=='custodian':
        rod((0,.06,.23),(0,-.103,-1.266),.042,GOLD,METAL)
        box((0,-.14,-1.219),(1.478,.182,.31),CREAM,PAINT,.057)
        box((0,-.173,-1.271),(1.52,.071,.351),JADE)
    elif who=='courier':
        panel([(-.16,.04),(-.12,.29),(.31,.061),(.096,-.052),(.027,-.273)],-.171,.052,CREAM)
    elif who=='guardian':
        box((0,-.012,-.092),(.474,.49,.551),k,METAL,.087)
        badge((0,0,-.361),.214,BRASS,METAL,'Z',8,.05)
        star((0,0,-.421),.177,glint)
    else:
        oval((0,-.05,-.18),(.09,.115,.215),glint,GEM)
for i,(who,c,k,hair,glint,skin,style) in enumerate(art):
    heavy=who in ['guardian','custodian','mechanic']
    player=who=='fisherman'
    # Match pivots exactly across the two camera distances. Keep PVE independent.
    if player != (collection_mode=='staff'):continue
    title=('squad_' if collection_mode=='squad' else '')+who
    group(title,(0,0,0) if player else ((i%5-2)*3.68,0,(i//5-1)*4.0))
    yc=1.01 if player or who=='printer' else 1.12
    joint('Torso',(0,yc,0))
    coat(heavy,style,c,k,glint)
    joint('Head',(0,1.485 if player else 1.68 if who=='printer' else 2.02 if heavy else 1.92,0))
    if player:local()
    face(style,hair,skin,c,glint)
    hat(style,c,k,glint)
    for s in SIDES:
        side='L' if s<0 else 'R'
        x=s*(.36 if player else .74 if heavy else .5)
        joint('Arm'+side,(x,1.24 if player else 1.48,0))
        limb(s,c,k,heavy,style,False,False,player)
        joint('Forearm'+side,(x,.94 if player else 1.179,0))
        limb(s,c,k,heavy,style,False,True,player)
        joint('Leg'+side,(s*(.155 if player else .28 if heavy else .2),.77 if player else .65,0))
        limb(s,c,k,heavy,style,True,False,player)
        joint('Knee'+side,(s*(.155 if player else .28 if heavy else .2),.45 if player else .34,0))
        limb(s,c,k,heavy,style,True,True,player)
    if not player: signature(who,c,k,glint,heavy)
