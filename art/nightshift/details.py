"""Zoned filing cabinets, personal mementos, and the four welcome badges.
Every office detail lives within the corresponding solid fixture and appears
or disappears with it. No gameplay nodes or extra colliders are required.
"""
from forge import *
AQUA='28ccb9';ORANGE='fa8038';BLUE='5073e6';PINK='ee567b';PEAR='9dd956'
def plant(x,y,z,k=1):
    lathe((x,y,z),[(.0,.093*k),(.108*k,.134*k),(.128*k,.14*k),(.15*k,.14*k)],[RED,ORANGE,ORANGE,CREAM],PAINT,8)
    badge((x,y+.149*k,z),.123*k,'876953',CLOTH,'Y',9,.025*k)
    for i in range(7):
        a=i*2.4
        r=k*(.066+.045*(i%3))
        v=(r*cos(a),.22*k+(.17*k-.065*(i%3)),r*sin(a))
        rod((x,y+.12*k,z),(x+v[0],y+v[1],z+v[2]),.039*k,('21a66d','51c76f','a7d94a')[i%3],CLOTH,6,.027*k)
        oval((x+v[0],y+v[1],z+v[2]),(.045*k,.063*k,.042*k),'51c76f' if i%2 else PEAR,CLOTH,6,4)
def folder(x,y,z,i):
    h=.296+.079*(i%4)
    c=(RED,HONEY,BLUE,AQUA,PINK,JADE,ORANGE)[i%7]
    box((x,y+h*.5,z),(.133,h,.24),c,CLOTH,.014)
    box((x,y+.124,z-.119),(.083,.049,.037),PAPER)
    box((x,y+.056,z-.119),(.034,.034,.034),INDIGO)
def number99(x,y,z,pigment,d=.046):
    for s in (-2,2):
        for j,row in enumerate(['111','101','111','001','111']):
            for i,dot in enumerate(row):
                if dot=='1':
                    box((x+(s+i-1)*d,y+(2-j)*d,z),(d*1.035,d*1.035,d*.87),pigment,PAINT)
group('fixtures')
for k,key in enumerate(['Memo','Files','Awards','Notices']):
    joint(key,((k-1.5)*3.38,0,0))
    main=(ORANGE,AQUA,BLUE,'ffaf30')[k]
    # The useful side always faces the centre of the room.
    box((0,2.335,.184),(2.794,.088,.097),main,PAINT)
    for i in range(6):
        box((1.27-i*.094,2.336,.238),(.055,.082,.033),PAPER if i%3 else INK,CLOTH)
    local((0,0,0),'Y',pi)
    if k in (0,3):
        box((-.12,1.54,-.216),(1.94,1.25,.106),INDIGO,METAL,.054)
        box((-.12,1.54,-.279),(1.841,1.147,.057),'b47554' if k==0 else '4d698a',CLOTH,.029)
        for i,(x,y,c) in enumerate([(-.66,1.76,PAPER),(-.22,1.82,HONEY),(.31,1.62,CREAM),(-.53,1.245,ICE),(-.026,1.28,PINK)]):
            angle=(-.119,.169,-.087,.122,-.194)[i]
            w=.486 if i==2 else .372
            h=.744 if i==2 else .433 if i==0 else .322
            box((x,y,-.319),(w,h,.046),c,CLOTH,.011,rot('Z',angle))
            for j in range(3):
                box((x-.031*j,y+.034-j*.073,-.348),(w*.681-.063*j,.036,.032),mix(TEAL,c,.19),CLOTH,0,rot('Z',angle))
            badge((x,y+h*.379,-.36),.054,RED if i%2==0 else AQUA,PAINT,'Z',8,.077)
        box((.98,.893,-.251),(.46,.16,.087),main,PAINT)
        for i in range(3):box((.838+.13*i,.893,-.302),(.075,.065,.033),CREAM if i==1 else TEAL)
    else:
        box((0,1.533,-.197),(2.716,1.27,.101),INK,METAL,.034)
        for j in range(3):
            y=.94+j*.603
            box((0,y,-.291),(2.693,.084,.284),BRASS,METAL,.023)
            box((0,y+.012,-.432),(2.728,.049,.032),CREAM,PAINT)
        for s in SIDES:
            box((s*1.325,1.54,-.293),(.093,1.296,.288),main,PAINT,.018)
        for j in range(2):
            y=.984+.603*j
            for i in range(4 if j else 6):folder(-1.155+.143*i,y,-.288,i+3*k+j)
            if (j+k)%2:plant(.859,y,-.297,1.14)
            else:
                for i in range(3):
                    box((.831,y+i*.134+.068,-.312),(.656,.121,.239),[ORANGE,BLUE,JADE][i],CLOTH,.012)
                    box((.831,y+i*.134+.068,-.438),(.251,.056,.03),PAPER)
        if k==2:
            box((.007,1.831,-.329),(.883,.45,.137),BLUE,PAINT,.025)
            number99(.007,1.831,-.403,HONEY,.066)
        else:
            for j in range(3):
                box((-.13+.051*j,1.646+.121*j,-.319),(.667,.113,.221),[HONEY,TEAL,RED][j],CLOTH,.011)
            plant(.01,.984,-.273)
    # Exterior lane indicator. Dark letters remain readable even in sunlight.
    box((0,2.08,.198),(1.388,.527,.045),main,PAINT,.027)
    number99(.0,2.076,.226,INDIGO,.067)
    for s in SIDES:
        for d in SIDES:
            box((s*.497,2.078+d*.064,.226),(.157,.067,.046),CREAM,PAINT,.005,rot('Z',s*d*.65))
    local()
# Modest base lights under each arriving player. Match the existing four pads.
group('welcome',(0,0,-2.55))
joint('Badges')
for k in range(4):
    c=[AQUA,HONEY,'6cb1fe',PINK][k]
    x=k-1.5
    box((x,.032,0),(.704,.036,.713),INDIGO,METAL,.057)
    box((x,.048,0),(.657,.029,.657),c,GLOW,.048)
    box((x,.066,0),(.575,.026,.575),TEAL,METAL,.033)
    for i in range(k+1):
        box((x+.102*(i-k*.5),.081,0),(.06,.018,.157),c,HOT,.008)
    for z in (-.226,.226):
        box((x,.079,z),(.387,.018,.026),c,GLOW,.006)
