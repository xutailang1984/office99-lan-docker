"""Collectible office wildlife. All body/fin/foot pivots are in metres."""
from forge import *
CORAL='fb5147'; VERMILION='f37732'; SKY='6cc8fd'; COBALT='2764c7'
AMBER='fcad24'; TEA='2fd99b'; GRAPE='8454e7'; AZURE='1095b1'; PETAL='f38692'
def side(s):return 'L' if s<0 else 'R'
def labels(p,k=1):
    x,y,z=p
    for i in range(3):
        box((x,y+.002,z+i*.056*k),((.33-i*.047)*k,.009,.021*k),WINE if i==0 else INDIGO)
def bogey(name,x,y,z,color,w=.357,d=.325):
    group('wild_'+name,(x,0,z))
    joint('Torso',(0,y,0))
    r=.279 if y>.5 else .221
    oval((0,0,0),(w,r,d),color,PAINT,12,7)
    box((0,.022,-d+.039),(w*1.815,r*.98,.128),INK,PAINT,.06)
    for s in SIDES:
        box((s*w*.353,.058,-d-.037),(.101,.038,.029),HONEY,HOT,.013,rot('Z',-.26*s))
        box((s*w*.59,-.025,-d-.037),(.062,.018,.014),CORAL,GLOW)
        rod((s*w*.80,.024,.0),(s*(w+.034),.024,.0),.117,INK,METAL,10)
        rod((s*w,.024,.0),(s*(w+.047),.024,.0),.072,GOLD,METAL,8)
    box((0,-.084,-d-.018),(.087,.026,.016),BRASS,METAL,.005)
def wheelbase(w,d):
    for s in SIDES:
        for j in range(2):
            joint('Wheel'+side(s)+str(j),(s*w,.2,(2*j-1)*d))
            rod((-s*.12,0,0),(s*.089,0,0),.191,INK,SILK,10,.186,.024)
            rod((s*.071,0,0),(s*.105,0,0),.126,GOLD,METAL,9)
            rod((s*.105,0,0),(s*.121,0,0),.06,COBALT,PAINT,6)
def bots():
    for i,(name,c) in enumerate([('courier',CORAL),('shield_bug',COBALT),('jammer',GRAPE),('medic_bug',TEA),('breaker',VERMILION)]):
        y=.70 if i<3 else .40
        bogey(name,i*2-4,y,-4,c)
        lathe((0,.031,0),[(-.128,.33,.307),(-.073,.355,.304),(.017,.35,.308)],[INK,BRASS,c],METAL,12)
        for s in SIDES:
            for j in range(2):
                joint('Foot'+side(s)+str(j),(.29*s,.48*y,-.2+j*.42))
                rod((-.09*s,y*.39,0),(.013*s,-y*.29,-.02),.087,INDIGO,METAL,7,.061)
                oval((s*.038,-y*.48+.079,-.035),(.132,.092,.165),c,PAINT,8,4)
                box((s*.038,-y*.48+.027,-.033),(.257,.056,.278),INK,SILK,.021)
        if i==0:
            joint('Parcel',(0,y+.33,.09))
            box((0,.086,0),(.665,.342,.528),'c98549',CLOTH,.047)
            box((0,.117,0),(.115,.303,.55),HONEY,SILK,.025)
            box((-.152,.265,0),(.152,.02,.223),PAPER)
            for s in SIDES:
                blade((s*.27,.07,.09),(s*.563,.39,.13),.141,CREAM)
            joint('Badge',(0,y-.1,-.35))
            box((0,-.033,0),(.236,.124,.046),GOLD,METAL,.021)
            star((0,-.033,-.03),.051,CREAM)
        if i==1:
            joint('Shield',(0,y,-.41))
            for k,(f,coat) in enumerate([(1.,BRASS),(.91,INDIGO),(.73,COBALT)]):
                panel([(-.462*f,.362*f),(0,.45*f),(.462*f,.362*f),(.386*f,-.157*f),(0,-.544*f),(-.386*f,-.157*f)],-.037*k,.074,coat,PAINT,.009)
            for j in [0,1]:
                for s in SIDES:box((s*.085,.13-.152*j,-.119),(.214,.046,.042),ICE,HOT,.013,rot('Z',-s*.58))
        if i==2:
            for s in SIDES:
                joint('Antenna'+side(s),(s*.25,y+.28,.06))
                rod((-.065*s,-.147,0),(.047*s,.298,.047),.034,BRASS,METAL,7,.023)
                oval((.047*s,.29,.047),(.087,.087,.087),PETAL,HOT,7,4)
                arc((.047*s,.29,.047),.119,.015,LILAC,GLOW,n=9,A=rot('Z',-.45*s))
            joint('Screen',(0,y-.08,-.36))
            box((0,-.03,0),(.387,.157,.034),INK,PAINT,.015)
            for j in range(7):
                box(((j-3)*.045,-.02,-.024),(.021,.078+.039*sin(j*3.41),.021),LILAC,HOT)
        if i==3:
            joint('Medkit',(0,y+.24,.1))
            box((0,.048,0),(.58,.34,.383),CREAM,PAINT,.061)
            for a in (0,pi*.5):box((0,.047,-.199),(.196,.067,.018),CORAL,PAINT,.006,rot('Z',a))
            joint('Nozzle',(0,y-.04,-.42))
            rod((0,0,.17),(0,0,-.221),.075,INDIGO,METAL,9,.091)
            arc((0,0,-.201),.097,.031,MINT,HOT,n=10,A=rot('X',pi/2))
        if i==4:
            joint('Drill',(0,y,-.34))
            for j in range(5):
                r=.123-j*.022
                rod((0,-.06,-.069*j),(0,-.06,-.069*j-.081),r,GOLD if j%2 else STEEL,METAL,7,r-.036 if j<4 else .002)
            joint('Helmet',(0,y+.28,0))
            lathe((0,0,0),[(-.186,.371,.392),(-.117,.404,.391),(-.084,.349),(.061,.225),(.086,.122)], [BRASS,AMBER,AMBER,AMBER,HONEY],PAINT,12)
            box((0,.047,0),(.076,.128,.541),GOLD,METAL,.031)
    for j,name in enumerate(['broadcast_cart','paper_lobber','eraser_cart','battery_mite']):
        c,y=[(CORAL,.68),(COBALT,.62),(PETAL,.645),(TEA,.645)][j]
        bogey(name,j*2.15-4,y,-2,c)
        box((0,-.261,0),(.68,.194,.572),TEAL,PAINT,.078)
        for s in SIDES:rod((-.361,-.38,s*.201),(.361,-.38,s*.201),.057,STEEL,METAL,7)
        if j==0:
            wheelbase(.35,.2)
            joint('Speaker',(0,y+.29,-.32))
            rod((0,-.061,.244),(0,0,-.19),.081,CREAM,PAINT,11,.251)
            rod((0,.006,-.18),(0,.006,-.22),.249,GOLD,METAL,12)
            rod((0,.006,-.212),(0,.006,-.23),.196,INK,CLOTH,12)
            rod((0,.006,-.226),(0,.006,-.25),.075,RED,GLOW,8)
            joint('Beacon',(0,y+.5,0))
            rod((0,-.274,0),(0,.04,0),.056,INK,METAL,8)
            oval((0,.055,0),(.122,.142,.122),AMBER,HOT,8,5)
        if j==1:
            wheelbase(.37,.20)
            joint('ThrowArm',(0,y+.4,.08))
            rod((0,-.197,.093),(0,.142,-.439),.071,BRASS,METAL,8)
            for k in range(3):box((0,.118+.031*k,-.475),(.484,.032,.412),[TEAL,CREAM,GOLD][k],PAINT,.011,rot('Y',k*.151))
            joint('PaperRolls',(0,y+.04,.37))
            for k in (-1,0,1):
                rod((k*.168,-.18,0),(k*.168,.341,.058),.081,CREAM,CLOTH,8)
                rod((k*.168,.34,.058),(k*.168,.352,.058),.043,WINE,CLOTH,8)
        if j>=2:
            wheelbase(.374,.18)
            joint('WorkArm',(0,y+.525,-.18))
            for s in SIDES:
                path([(s*.153,-.36,.157),(s*.163,-.157,0),(s*.151,-.06,-.485)],.036,TEAL,METAL,7)
            if j==2:
                box((0,-.074,-.448),(.506,.246,.244),CREAM,PAINT,.069)
                box((0,-.078,-.45),(.251,.254,.25),PETAL,PAINT,.072)
            else:
                rod((-.301,-.078,-.48),(.301,-.078,-.48),.127,GOLD,METAL,12,.127,.027)
                rod((-.159,-.078,-.48),(.16,-.078,-.48),.131,TEA,PAINT,10)
                for a in [0,pi/2]:box((0,-.078,-.61),(.144,.039,.029),INK,CLOTH,.009,rot('Z',a))
    bogey('archive_guard',4.8,.77,-2,AZURE,.494,.392)
    box((0,-.245,.055),(.941,.346,.705),TEAL,METAL,.109)
    for s in SIDES:
        joint('Track'+side(s),(s*.44,.23,0))
        box((0,.019,0),(.303,.431,.941),INDIGO,SILK,.145)
        for k in [-1,0,1]:
            rod((s*.129,0,k*.282),(s*.165,0,k*.282),.118,BRASS,METAL,9)
    joint('Barrels',(0,.65,-.43))
    for k in [-1,0,1]:
        rod((k*.217,-.056,.125),(k*.217,-.056,-.22),.094,CREAM if k else GOLD,PAINT,9)
        rod((k*.217,-.056,-.225),(k*.217,-.056,-.235),.057,INDIGO,CLOTH,8)
    joint('Lid',(0,1.23,.22))
    box((0,-.083,-.203),(.946,.265,.759),COBALT,PAINT,.102)
    box((0,.05,-.203),(.678,.081,.583),CREAM,CLOTH,.038)
    labels((0,.092,-.26))
bots()

def gaze(x,y,z,r=.069):
    for s in SIDES:
        oval((s*x,y,z),(r,r*1.17,.041),PAPER,PAINT,8,6)
        oval((s*(x-.009),y-.007,z-.024),(r*.699,r*.93,.035),NIGHT,SILK,8,5)
        oval((s*(x-.024),y+.016,z-.053),(.018,.023,.01),CREAM,HOT,6,4)

def ocean():
    for i,name in enumerate(['spore_slug','bubble_puffer','lantern_fish','silverfish','seal_puffer','manager_koi','receipt_ray']):
        c=[AMBER,AZURE,INDIGO,SKY,LILAC,VERMILION,CREAM][i]
        koi=i==5
        ray=i==6
        wide=.642 if koi else .23 if i==3 else .371
        h=.363 if koi else .173 if ray else .32 if i in [1,4] else .217
        d=.47 if koi else .334 if i==3 else .392
        y=.65 if koi else .28 if i==3 else .43 if i>=4 else .40
        group('wild_'+name,((i%4)*2.4-4,0,2.15*(i//4)))
        joint('Torso',(0,y,0))
        oval((0,0,0),(wide,h,d),c,PAINT,13,8)
        oval((0,-h*.51,-.036),(wide*.87,h*.56,d*.82),HONEY if i==2 else CREAM,SILK,11,5)
        gaze(wide*.45,h*.20,-d*.862,.095 if koi else .059)
        if not ray:
            oval((0,-.052,-d*.993),(.065,.049,.022),PETAL,SILK,8,4)
            oval((0,-.052,-d*1.035),(.033,.024,.018),WINE,SILK,8,4)
        if i in (1,4):
            for j in range(15):
                a=tau*j/15
                rod((.254*sin(a),.241*cos(a),.016),(.42*sin(a),.421*cos(a),.017),.061,TEA if i==1 else GRAPE,SILK,5,.004)
            for s in SIDES:
                for j in range(3):oval((s*(.248+j*.041),.075-j*.074,-.264+j*.051),(.038,.026,.031),CREAM,GLOW,6,4)
        if i==2:
            path([(0,.159,-.13),(0,.406,-.02),(0,.532,-.202),(0,.392,-.379)],.028,GOLD,METAL,7)
            joint('Lamp',(0,y+.2,-.16))
            oval((0,.163,-.216),(.082,.104,.09),MINT,HOT,9,6)
            arc((0,.168,-.212),.112,.02,GOLD,METAL,n=12)
        if i==5:
            for s in SIDES:
                oval((s*.32,.231,.04),(.174,.105,.195),PAPER,CLOTH,10,6)
                path([(s*.054,-.034,-.43),(s*.085,-.137,-.482),(s*.17,-.123,-.522)],.018,GOLD,METAL,6)
            for j in [-1,0,1]:blade((j*.126,h*.8,.018),(j*.21,h+.23+(.077 if j==0 else 0),.087),.106,GOLD,METAL)
            panel([(0,.024),(-.063,-.082),(-.038,-.232),(0,-.275),(.038,-.232),(.063,-.082)],-.492,.051,WINE,PAINT)
            star((0,-.123,-.526),.058,HONEY,HOT)
        if i in (0,3):
            for j in range(3 if i==0 else 2):
                if i==0:
                    x=-.20+j*.20
                    joint('Note'+str(j),(x,y+.22,.06+j*.02))
                    box((0,.091,0),(.191,.269,.041),[CREAM,PETAL,TEA][j],SILK,.017,rot('Z',-x))
                    for k in range(2):box((0,.143-.057*k,-.029),(.12-k*.029,.016,.011),INDIGO)
                else:
                    s=2*j-1
                    joint('Note'+side(s),(.17*s,y+.16,.05))
                    blade((-.061*s,-.121,0),(.113*s,.172,.091),.112,AMBER if j else PETAL)
        if i==4:
            joint('Stamp',(0,y-.12,-.34))
            rod((0,0,.169),(0,0,-.157),.101,BRASS,METAL,8,.168)
            rod((0,0,-.158),(0,0,-.199),.162,CORAL,PAINT,8)
            star((0,0,-.201),.097,HONEY,HOT)
        if ray:labels((0,.178,-.046))
        for s in SIDES:
            joint('Fin'+side(s),(s*(wide-.047),y-.038,.044))
            if ray:
                panel([(s*-.075,-.03),(s*.172,.17),(s*.541,.021),(s*.17,-.094)],-.055,.061,HONEY)
                path([(-.06*s,0,-.199),(.451*s,-.012,.002),(.11*s,-.016,.267)],.036,BRASS,METAL,6)
            else:
                oval((.084*s,0,.069),(.169,.044,.149),HONEY if i>=3 else TEA,SILK,9,4,rot('Y',-.29*s))
                oval((.106*s,.013,.089),(.096,.038,.109),GOLD if i>=3 else AZURE,SILK,7,4)
        if i!=4:
            joint('Tail',(0,y,d))
            if ray:path([(0,0,-.076),(0,0,.31),(0,.116,.72)],.035,BRASS,METAL,7,[.066,.051,.011])
            else:
                for s in SIDES:
                    blade((0,0,-.08),(0,s*(.416 if koi else .194),.397 if koi else .239),.136 if koi else .097,VERMILION if koi else c,PAINT)
                oval((0,0,-.029),(.092,.094,.117),BRASS,METAL,8,4)
    for i,name in enumerate(['clip_crab','spring_shrimp','ink_cuttle','staple_squid']):
        c=[AZURE,CORAL,GRAPE,VERMILION][i];y=.43 if i in (0,3) else .45
        group('wild_'+name,(-4+i*2.3,0,4.4))
        joint('Torso',(0,y,0))
        oval((0,0,0),(.364,.256,.381),c,PAINT,13,8)
        gaze(.139,.026,-.337)
        oval((0,-.043,-.378),(.054,.027,.014),INK,SILK,8,4)
        if i in (0,1):
            for j in range(3):
                arc((0,.026,.065+.063*j),.273,.022,CREAM,METAL,n=14,A=rot('X',pi/2))
            for s in SIDES:
                for j in range(3):
                    joint('Leg'+side(s)+str(j),(s*.29,y-.17,-.18+j*.176))
                    path([(s*-.079,.066,0),(s*.117,-.003,.028),(s*.181,-.155,.037),(s*.166,-.216,.027)],.051,c,PAINT,6,[.063,.062,.033,.004])
                if i==0:
                    joint('Claw'+side(s),(.35*s,y+.05,-.15))
                    oval((s*.099,0,-.14),(.138,.154,.197),COBALT,PAINT,9,5)
                    for t in SIDES:
                        path([(.085*s,.047*t,-.231),(.16*s,.119*t,-.356),(.125*s,.032*t,-.466)],.047,HONEY,METAL,6,[.072,.046,.009])
                else:
                    joint('Antenna'+side(s),(.2*s,y+.22,-.27))
                    path([(-s*.036,-.102,.076),(.065*s,.147,-.073),(.208*s,.176,-.162)],.016,AMBER,METAL,7)
                    oval((.21*s,.176,-.162),(.036,.034,.033),HONEY,HOT,6,4)
            if i==1:
                joint('Tail',(0,y-.01,.35))
                for j in range(3):oval((0,.065*j,.124*j),(.233-.029*j,.144,.154),[CORAL,PAPER,CORAL][j],PAINT,9,5)
                for s in SIDES:blade((0,.121,.237),(.19*s,.31,.369),.116,CORAL)
        else:
            box((0,.218,.04),(.512,.165,.452),INDIGO,PAINT,.051)
            box((0,.307,.04),(.426,.087,.411),PAPER,PAINT,.027)
            labels((0,.355,-.061))
            if i==2:
                joint('Nozzle',(0,y-.1,-.37))
                rod((0,0,.136),(0,0,-.141),.052,WINE,METAL,8,.099)
                rod((0,0,-.119),(0,0,-.165),.101,INDIGO,CLOTH,8)
            for j in range(6 if i==2 else 4):
                a=j*tau/6
                joint('Tentacle'+str(j),(.23*sin(a),y-.24,.23*cos(a)) if i==2 else (-.24+j*.16,y-.2,0))
                path([(0,.099,0),(0,-.064,.051),(0,-.114,.228),(0,-.021,.354)] if i==2 else [(0,.098,0),(0,-.072,.024),(0,-.192,-.027),(0,-.206,-.156)],0,[c,c,PETAL,CREAM],PAINT,7,[.082,.067,.061,.024])
    group('wild_eel',(4.9,0,4.07))
    for j in range(8):
        w=.251-.02*j
        joint('Segment'+str(j),(0,.34,-.46+j*.27))
        oval((0,0,0),(w,w*.872,.222),TEAL if j%2 else INDIGO,PAINT,10,5)
        blade((0,w*.516,0),(0,w+.081,.18),.069,GOLD,METAL)
        if j==0:
            gaze(.119,.013,-.185,.062)
            arc((0,.04,.02),.244,.028,TEA,GLOW,n=12,A=rot('X',pi/2))
        if j%2:
            box((0,w*.814,.031),(.177,.044,.163),PAPER,CLOTH,.017)
            for s in SIDES:box((.047*s,w*.814+.023,.034),(.112,.013,.017),WINE,PAINT,.004,rot('Y',s*.477))
    joint('Jaw',(0,.23,-.57))
    oval((0,0,-.087),(.165,.061,.158),CREAM,PAINT,8,4)
    joint('Reminder',(0,.69,-.46))
    rod((0,-.239,0),(0,0,0),.022,GOLD,METAL,7)
    box((0,.054,0),(.32,.33,.081),AMBER,PAINT,.037)
    box((0,.117,-.052),(.044,.142,.017),INDIGO,SILK,.008)
    box((0,-.022,-.052),(.048,.049,.017),INDIGO,SILK,.008)
ocean()
