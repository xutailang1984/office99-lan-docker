"""River gear and supplies. Stable names are the existing animation pivots."""
from forge import *
MANGO='f6b626'; TANGERINE='fd783c'; CORAL='ff5443'; VIOLET='904ce5'
TURQ='20b8c9'; COBALT='326dce'; PEACH='ff9382'; APPLE='8dcb38'
def stationery():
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
