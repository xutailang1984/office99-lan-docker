"""Permanent office architecture. Every solid fills the same normalized rock
box used for navigation. Decorative kites and the sky tram are out of play."""
def district_shape(kind):
    start(.025)
    edge,mid,light=[(U,WOOD,G),(N,A,T),(U,'d47b40',O)][kind]
    sl(0,40,20,20,edge,cut=1)
    sl(2,38,20,20,mid,cut=1)
    sl(37,40,20,20,light,PA,1)
    sl(39,40,17,17,I if kind!=1 else B,cut=1)
    for side in sides:
        for q in sides:
            f(q*18,21,side*18,4,36,4,edge,BR)
            f(q*18,7,side*18,4,2,4,H,BR)
            f(q*18,35,side*18,4,2,4,H,BR)
        if kind==0:
            # Archive stacks under separate concrete slab.
            for j in range(2):
                y=13+j*15
                f(0,y,19*side,33,14,3,N)
                for i in range(8):
                    x=-14+4*i
                    h=9+(i+2*j)%4
                    c=[B,G,T,R,W,A,C,L][(i+4*j)%8]
                    f(x,y-6+h*.5,20*side,3.8,h,3,c)
                    f(x,y+1,21*side,2,2,1,I)
                    if detail:f(x,y-4,21*side,2,1,1,U)
                f(0,y-7,20*side,32,1,3,H)
                f(20*side,y,0,1,13,32,'9f5a37')
                for x in [-11,0,11]:
                    f(20*side,y,x,1,12,10,'e99455')
                    f(21*side,y-1,x,1,2,6,U)
        if kind==1:
            # Warm ventilation louvers and a large on/off glyph in a recessed bay.
            f(0,20,19*side,32,32,3,N)
            for j in range(8):
                z=20*side
                f(0,7+j*4,z,30,2,3,B if j%2 else D,BR)
                f(0,8+j*4,z+side,30,1,1,'529caa',BR)
            for j in range(9):
                width=9-max(0,abs(j-4)-2)*2
                f(0,12+2*j,22*side,width*2,2,1,K)
            for j in range(5):
                f(1-j,24-j,23*side,4,1,1,O,LIT)
                f(3-j,20-j,23*side,4,1,1,G,LIT)
            f(20*side,20,0,1,30,32,D,BR)
            for j in range(3):
                f(20*side,26,j*9-9,2,13,7,T,BR)
                f(21*side,28,j*9-9,2,3,5,L,BR)
            for j in range(5):
                f(20*side,9+j*2,0,1,1,26,A)
            f(0,40,side*13,24,1,2,D)
        if kind==2:
            # Box tiers strapped into a permanent delivery cage.
            for i in range(2):
                for j in range(2):
                    x=-8+16*i
                    y=12+16*j
                    f(x,y,20*side,15,15,2,'ed9956' if (i+j)%2 else 'd67d3d')
                    f(x-3,y,21*side,3,15,1,H)
                    label(x+2,y-2,21*side,8,side)
                    f(20*side,y,x,2,15,15,O if j else 'd67d3d')
                    f(21*side,y,x,1,15,3,I)
            for j in range(3):f(0,4+j*16,20*side,38,1,3,U)
            f(side*14,20,0,2,40,42,T,PA)
    save('Store'+str(kind))

def boulevard():
    # A low willow & tiny island flowers. Never tall enough to hide an enemy.
    for kind in range(3):
        start(.045)
        for j in range(7 if detail else 4):
            x,z=[(-4,-1),(4,1),(0,0),(-2,3),(1,-3),(-6,2),(3,4)][j]
            height=3+j%3
            f(x,height*.5,z,4,height,4,('25876b','58b676','87c963')[j%3])
            f(x,height,z,3,1,3,'a6d578')
        for q in sides:
            f(q*3,4,0,1,6,1,'328455')
            f(q*3,7,0,4,2,2,(I,C,G)[kind])
            f(q*3,7,0,2,2,4,(I,C,G)[kind])
            f(q*3,8,0,1,1,1,H if kind else G)
        save('Verge'+str(kind))
    # Pennants sail high above the office zones.
    for kind in range(3):
        start(.06)
        main,shade,trim=[(T,A,L),('915dd4','503787','ffc46b'),(O,J,H)][kind]
        for x in [-24,-12,0,12,24]:
            y=int(abs(x)*.12)
            f(x,y+2,0,12,1,1,N)
            for j in range(5):
                f(x,y-j*2,0,10-2*j,2,1,main if x%24==0 else (P if j>0 else shade))
            if detail and x%24==0:
                for z in sides:f(x,y-2,z,4,2,1,trim)
        save('Bunting'+str(kind))
    # A suspended city tram. Broad, legible windows, luminous destination sign.
    start(.115)
    sl(-7,4,33,8,D,cut=3)
    sl(-6,-2,34,8,T,PA,3)
    sl(-3,-2,34,9,H,PA,3)
    sl(-2,6,33,8,I,PA,3)
    sl(6,8,33,8,O,PA,3)
    sl(8,9,29,7,'ffb156',PA,3)
    for q in sides:
        for j in range(8):
            x=-26+j*7.5
            p(x,2,8*q,6,6,2,N,PA)
            f(x,2,9*q,4,4,1,H if j%3 else F,LIT)
            if j%2:f(x+1,1,9*q,2,2,1,WOOD)
        f(q*33,2,0,2,6,10,K)
        f(q*34,3,0,2,3,8,L,PA)
        f(q*24,10,0,3,6,3,B,BR)
        f(q*24,14,0,10,2,5,N,BR)
        for z in sides:f(q*33,-4,4*z,3,2,2,H,LIT)
    save('Tram')

for n in range(3):district_shape(n)
boulevard()

# Dual service islands. The top plane and corners stay inside the old 1.65 x .96 x 1 m volume.
for water in [False, True]:
    start(.025)
    enamel,rim,feet=(T,F,A) if water else (J,H,U)
    sl(0,4,31,18,K,cut=2)
    sl(4,7,32,19,D,cut=2)
    sl(7,31,32,19,enamel,PA,cut=2)
    sl(31,34,32,19,K,PA,cut=2)
    sl(34,37,33,20,L if water else G,PA,cut=2)
    sl(37,38,33,20,W,PA,cut=2)
    sl(37,38,26,14,N,cut=2)
    for z in sides:
        p(0,19,z*19,48,19,2,feet,PA,2)
        p(0,19,z*19,46,17,2,A if water else U,PA,2)
        for q in sides:
            f(27*q,19,z*19,3,24,2,G if water else O,PA)
            f(27*q,25,z*20,3,3,1,rim,LIT)
            f(12*q,21,z*20,14,1,1,I,PA)
            f(12*q,17,z*20,8,1,1,G if water else O,PA)
            if detail:
                f(q*32,18,z*11,2,25,4,N,BR)
                for y in [12,16,20,24]:f(32*q,y,0,2,2,12,feet)
        if water:
            # Stepped fish with fan tail and single dark eye.
            p(0,19,z*20,11,8,1,I,PA)
            for j in range(3):f((6+j)*z,19,z*20,1,3+j*2,1,G,PA)
            f(-3*z,20,z*20,2,2,1,K)
        else:
            f(0,19,z*20,10,11,1,I,PA)
            f(0,22,z*20,6,1,1,O)
            for y in [18,20]:f(-1*z,y,z*20,5,1,1,U)
            f(2*z,16,z*20,3,3,1,R)
        f(0,32,z*19,38,1,2,rim,LIT)
    save('PoolDesk' if water else 'PaperDesk')

# Riprap follows the sampled shoreline. Keep it low enough for the old
# movement / fishing geometry. Three sizes, no repeating square tile decal.
start(.033)
for x,z,w,y,k in [(-4,3,8,3,0),(2,1,9,5,1),(9,1,5,3,2),(-7,-2,5,2,2)]:
    sl(0,y,w,w-1,[D,A,N][k],cut=2,x=x,z=z)
    sl(y-1,y+1,w-1,w-2,[B,'7ea09f','88a695'][k],cut=2,x=x,z=z)
    sl(y+1,y+2,w-2,w-3,[V,M,'b4c899'][k],cut=1,x=x,z=z)
    if detail:
        f(x-2,y+2,z+1,3,1,2,W)
        f(x+1,y+2,z-2,3,1,2,'77af68')
save('Bank')
start(.025)
for i in range(4):
    x=[-5,-3,1,4][i]
    y=[10,16,11,8][i]
    z=2 if i%2==0 else -2
    f(x,y*.5,z,2,y,2,'2c876a')
    f(x,y,z,2,4,2,'ffb346' if i<2 else 'b1cd61',PA)
    f(x,y+3,z,1,2,2,H)
    for d in sides:
        for j in range(3): f(x+(j+1)*d,2+j*2,z+d,2,3,2,'6ca954' if j<2 else '9edb6e')
save('Rushes')
start(.025)
sl(-.4,.6,8,7,'398a6c',cut=3)
sl(.6,1.6,7,6,'64b475',cut=3)
f(4,1,0,8,6,2,None)
sl(1,3,3,3,C,cut=1)
for j in sides:
    f(j*2,3,0,2,3,3,'fff0cc')
    f(0,3,j*2,3,2,2,'ffc59d')
f(0,4,0,2,2,2,G)
save('Lily')
# Tiny pierced dots of warm light between blue quay tiles.
start(.025)
sl(0,2,10,10,N,cut=2)
sl(2,3,9,9,T,PA,2)
sl(3,4,8,8,A,PA,2)
for j in [-2,0,2]:
    for q in sides:f(q*(j+2),4,0,2,1,2,H,LIT)
save('QuayLamp')


# Five double-sided stationery signs. All the decoration is overhead,
# including the swallows under the eaves and the folded corners.
for i,(field,ink,pixel) in enumerate([
    (T,A,['...........','..######...','.#########.','.#.......#.','.#########.','.#########.','.###...###.','.#########.','.#########.','...........']),
    ('a66bcc','543272',['......##...','.....##....','....###....','...###.....','..########.','...######..','.....###...','....###....','...###.....','...##......']),
    (O,J,['...........','.#########.','.##.....##.','.#.#...#.#.','.#..#.#..#.','.#...#...#.','.#.......#.','.#########.','...........','...........']),
    ('358bbc','14558c',['...........','...........','....####...', '..#########','.##.######.','#########..','..#########','....####..#','...........','...........']),
    ('d75b62','9a3443',['....#.#....','...#.#.....','...........','.########..','.##########','.########.#','.##########','..######...','##########.','...........'])
]):
    start(.058)
    p(0,0,0,30,26,5,N,PA,3)
    p(0,0,0,28,24,6,field,PA,2)
    f(0,13,0,25,2,6,H,BR)
    f(0,-13,0,26,2,5,ink,PA)
    for q in sides:
        p(0,0,q*3,25,21,1,ink,PA,2)
        for y,row in enumerate(pixel):
            for x,v in enumerate(row):
                if v=='#':f((x-5)*2*q,9-y*2,4*q,2,2,1,H,LIT)
        f(16*q,4,0,2,5,4,O,PA)
        f(18*q,5,0,4,3,4,P,PA)
        f(20*q,7,0,4,2,4,I,PA)
        f(9*q,-15,0,4,4,4,field,PA)
        f(9*q,-18,0,2,3,2,H,LIT)
        if detail:
            for j in sides:
                f(q*11,12*j,3*j,1,1,1,G,BR)
    save('Post'+str(i))
# A low hedge. Flowers and a small frosted tile mark the edge, not a barrier.
start(.051)
for n in range(9 if detail else 6):
    x=(n-4)*3 if detail else (n-2.5)*4
    y=2+(n*7)%3
    z=(n*5)%7-3
    f(x,y*.5,z,5,y,5,['318876','4aaf7d','428968'][n%3])
    f(x,y,z,5,2,5,'a5d668' if n%2 else '7dca83')
    f(x-1,y+1,z,3,1,2,'bce78a')
for q in sides:
    f(7*q,3,0,1,7,1,'378371')
    f(7*q,6,0,3,2,3,G)
    f(7*q,7,0,2,1,2,H)
save('Hedge')
