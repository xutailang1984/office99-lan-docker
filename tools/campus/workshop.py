"""Office99 props. Build the ceramic body, shelves, fibre insert and machinery one course at a time."""
from pathlib import Path
import os
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lineup'))
from gridwork import Lattice, Bench
out=Path(os.environ.get('CAMPUS_DIR','.runtime/campus-20261214')).resolve()/'work'/'workshop'
bench=Bench('light',out)

navy='263950'
brass='e49b4c'
cream='fff3d0'
ink='20263c'
ice='99f3ee'
teal='24a99e'
rose='ee515c'
white='fff8ea'
gold='ffc544'
coral='ff7650'
def add(name,g):
    i=len(bench.objs)
    bench.add(name,'Frame',(0,0,0),g,((i%3-1)*2.66,0,(i//3-.5)*2.75))

g=Lattice('light')
g.slab(0,3,19,16,'9a5533',cut=1)
g.slab(3,29,20,17,'d88443',cut=1)
g.slab(4,27,19,16,'90513b',cut=2)
for i in range(5):
    g.center(2*i-4,19,0,21,13,27-3*i,'dabe82' if i%2 else cream)
g.slab(29,32,20,17,'ed9d4d',cut=1)
g.center(0,32,0,8,2,35,'f7d884')
g.center(0,33,0,1,1,32,'bd8239')
for s in (-1,1):
    g.center(0,25,s*17,8,14,2,'ffe399')
    for y in (6,25):g.center(0,y,s*17,37,1,1,'b46540')
    g.center(10,14,s*17,12,9,2,cream)
    for k in (1,3,6,7,9):g.center(5+k,14,s*18,1,4,1,navy)
    for x in (-13,-8):
        g.center(x,13,s*17,2,8,1,'9a462b')
        for dy in range(3):g.center(x,16+dy,s*17,6-2*dy,1,2,'9a462b')
    g.center(s*20,13,0,1,7,12,'aa5737')
    g.center(s*20,16,0,1,2,10,ink)
    g.center(s*20,27,0,1,10,7,'f4bf68')
    g.center(s*15,32,0,3,1,30,coral)
g.center(-10,33,1,9,1,13,white)
for i in range(3):g.center(-10,34,4-3*i,5+i%2,1,1,navy)
add('crate',g)

g=Lattice('light')
for y,h,r,c in [(0,2,15,'26647e'),(2,2,18,teal),(4,1,18,white),(5,3,9,navy),(8,4,11,'df5554'),(12,12,13,rose),(24,6,13,coral),(30,2,14,'cc4c50'),(32,2,14,white)]:
    g.slab(y,y+h,r,r,c,.39,cut=max(2,r//3))
g.slab(12,34,11,11,'c98362',.25,cut=3)
g.slab(12,34,10,10,None,cut=3)
g.slab(24,29,10,10,'643434',.33,cut=3)
g.slab(28,29,8,8,'b76a37',.2,cut=3)
g.slab(28,29,5,5,'672e28',.2,cut=2,x=-1)
g.center(-3,29,6,6,1,2,cream)
for s in (-1,1):
    g.center(0,20,s*13,4,8,1,cream)
    g.center(0,20,s*13,9,3,1,cream)
    g.center(-8,25,s*13,1,6,1,'ffb18b')
for x,z,w,h in [(16,14,8,4),(20,16,4,4),(22,21,4,10),(20,26,4,4),(16,27,8,4)]:
    g.center(x,z,0,w,h,5,white,.4)
add('cup',g)

g=Lattice('light')
for s in (-1,1):
    for z in (-10,10):
        g.center(s*15,4,z,6,8,7,navy)
        g.center(s*18,4,z,2,4,4,'a8ccd0',.58)
        g.center(s*15,8,z,5,4,5,brass,.68)
    for x in (-18,18):g.center(x,23,s*12,3,30,3,navy,.4)
    g.center(s*18,35,0,3,15,3,navy)
    g.center(s*18,42,0,4,3,21,teal)
for y in [10,24,37]:
    g.slab(y,y+3,21,14,teal,.28,cut=2)
    g.slab(y+2,y+3,21,14,ice,.3,cut=1)
    for s in (-1,1):g.center(0,y+2,s*14,38,3,1,'147691')
for i,c in enumerate([coral,navy,brass,rose,teal,navy,coral]):
    g.center(i*4-12,18,0,4,10,22,c)
    g.center(i*4-12,20,11,2,3,1,white)
for i in range(5):
    g.center(3+i%2,28+2*i,-1,21,2,18,cream if i%2 else 'e6c487')
    g.center(-10,28+2*i,2,9,2,18,'566098' if i%2 else '322c51')
for i in range(4):g.center(-6+i%2,40+i*2,0,20,2,17,white if i%2 else 'ffd178')
g.center(8,42,0,9,5,17,coral);g.center(8,46,-1,8,4,17,'ea6745')
add('cart',g)

for name in ['roller','fan']:
    g=Lattice('light')
    for s in (-1,1):
        for z in (-12,11):
            g.center(s*14,5,z,9,10,11,ink)
            g.center(s*19,5,z,1,4,5,brass,.58)
    g.slab(7,14,20,16,navy,.48,cut=3)
    g.slab(13,25,18,15,'446987',.32,cut=2)
    g.slab(21,25,18,15,'235575',.32,cut=2)
    g.plate(0,16,-16,25,10,4,ink,cut=2)
    for s in (-1,1):g.plate(s*7,17,-18,5,6,2,ice,.92)
    g.center(0,9,-17,14,2,3,rose)
    g.center(0,8,-19,9,2,3,cream)
    if name=='roller':
        g.slab(25,29,22,18,coral,.45,cut=3)
        for s in (-1,1):
            g.center(s*17,32,-4,4,14,16,brass,.62)
            g.center(s*19,34,-4,4,6,7,ink)
        for z,y,w,h in [(-4,34,16,15),(-4,34,19,9),(-4,34,10,18)]:
            g.center(0,y,z,29,h,w,cream)
        g.center(0,30,-14,22,11,2,white)
        for i in range(4):
            g.center(-1,29+2*i,-15,16-i%2*6,1,1,'967861')
        g.center(0,26,-16,23,2,4,'ffd67b')
    else:
        g.slab(25,28,20,16,teal,.42,cut=4)
        g.center(0,36,0,8,19,7,navy)
        g.plate(0,40,-4,33,33,11,teal,.45,cut=9)
        g.plate(0,40,-10,28,28,4,ink,cut=8)
        for i in range(4):
            for x,y in [(-4,8),(-7,7),(-2,6),(-1,4)]:
                for _ in range(i):x,y=-y,x
                g.center(x,y+40,-13,5,5,2,'72ddc6')
        g.plate(0,40,-15,8,8,4,gold,cut=1)
        for s in (-1,1):
            g.center(s*17,40,-4,3,9,7,brass)
    add(name,g)
# A spring-loaded mail sorter. Its embossed relay key uses 16 mm cells.
g=Lattice('light',detail=2)
for y,h,r,c in [(0,3,18,navy),(3,2,19,'476988'),(5,2,18,teal),(7,5,16,navy),(12,21,18,'ed8a39'),(33,2,18,cream),(35,4,18,navy),(39,2,15,'ffd858'),(41,4,14,'fcb135')]:
    g.slab(y,y+h,r,r,c,.32,cut=r//3)
for z in (-1,1):
    for i in range(5):
        g.center(0,9,13*z,26,1,1,brass)
        g.center((i-2)*4,18,18*z,2,7,1,cream)
    g.center(0,27,18*z,24,7,1,navy)
    g.center(0,27,19*z,20,3,1,ink)
    g.center(-2,27,21*z,12,1,6,white)
    g.center(0,36,18*z,13,1.5,1,ice)
    for n in range(4):
        g.center(18*z,17+n*3,0,1,1,16,brass)
    g.center(18*z,28,0,2,8,11,teal)
    g.center(19*z,28,0,1,4,6,ice)
g.plate(0,45,0,18,3,15,white,cut=1)
for i in range(6):
    for s in (-1,1):
        g.center((i+.5)*s,47,2-i*.9,1.5,1.5,2,coral)
for s in (-1,1):
    g.center(s*11,44,0,1.5,3,15,brass)
add('relay',g)
# Independent voxel silhouettes for each encounter. Positive Y is up,
# the visor points down -Z. The bucket meshes share the impact pipeline.
def chassis(tone,w=19):
    g=Lattice('light')
    for s in (-1,1):
        g.slab(1,10,5,15,navy,cut=3,x=s*(w-4))
        for i in range(4):
            g.center(s*w,6,i*7-10,3,6,5,brass if i==1 else '50627a')
    g.slab(7,12,w,16,ink,cut=3)
    g.slab(12,16,w-1,16,tone,cut=3)
    g.slab(16,19,w-2,15,cream,cut=2)
    return g
def face(g,y,z,color=ice):
    g.plate(0,y,z,25,11,5,ink,cut=3)
    for s in (-1,1):
        g.center(s*6,y,z-3,4,6,2,color,.9)
        g.center(s*6-1,y+2,z-4,2,2,1,white)
    g.center(0,y-4,z-3,5,1,2,white)
def lamps(g,s,y,z,main):
    g.center(s*20,y,z,7,11,6,navy)
    g.center(s*20,y,z-4,5,5,2,main,.9)
    g.center(s*20,y+7,z,5,3,4,brass)
# Frost: return manifold, translucent blue chiller bottle, icicle stack.
blue='2196ef'
g=chassis(blue,22)
g.slab(19,37,19,16,'31689e',cut=4)
g.slab(23,26,20,17,blue,cut=5)
g.slab(33,37,20,17,white,cut=5)
face(g,27,-16)
for y,h,r,c in [(37,40,14,navy),(40,44,11,teal),(44,48,14,'29b5ee'),(48,59,15,'37d5f4'),(59,63,12,'65eafe'),(63,65,8,white)]:
    g.slab(y,h,r,r,c,.5,cut=int(r*.6))
for i in range(3):
    g.center(-6+i*2,52,-14,2,8-i,3,white,.45)
for s in (-1,1):
    lamps(g,s,23,-11,ice)
    g.center(s*19,40,2,6,28,8,navy)
    g.center(s*19,49,2,7,4,9,blue)
    g.center(s*19,54,2,7,3,9,brass)
    g.center(s*18,58,2,4,5,5,ice)
    g.center(s*14,42,-9,4,10,5,cream)
g.stud(2,53,-15,white,.7,2)
add('chiller',g)
# Ember: chunky roasting drum with copper heat fins and a twin flue.
hot='ef5238'
g=chassis(hot,23)
g.slab(17,38,21,17,'af4133',cut=4)
g.slab(25,42,20,18,coral,cut=6)
g.slab(39,43,21,18,brass,cut=5)
g.slab(43,47,18,15,hot,cut=5)
g.plate(0,31,-17,33,29,7,navy,cut=9)
g.plate(0,31,-21,29,25,4,gold,cut=8)
g.plate(0,31,-24,23,19,4,'b63534',cut=6)
face(g,31,-26,'fff27e')
for s in (-1,1):
    lamps(g,s,23,-10,gold)
    g.center(11*s,47+s*2,5,9,20+s*5,9,navy)
    for i in range(3):
        g.center(11*s,48+s*5+4*i,5,11,2,11,brass if i<2 else hot)
    g.center(11*s,57+s*5,5,7,2,7,'ffcf5e',.94)
    for i in range(4):g.center(s*21,22+5*i,1,4,3,23,'ffae3d')
g.plate(0,47,-10,10,8,4,gold,cut=2)
add('roaster',g)
# Filing pincer: separated brass jaws and a central stack of legal pads.
g=chassis(teal)
g.slab(19,29,13,14,teal,cut=3)
face(g,23,-15)
for j in range(5):g.center(j%2-1,30+2*j,-1,21,2,19,cream if j%2 else white)
for s in (-1,1):
    g.center(s*17,29,0,6,24,11,navy)
    g.center(s*15,40,-1,11,5,15,gold)
    g.center(s*10,37,-4,4,6,5,brass)
    g.center(s*17,29,-6,5,5,3,coral)
add('clamp',g)
# Delivery bear: square ears, handle, two outside mail pockets.
g=chassis('c8713b')
g.slab(18,29,19,15,'b16435',cut=4)
g.slab(29,44,17,14,'ec9a52',cut=4)
for s in (-1,1):
    g.plate(s*13,45,0,11,10,8,'8b4c33',cut=2)
    g.center(s*13,45,-5,6,6,3,cream)
    g.center(s*18,24,-8,7,14,16,'6e4540')
    g.center(s*18,27,-17,6,5,3,cream)
    g.center(s*18,26,-19,2,2,1,coral)
face(g,35,-14,gold)
g.plate(0,26,-17,15,9,6,cream,cut=2)
g.center(0,27,-21,5,4,2,navy)
add('post',g)
# Vault: steel corner plates, dial and a carrying handle.
g=chassis('705889')
g.slab(17,44,19,16,'524a77',cut=3)
g.plate(0,30,-15,31,27,5,'9788b2',cut=3)
g.plate(0,27,-18,19,18,4,navy,cut=5)
g.plate(0,27,-21,13,13,4,brass,cut=4)
g.stud(0,27,-24,cream,.53,2)
for s in (-1,1):
    g.center(s*17,32,-15,5,28,6,'504568')
    g.center(s*12,40,-18,7,4,3,'fdd571')
    g.center(s*9,46,0,5,9,7,brass)
    for h in [22,36]:g.center(s*19,h,0,3,5,31,'beb7cb')
g.center(0,50,0,19,3,6,cream)
add('vault',g)
# Airmail gull with stepped wing tips, a receipt tail and orange beak.
g=Lattice('light')
g.slab(2,6,9,9,navy,cut=4)
g.slab(6,19,13,15,white,cut=6)
g.slab(11,14,14,16,teal,cut=5)
g.slab(19,30,11,10,cream,cut=4,z=-7)
for s in (-1,1):
    for i in range(4):
        g.center(s*(14+i*4),16+i*4,0,6,11,22-i*3,white if i<3 else teal)
        g.center(s*(14+i*4),14+i*4,7,6,4,7,navy)
    g.center(s*6,24,-17,4,5,3,navy)
    g.center(s*4,12,17,6,4,16,cream)
    g.center(s*4,12,22,6,5,3,hot)
g.plate(0,20,-21,12,5,9,gold,cut=1)
g.center(0,31,-6,18,3,16,teal)
g.center(0,33,-5,11,2,12,navy)
add('gull',g)
# The upper exchange clock, with a winding key and an asymmetric hand.
g=chassis('6359ab')
g.plate(0,34,0,41,43,23,'6751aa',cut=11)
g.plate(0,34,-13,37,37,6,gold,cut=10)
g.plate(0,34,-16,31,31,4,cream,cut=8)
for x,y in [(0,46),(0,22),(-12,34),(12,34)]:
    g.center(x,y,-19,3,3,2,navy)
g.center(0,38,-20,3,11,2,navy)
g.center(4,34,-20,9,3,2,rose)
g.stud(0,34,-22,brass,.6,1)
for s in (-1,1):
    g.plate(s*14,54,0,14,10,14,brass,cut=3)
    g.center(s*21,27,-2,7,16,7,navy)
g.center(0,56,0,4,8,5,'754766')
g.center(0,60,0,11,4,5,gold)
add('clock',g)

bench.export()
