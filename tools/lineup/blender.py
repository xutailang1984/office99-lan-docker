"""Office99 / Roof at Nine. Integer brick plans authored directly for each pivot.
The portrait planes, cloth folds, tools and silhouettes all start on an empty lattice.
"""
import os,sys
from pathlib import Path
sys.dont_write_bytecode=True
root=Path(__file__).resolve().parents[2]
work=Path(os.environ['OFFICE99_VOX_OUT']).resolve()
assert work.is_relative_to((root/'.runtime').resolve()) and work.name in ('studio','light')
sys.path.insert(0,str(Path(__file__).parent))
from gridwork import Lattice, Bench, tint
from costumes import CUT, dress
from portraits import face_bricks, hair_bricks, PEOPLE
tier=os.environ['OFFICE99_TIER']
assert tier in ('studio','light')
control=os.getenv("OFFICE99_FACE_CONTROL")=="1"
if control:assert tier=="studio" and work.parent.name=="control"
bench=Bench(tier,work)
fine=tier=='studio'
N='17223c'; D='293555'; K='10142d'; W='ffefce'; P='fff7e8'; M='8aabc5'
G='f5bc52'; H='ffe398'; B='b96633'; R='e74c50'; L='83dce4'; T='47738b'
PAINT=.38; STEEL=.64; HOT=.91
sides=(-1,1)
# Livery, deep fold, key light, hair, complexion, highlight, iris.
cast={
 'printer':     ('dc375f','79143c','ff7160','442039','ffc196','ffbe72','883450'),
 'lecturer':    ('8452e9','3e277d','b38aff','e8e8ff','ffc7a4','78eeff','3562a4'),
 'stapler':     ('f08a1c','a93525','ffcb45','533044','ce8055','ffda60','633231'),
 'archer':      ('85cf32','176546','cbe942','15384b','e49c69','daff6b','227769'),
 'courier':     ('1ac6b8','135379','7afbd9','cbf7ed','e3946d','5effdf','166798'),
 'mechanic':    ('f66523','922d20','ffb138','ffc066','bd6f47','ffbb39','8c3c27'),
 'barista':     ('fd7074','9a2d51','ffad8c','843549','ffd1ab','ffe580','853339'),
 'broadcaster': ('ce4ec9','643089','ff92dc','54255d','c68157','ffadf9','863474'),
 'guardian':    ('3570d9','183369','66aeff','acdefb','b6754f','89eeff','376f9f'),
 'custodian':   ('0ea797','195274','57d8bf','1c3655','dda779','a4ffd8','146562')
}
def joint(name,p):
    global grid,b,f,sl,pl,st,stud
    assert name not in parts
    grid=Lattice(tier,2 if name=='Face' and not control else 1)
    b=grid.block;f=grid.center;sl=grid.slab;pl=grid.plate;st=grid.steps;stud=grid.stud
    parts[name]=p,grid
    return grid
def accent(x,y,z,w,col=H):
    if fine:b(x,y,z-.5,x+w,y+.5,z+.5,col,PAINT)
def goldtag(x,y,z,w=6):
    f(x,y,z,w,3,1,G,STEEL)
    f(x,y,z-.5,w-2,1,1,P)

def face():
    joint('Head',(0,head,0))
    masked=who in ('courier','custodian','mechanic','guardian')
    if masked:
        sl(-8,-6,7,7,shade,cut=2)
        sl(-6,5,10,9,N,cut=2)
        sl(-4,4,11,10,c,cut=3)
        sl(4,9,10,8,shade,cut=2)
        # Protective visor. Each has a different eye pattern and chin guard.
        pl(0,.5,-9,19,10,4,K,PAINT,2)
        f(0,4,-11,14,2,2,D)
        for s in sides:
            f(10*s,0,0,4,10,8,shade)
            f(11*s,0,-2,4,6,6,G,STEEL)
            f(12*s,0,-3,4,3,4,hi,PAINT)
            if who=='mechanic':
                pl(s*5,0,-11,9,9,3,B,STEEL,2)
                pl(s*5,0,-12,9,8,3,G,STEEL,2)
                pl(s*5,0,-13,7,6,3,N,cut=1)
                f(s*5,-.5,-14,4,3,2,'ff9c39',HOT)
                f(s*4,1,-15,2,2,1,W,HOT)
                f(0,-6,-10,9,5,4,D)
                for i in (-3,0,3):f(i,-6,-12,1,3,2,M)
            elif who=='guardian':
                f(s*5,.5,-11,6,2,2,gem,HOT)
                f(s*3,-.5,-11,2,2,2,P,HOT)
                for i in range(3):f(s*(8-i*2),-3-i,-10,4,3,4,shade if i!=2 else c,STEEL)
                f(0,-1,-12,2,12,2,G,STEEL)
            elif who=='courier':
                f(s*6,1,-11,5,2,2,gem,HOT)
                f(s*3,0,-11,3,2,2,P,HOT)
                f(s*6,-3,-11,4,1,1,c)
                f(s*3,-5,-10,6,2,3,shade)
                f(s*5,-6,-9,5,2,3,R)
            else:
                f(s*5,0,-11,3,4,2,gem,HOT)
                f(s*6,2,-11,4,1,2,P,PAINT)
                f(s*6,-3,-11,4,1,2,hi)
                f(0,-6,-10,7,1,2,G,STEEL)
            if fine:
                f(s*8,3,-11.5,1,1,1,L,HOT)
                f(s*11,-1,-5,2,1,2,H)
        if who=='guardian':stud(0,4,-13,gem,HOT)
    else:
        assert who in PEOPLE
        hair_bricks(grid,who,cast[who])
    hat()
    if not masked:
        joint('Face',(0,head,0))
        face_bricks(grid,who,cast[who])

def hat():
    if stamp:
        # Registrar cap. A stack of rim, gilded lip, lacquer and brass stamp.
        for y,h,r,d,color in [(8,2,15,13,shade),(10,1,16,14,G),(11,2,14,12,c),
                              (13,3,11,10,shade),(16,4,12,11,c),(20,2,13,12,G),(22,1,11,10,hi)]:
            sl(y,y+h,r,d,color,STEEL if color==G else PAINT,cut=2)
        f(0,15,-11,9,6,3,shade)
        stud(0,16,-13,H,STEEL,1.25)
        for s in sides:
            f(s*11,14,1,4,4,7,G,STEEL);f(s*14,12,3,2,8,2,R)
            f(s*15,6,3,3,6,4,hi);f(s*15,2,3,2,3,3,G,STEEL)
        if fine:accent(-7,16,-11,14)
    elif who=='lecturer':
        for y,h,x,z,q,color in [(8,1,17,15,4,G),(9,2,18,15,4,shade),(11,1,15,13,4,c),
                              (12,2,12,10,3,N),(14,1,12,10,3,gem),(15,3,11,9,2,shade),
                              (18,2,9,8,2,c),(20,3,6,6,1,hi),(23,2,4,4,1,G)]:
            sl(y,y+h,x,z,color,HOT if color==gem else PAINT,q)
        # Flat-sided five-step crown with a folded film strip and north star.
        stud(-3,14,-11,H,HOT,1.5)
        for i in range(4):f(4+i*2,11,-14,1,1,2,H)
        f(9,15,-7,4,7,5,c)
        f(12,17,-7,3,6,4,hi)
        if fine:
            for i in range(-3,4):f(i*2,9,-15,1,.5,1,G,STEEL)
    elif who=='stapler':
        sl(6,9,12,10,shade,cut=2)
        sl(9,13,12,11,c,cut=2)
        sl(13,15,10,9,hi,cut=2)
        sl(15,16,7,6,G,cut=2)
        sl(7,9,12,8,c,cut=3,z=-9)
        f(0,7,-16,18,1,3,shade)
        pl(-3,10,-11,9,7,2,shade);f(-3,10,-12,6,3,2,P)
        for s in sides:
            f(s*12,7,2,3,3,7,hi)
            f(s*14,9,4,3,4,3,W)
        if fine:
            for j in [-4,-3,-1]:f(j,10,-13,.5,2,1,B)
    elif who=='archer':
        # Lime crests with a divided head wrap and two prongs.
        sl(7,12,12,10,shade,cut=3)
        sl(12,14,11,9,c,cut=3)
        for s in sides:
            for i in range(4):
                f(s*(8+2*i),9+3*i,2+2*i,6-i,6,5,c if i<3 else hi)
                f(s*(9+2*i),10+3*i,2*i,3,4,2,hi)
        for i in range(4):
            f(1-i*2,12+i*3,i,9-i*2,6,7-i,shade if i<2 else c)
        f(0,9,-11,8,4,2,hi);stud(0,8,-12,G,STEEL)
    elif who=='courier':
        sl(5,9,12,11,shade,cut=2)
        sl(9,12,11,10,c,cut=2)
        sl(12,14,8,8,hi,cut=2)
        f(0,6,-11,16,2,3,c)
        for s in sides:
            for i in range(3):
                f(s*(11+2*i),6+i*3,3+i*3,5-i,7-i,6,hi if i==1 else c)
                f(s*(11+2*i),6+i*3,1+i*3,3,5-i,3,W)
            f(s*11,1,7,6,4,9,W)
        for j in range(3):f(3-j*2,8+j, -11+2*j,5,2,3,G)
        f(0,13,9,6,4,9,hair)
    elif who=='mechanic':
        sl(5,9,13,12,c,cut=3);sl(9,13,12,11,c,cut=3)
        sl(13,16,10,8,hi,cut=3)
        f(0,7,-11,17,2,7,shade)
        f(0,12,0,5,11,16,hi)
        for s in sides:
            f(s*9,9,-10,4,5,5,shade)
            for i in (0,3):f(s*12,8+i,-3,3,2,7,G,STEEL)
        pl(0,11,-11,8,8,5,N,cut=2);pl(0,11,-14,6,6,2,G,STEEL);stud(0,11,-15,W,HOT)
    elif who=='barista':
        sl(8,10,12,11,shade,cut=3)
        sl(10,12,14,13,W,cut=4)
        sl(12,16,14,12,P,cut=3,x=-1)
        sl(16,18,11,9,W,cut=3,x=-2)
        f(-3,19,0,4,3,4,c)
        for i,j in [(0,3),(3,0),(0,-3),(-3,0)]:
            f(9+i,10+j,-10,4,4,3,c)
        f(9,10,-12,4,4,3,G,STEEL)
        if fine:f(9,10,-14,2,2,1,H)
        f(-12,7,2,4,5,8,hi)
        f(-14,4,6,4,6,4,c)
    elif who=='broadcaster':
        sl(9,13,10,9,hair,cut=2)
        for s in sides:
            pl(s*11,10,1,11,12,11,hair,cut=3)
            pl(s*11,10,-5,8,8,3,tint(hair,1.34),cut=2)
            f(s*9,7,-6,8,3,3,hi)
            f(s*12,12,-7,3,4,2,gem,HOT)
        for j in range(3):
            f(-5+4*j,8+j*2,-7,6,5,8,c if j==1 else shade)
    elif who=='guardian':
        sl(4,8,12,11,shade,cut=2);sl(8,12,13,10,c,cut=2)
        f(0,8,0,5,9,22,hi)
        for s in sides:
            for i in range(3):f(s*(10+2*i),9+i*3,3+i,5-i,5,6,hi if i==0 else W)
            f(s*6,5,-11,10,2,4,shade)
            f(s*6,6,-12,9,1,3,G,STEEL)
        f(0,7,-11,2,11,3,G,STEEL)
    else:
        # The caretaker wears an upturned bucket lid with a foamy tuft.
        for y,h,x,z,color in [(6,2,17,15,shade),(8,1,18,15,G),(9,2,15,12,c),(11,3,12,9,shade),
                              (14,3,8,7,c),(17,2,6,5,hi)]:
            sl(y,y+h,x,z,color,PAINT,cut=3)
        for j in range(3):f(1+j*2,19+j*3,0,6-j*2,5,4,P if j==2 else gem)
        f(-11,6,-11,3,8,3,G);f(-11,2,-11,3,4,4,gem,HOT)


def tools():
    if who=='printer':
        # Carry the stamp on two handles, keeping the seal and the thumbs visible.
        joint('Press',(0,CUT[who].shoulder,0))
        for y,h,w,d,color in [(-19,2,29,18,shade),(-17,1.5,33,21,G),(-15.5,4,32,20,c),(-11.5,1.5,30,18,hi),(-10,1,26,16,shade)]:
            sl(y,y+h,w*.5,d*.5,color,STEEL if color==G else PAINT,2,z=-21)
        pl(0,-13.5,-31,11,5,3,shade)
        stud(0,-13.5,-32.5,H,STEEL)
        for s in sides:
            f(12*s,-7,-21,4,8,5,G,STEEL)
            f(12*s,-8,-21,5,2,6,W)
            f(12*s,-6,-16,4,4,11,shade)
            f(12*s,-14,-31,3,4,2,shade)
            f(12*s,-14,-32,1.5,2,1,G,STEEL)
        f(0,-6,-21,27,4,6,shade)
        f(0,-4,-21,26,2,5,c)
        f(0,-5,-24,12,1,1,G,STEEL)
        for j in (-10,-5,0,5,10):f(j,-19,-21,3,2,10,R)
        if fine:
            for j in range(-3,4):f(j*4,-16.5,-31.5,1,1,1,H)
        joint('Slip',(0,torso,.32))
        sl(-4,11,10,6,shade,cut=2)
        f(0,8,5,21,6,6,G,STEEL)
        f(0,8,6,18,6,6,P)
        f(0,2,6,14,6,3,c)
        f(0,3,8,10,2,2,G,STEEL)
        f(-6,3,8,3,4,2,B,STEEL)
        stud(6,3,8,H)
        for j in range(6):
            f(4+2.5*j,10+min(3,j)*3,5-j,6,6,3,W if j%2 else P)
        f(18,14,0,10,12,2,P)
        for y in (13,16,18):f(18,y,-1,7 if y!=13 else 4,1,1,T)
        f(15,11,-1,4,4,2,c)
        joint('Writ',(0,head+.395,.24))
        for s in sides:
            for j,(x,y,z) in enumerate([(8,1,-4),(11,4,-1),(15,5,3),(19,4,6),(23,2,10),(25,-2,12),(26,-6,14)]):
                f(s*x,y,z,6,5,6, [G,G,B,W,P,W,c][j])
                if fine:f(s*x,y+2,z-3,3,1,1,H)
            f(s*26,-9,14,5,2,5,G,STEEL)
    elif who=='lecturer':
        joint('Lens',(.841,torso+.42,.075))
        sl(-10,10,12,18,shade,cut=3,z=-1)
        sl(7,11,11,16,W,cut=3,z=-2)
        f(0,11,-3,15,3,12,G,STEEL)
        pl(0,-1,17,18,14,3,c)
        f(0,0,19,14,9,2,N)
        for y in (-3,0,3):f(0,y,20,13,2,2,hi if y else 'cb98ff')
        for s in sides:f(s*8,6,18,3,3,2,G,STEEL)
        for s in sides:
            for j in range(4):f(12*s,0,8-4*j,2,11,2,hi if j!=2 else G)
            f(8*s,-8,-10,7,7,11,c)
        for z,w,d,co,q in [(-17,21,6,N,4),(-21,23,4,G,5),(-25,19,6,N,4),(-28,20,2,hi,4),
                            (-30,22,3,c,5),(-32,21,2,G,4),(-34,18,3,N,4),(-36,14,2,'328dcb',3),
                            (-37,11,2,gem,2),(-38,7,1,P,1)]:
            pl(0,0,z,w,w,d,co,HOT if co in (gem,P) else PAINT,q)
        f(13,-4,-8,4,6,7,G,STEEL);stud(14,-4,-12,N)
        if fine:
            for i in range(4):f(11,1,12-i*4,3,2,1,G)
            f(-3,4,-38,2,2,1,P,HOT)
        for s,side in zip(sides,['L','R']):
            joint('Stand'+side,(.841+s*.12,torso+.24,-.605))
            f(0,-8,0,4,17,4,N)
            f(0,-16,0,5,4,5,G,STEEL)
            f(0,-27,0,3,22,3,shade)
            f(0,-39,0,6,3,7,G,STEEL)
        joint('Reel',(1.081,torso+.92,.375))
        f(0,-10,-3,7,13,8,N)
        for x,col in [(-5,G),(0,c),(5,G)]:
            for j in range(-4,5):
                f(x,j*2,0,4 if x else 9,2,[9,15,17,19,19,19,17,15,9][j+4],col,STEEL if x else PAINT)
        for s in sides:
            for y,z in [(5,0),(0,5),(-5,0),(0,-5)]:f(s*7,y,z,2,4,4,N)
            f(s*7,0,0,3,4,4,gem,HOT)
        joint('Pointer',(-CUT[who].arm,CUT[who].shoulder-.501,-.29))
        for j in range(8):f(0,2*j,-2*j,2,4,4,B if j%2 else G,STEEL)
        f(0,15,-15,4,4,4,N);stud(0,18,-17,gem,HOT,1.5)
        f(0,18,-17,4,4,4,gem,HOT)
        joint('Orrery',(0,head+.316,.04))
        # Three independent film cartridges orbit a stepped crown.
        for x,z in [(-18,-9),(16,-12),(3,18)]:
            f(x,0,z,8,7,5,G,STEEL)
            f(x,0,z,6,5,7,N)
            f(x,0,z,4,3,8,gem,HOT)
            f(x,4,z,2,3,2,H)
        for s in sides:
            for i in range(4):f(s*(16-i*3),4+i*3,8,5,4,2,G,STEEL)
        f(0,15,8,14,2,2,G,STEEL)
        stud(0,16,6,P,HOT,1.5)


    elif who=='stapler':
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        # Orange clamp and the sliding tray, offset to reveal the breast pocket.
        f(-6,-3,-10,26,5,25,shade)
        f(-6,-5,-11,21,4,23,N)
        f(-6,0,-11,24,2,22,W)
        f(0,-3,1,6,6,8,shade)
        for j in range(3):
            f(-6,1+j,-14+j*2,17,1,21,P if j!=1 else 'ffca6d')
        for s in sides:
            x=-6+s*11
            f(x,3,-10,4,7,24,c)
            f(x,6,-9,4,2,19,hi)
            f(x,4,-22,5,9,4,G,STEEL)
            f(x,5,-24,3,4,2,N)
            f(x,5,-25,2,2,2,gem,HOT)
            if fine:
                for k in range(4):
                    f(x+s*2,4,-4-k*4,1,3,2,shade)
        f(-6,-1,-22,18,2,3,shade)
        for j in range(5):f(-14+4*j,0,-23,2,2,2,B,STEEL)
        joint('Lever',(CUT[who].arm,CUT[who].shoulder-.466,-.265))
        f(-6,3,-7,13,5,21,c)
        f(-6,6,-7,12,2,18,hi)
        f(-6,7,-8,9,2,12,'ffdd80')
        f(-6,3,-18,13,4,6,shade)
        f(-6,3,-21,10,2,3,N)
        for i in range(3):
            f(-9+3*i,8,-9,2,1,4,shade)
            f(-9+3*i,4,-22,2,1,2,gem,HOT)
        joint('Feeder',(0,1.21,.225))
        sl(-8,10,9,4.5,N,cut=1,z=2)
        pl(0,-1,7,14,13,3,shade)
        pl(0,0,9,11,10,2,c)
        for y,r in [(-3,5),(0,8),(3,8)]:f(0,y,10,r,1.5,2,W)
        f(0,6,7,12,2,3,G,STEEL)
        for s in sides:
            f(s*8,4,3,3,21,11,c)
            for j in range(3):f(s*9,6-j*4,4,2,2,8,hi)
        for i in range(3):
            f(0,9+i*3,1+i*2,14,11,3,W if i%2 else P)
            f(0,14+i*3,2+i*2,15,1.5,3,hi if i==1 else G)
            f(-5,14+i*3,1+i*2,4,3,4,shade)
        if fine:
            for i in range(4):f(i*2-4,18,7,1,.5,1,'bf5c3c')
        joint('Strip',(0,1.45,.265))
        for s in sides:
            for j in range(4):
                x=s*(7+2*j);y=1+j*5;z=3+j*2
                f(x,y,z,6,7,4,P if j%2 else W)
                f(x,y+2,z,7,1.5,5,c if j==1 else G,PAINT)
                f(x+2*s,y,z-2,2,2,2,shade)
                if fine:
                    f(x-s,y,z-2,2,.5,1,M)
                    f(x-s,y+1,z-2,3,.5,1,M)
    elif who=='archer':
        joint('Ribbon',(-CUT[who].arm,CUT[who].shoulder,0))
        f(0,-13,-6,7,13,8,shade)
        for i in range(3):f(3,-17+4*i,-7,3,2,6,gem,HOT)
        # Offset jaws formed from 2- and 3-stud runs. No wire-thin string in the resting pose.
        for s in sides:
            for i,(y,z,w,h) in enumerate([(6,-9,7,8),(12,-11,7,7),(17,-10,6,7),(22,-8,5,5),(25,-5,5,6),(27,-1,4,6)]):
                f(0,-13+s*y,z,w,h,6,[shade,c,hi,c,shade,G][i])
                f(1,-13+s*y,z-3,w-2,h-1,2,[c,G,G,hi,G,gem][i],PAINT)
            for y,z in [(27,3),(25,6),(22,6),(21,2)]:
                f(0,-13+s*y,z,4,4,5,hi if z==6 else shade)
            for i in range(6):f(0,-13+s*(22-i*4),5+i,2,5,2,shade)
            f(0,-13+s*23,3,5,4,3,gem,HOT)
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        f(0,0,-5,11,9,10,shade)
        f(0,1,-9,8,7,4,c)
        stud(0,1,-11,gem,HOT)
        for s in sides:
            f(s*4,7,-6,3,11,3,G,STEEL)
            f(s*2,13,-6,6,3,3,hi)
        joint('Fletch',(-.107,1.51,.133))
        sl(-3,8,8,6,shade,cut=2,z=4)
        # A fan of folded, stepped leaf slips. Distinct forks in silhouette.
        for j in range(-2,3):
            x=j*3
            p=12-abs(j)*2
            for i in range(6):
                w=[4,7,8,7,5,3][i]
                x1=x+j*i*1.25
                y=4+i*(p/3)
                z=3+i*3+(2-abs(j))*1.5
                f(x1,y,z,w,6,7,[shade,'46ad4f','8cce37','22a765',shade][j+2])
                f(x1,y+3,z,w-1,2,6,hi if i>3 else c)
                f(x1,y+4,z,2,2,5,G if i in (2,3) else gem,PAINT)
                if fine and i in (1,2,3):f(x1+2,y+4,z,1,.5,3,W)
    elif who=='courier':
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        # A taped express delivery pouch sits on the right wrist.
        f(-1,0,-3,15,10,12,'a65c39')
        f(-1,2,-3,16,8,13,'d5844f')
        f(-1,5,-3,17,3,14,'faba6c')
        f(-1,0,-3,3,14,15,W)
        f(-1,0,-3,18,13,3,G)
        f(4,1,-10,6,6,2,P)
        for i in range(3):f(4-i*.5,2.5-1.5*i,-11,4-i,.75,1,D)
        f(-6,3,-10,3,3,2,R)
        if fine:
            f(-6,3,-11,1,2,1,H)
            f(7,1,-6,1,4,4,W)
            for k in range(3):f(7.5,1,-7+k,1,2,.5,D)
        joint('Roll',(.245,torso-.17,.134))
        for x in (-1,3):
            for j in range(-2,3):f(x,j*2,1,5,2,[5,8,10,8,5][j+2],W if x==-1 else B)
        f(5,0,1,2,6,6,P)
        f(6,0,1,2,3,3,N)
        for j in range(4):
            f(2,-4-j*2,4+j*4,5,3,5,P if j!=2 else G)
            if fine:f(2,-2.5-j*2,4+j*4,3,.5,1,shade)
        joint('Scarf',(-.127,1.62,.157))
        f(0,1,0,8,5,6,R)
        for s in sides:
            for j in range(7 if s==1 else 5):
                x=s*(5+j*2)
                y=[0,2,5,6,5,4,6][j]
                f(x,y,j*6,7 if j<5 else 5,4,9,R if s==1 else P)
                f(x+s*3,y+1,j*6,2,3,7,'ff8d55' if s==1 else hi)
                if fine and j==3:
                    for h in (-1,1):f(x,y+2,j*6+h*2,6,1,1,shade)
        for j in range(3):
            joint('Tail'+str(j),(.11,torso-.08-.12*j,.317+.19*j))
            f(0,0,0,10-j*2,5,9,shade)
            f(0,1,0,8-j*2,4,11,c)
            f(0,4,0,3,3,8,gem,HOT)
            f(0,0,6,8-j*2,3,3,G if j==2 else hi)
    elif who=='mechanic':
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        f(0,-1,-6,6,37,6,'813d2c')
        for y in [-17,-7,9,13]:f(0,y,-6,8,3,8,G,STEEL)
        # Square spanner with an open jaw and a visible bite.
        for y,w in [(16,12),(19,19),(22,23)]:f(0,y,-6,w,5,10,B,STEEL)
        pl(0,19,-11,13,9,3,G,STEEL,2)
        f(0,19,-13,5,5,2,shade,STEEL)
        for s in sides:
            for i in range(4):
                f(s*(9+i//2),23+i*3,-6,7-i//2,5,9,G if i<3 else H,STEEL)
                f(s*(9+i//2),23+i*3,-11,4-i//2,4,2,hi if i<2 else G,PAINT)
        f(0,6,-10,4,7,2,shade)
        for y in (4,7):f(0,y,-11,2,2,1,gem,HOT)
        joint('Glove',(CUT[who].arm+.065,CUT[who].shoulder-.301,-.04))
        f(1,-6,-2,14,12,13,c)
        f(1,-2,-2,15,4,14,hi)
        for j in range(3):
            f(2,-10+j*3,-9,12,3,5,B,STEEL)
            f(2,-9+j*3,-11,9,1,2,G,STEEL)
        joint('Boiler',(0,torso+.07,.229))
        f(0,0,2,19,17,9,shade)
        for s in sides:
            x=s*7
            sl(-12,11,5.5,5.5,c,cut=2,x=x,z=5)
            sl(11,14,4,4,G,STEEL,2,x=x,z=5)
            sl(-14,-11,4,5,N,cut=1,x=x,z=5)
            for y in (-8,5,9):
                sl(y,y+2,6,6,W if y==5 else B,PAINT,2,x=x,z=5)
            f(x,1,10,6,8,3,shade)
            f(x,1,12,3,6,2,H)
        for j in range(3):
            joint('Valve'+str(j),(.078+.119*j,torso+.42,.322))
            f(0,4,0,3,13,3,N)
            f(0,9,0,4,4,4,gem,HOT)
            f(0,6,0,4,2,4,G,STEEL)
        joint('Gauge',(-.398,torso+.422,.199))
        f(-2,-3,0,6,12,9,shade)
        for j in range(-4,5):
            w=[10,15,18,20,20,20,18,15,10][j+4]
            f(-4,j*2,0,8,2,w,shade)
            f(-8,j*2,0,3,2,w,G,STEEL)
            f(-10,j*2,0,2,2,w-3,D)
        for s in sides:
            f(-11,5*s,0,3,7,3,R)
            f(-11,0,s*5,3,3,7,c)
        f(-12,0,0,4,5,5,gem,HOT)

    elif who=='barista':
        def cup(x,y,z,taste,handle):
            sl(y,y+1,3,3,B,STEEL,1,x,z)
            sl(y+1,y+5,4,4,taste,PAINT,1,x,z)
            sl(y+5,y+7,5,5,G,STEEL,2,x,z)
            sl(y+7,y+8,5,5,W,PAINT,2,x,z)
            sl(y+8,y+9,4,4,'894633',PAINT,1,x,z)
            f(x+1,y+9,z,3,1,3,'ecbc79')
            f(x+handle*5,y+3,z,4,1,2,H)
            f(x+handle*6,y+4,z,2,3,2,G,STEEL)
            if fine:
                f(x-1,y+9,z+1,2,.5,3,W)
                f(x,y+3,z-4,2,2,1,c)
        joint('Saucer',(-CUT[who].arm,CUT[who].shoulder,0))
        sl(-18,-16,15,13,shade,cut=5,z=-6)
        sl(-16,-14,17,14,G,STEEL,5,z=-6)
        sl(-14,-13,15,12,P,PAINT,4,z=-6)
        for x,z,t in [(-8,-4,c),(7,-3,W),(0,-12,hi)]:cup(x,-13,z,t,1 if x>=0 else -1)
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        sl(-7,-5,5,5,shade,cut=2,z=-4)
        sl(-5,3,7,7,P,PAINT,2,z=-4)
        sl(3,5,6,6,c,cut=2,z=-4)
        sl(5,7,7,7,G,STEEL,2,z=-4)
        f(0,8,-4,4,3,4,shade)
        for j in range(3):f(0,j*2-1,-11-j*2,5-j,4,5,G if j==2 else W,PAINT)
        f(0,5,-16,5,2,5,shade)
        for y,z in [(3,3),(3,6),(0,7),(-3,5)]:f(0,y,z,3,3,4,G,STEEL)
        for s in sides:stud(7*s,0,-5,c,PAINT)
        joint('SteamPot',(0,torso+.083,.245))
        sl(-11,-8,11,8,shade,cut=2,z=5)
        sl(-8,9,12,9,c,cut=3,z=5)
        sl(-3,6,13,9,P,PAINT,3,z=5)
        sl(6,9,14,10,G,STEEL,3,z=5)
        sl(9,12,9,7,W,PAINT,2,z=5)
        sl(12,16,5,5,shade,cut=2,z=5)
        f(0,15,5,12,2,8,G,STEEL)
        for s in sides:
            f(s*14,1,5,6,8,6,shade)
            f(s*15,7,5,5,8,4,H)
            f(s*17,10,5,6,5,6,c)
        stud(0,1,14,c,.26,1.75)
    elif who=='broadcaster':
        def speaker(x,y,z,r):
            f(x,y,z,8,7,9,shade)
            for j in range(4):
                w=r-10+3*j
                pl(x,y,z-4-j*3,w,w,5,[hi,c,shade,G][j],PAINT,2)
            pl(x,y,z-15,r-1,r-1,3,N,PAINT,3)
            pl(x,y,z-17,r-6,r-6,2,c,PAINT,2)
            pl(x,y,z-18,r-8,r-8,2,gem,HOT,2)
            f(x,y,z-19,5,5,2,W,HOT)
            if fine:
                for s in sides:
                    f(x+s*5,y,z-17,1,4,1,hi)
                    f(x,y+s*5,z-17,4,1,1,hi)
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        f(0,0,-2,6,10,6,N)
        f(0,3,-2,7,3,7,hi)
        speaker(0,8,-3,15)
        joint('Horn',(.611,torso+.69,.252))
        f(0,-1,3,13,11,14,shade)
        f(0,4,5,11,5,8,c)
        for s in sides:f(s*5,3,3,4,3,8,G,STEEL)
        speaker(0,0,0,20)
        joint('Headset',(0,head,0))
        for s in sides:
            for i in range(4):
                f(s*(14-i*2),6+i*3,2,4,6,5,G if i==0 else N)
            f(s*13,1,0,6,11,11,shade)
            f(s*16,1,0,5,9,9,G,STEEL)
            f(s*18,1,0,3,7,7,c)
            f(s*19,1,0,2,4,4,gem,HOT)
        f(0,16,2,18,3,5,G,STEEL)
        f(13,-2,-5,2,2,10,shade)
        f(12,-3,-9,2,2,4,shade)
        f(11,-4,-11,3,2,3,shade)
        f(9,-5,-12,3,1.5,2,N)
        f(7.5,-5,-12,3.5,3,3,N)
        f(7,-5,-13.5,1.5,1.5,1,gem,HOT)
        joint('Signal',(-.307,head+.076,.008))
        for i in range(5):
            f(-3-i,5+i*4,4,3,6,3,shade if i%2 else G,STEEL)
        for i in range(3):
            f(-11-i*2,17+i*3,3,4,4,5,hi if i==1 else gem,HOT)
        for i in range(5):
            f(-3-i*2,-3-i*4,4,6,6,6,shade if i%2 else c)
            f(-3-i*2,-3-i*4,1,3,3,3,G,STEEL)
        f(-12,-22,4,6,6,6,hi)
    elif who=='guardian':
        def drawer(x,y,z,w):
            pl(x,y,z,w,10,12,shade,cut=1)
            f(x,y,z-6,w-2,9,3,c)
            f(x,y+3,z-7,w-3,2,2,hi)
            f(x,y-1,z-8,11,4,3,B,STEEL)
            f(x,y,z-9,9,2,3,G,STEEL)
            goldtag(x,y+3,z-8,8)
            if fine:
                for s in sides:f(x+s*(w/2-2),y-2,z-8,1,1,1,M)
                accent(x-4,y+.5,z-11,8)
        for s,side in zip(sides,['L','R']):
            joint('File'+side,(s*.653,torso+.33,.139))
            f(0,1,3,23,43,20,shade)
            f(0,1,11,20,37,7,c)
            f(0,-3,15,16,20,3,shade)
            f(0,-3,17,13,18,2,c)
            f(0,2,18,11,5,2,W)
            f(-1,2,19,7,2,1,G,STEEL)
            for k in [0,1]:f(0,-6-4*k,18,10,2,2,hi)
            for k in sides:f(9*k,-11,15,4,8,3,N)
            for j in range(3):drawer(0,(j-1)*13,0,22)
            f(0,21,1,25,4,23,G,STEEL)
            f(0,23,2,21,2,21,hi)
            f(6*s,25,0,7,4,11,W)
            for i in range(3):f(12*s,-12+12*i,4,2,6,9,c)
            f(0,-20,0,23,4,22,D)
            if fine:
                for i in range(5):f(i*3-6,11,15,1,3,1,M)
        joint('Index',(0,torso+.68,.39))
        f(0,0,0,33,7,10,N)
        for j in range(7):
            x=(j-3)*5;h=[6,10,12,17,9,11,6][j]
            f(x,.5*h,1,5,h,6,hi if j%2 else c)
            f(x,h,1,5,3,7,W if j%2 else G)
            f(x,h-3,-2,3,4,1,shade)
        joint('Archive',(-CUT[who].arm,CUT[who].shoulder,0))
        f(0,-8,-9,20,35,8,N)
        for j in [-1,0,1]:drawer(0,-8+j*11,-11,20)
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        f(0,0,-4,16,11,12,shade)
        f(0,4,-4,17,6,13,c)
        f(0,0,-4,3,15,14,G,STEEL)
        goldtag(0,1,-11,10)
    elif who=='custodian':
        joint('Skiff',(0,0,0))
        sl(3,12,25,26,shade,cut=6)
        sl(9,14,27,25,c,cut=6)
        sl(14,16,24,24,W,PAINT,5)
        sl(16,17,23,22,hi,cut=4)
        f(0,7,24,26,12,8,shade)
        f(0,8,28,21,7,3,N)
        for i in range(5):f(i*4-8,8,30,3,4,2,gem if i<3 else T)
        for s in sides:
            f(s*16,12,-23,12,5,7,G,STEEL)
            f(s*16,13,-27,8,3,2,P,HOT)
            f(s*15,16,20,10,6,8,shade)
            for j in range(3):f(s*15,17,24,7,1,2,W)
        for s,side in zip(sides,['L','R']):
            joint('Track'+side,(s*.811,.29,0))
            f(0,0,0,14,12,44,N)
            f(0,6,0,15,6,42,c)
            for j in [-1,1]:
                for i in range(-3,4):
                    w=[6,10,12,12,12,10,6][i+3]
                    f(0,-2+i*2,15*j,15,2,w,D if i>-3 else N)
                    f(7*s,-2+i,15*j,3,1,w-3,G,STEEL)
                f(9*s,-2,15*j,2,4,4,B,STEEL)
            for j in range(5):
                f(7*s,2,6-j*3,3,6,2,hi)
                if fine:f(8*s,1,6-j*3,2,1,1,G)
        joint('MopWing',(0,.359,-.724))
        for s in sides:
            for j in range(4):
                f((3+6*j)*s,-1,-7+j*2,8,7,6,W)
                f((3+6*j)*s,2,-7+j*2,8,3,7,G,STEEL)
                f((3+6*j)*s,-5,-7+j*2,8,3,6,shade)
        joint('Brush',(0,.236,-.951))
        f(0,0,0,57,6,6,shade)
        for j in range(15):
            x=(j-7)*4
            for s in [-1,1]:
                f(x,4*s,0,4,5,6,hi if j%3 else c)
                f(x,0,4*s,4,6,5,W if j%3 else gem)
        for s in sides:f(30*s,0,0,4,9,9,G,STEEL)
        joint('Baffle',(-.652,1.193,-.31))
        for j in range(5):
            f(0,11-j*6,0,22+j*2,8,4,'ffc047' if j else G)
            for s in sides:f(s*(10+j),11-6*j,-2,2,7,2,H)
        f(0,14,0,22,4,6,N)
        f(0,14,0,14,4,7,'ffbd39')
        for s in sides:
            f(s*4,2,-2,4,13,2,N)
            f(s*4,-8,-2,4,4,2,shade)
        f(0,-17,0,32,4,7,N)
        if fine:f(0,-17,-4,25,1,2,hi)
        joint('Prop',(CUT[who].arm,CUT[who].shoulder-.55,-.3))
        for i in range(10):f(-i*2+1,-i*.5,-i*4,3,3,6,G if i<6 else shade)
        f(-15,-6,-37,23,5,6,W)
        for j in range(6):f(-25+j*4,-8,-39,4,5,8,c if j%2 else hi)

def build():
    global who,c,shade,hi,hair,skin,gem,iris,heavy,stamp,head,torso,parts
    for i,(who,colors) in enumerate(cast.items()):
        c,shade,hi,hair,skin,gem,iris=colors
        heavy=who in ('mechanic','guardian','custodian')
        stamp=who=='printer'
        head=CUT[who].head
        torso=CUT[who].spine
        parts={}
        dress(who,colors,joint)
        face()
        tools()
        for name,(anchor,g) in parts.items():
            bench.add(who,name,anchor,g,(4*(i%5-2),0,4*(i//5-.5)))
        print('BUILT',tier,i+1,'/ 10',who,len(parts),bench.models[who]['triangles'],flush=True)
    assert len(bench.models)==10 and len(bench.objs)==154
    bench.export()
build()
