"""The floating mail exchange. All solid rails lie on the old boundary.
Extra terraces and messengers live outside the playable surface.
"""
from forge import *
AQUA='2bccc9'; CORAL='f97853'; CARMINE='ab2f4a'; AZURE='3563ad'; LIME='9ed75d'
SKY='89c9ed'; STONE='53698e'; TURF='278776'; JADE2='31b68e'
group('arcade')
joint('Rail',(0,0,0))
# A planted parapet. The collision edge stays continuous, but its crown
# alternates recessed mailboxes and leafy pots with no illuminated stripe.
box((0,.84,0),(11.997,1.68,.996),INDIGO,PAINT,.13)
box((0,1.52,0),(11.89,.41,1.),TEAL,PAINT,.1)
box((0,1.76,0),(2.04,.39,.97),STEEL,PAINT,.09)
box((0,1.965,0),(1.37,.052,.465),BRASS,METAL)
box((0,2.026,0),(.754,.079,.238),INK,PAINT)
for sign in SIDES:
    box((5.57*sign,1.137,0),(.76,1.429,1.02),STONE,PAINT,.105)
    box((5.58*sign,1.902,0),(.413,.114,.51),BRASS,METAL)
    box((3.154*sign,1.872,0),(3.4,.405,.98),JADE,PAINT,.074)
    box((3.12*sign,2.04,0),(3.11,.251,.862),'175957',PAINT)
    for xi,dx,h,z,col in [(2.11,.963,.29,.11,'409f76'),(2.81,.78,.49,-.084,'27765f'),(3.43,1.05,.295,.12,'54ac65'),(4.12,.966,.36,-.075,'358e79')]:
        box((xi*sign,2.105+h*.5,z*sign),(dx,h,.664),col,CLOTH)
    box((2.57*sign,2.61,-.014),(.34,.157,.34),'87bf6e',CLOTH)
    box((3.66*sign,2.459,.119),(.256,.19,.264),'e2b65c',PAINT)
    box((4.81*sign,1.14,.494*sign),(.55,.48,.035),BRASS,METAL)
# Letterbox and winged "99" table clock, both facing up for the battle camera.
joint('Timebird',(0,0,6.2))
lathe((0,0,0),[(-2.2,.25),(-1.,2.74),(-.73,3.01),(-.52,2.997),(-.49,2.6)],[INDIGO,AZURE,BRASS,GOLD,TEAL],METAL,16)
lathe((0,0,0),[(-.506,2.562),(-.301,2.371),(.07,2.35),(.23,2.078)],[INK,BRASS,HONEY,INDIGO],METAL,20)
for k in range(12):
    local((0,0,0),'Y',k*pi/6)
    box((0,.271,-1.882),(.155 if k%3==0 else .09,.055,.249),GOLD if k%3 else AQUA,HOT)
local()
for sign in SIDES:
    x=.657*sign
    # Raised digits use a ring, a sloped stem and a tail.
    arc((x,.382,-.352),.463,.137,CREAM,HOT,n=14,depth=6)
    path([(x+.452,.386,-.352),(x+.402,.386,.379),(x+.198,.386,.718),(x-.328,.386,.862)],.147,GOLD,HOT,7)
    for k in range(3):
        blade((sign*2.04,-.11,.68*k-.818),(sign*(5.42-.72*k),.477+.18*k,k*.87-1.886),.91-.17*k,[PAPER,HONEY,CORAL][k],SILK,-.16)
for k in range(3):
    box(((k-1)*.539,.175,2.),(.24,.312,.914),CORAL if k==1 else GOLD,PAINT,.093,rot('Y',-.38*(k-1)))
joint('Ledge',(0,0,16.45))
box((0,-1.09,0),(11.984,1.87,4.68),INDIGO,PAINT,.377)
box((0,-.383,0),(11.944,.518,4.702),STEEL,METAL,.233)
box((0,-.119,0),(11.757,.127,4.579),STONE,PAINT,.048)
box((0,-.009,1.99),(11.631,.092,.126),AQUA,GLOW)
for x in (-5.,-2.5,0,2.5,5.):
    box((x,-.048,-.1),(2.412,.079,3.51),TEAL if abs(x)>4 else STONE,PAINT)
    box((x,.009,1.28),(1.86,.052,.078),BRASS,METAL)
for side in SIDES:
    p=(side*4.123,.04,-.046)
    lathe(p,[(0,.98),(.32,1.132),(.411,1.083),(.454,.96)],[STEEL,INDIGO,GOLD,TEAL],PAINT,9)
    for k in range(11):
        a=k*2.39
        local((side*4.123,.443,-.046),'Y',a)
        blade((.035,0,.048),(.878-.13*cos(k),.72+.681*sin(k*3.51),-.137),.538,[TURF,LIME,JADE2,TEAL][k%4],SILK,.195)
    local()
    for k in range(3):
        a=k*tau/3
        oval((side*4.123+.35*cos(a),1.26+.189*k,.411*sin(a)),(.26,.357,.26),[CORAL,CARMINE,GOLD][k],PAINT,5,3)
# A height-neutral painted inlay for the neutral-monster camps.
joint('Pad',(0,0,24.4))
lathe((0,0,0),[(-.032,.989),(.025,1.),(.071,.926),(.097,.881)],[INK,BRASS,GOLD,STEEL],PAINT,16)
lathe((0,0,0),[(.098,.741),(.103,.72)],[INDIGO,TEAL],SILK,16)
for k in range(8):
    local((0,0,0),'Y',k*pi/4)
    box((0,.096,-.82),(.108,.014,.067),AQUA if k%2 else HONEY,HOT)
local()
# Order of stuns and status markers must remain the same as the original HUD rig.
group('charms',(0,0,28))
joint('Stun')
for i in range(3):
    a=i*tau/3
    p=(cos(a)*.537,.04*sin(a),sin(a)*.537)
    local(p,'Y',-a)
    outline=[((.174 if k%2==0 else .077)*sin(k*pi/5),(.174 if k%2==0 else .077)*cos(k*pi/5)) for k in range(10)]
    panel(outline,0,.09,GOLD,HOT,.012)
    local()
arc((0.,-.038,0.),.52,.018,HONEY,GLOW,n=20,depth=4)
joint('Ink',(1.7,0,0))
lathe((0,0,0),[(-.156,.031),(-.083,.158),(.017,.142),(.126,.056),(.2,.004)],[INDIGO,LILAC,'dd91fc',LILAC,HONEY],GLOW,8)
joint('Shield',(3.85,0,0))
for i in range(6):
    local((0,0,0),'Y',i*tau/6.)
    panel([(0,-.591),(.392,-.32),(.406,.256),(0,.456),(-.406,.256),(-.392,-.32)],-1.139,.052,AQUA,GLOW,.012)
    panel([(0,-.381),(.29,-.163),(.20,.247),(0,.327),(-.20,.247),(-.29,-.163)],-1.184,.035,JADE,PAINT)
    panel([(0,-.124),(.092,.018),(0,.174),(-.092,.018)],-1.215,.021,HONEY,HOT)
local()
joint('Boost',(7.2,0,0))
for i in range(4):
    local((0,0,0),'Y',i*tau/4)
    for j in range(2):
        panel([(0,.039+j*.27),(.21,-.085+j*.27),(.21,.091+j*.27),(0,.215+j*.27),(-.21,.091+j*.27),(-.21,-.085+j*.27)],-.957,.047,HONEY if j else AQUA,HOT)
local()
joint('Mute',(9.04,0,0))
arc((0,.04,0),.293,.044,RED,GLOW,n=16,A=rot('X',pi/2))
rod((-.174,-.159,0),(.183,.249,0),.051,CREAM,HOT,6)
joint('Bind',(11.2,0,0))
for i in range(8):
    local((0,0,0),'Y',i*pi/4)
    blade((0,0,-.682),(0,.63,-.788),.23,GOLD,METAL,.17)
local()
arc((0,.12,0),.727,.056,HONEY,GLOW,n=20,depth=5)
