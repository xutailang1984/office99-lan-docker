"""Job-specific tailoring on a blank lattice, 32 mm per drafting unit.

Every size change is an added or removed row of solid cells. Heights are world
anchors for both exports. The leg meets its boot below a movable knee.
"""
from typing import NamedTuple
from gridwork import tint

K='10142d'; N='17223c'; D='293555'; M='8aabc5'; W='ffefce'; P='fff7e8'
G='f5bc52'; H='ffe398'; B='b96633'; R='e74c50'; RED='ff7057'; T='47738b'
PAINT=.38; STEEL=.64; HOT=.91
SIDES=(-1,1)
PAIR=((-1,'L'),(1,'R'))

class Cut(NamedTuple):
    chest:float
    waist:float
    depth:float
    arm:float
    sleeve:float
    stance:float
    thigh:float
    boot:float
    hip:float
    shoulder:float
    head:float
    spine:float=1.12

# A broad T, a soft barrel, running and standing Ys, a pair of A-line coats,
# a runner and a brawler, a kettle apron and a cropped stage jacket.
CUT={
 'guardian':   Cut(14.5,11,9, .552,6.5,.271,5.5,6.5,.645,1.475,2.02),
 'custodian':  Cut(12,10.5,9, .484,5.5,.254,5,6,    .65,1.466,2.02),
 'courier':    Cut(7,5,4,     .286,2.5,.131,2.5,2.5,.86,1.48,1.92),
 'mechanic':   Cut(10,7,6,    .394,4,  .183,4,4,    .758,1.49,2.02),
 'stapler':    Cut(8.5,6,5,   .327,3,  .154,3,3,    .806,1.49,1.946),
 'archer':     Cut(7.5,5.5,4.5,.29,2.5,.144,2.5,3, .831,1.477,1.923),
 'printer':    Cut(10.5,8,6.5,.399,4,  .166,3.5,4,  .656,1.398,1.805,1.046),
 'lecturer':   Cut(9.5,7,6,   .365,3.5,.155,3,3.5, .755,1.497,1.987),
 'barista':    Cut(9,7,6,     .351,3.5,.164,3,3.5, .71,1.473,1.866,1.086),
 'broadcaster':Cut(8,6,5,     .327,3,  .143,3,3.5, .813,1.5,1.939)
}
def dress(name,colors,joint):
    c,fold,hi,hair,skin,gem,iris=colors
    q=CUT[name]
    tank=name in ('guardian','custodian')
    run=name in ('archer','courier','stapler')
    formal=name in ('lecturer','printer')
    tea=name=='barista'
    powered=name=='mechanic'
    pop=name=='broadcaster'
    # Lower body and footfalls. Keep the sole at the same height for every cut.
    for side,s in PAIR:
        x=side*q.stance
        g=joint('Leg'+s,(x,q.hip,0))
        sl,f=g.slab,g.center
        r=q.thigh
        drop=(q.hip-.34)/.032
        cloth=fold if tank or powered or tea else N if not pop else '392958'
        sl(-drop,1.5,r-.5,r,cloth,cut=1)
        sl(-drop*.52,2,r+.25,r+1,cloth if not powered else fold,cut=1)
        sl(-drop-1,-drop+2,r-.5,r,N,cut=1)
        if run:
            sl(-drop+1,-drop+4,r,r+.5,cloth,cut=1)
            f(0,-drop+1.5,-r,2*r-1.5,3,2,fold if name!='archer' else N)
            f(0,-drop+2.5,-r-1,2*r-2,1,1,hi if name=='courier' else c)
        if tank:
            sl(-drop+2,-3,r+.5,r+1,c,cut=2)
            f(0,-drop+2,-r-1,2*r-3,2,2,hi)
            f(0,-drop+1,-r,2*r-2,2,1,fold)
        elif run or powered or pop:
            stripe=hi if name=='courier' else c
            f(side*(r-.5),-drop*.31,0,1,drop*.6,2.5,stripe)
            if side==(-1 if name=='archer' else 1):
                sl(-drop*.56,-drop*.56+2,r+.25,r+1,G if powered else fold,PAINT,1)
                f(side*r,-drop*.5,-1,1.5,2,2,gem,HOT)
                if powered or name=='stapler':
                    f(side*(r+1),-3,0,2.5,5,6,fold)
                    f(side*(r+1),-1,0,3,1,6,hi)
        g=joint('Knee'+s,(x,.34,0))
        sl,f=g.slab,g.center
        w=q.boot
        toe=8 if tank else 6.5 if formal else 6
        sole=K if formal or tank or powered else P
        sl(-10.5,-9,w,toe,sole,cut=1,z=-2)
        sl(-9,-7,w,toe-.25,fold if not pop else c,cut=1,z=-2)
        sl(-7.5,-1,w-.5,w,cloth,cut=1)
        if run:sl(-4,0,w,w+.5,cloth if name!='courier' else fold,cut=1)
        sl(-2,1.5,r-.5,r,cloth,cut=1)
        sl(-8,-5,w-.5,w+.5,c if not formal else D,cut=1,z=-1)
        f(0,-7.5,-toe,w*2-2,2,4,hi if run or pop else D if tank else fold)
        if tank:
            sl(-6,-1,w,w,fold,cut=2)
            sl(-4,-2,w+.5,w+.5,G if name=='guardian' else hi,STEEL,2)
            g.plate(0,-1,-r-.5,2*w-2,6,3,c,PAINT)
            f(0,0,-r-2,2*w-4,1,1,hi)
            f(side*w,-6,0,2,4,6,N)
        elif formal or tea:
            sl(-4,-2,w,w,fold if formal else P,cut=1)
            f(0,-4,-w,2*w-2,1.5,2,G,STEEL)
            f(0,-4,-w-1,2,1,1,c)
            if name=='lecturer':
                sl(-2,1,w,w,c,cut=1)
                f(side*(w-1),1,1,2,4,4,hi)
                g.stud(0,-6,-w-1.5,G,r=.5)
            if tea:f(0,-6,-w-1,3,2,2,P)
        else:
            if name=='archer' or powered:
                sl(-5,-1,w,w,c,cut=1)
                sl(-2,0,w+.5,w+.5,hi,cut=1)
            if name=='courier':
                f(0,-3,-w,2,4,1,fold)
                f(0,-6,3,4,3,3,R)
                for j in range(2):f(0,-6+2*j,5+j*2,3-j,2,4,hi if j else c)
            if pop:
                sl(-6,-3,w,w,hi,cut=1)
                g.stud(0,-5,-w-1,P,.22,.8)
                f(side*w,-5,0,2,4,5,G)
            elif name!='courier':
                f(side*w,-5,-1,1,4,4,fold)
            for y in (-6,-4.5):f(0,y,-w-1,3,.75,2,P if run else G)
        if g.fine:
            f(0,-9,-toe-2,2*w-2,.5,.5,G if formal else hi)
            f(side*(w-.25),-9,1,.5,.5,5,c)
    torso(name,colors,joint,q)
    arms(name,colors,joint,q)


def torso(name,colors,joint,q):
    c,fold,hi,hair,skin,gem,iris=colors
    g=joint('Torso',(0,q.spine,0))
    sl,f,pl,b=g.slab,g.center,g.plate,g.block
    r,w,d=q.chest,q.waist,q.depth
    y=(q.hip-q.spine)/.032
    yoke=(q.shoulder-q.spine)/.032
    neck=(q.head-q.spine)/.032
    tank=name in ('guardian','custodian')
    formal=name in ('printer','lecturer')
    masked=tank or name in ('mechanic','courier')
    agile=name in ('archer','courier','stapler')
    belt=y+4.5
    # Pelvis and fitted vest. The hem enters the upper thighs but keeps
    # the gap between the knees. Taper the side and also the sagittal plane.
    sl(y-1.5,y+2,w+.75,d-.5,fold if tank else N,cut=2)
    sl(y+1,belt+1,w+.5,d,fold if not agile else D,cut=2)
    sl(belt,1,w,d-1,N if agile else fold,cut=1)
    sl(-1,3,w+.5,d-.5,fold if not formal else c,cut=2)
    sl(3,6,(w+r)*.5,d,c,cut=2)
    sl(6,yoke-1,r,d+.5,c,cut=2)
    sl(yoke-1,yoke+1,r-.5,d,hi,cut=2)
    sl(yoke+1,yoke+2.5,r-2,d-.5,fold,cut=2)
    sl(yoke+2,neck-5,5 if tank else 4 if name=='mechanic' else 3.5,5 if tank else 3.5,N if masked else skin,cut=1)
    sl(belt-1.5,belt+1,w+1,d+.5,N if not formal else fold,cut=2)
    if tank:
        sl(15,19,7,6,fold,cut=2)
    if name=='broadcaster':
        sl(13,16,5,4.5,fold,cut=1)
        f(0,14,-4.5,4,2,2,G,STEEL)
    # A fastening and a pair of strap slots.
    if name not in ('barista','lecturer'):
        k=0 if name not in ('archer','broadcaster','courier') else (-2 if name=='archer' else 2)
        f(k,belt,-d-.5,5 if tank else 4,2.5,2,G,STEEL)
        f(k,belt,-d-1.5,2,1,1,N)
        f(w*-1,belt,.5,2,3,4,fold)
        if g.fine:f(k-1,belt+.5,-d-2,1.5,.5,.5,H)
    if name=='guardian':
        # Vault cuirass rising to the outer corners like two file dividers.
        sl(6,13,15,10,fold,PAINT,3)
        sl(13,16,12,8,c,PAINT,2)
        for s in SIDES:
            for i in range(4):
                f(s*(11-3*i),11-2*i,-10.5,6,4,3,hi if i==0 else c)
                f(s*(11-3*i),10-2*i,-12,5,1.5,2,G,STEEL)
            x=10*s
            for i in range(2):
                f(x,3-4*i,-8,5,4,3,fold)
                f(x,4-4*i,-9.5,5,1,1,c)
            pl(x,y+1,-6,6,7,6,c)
            f(x,y+3,-9,4,1,1,G)
        for j in range(3): f(0,1-j*3,-d+1,14,2,2,D if j%2 else N)
        pl(0,8,-11,9,10,4,N,cut=2)
        g.stud(0,8,-13,G,STEEL,1.75)
        g.stud(0,8,-14,gem,HOT,.92)
        sl(14,18,8,7,fold,cut=2)
        f(0,11,d,23,6,5,N)
    elif name=='custodian':
        # Waterproof coveralls, folded flotation collar, reflective bib and hose.
        sl(-4,7,12,10,c,cut=3)
        sl(10,15,13,10,fold,cut=3)
        sl(14,17,11,8,hi,cut=3)
        sl(16,19,8,6,N,cut=2)
        for s in SIDES:
            f(s*8,7,-9.5,3,14,3,N)
            f(s*8,9,-11,4,3,2,G,STEEL)
            f(s*8,9,-12,2,1,1,fold)
            f(s*10,3,5,3,12,4,fold)
            f(s*8,belt,-8,6,5,4,hi)
            f(s*8,belt+1,-10,5,2,2,fold)
        pl(0,2,-10,16,12,3,fold,cut=2)
        f(0,5,-12,15,2,1,W)
        f(0,1,-12,9,4,1,c)
        for x in (-3,0,3):f(x,1,-13,1.5,2,1,gem,HOT)
        f(0,7,9,19,9,4,N)
        f(0,9,11,14,2,1,G,STEEL)
    elif formal:
        # Ceremonial stamp tunic vs. sweeping asymmetrical professor's robe.
        stamp=name=='printer'
        sl(12,16,6,5,fold,cut=1)
        sl(15,17,5,4.5,G if stamp else c,cut=1)
        f(0,1,-d,2,13,2,fold)
        for i in range(5):
            z=-d-1+(1 if i==4 else 0)
            f(0,12-2*i,z,11-i*2,2,2,P if i%2 else W)
            for s in SIDES:
                f(s*(7-i*1.35),12-i*2,z-.5,2,3,2,fold)
                f(s*(6-i*1.25),12-i*2,z-1.5,1,2,1,G if stamp else hi)
        pl(0,4,-d-2,5,5,2,G,STEEL)
        g.stud(0,4,-d-3,gem,HOT,.85)
        for s in SIDES:
            f(s*5,6,d,3,12,2,fold)
            for j in range(2):
                f(s*(3.5 if stamp else 1.5),1-j*3,-d+.25,1.5,1.5,2,G,STEEL)
                if g.fine:f(s*(3.5 if stamp else 1.5),1.5-j*3,-d-1,.75,.5,1,H)
        if stamp:
            # Split lower tunic with envelope seams and two seal tabs.
            for i in range(3):
                sl(belt-3-i*2,belt-1-i*2,w+1+i,d+.5+i*.5,c if i<2 else fold,cut=2)
            for s in SIDES:
                x=6.5*s
                f(x,belt-4,-d-1,4,6,3,fold)
                f(x,belt-2,-d-2,4,1.5,1,hi)
                g.stud(x,belt-4,-d-2,G,r=.56)
            f(0,belt,-d-1,6,3,2,G,STEEL)
            f(0,belt,-d-2,3,2,1,fold)
        else:
            sl(belt-2,belt+1,w+1,d+.5,hi,cut=2)
            f(-4,belt,-d-1,5,4,2,G,STEEL)
            g.stud(-4,belt,-d-2,gem,HOT,.75)
            f(-4,belt-4,-d-1.5,2,5,2,gem,HOT)
            for s in SIDES:
                for i in range(5 if s==1 else 4):
                    x=s*(6+i);h=belt-3-i*3
                    f(x,h,i,5,4,10,fold)
                    f(x+s,h,i-3,3,4,6,c)
                    f(x+s,h,i-6,2,4,1,hi if i<3 else G)
        for s in SIDES:
            n=4 if stamp else (6 if s==1 else 7)
            for i in range(n):
                x=s*(4+i);h=belt-2-i*(2 if stamp else 3)
                f(x,h,d+i,7,4,4,fold)
                f(x,h,d+i+1,5,4,3,c if i<n-1 else G)
                if g.fine:f(x+s,h,d+i+2.5,1,3,1,hi)

    elif name=='barista':
        # A bell apron with a tied waist, open sleeves and a little porcelain cup.
        sl(11,14,7,6,W,cut=2)
        for i in range(3):
            sl(belt-3-i*3,belt-i*3,w+1+i*1.5,d+i+.5,c if i<2 else fold,cut=2)
            f(0,belt-.5-i*3,-d-1.5-i,10+2*i,4,2,P if i==2 else W)
            for s in SIDES:f(s*(4-i),12-i*2,-d-1,4,3,3,P)
        sl(belt-1,belt+1,w+1.5,d+1,P,cut=2)
        for s in SIDES:
            f(s*5,belt,d+2,7,5,4,W)
            f(s*5,belt-5,d+3,3,7,3,P)
            f(s*4,5,-d,2,11,2,W)
        pl(0,3,-d-.5,10,8,2,P)
        f(0,5,-d-1.5,8,1.5,1,fold)
        g.stud(0,8,-d-3,c,PAINT,1.25)
        g.stud(0,8,-d-4,H,STEEL,.75)
        f(0,belt-3,-d-3,6,4,2,fold)
        f(3,belt-3,-d-3,3,2,2,fold)
        f(0,belt-5,-d-4,7,1,1,c)
        f(0,belt-2,-d-4,6,1,1,hi)
        f(0,belt+1,d+2,4,4,4,G,STEEL)
    elif name=='broadcaster':
        # Short jacket, open lapels and a contrasting equalizer on each side.
        sl(3,8,r+.5,d+.5,c,cut=2)
        sl(1,3,w+1.5,d+.5,fold,cut=2)
        sl(11,14,6.5,d+.5,fold,cut=2)
        f(0,7,-d,7,12,2,N)
        f(0,12,-d-1,7,2,2,hi)
        for s in SIDES:
            for i in range(3):f(s*(4+i*.65),5+i*3,-d-1,3,4,2,c if i<2 else hi)
        for i,h in enumerate([2,4,3,5,1]):
            f(i-2,4+h/2,-d-1,1,h,1,gem if i!=3 else H,HOT)
        pl(0,6,d+1,12,11,3,fold)
        for x,h in [(-4,2),(-2,4),(0,7),(2,5),(4,3)]:f(x,2+h*.5,d+3,1,h,2,hi if h!=7 else G)
        sl(belt+1,belt+3,w,d-.5,P,cut=1)
        for i in range(3):
            f(-5-i,belt-2*i,-3+i,4,3,5,c if i!=1 else hi)
            f(-6-i,belt-2*i,-5+i,2,2,2,G,STEEL)
        g.stud(-7,belt-6,-3,gem,HOT,1)
    elif name=='stapler':
        # Sleeveless print shop gilet. Paper slips stack over one hip.
        sl(12,15,5,4,fold,cut=1)
        f(0,6,-d,3,15,2,N)
        for s in SIDES:
            for i in range(3):
                f(s*(6-i),11-2*i,-d-1,3,3,2,fold if s==-1 else hi)
            f(5*s,3,d,3,14,3,fold)
        f(0,10,-d-1,4,3,2,G,STEEL)
        f(0,10,-d-2,2,1,1,P)
        for i in range(3):f(-4,2-i*1.5,-d,4,1,2,P if i!=1 else hi)
        f(5,belt,-d,5,5,3,fold)
        f(5,belt+2,-d-1,4,2,2,W)
        for i in range(2):f(5,belt-i,-d-2,4,.5,1,G if i else c)
    elif name=='archer':
        # A diagonal sash, a leaf on the collar and a single split tail.
        sl(9,14,8,6,fold,cut=2)
        sl(14,16,6,5,c,cut=2)
        for i in range(7):
            z=-d-1 if i<4 else -d+.5
            f(-6+i*1.7,10-2*i,z,3,3,2,N)
            f(-6+i*1.7,10-2*i,-z,3,3,2,fold)
        for i in range(3):
            f(4+i,11+i,-6,4-i,3,2,hi if i<2 else c)
        g.stud(-1,5,-d-2,G,STEEL,1)
        g.stud(-1,5,-d-3,H,HOT,.5)
        for i in range(5):
            f(5+i,belt-2-i*2,2+i,4,3,5,c if i<3 else fold)
            f(4+i,belt-2-i*2,i,2,3,2,hi if i<4 else G)
    elif name=='courier':
        # Aerodynamic suit, a courier's satchel strap and a windward kerchief.
        sl(9,14,7,5.5,fold,cut=2)
        sl(13,17,8,6,R,cut=2)
        sl(16,18,6,5,RED,cut=2)
        for j in range(3):f(-2-j*1.5,10+j*1.5,-5.5,5,2,2,RED if j==1 else R)
        f(4,9,-5,3,5,2,N)
        f(4,10,-6,2,1,1,gem,HOT)
        for i in range(4):
            f(-4+2.5*i,2+i,-d-.5,3,2.5,2,N)
            f(-4+2.5*i,1+i,-d-1.5,3,1,1,hi)
            f(-4+2.5*i,2+i,d,3,3,2,N)
        f(-5,belt,1,3,4,6,fold)
        f(-6,belt,0,2,2,5,c)
    else:
        assert name=='mechanic'
        # A mechanic's coverall, leather harness and coolant belt.
        sl(11,16,8,7,fold,cut=2)
        sl(15,19,6,5,N,cut=2)
        for s in SIDES:
            f(6*s,6,-d-.5,3,14,2,N)
            f(6*s,8,-d-1,3,3,2,G,STEEL)
            f(6*s,8,-d-2,2,1,1,D)
        for i in range(3):f(0,2+i*2,-d,7,1,2,fold)
        for i in range(4):
            x=-5.5+i*3.5
            f(x,belt+2,-d,2.5,4,3,D if i%2 else W)
            f(x,belt+4,-d,2.5,1,3,G,STEEL)
        f(-7,belt,0,4,5,8,B)
        f(-7,belt+1,0,5,2,9,G,STEEL)
        f(0,7,d,16,9,4,N)


def arms(name,colors,joint,q):
    c,fold,hi,hair,skin,gem,iris=colors
    tank=name in ('guardian','custodian')
    formal=name in ('lecturer','printer')
    tea=name=='barista'
    powered=name=='mechanic'
    pop=name=='broadcaster'
    for s,side in PAIR:
        g=joint('Arm'+side,(s*q.arm,q.shoulder,0))
        sl,f,pl=g.slab,g.center,g.plate
        r=q.sleeve
        tool=powered and s==1
        puffy=(name=='lecturer' and s==1) or (pop and s==-1)
        under=skin if tea or name=='stapler' else D if powered else fold
        sl(-10,1,r-.5,r,under,cut=1)
        sl(-4,2,r,r+.5,c,cut=1)
        sl(2,3,r-.5,r,hi,cut=1)
        if tank or tool:
            plate=r+1 if name=='guardian' else r+.5
            sl(-5,2,plate,plate+1,c,cut=2)
            sl(-6,-4,plate+.5,plate+1,G if not tool else N,STEEL,2)
            sl(2,4,plate-1,plate,hi,cut=2)
            f((plate-.5)*s,-1,0,3,5,8,fold)
            f(plate*s,-1,0,3,3,5,G,STEEL)
            pl(0,-1,-plate-1,plate+2,4,2,fold)
            f(0,0,-plate-2,plate-2,1,1,G,STEEL)
            if g.fine:f(s*plate,-1,-3,2,1,1,gem,HOT)
        elif formal or tea or puffy:
            w=r+1 if puffy or tea else r+.5
            sl(-4,1,w,w+.5,W if tea else c,cut=2)
            sl(-6,-4,r,r+.5,fold,cut=1)
            sl(-5,-4,w,w+.5,hi if not formal else G,PAINT,2)
            if name=='printer':
                f(s*r,1,0,2,2,7,G,STEEL)
                f(s*r,0,-2,2,2,3,hi)
                f(0,1,-r,4,1,2,G,STEEL)
            if not tea:
                f(0,-2,-w,3,3,2,fold)
                f(0,-2,-w-1,1.5,1.5,1,gem,HOT)
        else:
            sl(-4,-3,r+.5,r+.5,hi if name!='stapler' else G,cut=1)
            if name=='archer' and s==-1:
                for i in range(3):f(-r+i,-i*1.5+2,-1,4-i,2,6,hi if i==0 else fold)
            if name=='courier':
                f(s*r,-2,0,1,5,3,N)
                for j in range(2):f(s*r,-2*j,-2,1,1,2,gem,HOT)
            if name=='stapler' or powered:
                f(s*r,0,0,1,4,4,fold)
                f(s*r,1,-2,1,1,2,W)
        g=joint('Forearm'+side,(s*q.arm,q.shoulder-.301,0))
        sl,f,pl=g.slab,g.center,g.plate
        w=r-.5 if tank or formal else r
        sl(-7,1,w-.5,w,under,cut=1)
        if formal:
            # One overlong hanging cuff, one close-fitting writing hand.
            reach=w+(1.5 if puffy else .5)
            sl(-5,0,reach,reach+.5,c,cut=1)
            sl(-7,-5,reach+.5,reach+1,fold,cut=1)
            sl(-6,-5,reach+.5,reach+1,G,STEEL,1)
            f(0,-4,-reach,3,2,2,hi)
            if puffy:
                f(0,-3,4,8,7,6,fold)
                f(0,-5,7,7,5,4,c)
                f(0,-7,8,6,1,4,G,STEEL)
        elif tank:
            sl(-6,1,w,w+.5,c,cut=2)
            sl(-6,-4,w+.5,w+1,N,cut=2)
            sl(-5,-4,w+.5,w+1,G,STEEL,2)
            pl(0,-2,-w-1,2*w-3,5,2,fold)
            f(0,-2,-w-2,4,1.5,1,gem,HOT)
        elif tea:
            sl(-7,-3,r,r,W,cut=1)
            sl(-5,-4,r+.5,r+.5,c,cut=1)
            f(0,-4,-r,3,2,2,G)
        else:
            sl(-5,0,w,w,fold if not pop else c,cut=1)
            sl(-6,-4,w+.5,w+.5,hi if name!='mechanic' else G,PAINT,1)
            if (name=='courier' and s==-1) or (name=='archer' and s==1) or pop:
                f(0,-2,-w,4,4,2,N)
                f(0,-2,-w-1,2,2,1,gem,HOT)
            if name=='stapler':
                f(s*w,-2,0,1,4,4,c)
                for j in range(2):f(s*w,-1-j*1.5,-2,1,1,2,W)
        hand=5 if tank else 3.25 if powered or formal or tea else 2.75
        glove=W if tea or name=='printer' else N if not pop else fold
        sl(-10.5,-6,hand,hand+1,glove,cut=1,z=-.5)
        f(-s*(hand-.5),-8,-hand,2,3,3,skin if not tank else fold)
        for k in range(2 if not tank else 3):
            f(s*(hand-.5),-7.25-k*1.5,-1,2,1.5,4,G if tank else P if glove==W else D,PAINT)
        if g.fine and not tool:f(0,-6,-hand-1,3,.5,1,fold)
