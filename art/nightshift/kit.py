"""Bright desk toys and river kit. Stable names are the existing animation pivots."""
from forge import *
MANGO='f6b626'; TANGERINE='fd783c'; CORAL='ff5443'; VIOLET='904ce5'
TURQ='20b8c9'; COBALT='326dce'; PEACH='ff9382'; APPLE='8dcb38'
def grin(z,y,w,cheek=False):
    box((0,y,z),(w,w*.49,.027),INK,SILK,.013,rounds=2)
    for s in SIDES:
        oval((s*w*.256,y+.011,z+.014),(.047*w,.074*w,.007),MINT,HOT,7,4)
        if cheek:box((s*w*.307,y-.019,z+.017),(.14*w,.016*w,.007),CORAL,GLOW,.002)
        box((s*w*.055,y-w*.063,z+.017),(.146*w,.031*w,.005),PAPER,HOT,.002,rot('Z',s*.551))
def marker(p,col,r=.045):
    x,y,z=p
    badge((x,y,z),r,BRASS,METAL,'Y',16,.012)
    badge((x,y+.011,z),r*.84,CREAM,PAINT,'Y',16,.007)
    local((x,y+.019,z),'X',pi/2)
    panel([(0,.69*r),(.157*r,.127*r),(.68*r,0),(.157*r,-.126*r),(0,-.69*r),(-.157*r,-.126*r),(-.68*r,0),(-.157*r,.126*r)],0,.003,col)
    local()
def clip(p,col,r):
    x,y,z=p
    path([(x+s*r,y,z+t*r) for s,t in [(-.27,.64),(-.34,.47),(-.34,-.78),(-.16,-.98),(.19,-.98),(.33,-.76),(.33,.76),(.18,.93),(-.03,.93),(-.16,.776),(-.16,-.55),(-.04,-.655),(.14,-.54),(.14,.45)]],r*.078,col,METAL,6)
def stationery():
    for j,(name,c) in enumerate([('pistol',VIOLET),('smg',APPLE),('lmg',COBALT),('shotgun',TURQ),('doublebarrel','cd7954'),('rifle',MANGO),('dmr','cde9df')]):
        group('kit_'+name,(-4+j*1.33,.71,0))
        joint('Body')
        if j in (0,1,2):
            # Tiny dot punch, push-pin tin and desktop ring binder.
            l=[.49,.697,.937][j];w=[.175,.207,.284][j];h=[.151,.178,.201][j]
            z=-l*.414
            box((0,.017,z),(w,h,l),c,PAINT,w*.309,rounds=3)
            box((0,-h*.41,z),(w*1.025,h*.31,l*.982),INK,SILK,h*.14,rounds=2)
            box((0,.023,z),(w*1.01,.031,l*.987),BRASS,METAL,.014)
            box((0,-.122,.004),(w*.83,.266,.171),INDIGO,PAINT,.048,rot('X',-.194),rounds=2)
            box((0,-.19,.015),(w*.89,.052,.188),c,PAINT,.021)
            box((0,.03,l*.061),(w*.891,.133,.09),c,PAINT,.042,rounds=2)
            grin(l*.061+.041,.031,w*.83,True)
            marker((0,.017+h*.5,-.098),c,w*.279)
            if j==0:
                for s in SIDES:rod((s*.063,0,-.037),(s*.102,0,-.037),.064,CREAM,METAL,11)
                box((0,.101,-.286),(.104,.042,.194),LILAC,PAINT,.021)
            elif j==1:
                for i in range(4):
                    z=-.227-.076*i
                    oval((0,.111,z),(.084,.036,.044),TURQ if i in [1,2] else HONEY,PAINT,10,5)
                    for s in SIDES:
                        rod((s*.086,.029,z),(s*.129,.029,z),.032,INK,METAL,8)
                        rod((s*.129,.029,z),(s*.139,.029,z),.024,APPLE,GLOW,8)
            else:
                for j2 in range(7):
                    z=-.23-j2*.074
                    arc((0,.013,z),.136,.016,GOLD,METAL,n=14,A=rot('X',pi*.5))
                    box((0,.131,z),(.185,.024,.059),ICE if j2<2 else TEAL,PAINT,.011)
            joint('Pages',(0,-.14,-.33))
            t=.355 if j==0 else 0
            width=[.116,.112,.31][j]
            box((0,-.132,t),(width,.266,width*.9),INK,PAINT,.036,rounds=2)
            box((0,-.239,t),(width+.034,.07,width+.017),c,PAINT,.022)
            for k in range(3):
                box((0,-.068-k*.038,t+width*.454),(width*.7,.023,.016),MINT if k==0 else STEAM,GLOW if not k else PAINT,.006)
        if j==3:
            box((0,.011,-.291),(.296,.221,.584),TURQ,PAINT,.069,rounds=2)
            box((0,-.083,-.282),(.301,.036,.554),GOLD,METAL,.015)
            box((0,.096,-.141),(.214,.083,.23),CREAM,PAINT,.036)
            box((0,-.181,0),(.141,.272,.159),TEAL,PAINT,.047)
            grin(.009,.016,.221,True)
            clip((0,.141,-.146),GOLD,.092)
            for s in SIDES:path([(.091*s,.031,-.459),(.139*s,.039,-.661),(.121*s,.037,-.826),(.082*s,.031,-.889),(0,.031,-.894)],.054,TURQ,PAINT,12)
            for s in SIDES:
                joint('ClipBadge'+str(s),(.166*s,.045,-.29))
                rod((-.036*s,0,0),(.023*s,0,0),.071,BRASS,METAL,12)
            joint('Pump',(0,-.08,-.61))
            box((0,0,0),(.351,.134,.255),INDIGO,SILK,.058,rounds=2)
            for dz in [-.058,0,.058]:box((0,.014,dz),(.36,.102,.03),CREAM,PAINT,.014)
            joint('Pages',(0,-.14,-.33))
            box((0,-.06,0),(.168,.181,.189),CREAM,PAINT,.051)
            clip((0,.028,0),GOLD,.065)
        if j==4:
            box((0,-.042,.022),(.272,.202,.382),c,PAINT,.072,rounds=2)
            box((0,-.119,.216),(.236,.177,.242),INK,PAINT,.079)
            box((0,-.174,.027),(.142,.244,.143),c,PAINT,.049)
            marker((0,.057,.043),CORAL,.061)
            grin(.213,-.036,.194)
            joint('BreakAction',(0,.01,-.20))
            for s in SIDES:
                path([(0,.038,.118),(.092*s,.041,-.031),(.101*s,.041,-.517),(.064*s,.039,-.608),(0,.04,-.619)],.061,c,PAINT,12)
                path([(.017*s,.087,.112),(.067*s,.091,-.003),(.067*s,.091,-.509),(.031*s,.091,-.563)],.016,GOLD,METAL,8)
            box((0,-.046,-.264),(.296,.05,.315),BRASS,METAL,.018)
            joint('Pages',(0,-.14,-.33))
            for s in SIDES:clip((s*.056,.083,.089),GOLD,.117)
        if j in (5,6):
            core=MANGO if j==5 else 'dddacf'
            rod((0,.012,.097),(0,.012,-.726),.097,core,PAINT,10,.091,.036)
            for z,paint,r in [(.09,TEAL,.068),(.048,BRASS,.094),(-.087,INK,.100),(-.146,GOLD,.099),(-.501,TEAL,.094),(-.584,GOLD,.094),(-.662,c,.092)]:
                rod((0,.012,z),(0,.012,z-.039),r,paint,METAL,12,r,.011)
            box((0,-.121,-.042),(.123,.236,.123),INDIGO,SILK,.047)
            box((0,.102,-.305),(.126,.042,.284),TEAL,PAINT,.019)
            for k in range(5):
                box((0,.124,-.218-.041*k),(.084,.018,.021),MINT if k<3 else STEAM,GLOW if k<3 else SILK,.007)
            rod((0,.012,-.706),(0,.012,-.917),.084,BRASS,METAL,10,.027)
            oval((0,.012,-.932),(.025,.025,.029),ICE,HOT,8,4)
            if j==6:
                box((0,-.054,.186),(.153,.153,.252),TEAL,PAINT,.048)
                for s in SIDES:
                    blade((s*.074,.054,-.367),(s*.176,.093,-.115),.063,TURQ,PAINT)
            joint('Pages',(0,-.14,-.33))
            rod((0,.088,0),(0,-.136,0),.049,TURQ if j==6 else TEAL,PAINT,10)
            rod((0,-.124,0),(0,-.169,0),.062,GOLD,METAL,10)
    group('kit_knife',(5.53,.39,0))
    joint('Body')
    box((0,.02,0),(.111,.314,.086),MANGO,PAINT,.039,rounds=2)
    box((0,.024,-.036),(.069,.201,.033),INDIGO,PAINT,.016)
    box((0,.074,-.059),(.054,.091,.025),CORAL,PAINT,.011)
    box((0,.265,0),(.076,.248,.024),STEAM,METAL,.011)
    for i in range(3):box((0,.196+i*.073,-.014),(.068,.013,.004),PAPER,METAL,.001,rot('Z',.183))
stationery()

def fishing():
    for i,name in enumerate(['rod_basic','rod_pro','rod_light','rod_heavy','rod_magnet','rod_net']):
        group('kit_'+name,(-3.5+1.22*i,.135,2.37))
        joint('Body')
        c=['b77144',COBALT,TURQ,MANGO,CORAL,VIOLET][i]
        r=.045 if i in [2,4] else .053 if i>1 else .07
        lo=-.123 if i in [2,3,4] else 0.
        lathe((0,0,0),[(lo,r*.87),(lo+.024,r),(lo+.058,r),(lo+.112,r*.89),(.239,r*.87),(.304,r),(.34,r*.61)],
              [TEAL,BRASS,TEAL,c,INDIGO,c,GOLD],PAINT,10)
        for k in range(5):
            y=lo+.132+k*.023
            rod((0,y,0),(0,y+.012,0),r*.947,STEEL if k!=2 else c,SILK,10)
        if i==5:
            rod((0,.32,0),(0,.521,0),.031,GOLD,METAL,8)
            joint('NetMesh',(0,.51,0))
            arc((0,.127,0),.242,.026,VIOLET,PAINT,n=19,A=rot('X',pi*.5))
            for j in range(-3,4):
                off0=j*.061
                d=sqrt(.242**2-off0**2)
                rod((off0,.127-d,.006),(off0,.127+d,.006),.007,MINT,SILK,5)
                rod((-d,.127+off0,-.006),(d,.127+off0,-.006),.007,STEAM,SILK,5)
            continue
        maxy=1.84288 if i<2 else 1.325
        z=-.143 if i<2 else -.057
        shaft=[(0,.273,0)]
        for k in range(1,16):
            a=k/15
            shaft.append((0,.273+(maxy-.307)*a,z*a*a))
        path(shaft,0,[c if j%5!=4 else GOLD for j in range(16)],METAL,10,[r*(.706-.55*j/15) for j in range(16)])
        rod((0,maxy-.063,z),(0,maxy,z),.013,MINT,GLOW,8,.009)
        for k in range(4,16,3):
            x,y,t=shaft[k]
            arc((x,y,t-.041),.041-k*.0014,.009,BRASS,METAL,n=9)
        rod((-.064,.288,-.088),(.068,.288,-.088),.086,INK,SILK,12,.086,.02)
        for s in SIDES:
            for idx,(w,color) in enumerate([(.096,BRASS),(.079,c),(.044,CREAM)]):
                rod((s*(.053+.016*idx),.288,-.088),(s*(.073+.016*idx),.288,-.088),w,color,PAINT,12,w,.008)
        path([(-.103,.288,-.088),(-.146,.288,-.088),(-.152,.232,-.167)],.012,GOLD,METAL,7)
        rod((-.151,.232,-.167),(-.212,.232,-.167),.026,c,PAINT,8,.029)
        if i==4:
            arc((0,.457,-.046),.073,.017,CORAL,PAINT,.122,pi+.146,n=14,A=rot('X',pi*.5))
fishing()
def supports():
    names=['bandage','repair_kit','coffee_flask','flash_note','decoy_alarm','folding_cover','tape_trap','scan_note']
    for i,name in enumerate(names):
        group('kit_'+name,(-3.5+i,.207,3.41))
        joint('Body')
        if i==0:
            lathe((0,.051,0),[(-.12,.121),(-.11,.136),(-.021,.134),(.021,.142),(.105,.139),(.122,.123)], [PAPER,CREAM,CREAM,PAPER,CREAM,HONEY],SILK,16)
            badge((0,.176,0),.064,INK,SILK,'Y',13)
            for s in SIDES:
                for a in [0,pi/2]:box((0,.044,s*.141),(.128,.039,.02),CORAL,PAINT,.009,rot('Z',a))
        if i==1:
            box((0,.048,0),(.342,.254,.21),TURQ,PAINT,.053,rounds=2)
            for s in SIDES:
                box((.111*s,.068,0),(.048,.235,.231),INDIGO,PAINT,.021)
                badge((0,.051,s*.109),.069,GOLD,METAL,'Z',6)
            path([(-.093,.132,0),(-.078,.217,0),(.076,.217,0),(.09,.13,0)],.019,CREAM,METAL,8)
        if i==2:
            lathe((0,0,0),[(-.125,.091),(-.086,.103),(.185,.104),(.244,.08),(.281,.078),(.296,.067)], [BRASS,INDIGO,PEACH,BRASS,TEAL,CREAM],PAINT,16)
            for y in [.011,.068,.137]:arc((0,y,0),.102,.011,WINE if y==.068 else BRASS,METAL,n=14)
            for s in SIDES:
                oval((0,.066,.105*s),(.053,.067,.016),CREAM,PAINT,8,5)
                oval((0,.066,.117*s),(.027,.048,.011),'883f35',SILK,8,5,rot('Z',-.429))
        if i in (3,7):
            c=MANGO if i==3 else VIOLET
            for j in range(3):
                box((0,.095,.029*j),(.25,.294,.034),[INK,CREAM,c][j],PAINT,.014,rot('Z',-.056*j))
            if i==3:star((0,.091,.083),.096,CREAM,HOT,.756)
            else:
                for j in [-1,0,1]:
                    box((0,.091+j*.065,.082),(.176,.018,.016),MINT,GLOW,.005)
                arc((0,.1,.09),.097,.01,HONEY,METAL,n=12,A=rot('X',pi*.5))
        if i==4:
            rod((0,.056,-.098),(0,.056,.117),.143,CORAL,PAINT,16,.147,.039)
            rod((0,.056,.102),(0,.056,.128),.121,INDIGO,METAL,16)
            for j in range(12):
                a=j*pi/6
                box((.097*sin(a),.056+.097*cos(a),.138),(.012,.026,.013),HONEY,HOT,.004,rot('Z',-a))
            rod((0,.056,.145),(.057,.082,.145),.009,CREAM,GLOW,7)
            rod((0,.056,.145),(-.031,.132,.145),.009,CREAM,GLOW,7)
            for s in SIDES:oval((s*.107,.176,0),(.081,.059,.084),GOLD,METAL,9,5)
        if i==5:
            for j in [-1,0,1]:
                box((j*.105,.079,0),(.103,.362,.069),TEAL if j else TURQ,PAINT,.028,rot('Y',-.316*j))
                box((j*.098,.149,.048),(.041,.104,.021),MINT,GLOW,.01,rot('Z',-.354))
        if i==6:
            for k in range(-3,4):
                arc((0,.061,k*.019),.122,.018,CREAM if abs(k)==3 else MANGO,PAINT,n=19,A=rot('X',pi/2))
            box((.108,.187,.013),(.153,.019,.133),MANGO,PAINT,.008,rot('Z',-.067))
supports()
