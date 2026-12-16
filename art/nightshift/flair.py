"""A single tinted surface per travelling spell, including its tapering train.
The local -Z direction and origin agree with the existing presentation nodes.
"""
from forge import *
AQUA='4be9ff'
SKY='94faff'
ORCHID='d778ff'
BERRY='f84272'
APRICOT='ff994d'
GREEN='a8fc71'
group('sign')
def train(pairs,length=1.2):
    for x,y,w,c in pairs:
        path([(x*.45,y*.55,-.19),(x,y,.06),(x*.76,y*1.13,length*.46),
              (x*.51,y*.88,length*.72),(x*.14,y*.31,length)],0,c,HOT,5,
             [.008,w,w*.77,w*.39,.002],.59,(0,1,0))
def crest(z,s,ink):
    local((0,.09,z),'X',pi*.5)
    panel([(0,-s),(.23*s,-.22*s),(.87*s,0),(.22*s,.21*s),(0,s),
           (-.22*s,.21*s),(-.87*s,0),(-.22*s,-.21*s)],0,.048,ink,HOT)
    local()
def stream(pigment,cols=(AQUA,PAPER)):
    a,b=cols
    train([(-.68,.01,.071,a),(.68,.01,.071,a),(0.,.085,.116,b)])
    oval((0,.025,-.07),(.29,.216,.35),pigment,HOT,9,5)
    for side in SIDES:
        pts=[(side*.079,.035,-.67),(side*.51,.036,-.26),(side*.956,0.,.14),(side*.745,.003,.37)]
        path(pts,0,pigment,GLOW,6,[.031,.106,.109,.007],.72,guide=(0,1,0))
        path([(x,y+.063,z+.065) for x,y,z in pts],.029,b,HOT,5)
    crest(-.06,.281,b)
joint('leaf',(0,0,0))
stream(GREEN)
joint('sun',(2.5,0,0))
stream(GOLD)
for side in SIDES:
    blade((side*.21,.036,-.047),(side*.814,.092,.692),.175,AQUA,HOT,side*.071)
joint('chime',(5.,0,0))
for i in range(3):
    r=.91-i*.174
    path([(r*sin(a),.046*cos(a),i*.27-.035-r*.32*cos(a)) for a in [k*pi/10 for k in range(-5,6)]],.074,[AQUA,PAPER,ORCHID][i],HOT,6)
    for side in SIDES:oval((side*r,.03,.27*i),(.086,.086,.086),GOLD,HOT,7,4)
for i in range(3):
    x=.211*(i-1)
    rod((x,.042,.37),(x,.042,.47+.14*(i%2)),.052,SKY,HOT,6)
joint('prism',(7.5,0,0))
for side in SIDES:
    for d in SIDES:
        path([(side*.32,.02,d*.42),(side*.804,.02,d*.42),(side*.903,.02,d*.327),(side*.903,.02,d*.098)],.053,AQUA,HOT,6)
        rod((side*.823,.012,d*.312),(side*.823,.036,d*.312+.31),.036,ORCHID,HOT)
crest(0,.48,PAPER)
train([(0.,0.,.19,LILAC)])
joint('folio',(10,0,0))
for s in SIDES:
    # A sharp crease down the centre and a darker folded underside.
    p=[(s*.006,.081,-.593),(s*.913,.113,.348),(s*.125,.04,.172)]
    stack([p,[(x,y-.049,z) for x,y,z in p]],PAPER,GLOW,False)
    rod(p[0],p[1],.023,AQUA,HOT,6,.053)
    p=[(0,.05,-.55),(s*.113,.021,.169),(.0,-.169,.303)]
    stack([p,[(x+.018,y,z) for x,y,z in p]],GOLD,METAL,False)
    rod((s*.324,.105,-.106),(s*.661,.132,.225),.024,BERRY,GLOW,6)
train([(-.67,.057,.043,AQUA),(.67,.057,.043,AQUA),(0,.046,.055,PAPER)],.92)
joint('latte',(0,0,2.7))
train([(.0,.0,.21,AQUA),(.48,.063,.061,HONEY),(-.29,.11,.087,CREAM)])
oval((0,0,-.05),(.74,.232,.379),'bf622e',GLOW,12,6)
for j in range(2):
    r=.68-j*.225
    path([(r*cos(a),.115+.049*j,-.036+r*.4*sin(a)) for a in [k*tau/14 for k in range(15)]],.035,[HONEY,CREAM][j],HOT,6)
for side in SIDES:oval((side*.102,.213,-.026),(.144,.055,.119),PAPER,HOT,8,4,rot('Y',side*.26))
joint('ink',(2.5,0,2.7))
train([(-.37,.056,.12,AQUA),(.32,.083,.077,ORCHID),(.0,-.081,.15,'874bfc')],1.244)
for x,y,z,r in [(0,0,-.019,.373),(-.641,.07,.21,.099),(.67,.12,.055,.129),(.518,-.016,.541,.106)]:
    oval((x,y,z),(r*1.56,r*.77,r),'9a51fd',GLOW,9,5)
    oval((x-.084*r,y+r*.65,z-r*.338),(r*.61,r*.167,r*.281),PAPER,HOT,7,4)
joint('clip',(5,0,2.7))
path([(-.777,0,-.55),(-.792,0,.115),(-.64,0,.253),(.64,.0,.253),(.792,0,.115),(.777,0,-.55)],.107,GOLD,HOT,8)
for s in SIDES:rod((s*.777,.014,-.57),(s*.777,.014,-.36),.119,PAPER,HOT,8)
train([(-.61,0,.082,AQUA),(.61,0,.082,AQUA)],1.062)
joint('loop',(7.5,0,2.7))
arc((0,0,-.09),.55,.10,HONEY,HOT,-pi*.17,pi*1.56,21,depth=7)
arc((0,0,-.09),.37,.039,AQUA,HOT,-pi*.17,pi*1.56,16,depth=6)
crest(-.115,.264,PAPER)
train([(-.51,.01,.061,AQUA),(.51,.01,.061,AQUA)])
joint('press',(10,0,2.7))
for y,w,h,c,m in [(.061,1.,.122,WINE,PAINT),(.151,.97,.092,BERRY,GLOW),(.233,1.03,.105,GOLD,METAL),(.339,.93,.148,'9d2964',PAINT),(.436,.762,.07,CREAM,PAINT)]:
    box((0,y,0),(w,h,w*.762),c,m,.034)
lathe((0,.433,0),[(0,.31),(.071,.251),(.181,.118),(.23,.12),(.256,.179),(.308,.204),(.399,.222),(.472,.18),(.52,.094),(.537,.013)],[GOLD,BRASS,WINE,HONEY,BERRY,RED,BERRY,BERRY,HONEY,HONEY],PAINT,14)
for side in SIDES:
    badge((0,.307,side*.390),.082,AQUA,HOT,'Z',4,.051)
# PVE has no team palette. Keep the effect a single, small opaque draw.
group('glint',(0,0,5.4))
for i,(key,c) in enumerate([('slow_bolt',ORCHID),('paper_bolt',HONEY),('archive_spread',APRICOT),('power_bolt','ffce3f'),('electric_bolt',MINT)]):
    joint(key,(i*1.36,0,0))
    if i==1 or i==2:
        for j in SIDES:
            p=[(0,.048,-.19),(j*.175,.069,.116),(0,-.03,.115)]
            stack([p,[(x,y-.024,z) for x,y,z in p]],PAPER,GLOW,False)
            rod(p[0],p[1],.008,c,HOT,5,.02)
    else:
        oval((0,0,-.048),(.132,.118,.163),c,HOT,8,4)
        arc((0,0,-.042),.172,.019,PAPER,HOT,n=12,A=rot('X',.981+i*.355),depth=4)
    train([(-.105,.039,.022,c),(.094,-.04,.018,c),(0.,0.,.046,PAPER)],.639)
# Wide status motifs use a single mesh and the same material as flight.
group('sigil',(0,0,7.64))
joint('haste')
for i in range(3):
    z=i*.404-.286
    path([(-.56,.273,z+.28),(-.07,.293,z-.085),(.07,.293,z-.085),(.56,.273,z+.28)],0,AQUA if i!=1 else PAPER,HOT,6,[.01,.094,.094,.01],.452,(0,1,0))
joint('guard',(2.5,0,0))
for i in range(3):
    x=(i-1)*.623
    local((x,1.07,-.966+abs(x)*.244),'Y',x*.628)
    r=.393
    outline=[(.96*r*cos(j*pi/3+pi/6),r*1.937*sin(j*pi/3+pi/6)) for j in range(6)]
    panel(outline,0.,.069,'4a80ce',GLOW,.017)
    path([(u,v,-.06) for u,v in outline+[outline[0]]],.034,AQUA,HOT,6)
    star((0,1.04,-1.04),.237,GOLD,HOT,.81) if i==1 else None
    local()
joint('bind',(5.,0,0))
for i in SIDES:
    a=[(j/21)*tau for j in range(22)]
    pts=[(.72*cos(q),.69+i*.22*sin(q),.635*sin(q)) for q in a]
    path(pts,.097,BERRY if i==1 else AQUA,GLOW,7,squash=.63,guide=(0,1,0))
    path([(x,y+.067,z) for x,y,z in pts],.022,PAPER,HOT,6,guide=(0,1,0))
for i in range(3):badge((.162*(i-1),.69,-.679),.086 if i==1 else .052,GOLD,HOT,'Z',4,.044)
joint('overload',(7.5,0,0))
for k in range(4):
    a=tau*k/4
    pts=[(.778*cos(a+t*.146),.167+t*.247,.778*sin(a+t*.146)) for t in range(8)]
    path(pts,0,AQUA if k%2 else GOLD,HOT,6,[.01,.07,.114,.106,.091,.073,.053,.003])
