"""Office park. Keep opaque landmarks inside the existing footprint.
Low-growing planting and ground graphics stay outside player sight lines.
"""
from forge import *
import random
rnd=random.Random(207)
ORANGE='ff7541'; POPPY='ff4156'; LIME='b8e34b'; PLUM='6c52bb'; PETAL='ffacc2'
def rosette(at,col,w):
    x,y,z=at
    for i in range(5):
        a=i*tau/5
        oval((x+w*.54*sin(a),y,z+w*.54*cos(a)),(w*.34,w*.287,w*.6),col,SILK,6,3,rot('Y',a))
    oval((x,y+w*.23,z),(.43*w,.33*w,.43*w),GOLD,PAINT,6,3)
group('park')
joint('Daisies',(-3.,0,0.))
for i in range(12):
    a=rnd.random()*tau
    r=.19+.379*rnd.random()
    blade((cos(a)*r*.36,-.035,r*.36*sin(a)),(r*cos(a),.156+.278*rnd.random(),r*sin(a)),.064+rnd.random()*.037,[JADE,'81bf50','428769','58d592'][i%4],SILK,sin(a)*.09)
for i in range(3):
    x=(i-1)*.246;y=.187+.071*i;z=.092*(i%2)
    rod((x*.4,0,0),(x,y,z),.012,'367b4e',SILK,6)
    rosette((x,y,z),[CREAM,POPPY,HONEY][i],.074)
joint('Reed',(-1.,0,0.))
for j in range(7):
    x=.10*(j-3)
    h=.446+.285*rnd.random()
    if j%2==0:
        rod((x,-.18,.0),(x,h,.048),.012,'69873d',SILK,5)
        rod((x,h-.185,.035),(x,h+.013,.048),.032,BRASS,SILK,6,.039)
    blade((x,-.156,0.0),(x*1.421,.37+.119*sin(j),.123*cos(j)),.052,LIME if j%2 else JADE,CLOTH,.051)
joint('Sedge',(1.,0,0))
for i in range(8):
    a=tau*i/8
    blade((.02*cos(a),-.02,.02*sin(a)),(.426*cos(a),.076+.152*rnd.random(),.426*sin(a)),.076,['72a449','39ad7a','569449'][i%3],CLOTH)
joint('FarMarker',(2.4,0,0))
lathe((0,0,0),[(-.2,.19),(.09,.22),(.17,.168),(1.5,.098),(1.76,.144),(1.8,.21),(1.98,.18),(2.17,.10)],[INK,STEEL,BRASS,TEAL,INK,ORANGE,RED,CREAM],PAINT,10)
for y in [.28,.46,1.42]:badge((0,y,0),.16,GOLD,GLOW,'Y',10,.058)
badge((0,1.94,0),.20,ORANGE,HOT,'Y',10,.167)
joint('Canopy',(0,0,6))
for s in SIDES:
    for j in SIDES:
        box((s*3.6,1.7,j*3.6),(.22,3.4,.22),TEAL,METAL,.041)
        for y in [.26,2.93]:box((s*3.6,y,j*3.6),(.327,.273,.327),GOLD,METAL,.046)
        path([(s*3.6,2.73,j*3.6),(s*3.42,3.21,j*3.6),(s*2.84,3.44,j*3.6)],.055,BRASS,METAL,7)
        oval((s*3.1,2.97,j*3.1),(.18,.284,.18),HONEY,GLOW,9,5)
        rod((s*3.1,3.42,j*3.1),(s*3.1,3.,j*3.1),.035,BRASS,METAL)
box((0,3.43,0),(8.02,.167,8.02),TEAL,METAL,.073)
for j in range(15):
    x=(j-7)*.528
    c=CREAM if j%2==0 else ORANGE
    box((x,3.561,0),(.524,.152,7.975),c,CLOTH,.042)
    for s in SIDES:
        box((x,3.35,s*3.987),(.519,.368,.087),c,CLOTH,.037)
        oval((x,3.19,s*3.987),(.26,.163,.047),c,CLOTH,8,4)
for j in SIDES:
    for h in range(4):
        t=(h-1.5)*1.53
        box((3*j,3.312,t),(.17,.082,1.39),HONEY,GLOW,.035)
# Non-interactive remnants. Keep the original 1 x 1 x 1 bounding box.
for i,col in enumerate([STEAM,'849eae','899590']):
    joint('Plinth'+str(i),(i*1.3-1.3,0,-3.))
    box((0,.475,0),(1,.95,1),col,CLOTH,.056)
    box((0,.94,0),(.988,.117,.988),STEEL,PAINT,.032)
    box((0,.974,0),(.98,.05,.98),CREAM if i==1 else STEAM,PAINT,.02)
    for j in range(4):
        local((0,0,0),'Y',j*pi*.5)
        box((0,.535,-.491),(.89,.503,.034),TEAL,METAL,.017)
        box((0,.27,-.494),(.88,.061,.039),ORANGE if i==0 else GOLD,METAL,.017)
        for k in range(6):
            box(((k-2.5)*.131,.546,-.513),(.037,.351,.02),INDIGO if i else STEEL,METAL)
        for s in SIDES:box((s*.404,.103,-.493),(.063,.202,.029),INK,METAL)
    local()
# Double-sided map signs with an icon for each type of district.
for i,id in enumerate(['water','salvage','hunt','supply','rest']):
    c=['299bea','16d6b2','ec6055','ed8839','9756ee'][i]
    joint('Sign_'+id,((i-2)*1.51,0,-1.1))
    lathe((0,0,0),[(-.24,.144),(.12,.175),(.221,.094),(1.76,.061),(1.806,.136)],[STEEL,INK,GOLD,TEAL,STEAM],METAL,8)
    for j in range(2):
        local((0,2.10,0),'Y',j*pi)
        box((0,0,-.049),(.967,.865,.129),INK,METAL,.056)
        box((0,0,-.118),(.863,.767,.041),c,PAINT,.018)
        if id=='water':
            oval((0,0,-.159),(.205,.115,.024),PAPER,GLOW,10,4)
            panel([(-.104,0),(-.288,.161),(-.288,-.16)],-.165,.032,PAPER,GLOW)
            badge((.112,.031,-.18),.023,INK,METAL)
        elif id=='salvage':
            box((0,-.044,-.159),(.52,.29,.039),CREAM,GLOW,.013)
            path([(-.117,.077,-.156),(-.092,.181,-.156),(.092,.181,-.156),(.117,.077,-.156)],.021,CREAM,GLOW,6)
            box((0,-.044,-.187),(.055,.074,.019),TEAL,SILK)
        elif id=='supply':
            box((0,0,-.15),(.539,.356,.04),CREAM,GLOW,.019)
            for s in SIDES:rod((s*.264,.16,-.177),(0,-.03,-.177),.024,INK,METAL,6)
        elif id=='hunt':
            for h in [-.086,.086]:
                for s in SIDES:rod((s*.206,h+.07,-.151),(0,h-.071,-.151),.038,PAPER,GLOW,7)
        else:
            lathe((-.017,-.019,-.19),[(-.136,.131,.016),(.127,.19,.021)],CREAM,GLOW,10)
            rod((-.226,-.21,-.16),(.226,-.21,-.16),.019,PAPER,GLOW,6)
            arc((.159,.007,-.172),.09,.021,PAPER,GLOW,A=rot('X',pi/2),n=11)
    local()
# Place suspended, graphic landmarks above destinations. The designs and
# profiles deliberately differ so the destinations also read in greyscale.
group("landmark",(0,0,-8))
def rigging(c):
    for s in SIDES:
        for z in SIDES:
            rod((s*.514,-1.46,z*.288),(s*.8,-.48,z*.51),.015,BRASS,METAL,5)
    box((0,-1.49,0),(1.22,.253,.714),TEAL,METAL,.049)
    box((0,-1.618,0),(.762,.087,.587),c,HOT,.023)
    for s in SIDES:
        box((s*.475,-1.666,0),(.199,.279,.429),BRASS,METAL,.035)
        badge((s*.48,-1.842,0),.087,c,HOT,'Y',8,.067)
def petals(t,c,d):
    for j in range(6):
        a=tau*j/6
        blade((.6*cos(a),t,.6*sin(a)),(1.23*cos(a),t+d,1.23*sin(a)),.205,c,METAL,.08)
joint("supply",(-5,0,0))
rigging(ORANGE)
oval((0,.22,0),(1.598,.955,.88),ORANGE,PAINT,20,11)
for i in range(3):
    x=-.51+i*.51
    arc((x,.22,0),.937 if i==1 else .882,.032,CREAM,PAINT,n=18,A=rot('Z',pi/2))
for side in SIDES:
    local((0,.197,side*.851),'Y',0 if side<0 else pi)
    box((0,0,0),(1.49,.844,.136),PAPER,SILK,.061)
    for j in SIDES:
        rod((j*.737,.384,-.071),(0,-.067,-.071),.052,WINE,PAINT,7)
    badge((0,-.07,-.114),.183,RED,PAINT)
    star((0,-.07,-.166),.131,HONEY)
local()
panel([(-.82,.2),(-1.84,.88),(-1.81,-.41)],0,.129,WINE,METAL)
for s in SIDES:blade((-.86,0,0),(-1.872,-.302,s*1.035),.215,HONEY,GLOW)
joint("hunt",(0.,0.,0.))
rigging(POPPY)
for j in range(4):
    local((0,.15,0.),'Y',j*pi/2.)
    panel([(0.,.377),(-.41,.892),(-.61,.552),(-.51,-.21),(0.,-.49),(.51,-.21),(.61,.552),(.41,.892)],-.692,.139,RED,PAINT,.04)
    for s in SIDES: rod((0,.004,-.779),(s*.351,.231,-.779),.07,HONEY,GLOW,6)
local()
lathe((0,0,0),[(-.56,.63),(-.385,.923),(-.24,.681),(.644,.741),(.83,.94),(.997,.621),(1.089,.31)],[INK,BRASS,TEAL,INK,BRASS,STEEL,RED],METAL,12)
petals(.655,BRASS,.773)
oval((0,1.2,0),(.381,.38,.369),ORANGE,HOT,10,6)
joint("salvage",(5,0,0))
rigging(MINT)
box((0,.102,0),(2.283,1.68,1.24),JADE,PAINT,.243,rounds=2)
box((0,.342,0),(2.309,.919,1.34),TEAL,METAL,.18)
for z in SIDES:
    box((0.,.27,z*.694),(.579,.427,.205),GOLD,METAL,.065)
    box((0.,.29,z*.804),(.276,.16,.048),PAPER,HOT,.012)
for s in SIDES:
    for i in range(3):
        blade((s*.979,i*.176-.43,0),(s*(1.54+i*.337),.45+.417*i,.07),.247,[JADE,'63d9c1',CREAM][i],PAINT,.22*s)
    rod((s*.521,.755,0.),(s*.5,1.345,0.),.127,GOLD,METAL)
rod((-.54,1.324,0.),(.54,1.324,0.),.134,BRASS,METAL)
joint("water",(9,0,0))
rigging(ICE)
oval((0,.15,0),(1.446,.805,.76),'3389d7',PAINT,19,9)
oval((-.32,-.082,0),(1.032,.458,.773),CREAM,CLOTH,15,6)
for s in SIDES:
    oval((-.775,.274,s*.628),(.207,.196,.057),INK,METAL,11,7)
    oval((-.828,.32,s*.673),(.077,.061,.037),PAPER,HOT,9,5)
    blade((.54,.1,.384*s),(.99,.588,s*1.27),.295,ICE,GEM,.1*s)
panel([(1.108,.185),(1.934,.825),(1.726,.062),(1.909,-.62)],0,.188,TEAL,PAINT,.057)
blade((-.469,.808,0),(.569,1.316,0),.193,GOLD,PAINT)
