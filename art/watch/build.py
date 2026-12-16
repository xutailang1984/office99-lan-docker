"""Office99 | After Hours. Hand-set brickwork for the survival camera (Y up).
Run inside Blender. All attachment points stay in the old local joint space.
"""
import os, sys, json
from pathlib import Path
sys.dont_write_bytecode = True
here = Path(__file__).resolve().parent
root = here.parents[1]
sys.path.insert(0, str(root/'tools/lineup'))
from gridwork import Lattice, Bench, tint

tier = os.environ['OFFICE99_TIER']
out = Path(os.environ['WATCH_ROOT']).resolve()/'work/models'/tier
assert tier in ('studio','balanced','light') and out.is_relative_to(root/'.runtime')
bench = Bench(tier, out)
fine = tier == 'studio'
detail = tier != 'light'
# Ink, enamel, brushed brass, luminous glazed glass. No texture overlay.
K,N,D,B,V,M='132138','203552','2f5070','477c95','83a8ae','b4cfd0'
I,P,W='fff6d8','fffdf1','e0eadd'
A,T,L,F='13627a','129698','4ccac1','a3fce1'
G,O,J,R,C='ffcd57','ff9039','d65329','e3524c','ff8870'
H,U,WOOD='ffe6a0','874644','be734a'
PA,BR,LIT=.39,.64,.92
sides=(-1,1)
def start(size=.025, close=False):
    global g, f, b, sl, p, s
    g=Lattice('studio' if fine and close else 'light')
    g.pitch=size/g.scale
    f,b,sl,p,s=g.center,g.block,g.slab,g.plate,g.stud
def save(part, offset=(0,0,0), section='watch', station=None):
    i=len(bench.objs)
    if station is None: station=(4*(i%8-3.5),0,3*(i//8-2))
    bench.add(section,part,offset,g,station)
def label(x,y,z,w,side=1,paper=I):
    f(x,y,z,w,4,1,paper)
    f(x-w*.32,y,z+.5*side,1.5,2,1,R)
    if detail:
        f(x+1,y+.5,z+.5*side,w*.48,.8,1,D)
        if fine:f(x+.5,y-.8,z+.5*side,w*.32,.5,1,B)
def badge(x,y,z,sign=1,c=T):
    # Stepped enamel badge with an envelope.
    p(x,y,z,12,10,2,K,PA)
    p(x,y,z+sign,10,8,1,c,PA)
    f(x,y,z+sign*2,8,5,1,I)
    for j in range(3):
        for q in sides:f(x+q*(3-j),y+1-j,z+sign*2.5,1,1,1,O)
def leaves(x,y,z,col='68ba72',side=1):
    f(x,y+2,z,6,5,6,WOOD)
    f(x,y+4,z,8,2,8,O)
    f(x,y+5,z,6,1,6,U)
    for u,v,w,t in [(0,8,0,'279871'),(-3,7,0,'44ae66'),(3,8,-1,col),(2,10,1,'91d767'),(-2,10,-1,'57c473')]:
        f(x+u,y+v,z+w,3,4,3,t)
    if detail:
        for a in sides:
            f(x+a*4,y+9,z+a,2,2,2,'c6e676')
        f(x,y+11,z+side*2,3,2,2,R)
        f(x,y+12,z+side*2,1,1,1,H)
def patch(x,y,z,w,sign=1):
    p(x,y,z,w+2,5,2,N,BR)
    f(x,y,z+sign,w,3,1,G,BR)
    f(x,y,z+sign*2,w-2,1,1,U)
def glove(side,wear=0):
    start(.012,True)
    # Knit sleeve steps up towards the camera. Stitch rows, not a noise surface.
    for j in range(7):
        x=side*(1+j)
        y=-7-j*4
        z=3+j*3
        sl(y-4,y+2,8+j*.42,7+j*.55,(A,T,T,T,A,A,D)[j],cut=3,x=x,z=z)
        if detail and j>1:
            f(x+side*6,y-1,z+4,3,5,6,L if j<4 else B)
    for y,rx,rz,c in [(-13,10,10,N),(-11,10,10,I),(-9,10,10,O),(-7,9,9,J),(-5,9,9,N)]:
        sl(y-1,y+1,rx,rz,c,PA,cut=3,x=side,z=4)
    # Back-of-hand time card and the four individually stacked knuckles.
    sl(-6,6,7,7,D,cut=2,z=0)
    sl(-3,5,7,7,N,cut=2,z=0)
    sl(-3,4,6,6,B,cut=2,z=1)
    p(0,0,7,10,9,3,K,PA,2)
    p(0,0,8,8,7,2,T,PA)
    for j in range(3):f(j*2-2,-1+abs(j-1),9,1.5,2+abs(j-1),1,F,LIT)
    if fine:
        f(.25,3,9,4,.5,.5,I)
        for q in sides:f(q*4,1,8,1,1,1,G,BR)
    for k in range(4):
        x=(k-1.5)*3.5*side
        y=5.5+(.6,1.6,.9,-.4)[k]
        z=-3+k*.88
        f(x,y,z,3.55,5.5,10,K)
        f(x,y+1,z+.5,3.1,5,9,D)
        f(x,y+1,z+3.5,3.1,3,3,B)
        f(x,y+1,z-4,3.2,5,3,U)
        f(x,y+1.5,z-5,3,3,2,WOOD)
        if detail:f(x,y+3,z-.5,2.5,1,4,V)
    for k in range(3):
        f(side*(-6-k),-2+k*3,-2-k*2,5,5,6,(K,D,B)[k])
    # Separate cast of the thumb, plus a warm leather contact patch.
    f(-side*8,5,-7,4,3,4,WOOD)
    f(-side*7,6,-7,4,2,4,'ffb56b')
    # Signed timecard on a dark backing. Chip away the ceramic rim,
    # then the knit sleeve. The fingers and interaction anchor stay fixed.
    if wear:
        f(0,0,8,8,7,2,'bd523d' if wear==2 else 'c18130',PA)
        f(-2,1,9,2,4,1,H,LIT)
        f(0,-1,9,2,2,1,H,LIT)
        f(2,0,9,2,4,1,K)
        f(4*side,3,9,4,4,5,None)
        f(side*8,-8,12,9,7,7,None)
        f(side*6,-12,10,5,3,5,N)
        for j in range(3):
            f(-side*(2+j*2),-12-j,10+j,3,3,4,'a34435')
            f(-side*(2+j*2),-11-j,12+j,3,1,1,G,PA)
    if wear==2:
        f(-4*side,-2,8,4,4,6,None)
        f(-side*7,-10,12,8,8,12,None)
        f(side*6,-17,15,7,7,7,None)
        f(0,-13,13,5,5,6,None)
        f(0,-12,10,9,4,1,N)
        f(-side*3,-15,13,3,4,3,'873945')
        f(-side*3,-16,15,3,2,1,O,BR)
        f(-1,0,9,3,4,1,R,LIT)
        f(2,-1,9,2,2,1,I,LIT)
    save(('GloveL' if side<0 else 'GloveR')+(str(wear) if wear else ''))

def binder():
    # The starter's badge punch. Moving enamel top, brass paper jaws,
    # pivot medallions and sheet stack use the game's existing pivots.
    start(.012,True)
    sl(-12,-7,10,43,N,cut=3,z=-28)
    sl(-10,-6,11,44,A,PA,3,z=-27)
    sl(-7,-4,11,43,T,PA,2,z=-27)
    sl(-5,-2,9,40,M,BR,2,z=-29)
    sl(-3,-1,8,39,W,PA,1,z=-29)
    for q in sides:
        f(q*8,0,-27,1,3,75,B,BR)
        f(q*10,-6,-23,2,1,50,F,PA)
        p(q*8,-1,10,6,19,16,D,BR)
        for r,col in [(10,N),(8,U),(7,O),(5,H),(3,WOOD)]:
            for j in range(-r+1,r):
                f(q*(10+(10-r)*.46),j-1,9,2,1,2*round((r*r-j*j)**.5),col,BR)
        f(q*13,0,9,1.5,2,6,K)
    p(0,1,12,17,20,13,A,PA,3)
    p(0,0,18,15,16,4,T,PA,3)
    p(0,0,20,13,12,2,K,PA,2)
    for j in range(4):f(-4+j*2.5,0,21,1.6,4+j,1,F if j<3 else G,LIT)
    sl(-15,-11,8,25,K,cut=2,z=-14)
    if detail:
        for j in range(7):f(0,-.5,-63+j*2,14,.8,1,H if j%3 else O,BR)
        f(0,-7,-69,17,4,4,J)
    save('Binder')
    start(.012,True)
    sl(-9,-5,9,39,N,cut=3,z=-39)
    sl(-6,-2,11,41,A,PA,3,z=-38)
    sl(-3,3,11,41,W,PA,3,z=-38)
    sl(3,6,11,40,I,PA,3,z=-37)
    sl(6,8,10,38,P,PA,3,z=-37)
    sl(8,9,8,36,I,PA,2,z=-37)
    sl(8,10,8,22,T,PA,2,z=-43)
    sl(10,11,7,20,L,PA,2,z=-43)
    for q in sides:
        f(q*11,1,-51,1,4,37,O,PA)
        f(q*11,1,-24,1,4,12,T,PA)
        if detail:
            for j in range(4):f(q*11,1,-9-j*2,1,5,1,D)
            f(q*7,11,-45,1,1,21,F,PA)
        f(q*5,11,-16,3,4,3,J,PA)
        f(q*5,13,-16,2,2,2,O)
    # Tiny fox-face pressed into the thumb end. No popup art on the sightline.
    p(0,4,1,18,15,6,J,PA,3)
    p(0,5,3,17,13,4,O,PA,2)
    p(0,3,5,15,7,1,H,PA)
    for q in sides:
        f(q*3,6,5,2,3,2,K)
        if fine:f(q*3-.5,7,6,.8,.8,.5,P,LIT)
        f(q*5,3,5,3,1,1,C)
    f(0,4,5,3,2,2,U)
    f(0,3,6,2,1,1,K)
    # Real embossed return ticket.
    for j in range(3):
        for q in sides:f(q*(4-j),11.5,-50+j*2,2,1,2,P)
    for j in range(3):f(0,11.5,-36+j*3,10 if j!=2 else 6,1,1,A)
    save('Lid')

def crew():
    samples=json.loads((here/'tailors.json').read_text())
    for idx,who in enumerate(('stapler','barista','printer','broadcaster')):
        source=samples['studio' if fine else 'light']
        for key,v in source.items():
            owner,part=key.split('__')
            if owner!=who:continue
            if tier=='balanced' and part in ('Head','Face'):v=samples['studio'][key]
            h=Lattice('light')
            h.scale=v['scale']
            h.pitch=.032/h.scale
            h.inks=v['ink']
            h.blocks=v['blocks']
            bench.add(who,part,v['anchor'],h,((idx-1.5)*3,0,18))
        print('FIT',who,bench.models[who]['triangles'],flush=True)


def cabinets(worn):
    # The 3 m bay has a flat structural back and a lip over every drawer.
    start(.025)
    b(-60,0,-5,60,99,5,D)
    b(-59,3,-6,59,96,6,N)
    b(-60,2,-7,60,6,7,A,PA)
    for q in sides:
        f(58*q,49,0,4,96,13,B,BR)
        f(58*q,9,0,4,6,14,G,BR)
        f(58*q,92,0,4,6,14,G,BR)
    sl(94,98,60,8,T,PA,1)
    sl(98,100,60,8,L,PA,1)
    for side in sides:
        for j in range(4):
            for i in range(3):
                x,y=(i-1)*38,17+j*22
                tone=(B,'53768b','527588',A,'3e6679','3c6d81')[i+j]
                if side<0:tone=(A,'386984','32667c',D,'285570',A)[i+j]
                z=6*side
                f(x,y,z,36,20,2,tone,PA)
                missing=worn and (i,j) in [(0,2),(0,3),(1,1),(2,0)]
                if missing:
                    b(x-16,y-8,min(2*side,12*side),x+16,y+8,max(2*side,12*side),None)
                    for n,w in enumerate([9,6,3]):
                        f(x-11+n*3,y-6+n*4,3*side,w,4,3,K)
                    for n in range(4):f(x+8-n*2,y-6+n*2,4*side,13,2,4,I if n%2 else G)
                    continue
                f(x,y+6,z+side,34,6,1,tint(tone,1.11))
                f(x,y-8,z+side,34,2,1,tint(tone,.82))
                f(x,y+1,z+side*2,14,6,2,N)
                f(x,y+3,z+side*3,12,2,2,H if j%2 else W,BR)
                f(x-13,y+6,z+side*2,4,4,1,(C,L,G,I)[(i+j)%4])
                if detail:f(x+13,y-6,z+side*2,4,1,1,M)
                if fine and (i+j)%3==1:label(x,y-5,z+2*side,11,side)
        for i in range(4):
            f((i-1.5)*29,96,8*side,26,1,1,M if side<0 else H,.86)
    save('BayBroken' if worn else 'Bay')
def shutter():
    start(.025)
    for q in sides:
        f(q*54,50,0,12,100,16,N)
        f(q*54,52,0,10,82,18,T,PA)
        for z in sides:
            p(q*54,55,9*z,7,64,3,A,PA)
            f(q*54,62,11*z,3,40,1,H,LIT)
            f(q*54,89,10*z,5,6,1,F,LIT)
        for y in [6,94]:f(q*54,y,0,12,6,20,O,PA)
    # Open sky in the gateway. Both visible panels slide with authority.
    save('Portal')
    for q in sides:
        start(.025)
        sl(2,92,24,7,A,PA,1)
        for z in sides:
            p(0,51,z*7,44,75,2,T,PA,3)
            p(0,59,z*8,34,33,2,N,PA,3)
            for j in range(-5,6):
                f(q*(abs(j)*2-6),59+j*2,z*9,8,2,2,G,LIT)
            for j in range(4):f(0,20+j*4,z*8,29,2,2,A)
            f(-q*20,49,z*8,4,85,3,O,PA)
            f(-q*20,52,z*10,2,12,2,H,BR)
        save('Left' if q<0 else 'Right')
def notice(tag):
    # Mounted above the drawer pulls, only on the inner side.
    start(.025)
    if tag==0:
        p(28,60,11,49,49,4,U,cut=2)
        f(28,60,14,43,44,3,'da9461')
        for x,y,w,c in ((19,70,14,W),(38,68,14,H),(17,51,10,L),(34,49,19,I)):
            f(x,y,16,w,14,2,c)
            f(x-1,y+6,18,2,2,1,R)
            for j in range(3): f(x-1,y+2-j*3,17,w-6-j,1,1,D)
    elif tag==1:
        f(-22,53,13,58,3,17,U)
        f(-22,55,13,60,2,18,'edaf64')
        for j in range(6):
            x=-45+j*6
            y=66-j%3
            p(x,y,12,6,20-j%3*2,13,(C,T,G,A,R,D)[j],PA)
            f(x,y+4,19,4,6,1,I)
            if detail:f(x,y-5,19,2,2,1,N)
        leaves(-3,56,14,side=1)
    else:
        for q in sides:
            f(q*44,88,13,7,4,12,N)
            p(q*44,83,18,16,8,8,WOOD,BR,2)
            p(q*44,79,18,12,6,6,H,LIT)
            f(q*44,76,18,9,2,4,P,LIT)
    save('Trim'+str(tag))
def device(kind):
    start(.025)
    color={'supply':O,'storage':T,'upgrade':R,'recycle':'69b56a','craft':'6197e5'}[kind]
    shade=tint(color,.65)
    sl(1,5,32,20,N,cut=3)
    sl(5,34,31,19,shade,PA,3)
    sl(34,36,33,21,U,cut=3)
    sl(36,39,33,21,'eeac67',cut=3)
    sl(39,40,33,21,H,cut=3)
    for q in sides:
        for z in sides:
            p(q*15,20,z*19,27,24,3,color,PA)
            f(q*15,27,z*21,14,3,2,N)
            f(q*15,28,z*22,12,2,2,I,BR)
            if detail:label(q*15,16,z*21,13,z)
        for side in sides:
            f(31*q,20,side*12,2,29,3,tint(color,1.1))
        f(q*32,8,0,2,4,25,D,BR)
    # Receipt hopper and nonverbal service icons work from behind as well.
    sl(40,41,27,16,shade,cut=2)
    for z in sides:
        p(0,22,z*21,15,15,3,K,BR,3)
        p(0,22,z*23,12,12,1,shade,PA,2)
        ico={'supply':[' 11  ','1111 ','1  1 ','11111','11111'],
          'storage':['11111','10001','11111','10001','11111'],
          'upgrade':['00100','01110','11111','00100','00100'],
          'recycle':['01110','10001','11001','00001','01110'],
          'craft':['10010','11110','01100','00110','00011']}[kind]
        for j,r in enumerate(ico):
            for i,k in enumerate(r):
                if k=='1':f((i-2)*2,22+(2-j)*2,z*24,2,2,1,I,.83)
    if kind=='storage':
        for j in range(3):
            x=-19+j*18
            sl(41,51,8,12,('d38448',O,'eeae69')[j],cut=1,x=x)
            f(x,46,0,4,12,24,I)
            for z in sides:label(x,46,z*12,10,z)
    elif kind=='upgrade':
        for q in sides:
            f(q*18,48,0,9,14,15,D,BR)
            f(q*18,56,0,11,4,17,R,PA)
            for z in sides:f(q*18,49,z*8,5,6,1,H,LIT)
        for j in range(3):
            sl(41+j*4,45+j*4,11-j*2,9-j*2,(K,O,H)[j],PA,2)
    elif kind=='craft':
        f(0,46,0,39,8,17,N,BR)
        for z in sides:
            f(0,46,8*z,34,4,1,A)
            for j in range(3):f(-12+j*4,46,9*z,2,2,1,F,LIT)
        for j in range(3):
            f(0,50+j*2,0,24-j*2,2,14,(I,C,W)[j])
    elif kind=='recycle':
        for q in sides:
            sl(41,51,10,10,'549652',PA,2,x=q*12)
            sl(51,54,11,11,'8cca56',PA,2,x=q*12)
            sl(53,55,8,7,K,cut=1,x=q*12)
            f(q*12,55,2,9,2,5,W)
    else:
        f(-7,49,0,33,16,12,I,PA)
        for z in sides:
            p(-7,50,z*6,29,12,3,D,PA)
            for j in range(4): f(j*6-17,49+j%2,8*z,4,7+j%2*2,1,(L,G,R,F)[j],PA)
            f(-7,55,z*8,24,1,1,H,LIT)
        sl(57,60,18,9,O,PA,2,x=-7)
        leaves(19,41,0)
    save('Desk_'+kind)

def loot():
    start(.025)
    for q in sides:
        f(q*22,16,0,5,32,21,A)
        f(q*22,3,0,8,5,24,D,BR)
    sl(29,31,28,13,U,cut=2)
    sl(31,34,28,13,'ebac6f',cut=2)
    sl(34,35,28,13,H,cut=2)
    sl(35,36,15,10,T,cut=2,x=4)
    f(4,40,1,24,10,13,N,BR)
    for z in sides:
        f(4,41,z*7+1,20,4,1,A)
        f(9,41,z*8+1,7,2,1,F,LIT)
        p(0,25,z*10,40,9,2,T,PA)
        patch(0,25,z*11,11,z)
    for j in range(3):f(4-j,45+j,-1,19,1,10,(I,F,W)[j])
    leaves(-18,35,-1)
    save('Desk')
    start(.016)
    for j in range(4):
        f(-7+j,1.5+j*3,2-j*2,21,3,15,(U,M,A,I)[j])
        f(-5+j,3+j*3,2-j*2,3,1,15,O)
    sl(0,15,6,6,D,PA,2,x=10,z=3)
    sl(12,15,7,7,L,BR,2,x=10,z=3)
    f(10,16,3,8,3,9,G)
    for i in range(3):f(12+i,2+i*3,-8,13,3,3,(O,U,H)[i])
    save('Debris')
    start(.016)
    sl(0,4,15,11,D,cut=3)
    sl(4,30,14,12,'b65f32',cut=4)
    sl(26,33,14,12,O,PA,4)
    sl(33,35,12,10,'ffb757',cut=4)
    f(0,38,0,13,3,4,U)
    for q in sides:
        f(q*5,36,0,3,4,4,U)
        for z in sides:
            f(q*8,20,z*11,3,28,3,D)
            f(q*8,21,z*13,4,5,2,G,BR)
            p(0,13,z*12,15,15,4,O,PA,2)
            badge(0,14,z*14,z)
    save('Backpack')
    start(.016)
    sl(-14,12,19,16,'d98746',cut=2)
    sl(9,14,20,17,'edaa5d',cut=2)
    f(-4,0,0,5,29,34,H)
    f(-4,14,0,1,1,34,WOOD)
    for q in sides:
        badge(8,2,q*16,q,R)
        for j in range(3):f(-13+j*2,-8,q*16,1,6,1,N)
        f(q*19,1,0,2,5,11,U)
    save('Parcel')


SEARCH=['archive_cabinet','supply_locker','cable_reel','punch_clock','notice_board']
def cover(kind,state):
    # Draw to the original 1x1x1 normalized extents. Inset damage leaves a
    # solid dark back (players know it still stops them), until actually gone.
    start(.025)
    opened=state=='open'
    damaged=state=='damaged'
    if kind=='crate':
        sl(0,40,20,20,'dd8543',cut=1)
        for side in sides:
            for y in [2,37]:f(side*18,y,0,4,3,40,'b15f33')
            for z in sides:
                f(side*18,20,z*20,4,38,1,'ba6635')
                f(0,20,z*20,6,40,1,H)
                f(-12,19,z*20,9,11,1,I)
                for j in range(3):f(-14+j*2,20,z*21,1,6,1,D)
                for j in range(2):
                    f(9+j*4,20,z*20,2,7,1,U)
                    f(9+j*4,23,z*20,4,2,1,U)
        f(0,40,0,6,1,40,H)
        f(0,40,0,1,1,40,U)
        f(10,40,-8,8,1,12,I)
    elif kind=='barrel':
        for y0,y1,w,r,c in [(0,40,18,6,A),(2,38,19,8,T),(3,6,20,8,D),(33,37,20,8,D),(12,25,19,6,L)]:
            sl(y0,y1,w,w,c,PA,r)
        sl(39,40,16,16,M,BR,7)
        sl(39,41,5,5,O,BR,2,x=-7,z=6)
        for q in sides:
            f(0,19,q*19,13,11,2,N)
            f(0,20,q*20,3,6,2,G)
            f(0,15,q*20,3,2,1,H)
    elif kind=='barricade':
        f(0,21,0,40,32,16,T,PA)
        for q in sides:
            f(q*15,20,0,4,40,20,D,BR)
            f(q*15,3,0,9,6,40,N,BR)
            f(0,27,q*8,40,11,2,I)
            for i in range(5):
                for j in range(5):
                    f(i*8-18+j,23+2*j,9*q,4,2,1,O)
            f(0,11,q*8,40,4,1,A)
            f(q*15,39,0,4,2,20,G,LIT)
    elif kind=='copier_shell':
        sl(0,40,20,20,M,cut=1)
        for y0,y1,c in [(0,4,D),(5,17,W),(18,22,N),(23,35,W),(35,37,D),(37,40,T)]:
            sl(y0,y1,20,20,c,PA,1)
        f(0,11,-20,31,10,2,N)
        f(0,14,-21,26,3,2,I)
        f(0,29,-20,34,10,2,K)
        f(0,29,-21,13,6,2,R if state=='armed' else G,LIT)
        for q in sides:
            for j in range(3):f(q*(10+2*j),29,-21,1,4,1,H if state=='armed' else B,PA)
            f(q*18,38,0,3,4,37,I)
        f(2,40,-3,21,1,24,P)
        f(2,40,-9,13,1,8,L)
    elif kind=='partition_panel':
        f(0,20,0,40,40,40,L)
        for z in sides:
            for q in sides:
                f(q*19,20,z*20,2,40,2,N)
                f(0,20+q*18,z*20,37,3,2,A)
            for j in range(4):f(-13+8*j,20,z*20,7,30,1,(T,L,T,L)[j])
            f(0,25,z*20,31,6,1,H)
            f(0,18,z*20,20,6,1,W)
    else:
        col={'punch_clock':C,'supply_locker':L,'cable_reel':WOOD,'archive_cabinet':B,'notice_board':'cd8c58'}[kind]
        sl(0,40,20,20,col,PA,1)
        for j in [0,37]:sl(j,j+3,20,20,D,BR,1)
        for z in sides:
            for q in sides:f(q*19,20,20*z,2,36,1,N,BR)
            if kind=='notice_board':
                p(0,21,20*z,35,30,1,U)
                f(0,21,21*z,32,27,1,WOOD)
                for j in range(3-int(opened)):
                    x=-10+j*10
                    h=24-(j==1)*7
                    f(x,h,z*22,9,12,1,(H,W,L)[j])
                    f(x,h+5,z*23,2,2,1,R)
                    if detail:
                        for row in range(3):f(x,h+2-row*2,z*23,6-row,1,1,B)
            if kind=='archive_cabinet':
                for j in range(4):
                    y=8+j*8
                    f(0,y,z*20,34,7,2,A if j%2 else D,PA)
                    if j==1 and opened:
                        f(0,y,z*21,32,5,1,K)
                        f(0,y-1,z*22,16,2,2,W)
                    else:
                        f(0,y+1,z*21,11,2,1,H if j%2 else W)
                        f(0,y-1,z*22,9,1,1,K)
            if kind=='punch_clock':
                p(0,26,z*20,29,16,3,K,PA,2)
                for q in sides:
                    p(q*6,26,22*z,9,11,1,T)
                    f(q*6,26,22*z,4,7,1,F,LIT)
                f(0,12,z*20,20,5,3,N)
                if not opened:f(0,13,z*21,13,7,2,I)
            if kind=='cable_reel':
                for j in range(7):
                    f(j*4-12,19,z*20,3,32,2,(J,O,R)[j%3])
                for q in sides:f(q*16,20,z*20,3,38,3,D)
                if not opened:patch(0,21,z*22,15,z)
            if kind=='supply_locker':
                p(0,20,z*20,33,34,2,A,cut=2)
                for j in range(3):f(0,27+2*j,z*21,18,1,2,N)
                if opened:
                    f(0,17,z*21,25,12,2,N)
                    f(0,12,z*22,18,2,2,M)
                else:
                    f(11,18,z*21,3,10,2,O)
                    badge(-3,19,z*21,z)
            f(0,5,z*21,13,3,2,N)
            f(0,5,z*22,8,1,2,V if opened else G,.55 if opened else LIT)
    if damaged:
        span=8 if kind=='barricade' else 18
        for q in sides:
            for j,w in enumerate([3,7,9,8,6,4,2]):
                x=8+int(j*1.3) if q<0 else -13+j
                y=11+j*3
                f(x,y,q*(span+1),w,3,10,None)
                f(x,y,q*(span-4),w,3,2,K)
                if j%2:f(x-1,y,q*(span-3),w-2,2,2,tint(O,.7))
            if kind!='barricade':
                for j in range(4):
                    f(-12+j*3,35+j,-11+q*3,3,9,6,None)
                    f(-12+j*3,31+j,-11+q*3,3,1,6,N)
    save(kind+'_'+state)
def lightbox():
    # Four miniature desks in one roof beacon, with distinct day/night silhouettes.
    start(.04)
    sl(-8,-5,17,17,N,cut=4)
    sl(-5,-3,19,19,T,PA,4)
    sl(-3,-2,17,17,G,LIT,4)
    sl(-2,2,15,15,A,PA,3)
    for q in sides:
        for z in sides:
            f(q*12,8,z*12,3,14,3,N,BR)
        p(0,8,13*q,16,13,2,H,LIT,2)
        f(0,6,14*q,9,7,1,O,PA)
        for j in range(4):f(0,10+j,14*q,11-2*j,1,1,J)
        f(0,5,14*q,3,5,1,I,LIT)
        f(q*13,8,0,2,13,16,H,LIT)
        f(q*14,6,0,1,7,9,O)
        for j in range(4):f(q*14,10+j,0,1,1,11-2*j,J)
        f(q*14,5,0,1,5,3,I,LIT)
    sl(15,17,18,18,N,PA,3)
    sl(17,19,17,17,O,PA,3)
    for j in range(6):sl(19+2*j,21+2*j,14-j*2,14-j*2,(R,J)[j%2],PA,1)
    f(0,33,0,4,6,4,H,LIT)
    save('WayHome')
    start(.032)
    sl(0,2,10,10,D,cut=4)
    sl(2,3,9,9,T,PA,3)
    sl(3,4,7,7,N,cut=2)
    sl(4,5,5,5,I,LIT,1)
    sl(5,6,3,3,H,LIT,1)
    save('Step')
    # Destructible shoulder/side plates. Opaque host hull stays under missing studs.
    for kind,color in [('Shell',R),('Pad',T)]:
        for phase in range(3):
            start(.025)
            p(0,0,0,10,8,4,N,cut=2)
            for j in range(3):
                if j<phase:continue
                for q in sides:
                    f(q*2,3-j*3,0,4,3,6,color if j!=1 else G,PA)
                    f(q*2,3-j*3,q*3,3,1,1,H if j!=1 else U,BR)
            save(kind+str(phase))

for side in sides:
    for wear in range(3):glove(side,wear)
binder()
for worn in [False, True]:cabinets(worn)
shutter()
for tag in range(3):notice(tag)
for kind in ('supply','upgrade','craft','storage','recycle'):device(kind)
loot()
lightbox()
print('ROOM',len(bench.objs),flush=True)
for kind in SEARCH+['crate','barrel','barricade','copier_shell','partition_panel']:
    for state in ['intact','damaged']+(['open'] if kind in SEARCH else ['armed'] if kind=='copier_shell' else []):
        cover(kind,state)
print('COVER',len(bench.objs),flush=True)
exec(compile((here/'paths.py').read_text(), 'paths.py', 'exec'))
crew()

# Bake the maximum extent across interchangeable skins into the surface.
# A missing corner never stretches its neighbour after a hit. Editor units
# are X, -Z, Y. The placement pivot stays on the ground at all three LODs.
import numpy as np
from mathutils import Matrix, Vector
groups={}
for ob in bench.objs:
    tag=ob['anchor']
    limit=None
    if tag.startswith('Store'):limit=(1.,1.,1.)
    elif tag.startswith('Desk_'):limit=(1.65,1.,1.10)
    elif tag in ['PoolDesk','PaperDesk']:limit=(1.65,1.,.955)
    elif tag.endswith(('_intact','_damaged','_open','_armed')):
        tag=tag.rsplit('_',1)[0]
        limit=(1.,1.,1.)
    if limit:groups.setdefault(tag,(limit,[]))[1].append(ob)
for name,(target,objects) in groups.items():
    lo,hi=np.full(3,np.inf),np.full(3,-np.inf)
    for ob in objects:
        v=np.empty(len(ob.data.vertices)*3,dtype='f')
        ob.data.vertices.foreach_get('co',v)
        lo=np.minimum(lo,v.reshape(-1,3).min(axis=0))
        hi=np.maximum(hi,v.reshape(-1,3).max(axis=0))
    scale=np.array(target)/(hi-lo)
    offset=(lo+hi)*.5
    offset[2]=lo[2]
    change=Matrix.Diagonal(Vector((*scale,1.)))@Matrix.Translation(Vector(-offset))
    for ob in objects:
        ob.data.transform(change)
        ob.data.update()
        bench.runs[ob.name]['fit']={'axes':'X,-Z,Y','scale':scale.tolist(),'from':offset.tolist()}
bench.export()
