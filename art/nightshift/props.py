"""One mesh per material state; normalized collision-sized cover and office pickups."""
from forge import *
RED='f35145'; AQUA='3de1b8'; CORAL='ed5d42'; AMBER='ef9b38'; PAPERBLUE='b4d8fd'; VIOLET='734fb3'
def label(x,y,z,w,h,c=PAPER,n=2):
    box((x,y,z),(w,h,.012),c,PAINT,.004)
    for k in range(n):
        box((x-w*.051*k,y+h*.217-k*h*.26,z-.009),(w*(.69-.10*k),h*.112,.009),WINE if k==0 else INDIGO)
def mailing(p=(0,.5,0),dim=(1.,1.,1.),c=AMBER):
    x,y,z=p; w,h,d=dim
    box(p,(w,h,d),'bf7845',CLOTH,.062*w)
    box((x,y+h*.414,z),(w*1.003,h*.164,d*1.004),c,PAINT,.033*w)
    box((x-.136*w,y,z),(w*.16,h*1.009,d*1.016),HONEY,SILK,.018*w)
    box((x,y+h*.483,z),(w*1.009,h*.038,d*.131),BRASS,SILK,.009*w)
    label(x+w*.196,y+h*.006,z-d*.507,w*.352,h*.31)
    for side in SIDES:
        box((x+side*w*.452,y-h*.386,z),(w*.098,h*.173,d*1.013),TEAL,PAINT,.02*w)
def flaw(z):
    pts=[(.119,.16,z),(.039,.323,z),(.151,.46,z),(.086,.569,z),(.24,.752,z)]
    path(pts,.024,INK,CLOTH,5,smooth=False)
    path([pts[2],(.284,.513,z),(.334,.442,z)],.012,WINE,CLOTH,5)
def cabinet(opened,damaged):
    box((0,.49,0),(.984,.974,.988),INDIGO,PAINT,.049)
    for s in SIDES:
        box((.473*s,.44,-.499),(.042,.815,.034),BRASS,METAL,.014)
        box((.437*s,.056,0),(.126,.103,.981),INK,METAL,.027)
    box((0,.951,0),(1,.098,1),TEAL,PAINT,.033)
    label(0,.947,-.515,.41,.064,HONEY,1)
    for i in range(4):
        pull=.367 if i==1 and opened else 0
        a=.094 if i==2 and damaged else 0
        y=.155+.212*i
        if pull:
            box((0,y-.039,-.66),(.828,.106,.423),INK,PAINT,.021)
            for t in range(4):
                box((0,y+.045,-.566-.073*t),(.613,.112,.067),[CREAM,GOLD,TEAL,AQUA][t],CLOTH,.017,rot('X',-.22))
        local((0,y,-.52-pull),'Z',a)
        box((0,0,0),(.849,.197,.091),STEEL if i%2 else TEAL,PAINT,.021)
        label(-.07,.017,-.053,.267,.063,CREAM,1)
        box((-.071,-.043,-.073),(.294,.027,.061),BRASS,METAL,.012)
        badge((.336,.023,-.053),.026,AQUA if opened else GOLD,GLOW,'Z',8,.013)
    local()
def body(kind,state):
    broken=state=='damaged';opened=state=='open'
    if kind=='crate':
        mailing()
    elif kind=='barrel':
        lathe((0,0,0),[(0,.422),(.052,.498),(.153,.5),(.180,.46),(.81,.46),(.86,.5),(.939,.5),(.98,.451)],[TEAL,BRASS,TEAL,JADE,JADE,TEAL,GOLD,STEEL],METAL,16)
        arc((0,.976,0),.396,.023,HONEY,METAL,n=16)
        rod((.193,.97,.032),(.193,.998,.032),.082,INK,METAL,9)
        box((0,.503,-.459),(.334,.289,.049),HONEY,PAINT,.022,rot('Z',pi/4))
        box((0,.553,-.498),(.043,.136,.024),INK,PAINT,.01)
        badge((0,.418,-.49),.027,INK,PAINT,'Z',8,.021)
    elif kind=='barricade':
        box((0,.53,0),(1,.821,.361),TEAL,PAINT,.037)
        for s in SIDES:
            box((s*.38,.50,0),(.089,1.,.52),INDIGO,METAL,.031)
            box((s*.38,.07,0),(.221,.14,1),INK,CLOTH,.053)
            for j in [-1,0,1]:
                box((j*.237,.56,s*.202),(.143,.39,.041),AMBER if j else PAPER,PAINT,.017,rot('Z',-.369))
            box((0,.871,s*.196),(.63,.039,.041),GOLD,GLOW,.012)
    elif kind=='archive_cabinet':cabinet(opened,broken)
    elif kind=='partition_panel':
        box((0,.5,0),(1,1,1),TEAL,PAINT,.017)
        for n in [0,1]:
            local((0,0,0),'Y',pi*n)
            box((0,.515,-.51),(.841,.904,.017),JADE,PAINT,.007)
            for s in SIDES:box((s*.432,.5,-.537),(.026,.947,.019),BRASS,METAL,.006)
            for i in range(4):box((-.223+i*.151,.239,-.526),(.095,.047,.009),STEEL)
            label(-.044,.657,-.537,.542,.127,HONEY,2)
            label(.082,.441,-.549,.352,.171,CREAM,3)
            if broken:flaw(-.573)
        local()
    elif kind=='copier_shell':
        box((0,.469,0),(.989,.942,.982),PAPERBLUE,PAINT,.082)
        box((0,.158,-.022),(.949,.247,.96),INDIGO,METAL,.041)
        box((0,.341,-.486),(.894,.182,.048),TEAL,PAINT,.022)
        box((0,.41,-.527),(.686,.043,.071),CREAM,CLOTH,.015)
        box((0,.714,-.486),(.921,.296,.069),INDIGO,METAL,.033)
        for s in SIDES:
            for i in range(3):box((s*(.267+i*.054),.72,-.53),(.031,.141,.012),JADE,PAINT,.006)
        box((0,.72,-.537),(.223,.157,.028),'fff569' if state=='armed' else 'ffad42',HOT if state=='armed' else GLOW,.013)
        box((0,.934,0),(1,.13,.989),TEAL,PAINT,.045)
        if state=='armed':
            for s in SIDES:box((s*.411,.901,-.466),(.08,.049,.115),RED,HOT,.021)
        if broken:flaw(-.55)
    elif kind=='supply_locker':
        box((0,.5,0),(.998,.995,.983),TEAL,PAINT,.038)
        box((0,.49,-.49),(.86,.876,.043),JADE if not opened else INDIGO,PAINT,.019)
        for j in range(3):
            box((0,.784-.049*j,-.525),(.636,.024,.028),INK,METAL,.009)
            box((0,.781-.049*j,-.543),(.547,.01,.011),AQUA if opened else STEAM,SILK,.004)
        label(-.038,.53,-.53,.478,.134,HONEY,2)
        box((.28,.343,-.53),(.074,.226,.067),BRASS,METAL,.032)
        if broken:flaw(-.564)
    elif kind=='cable_reel':
        box((0,.085,0),(.944,.162,.976),INDIGO,METAL,.047)
        rod((-.431,.53,0),(.431,.53,0),.429,JADE,PAINT,14)
        for i in range(7):
            rod((-.357+.105*i,.53,0),(-.267+.105*i,.53,0),.468,AMBER if i%2 else WINE,SILK,14,.466,.032)
        for s in SIDES:
            rod((s*.374,.522,0),(s*.496,.522,0),.498,TEAL,METAL,14,.489,.028)
            rod((s*.493,.52,0),(s*.507,.52,0),.268,GOLD,METAL,12)
        if broken:flaw(-.494)
    elif kind=='notice_board':
        box((0,.5,0),(1,1,1),INDIGO,PAINT,.031)
        box((0,.523,-.47),(.922,.866,.146),'ae6e4f',CLOTH,.027)
        for i in range(4):
            x=-.314+.206*i;y=.616+sin(i*4.09)*.104
            label(x,y,-.561,.177,.291,[HONEY,ICE,'e69abd',PAPER][i],3)
            badge((x,y+.126,-.588),.019,WINE,METAL,'Z',6,.023)
        if broken:flaw(-.588)
    elif kind=='punch_clock':
        box((0,.524,0),(.955,.939,.922),CORAL,PAINT,.091)
        box((0,.107,0),(.992,.204,1.),INDIGO,METAL,.072)
        box((0,.634,-.452),(.797,.437,.106),TEAL,PAINT,.049)
        for s in SIDES:
            for j in (0,1):box((s*(.112+.156*j),.668,-.507),(.112,.154,.021),AQUA,GLOW,.009)
        box((0,.32,-.482),(.661,.069,.046),INK,CLOTH,.021)
        if broken:flaw(-.53)
    if kind in ['punch_clock','cable_reel','supply_locker','notice_board','archive_cabinet']:
        if opened:
            for s in SIDES:box((s*.091,.126+s*.024,-.564),(.229,.043,.039),MINT,HOT,.016,rot('Z',s*.564))
        else:box((0,.128,-.559),(.257,.039,.043),GOLD,GLOW,.014)
for i,k in enumerate(['crate','barrel','barricade','archive_cabinet','partition_panel','copier_shell','supply_locker','cable_reel','punch_clock','notice_board']):
    for j,v in enumerate(['base'] if i<3 else ['intact','damaged']+([] if k=='partition_panel' else ['armed' if k=='copier_shell' else 'open'])):
        group('cover_'+k,((i%5)*2,j*1.4,(i//5)*2))
        joint(v)
        body(k,v)

def scavenging():
    group('scavenge',(3,0,5))
    joint('Parcel')
    mailing((0,0,0),(.63,.439,.478),'cb7b35')
    box((0,0,-.254),(.348,.211,.017),JADE,SILK,.006)
    for a in [0,pi/2]:box((0,0,-.267),(.147,.042,.014),MINT,HOT,.004,rot('Z',a))
    joint('Backpack',(-2,0,0))
    box((0,.245,0),(.481,.488,.346),TEAL,SILK,.099,rounds=2)
    box((0,.354,-.088),(.46,.221,.209),JADE,PAINT,.078,rounds=2)
    box((0,.16,-.173),(.384,.232,.146),INK,PAINT,.051)
    for s in SIDES:
        box((.133*s,.334,-.182),(.062,.132,.076),BRASS,METAL,.017)
        box((.133*s,.357,-.21),(.031,.061,.038),HONEY,GLOW,.009)
        path([(s*.107,.426,0),(s*.094,.564,0),(0,.583,0)],.026,AMBER,PAINT,8)
    star((0,.15,-.253),.081,MINT,HOT)
    joint('Debris',(2,0,0))
    for i in range(5):
        box((-.228+i*.107,.076+.044*(i%2),.097*cos(i*2.1)),(.203,.139,.221),[TEAL,STEEL,CREAM,GOLD,CORAL][i],METAL,.044,rot('Y',i*.81))
    for j in range(2):arc((.095-.175*j,.186,.031),.119,.022,GOLD,METAL,n=12,A=rot('X',.41+j*.26))
    joint('Desk',(4,0,0))
    box((0,.532,0),(1.39,.137,.69),TEAL,PAINT,.053)
    box((0,.594,0),(1.388,.059,.691),BRASS,METAL,.028)
    for s in SIDES:
        box((s*.538,.261,0),(.165,.5,.526),INDIGO,METAL,.057)
        box((s*.527,.047,0),(.241,.094,.643),JADE,PAINT,.041)
    box((0,.767,.157),(.196,.32,.087),STEEL,METAL,.038)
    box((0,.909,.152),(.773,.442,.091),INK,PAINT,.042)
    box((0,.909,.097),(.706,.373,.027),TEAL,PAINT,.012)
    box((0,.91,.078),(.259,.159,.012),MINT,HOT,.005)
    for s in SIDES:box((s*.064,.934,.065),(.158,.018,.012),JADE,PAINT,.005,rot('Z',s*.575))
    for j in range(3):
        box((0,.644,-.114-.044*j),(.41,.032,.039),ICE if j==2 else STEEL,SILK,.011)
    for j in range(4):
        box((-.465,.626+.017*j,.076),(.286,.017,.361),[GOLD,CREAM,TEAL,HONEY][j],CLOTH,.007,rot('Y',-.1*j))
    rod((.501,.605,-.078),(.501,.787,-.078),.078,CORAL,PAINT,10,.081,.013)
    badge((.501,.788,-.078),.062,WINE,CLOTH,'Y',12,.01)
    joint('Tower',(-4,0,0))
    lathe((0,0,0),[(.183,.575),(.357,.681),(.516,.542),(1.225,.507),(1.431,.446),(1.51,.241),(3.21,.232),(3.318,.517),(3.43,.476)],
        [INK,JADE,BRASS,TEAL,INDIGO,BRASS,STEEL,JADE,TEAL],METAL,8,smooth=False)
    for j in range(3):arc((0,1.852+j*.481,0),.246,.048,[MINT,AMBER,MINT][j],GLOW,n=12)
    box((0,.845,-.446),(.526,.462,.151),INK,PAINT,.058)
    for s in SIDES:box((s*.081,.762,-.529),(.202,.046,.021),GOLD,METAL,.012,rot('Z',s*.535))
    joint('Mascot',(-4,3.6,0))
    box((0,-.12,-.25),(.92,.17,1.65),TEAL,PAINT,.079,rounds=2)
    box((0,.048,.367),(.829,.507,.443),WINE,SILK,.137,rounds=2)
    box((0,.32,-.254),(.919,.29,1.631),CORAL,PAINT,.141,rounds=3)
    box((0,.126,-1.024),(.807,.492,.244),CORAL,PAINT,.118)
    box((0,.107,-1.13),(.641,.304,.091),INDIGO,METAL,.043)
    for s in SIDES:
        oval((s*.162,.11,-1.179),(.045,.086,.031),HONEY,HOT,9,4)
        rod((.381*s,.141,.29),(.462*s,.141,.29),.186,BRASS,METAL,10)
    badge((0,.461,-.014),.236,CREAM,PAINT,'Y',16,.022)
    joint('Tabs',(-4,3.6,0))
    box((0,-.021,-.643),(.661,.083,1.132),STEEL,METAL,.037)
    box((0,0,-1.193),(.483,.151,.181),INK,PAINT,.041)
    box((0,0,-1.287),(.296,.062,.028),MINT,GLOW,.012)
    joint('Worktop',(6,0,0))
    box((0,.474,0),(.899,.939,.652),INDIGO,PAINT,.074)
    box((0,.501,-.327),(.78,.718,.043),TEAL,PAINT,.021)
    box((0,.31,-.368),(.32,.055,.066),GOLD,METAL,.017)
    for x in [-.294,.294]:box((x,.112,-.313),(.163,.061,.089),JADE,PAINT,.017)
    box((0,1.007,0),(1.02,.107,.779),BRASS,METAL,.049)
    for z in [-.341,.341]:box((0,.987,z),(.796,.019,.112),AQUA,GLOW,.009)
scavenging()
