"""Six hand-laid portrait plans, in the same 32 mm authoring units as the rig.
The Face pivot contains bone, features and ears. Hair, glasses and headwear belong
to Head. Both pivots are rigid and share an origin. No surface textures.
"""
from gridwork import tint

PEOPLE=('printer','lecturer','stapler','archer','barista','broadcaster')
SIDES=(-1,1)
INK='231730'; IVORY='fffae4'; GOLD='fbb548'; LEMON='ffe293'; ROSE='982d48'
# From chin to crown: Y, half jaw width, forward reach, temple cutback.
# Between rows the profile stays on a grid. No sampling of a round shell.
JAW={
 'printer':     [(-8,3,8,1),(-7,5.5,9,2),(-6,7,9.25,2),(-4,8.5,9.5,2.5),(-2,9,9,2.5),(.5,9,8,2.5),(3,9,9,3),(5,8.5,8.5,3),(7,8,8,2),(9,6,7,2)],
 'lecturer':    [(-9.5,2.5,8.5,1),(-8.5,3.5,9,1),(-7,5,9.25,1.75),(-5.5,6,9.5,2),(-4,7.5,9.5,2),(-2,8.5,9,2.5),(0,8.5,8.25,2.5),(2.5,8.5,9.25,2.5),(5,8,9,3),(7,7,8.5,3),(9,5,7,2)],
 'stapler':     [(-9,4.75,8.75,1),(-8,7,9.5,1.5),(-7,8.25,9.5,2),(-5.5,8.75,9.25,2.5),(-3,9,9.25,2.5),(-1,9,8,2.5),(2,9.5,9.25,2.5),(4,9,8.75,2),(6,8,8,2),(8,5,6,2)],
 'archer':      [(-8.5,2,8.5,1),(-7.5,3.5,9,1),(-6.5,4.5,9.25,1.5),(-5,5.75,9.25,2),(-4,7.5,9.25,2.5),(-2,8,8.75,2.5),(-.5,8,8,2.5),(2.5,8.5,9,2),(4.5,8.5,9,2.5),(6,7.5,8,2),(8,5,7,2)],
 'barista':     [(-7.5,3.5,8,1),(-7,5,8.75,1.5),(-6,7.5,9.25,2),(-5,8.5,9.5,2.5),(-3.5,9,9.75,3),(-1.5,9.5,8.5,3),(1,9.5,8.25,3),(3.5,9,8.75,3),(5,9,8.5,3),(7,8,7.5,2.5),(9,6,7,2)],
 'broadcaster': [(-8.75,3,8.5,1),(-8,4.5,8.75,2),(-7,6,9.25,2),(-5,7.5,9.25,2),(-3.5,8.5,9.75,2.5),(-1.5,9,8.75,2.5),(.5,9,8,2.5),(2,8.5,9,2.5),(4,8.5,8.75,2.5),(6,7,8,2),(8,6,7,1.5)]
}
# Eye centre, upper lid, cheek height, ear height, skin warmth and iris.
PARAM={
 'printer':     (4,2.25,-2.25,-.25,'e07b63','b23a34'),
 'lecturer':    (4.25,2,-2.5,-1,'d9857e','315baf'),
 'stapler':     (4,1.75,-2,-1,'b45637','b05922'),
 'archer':      (3.75,2.25,-2.25,0,'c3543d','038576'),
 'barista':     (4.25,2.5,-2.25,-.75,'f38b7e','ae473e'),
 'broadcaster': (4,1.75,-1.75,.25,'bc4a42','b23e92')
}
# Rows are built from the inner canthus towards the temple. A pixel can be
# a recess, a lash, or a wet highlight rather than an overlay on a flat face.
EYES={
 'printer':(
  '..iiiiii..',
  '.iiixxiii.',
  'swdHHxxdws',
  'wwdHHxxdww',
  'wwdxxxxdww',
  'wwdoxxodww',
  'swvoocovws',
  '.swvllvws.',
  '..tttttt..'),
 'lecturer':(
  '..........iii',
  '........iiii.',
  '.....iiiiii..',
  'iiiiixxxdwis.',
  'swdHHxxdwww..',
  '.wdHHxxdwws..',
  '..wvolovws...',
  '...sclcvw....',
  '...ttttt.....'),
 'stapler':(
  'iii.........',
  '.iiiiii.....',
  '.idxxxxiiii.',
  '.wwdHHxxdwws',
  '.wwdHHxxdwws',
  '.wwdxxxxdwws',
  '..wvoxxovww.',
  '..swvlclvws.',
  '...tttttt...'),
 'archer':(
  '.........iiii',
  '.......iiiii.',
  '....iiiixxi..',
  '..iixxxxxdw..',
  '.iwdxxHHxdww.',
  'iswdxxHHxdww.',
  '.wwdxxxxxdws.',
  '..wvooxccws..',
  '...wcllovs...',
  '....tttt.....'),
 'barista':(
  '....iiiii....',
  '..iiixxxiiii.',
  '.iwdxxxxddii.',
  '.wwdHHxxddww.',
  'wwwdHHxxxdsw.',
  'wwwdxxxxxdws.',
  '.wwdoooocdws.',
  '.swwvllvvwws.',
  '...wwvvwwwt..',
  '....ttttt....'),
 'broadcaster':(
  '.........iii.',
  '...iiiiiiiii.',
  '..iixxxxxiii.',
  '.iswddxxxdw..',
  '.swwdxxHHdws.',
  '.wwwdxxHHdws.',
  '..swcooocww..',
  '...svlllvwt..',
  '....ttttt....')
}

def mix(a,b,fraction):
    return ''.join('%02x'%round(int(a[i:i+2],16)*(1-fraction)+int(b[i:i+2],16)*fraction) for i in [0,2,4])

def face_bricks(grid,name,colors):
    c,shade,hi,hair,skin,gem,iris=colors
    xeye,top,cheek,ear,warm,iris=PARAM[name]
    u=grid.block
    def patch(x,y,width,height,front,color,material=.16,back=6.5):
        assert front>back,(name,front,back)
        u(x-width/2,y-height/2,-front,x+width/2,y+height/2,-back,color,material)
    def two(x,y,w,h,z,color,m=.16,back=6.5):
        for s in SIDES:patch(x*s,y,w,h,z,color,m,back)
    fine=grid.fine
    blush=mix(skin,warm,.56)
    warmhalf=mix(skin,warm,.23)
    under=tint(warmhalf,.91)
    highlight=mix(skin,IVORY,.19)
    contour=mix(skin,warm,.27)
    # Jaw corners are separate, nested blocks. The step down into the eye
    # socket and away from the cheek is visible even without pigment.
    rows=JAW[name]
    for i,(y,r,n,corner) in enumerate(rows):
        high=rows[i+1][0] if i<len(rows)-1 else 10
        edge=under if i==0 else warmhalf if y<-5 else skin
        back=4.5 if y>-4 else 2.5 if y>-6 else 1 if y>-7 else -.25
        u(-r,y,-n+corner,r,high,back,edge)
        u(-r+corner,y,-n,r-corner,high,-.5,edge)
        for j in range(1,int(2*corner)):
            reach=n-corner+j*.5
            u(-r+j*.5,y,-reach,r-j*.5,high,-.5,edge)
    # Ear bowls and rims. Leave a notch for the pinna below the temple.
    for s in SIDES:
        x=(9 if name in ('printer','barista','stapler','broadcaster') else 8.25)*s
        grid.center(x,ear,-1,3.5,4.5,3.5,contour)
        grid.center(x+s*.25,ear+.75,-2,4,3,3,skin)
        grid.center(x+s,ear+.25,-3.25,2.25,2.75,1.25,blush)
        grid.center(x+s*.75,ear-1.25,-2.75,2,1.5,1.75,skin)
        grid.center(x+s*1.75,ear+.5,-3,.75,2,1.5,skin)
    # Sculpt inwards on both sides of a narrow bridge. The separately built
    # cheeks never reach the eyelid and the iris sits behind the brow.
    eye_rows=EYES[name]
    for s in SIDES:
        lift= .5 if (name=='broadcaster' and s==1) else -.5 if (name=='stapler' and s==-1) else 0
        side=.25 if s==1 and name=='archer' else 0
        e=xeye+side
        half=len(eye_rows[0])*.25
        floor=top-len(eye_rows)*.5+lift
        x=e*s
        u(x-half-.25,floor,-12,x+half+.25,top+.5+lift,-7.25,None)
        patch(x,(top+lift+floor)/2,half*2+.5,top+.5+lift-floor,7.75,contour,back=5)
        # The z offset returns towards the ear at each temple.
        tones={
          'i':('39213f' if name=='lecturer' else '3e1a2e' if name=='barista' else INK,9.5,.2),'x':('21172c',9,.33),'s':('e1dbe2',8.5,.21),
          'H':('fffdf7',9.25,.89),
          'w':(IVORY,8.75,.26),'o':(iris,9,.29),'l':(tint(iris,1.32),9,.42),
          'd':(mix(INK,iris,.29),9,.33),'v':(tint(iris,.79),9,.3),
          't':(under,9,.18),'c':(mix(iris,IVORY,.52),9,.38)}
        # Connect lid, sclera, iris and raised catchlight in horizontal runs.
        for i,row in enumerate(eye_rows):
            assert len(row)==len(eye_rows[0]),(name,i,row)
            start=0
            while start<len(row):
                token=row[start];end=start+1
                while end<len(row) and row[end]==token:end+=1
                if token!='.':
                    col,z,m=tones[token]
                    dx=e-half+(start+end)*.25
                    if dx>6.5:z-=.5
                    patch(s*dx,top+lift-i*.5-.25,(end-start)*.5,.5,z,col,m)
                start=end
        # The crown of the cheek sits over the jaw. Outer rows step back
        # into the ear instead of projecting a separate pad below each eye.
        step=floor+.25
        for offset,halfwidth,reach in [(0,2.75,8),(.25,2.5,8.5),(.5,2,9),(.75,1.5,9.5)]:
            patch(s*(4.5-offset),step-.75-offset,halfwidth*2,1.75,reach,skin,back=5)
        patch(s*4,step-.75,3.5,1.5,9.5,skin)
        patch(s*4.75,step-1,2,1,9.625,warmhalf)
        if name=='barista':
            patch(s*4,step-1,3.5,1.5,10,warmhalf)
            patch(s*4.75,step-.75,2.5,.75,10.25,blush)
            if fine:patch(s*4.25,step-.75,.5,.5,10.5,highlight)
        elif name=='stapler':
            for x1,y in [(4.5,0),(5,-.75),(5.75,-.25)]:
                patch(x1*s,step-1+y,.5,.5,9.94,tint(warm,.78))
        elif name=='archer':
            patch(4.75*s,step-1,2,.75,9.875,blush)
            if s==-1:
                patch(5*s,step-1,2.5,.5,10,IVORY,.27)
                patch(5.75*s,step-1.5,.5,.5,9.5,IVORY,.27)
        elif name=='broadcaster':
            patch(5*s,step-1,2,.5,10,warm)
            if s==1:
                patch(4.75,step-1.5,1.75,.5,10.25,'ffbb47',.6)
                patch(4.75,step-1.5,.5,1.5,10.25,'ffe887',.67)
        elif name=='lecturer':
            patch(4.5*s,step-.75,2.5,.5,9.75,warmhalf)
            if s==1:patch(5.5,step-1.5,.6,.6,9.75,'69324c')
        else:patch(s*4.75,step-1.25,2.5,.5,9.75,blush)
        # A separate row of voxel arches, never a second copy of the eyelid.
        brow={
          'printer':[(2.25,3.15,2,1),(4,3.75,2,1),(5.75,4,2,1)],
          'lecturer':[(2,3,1.5,1.5),(3.5,3.5,2,1.25),(5.25,4,2,1),(6.5,3.5,1,1)],
          'stapler':[(2,2.25,2,1.5),(3.5,2.75,2.5,1.5),(5.5,3.25,2.5,1.5),(7,3.75,1.5,1)],
          'archer':[(2.5,3,2,1),(4,3.5,2,1),(5.5,4,2,1),(7,4,1,.5)],
          'barista':[(3,3.5,1.5,.75),(4.5,4,2,.75),(6,3.5,1.5,.75)],
          'broadcaster':[(2.25,3,1.5,1),(3.5,3.5,2,1),(5.5,3.5,2.5,1),(7,3,1,.75)]
        }[name]
        for dx,y,w,h in brow:
            y+=lift
            if name=='broadcaster' and s==1 and dx<5:y+=.5
            patch(s*dx,y-.25,w,h+1,9.5 if dx<6 else 8.75,skin)
            patch(s*dx,y,w,h,10 if dx<6 else 9.25,'744874' if name=='lecturer' else tint(hair,.73))
    nose(grid,name,skin,warm,highlight,patch,two)
    smile(name,skin,warm,patch,two,fine)

def spectacles(grid):
    if not grid.fine:
        # Use exact integer edges. A border stays a single brick thick.
        for s in SIDES:
            x=4.5*s
            for k in SIDES:
                grid.center(x+3*k,0,-11.5,1,6,1,GOLD,.63)
                grid.center(x,3.5*k,-11.5,5,1,1,LEMON,.65)
                grid.center(x,2.5*k,-11.5,7,1,1,GOLD,.62)
            grid.center(x,0,-11.5,5,6,1,None)
            for k in SIDES:
                for a in SIDES:grid.center(x+2*a,k*2.5,-11.5,1,1,1,GOLD,.62)
            grid.center(8*s,1,-10,2,2,4,GOLD,.64)
            grid.center(9*s,1,-6,2,2,8,'6b2a33',.42)
        grid.center(0,.5,-11.5,3,1,1,GOLD,.66)
        return
    # The open rims belong to the hair / accessory object. Even the portable
    # version keeps the four corners, the bridge and both temples continuous.
    f=grid.center
    for s in SIDES:
        x=4.5*s
        for k in SIDES:
            # Half-open integer boundaries give the same corner join on each side.
            f(x+3.25*k,0,-11,.5,4,1,'994f28',.62)
            f(x+3.25*k,0,-11.5,.5,4,1,GOLD,.62)
            f(x,3*k,-11,5,1,1,GOLD,.62)
            for a in SIDES:
                f(x+3*a,2*k,-11,1,2,1,GOLD,.63)
                f(x+2*a,2.5*k,-11,1,1,1,GOLD,.63)
                if grid.fine:
                    f(x+3*a,2.25*k,-11.5,1,1,1,LEMON,.66)
                    f(x+2.25*a,2.75*k,-11.5,1.5,.5,1,LEMON,.66)
            if grid.fine:
                f(x,3.25*k,-11.5,5,.5,1,LEMON,.67)
                f(x+3.25*k,0,-11.75,.5,4,.5,LEMON,.65)
        f(8*s,.5,-10.5,2,1.5,2.5,GOLD,.61)
        f(9*s,1,-6,1,1,9,'6b2a33',.42)
        f(9*s,1,-9,1.5,1.5,3,GOLD,.64)
    f(0,.75,-11.5,3,1,1.5,GOLD,.66)


def nose(grid,name,skin,warm,highlight,patch,two):
    # Bridge centre, width, height and depth in front of the head joint.
    # Sloping, flat, button and upturned profiles have distinct returns.
    stack={
      'printer':[(2,1.5,2,9.75),(.5,1.5,2,10.75),(-.75,1.5,1.5,11.25),(-1.75,2.25,1.5,11.5),(-2.5,1.75,.5,11)],
      'lecturer':[(2.5,1.5,2,9.5),(1,1.5,2,10.5),(-.5,1.5,2,11.25),(-1.75,1.75,1.5,12),(-2.5,2,1,12.25),(-3,1.5,.5,11)],
      'stapler':[(2,2,2,9.5),(.5,2.25,1.5,10.25),(-1,2,2,11),(-2.25,2.5,1.5,11.75),(-3,3,.5,11.25)],
      'archer':[(2,1.25,2,9.25),(.5,1.25,2.5,9.75),(-1,1.5,1.5,10.5),(-1.75,2,1,11),(-2.5,1,.5,10.25)],
      'barista':[(.75,1.5,3,9),(-.75,1.5,1.5,9.75),(-1.75,2.5,1,10.75),(-2.5,2,1,10.25)],
      'broadcaster':[(1,1.75,3,9.5),(-.5,2,1.5,10.25),(-1.5,2.5,1.5,11.5),(-2,3.5,1,11.75),(-2.75,2,.5,10.75)]
    }[name]
    for j,(y,w,h,d) in enumerate(stack):
        patch(0,y,w,h,d,mix(skin,warm,.5) if j==len(stack)-1 else skin)
    y,w,h,front=stack[-2]
    two(w/2,y-.25,.75,1,front-.75,mix(skin,warm,.32))
    if grid.fine:
        patch(-.25,y+.25,.75,.5,front+.25,highlight)
        if name in ('stapler','lecturer','broadcaster'):
            two(w/2-.25,y-.5,.5,.25,front+.125,tint(warm,.8))
    if name=='stapler':
        patch(0,-1,2,1,11.25,'f1b27c')
        patch(0,-1,1,1,11.5,'ffcc89')
    if name=='barista':
        patch(0,-2,1,.5,11,mix(skin,warm,.33))

def smile(name,skin,warm,patch,two,fine):
    """Distinct silhouettes for the lip corners, jaw, philtrum and chin."""
    red=mix(warm,'871333',.54)
    chin=mix(skin,'ffdbaf',.12)
    if name=='printer':
        patch(0,-5.25,7,2.5,9.75,skin)
        patch(0,-5,4,.5,10.25,'932038')
        patch(-2.25,-5.5,1,.5,10.25,red)
        patch(2,-5,.75,.5,10,red)
        patch(0,-5.625,2.5,.5,10.25,'ce434e')
        patch(0,-6.75,4.5,1,9.5,chin)
        if fine:patch(1.25,-5.5,.5,.25,10.5,'ffb197')
    elif name=='lecturer':
        patch(0,-4.75,6,2,9.75,skin)
        patch(0,-5.25,4.5,.5,10.25,'a4374c')
        patch(-2.5,-5,1,.5,10.25,red)
        patch(-3,-4.5,.5,.5,10,'ab424e')
        patch(-.25,-5.75,3.5,.5,10,'e37074')
        patch(0,-7.75,3.5,1.5,9.75,chin)
        if fine:patch(-.75,-5.75,1,.25,10.25,'ffb28c')
    elif name=='stapler':
        patch(0,-5.5,7.5,2.5,9.75,skin)
        patch(-.25,-5.5,6,1.75,10.25,'652535')
        patch(-2.75,-4.75,2,1.5,10.5,'652535')
        patch(2.5,-5.5,1.5,1.5,10.5,'652535')
        patch(-.5,-5,5.5,.75,10.75,IVORY)
        patch(-2.75,-4.75,1.5,1,10.75,IVORY)
        patch(-.5,-6,3,.5,10.5,'d25043')
        patch(0,-7.75,6.5,1.5,10,chin)
        patch(2.5,-7.25,2,1,9.75,tint(skin,.91))
    elif name=='archer':
        patch(0,-4.75,5.5,1.5,9.75,skin)
        patch(-.25,-5,3.5,.5,10.25,'7e2734')
        patch(1.75,-4.75,1,.5,10,'862f35')
        patch(2.5,-4.25,.5,.5,10,'852933')
        patch(0,-5.5,2,.5,10,'cd5549')
        patch(0,-6.75,3.5,1.5,9.5,chin)
        if fine:patch(-.25,-5.5,1,.25,10.25,'ffad8b')
    elif name=='barista':
        patch(0,-4.5,6,2.5,9.75,skin)
        two(2.5,-4.25,1.5,.75,10.25,ROSE)
        patch(0,-4.75,4.5,1.5,10.5,ROSE)
        patch(0,-4.25,4,.5,10.75,IVORY)
        patch(0,-5.5,2.5,.5,10.75,'ed6462')
        patch(0,-6,3.5,.5,10,mix(skin,warm,.43))
        patch(0,-6.5,3,.75,9.5,chin)
    elif name=='broadcaster':
        patch(0,-5,7,3,9.75,skin)
        patch(0,-5.25,5.5,2.5,10.25,'8f173d')
        patch(0,-5.25,4.5,1.75,10.5,'491734')
        patch(0,-4.25,5.5,1,10.75,IVORY)
        two(3,-4,1,1.25,10.25,'921f38')
        patch(0,-6.25,3,1,10.75,'ff6568')
        patch(0,-6.75,4,.5,10.25,'c13b53')
        patch(0,-7.75,4.5,1,9.5,chin)

def hair_bricks(grid,name,colors):
    c,shade,hi,hair,skin,gem,iris=colors
    b=grid.block;f=grid.center;sl=grid.slab
    light=mix(hair,'ffe5db',.24 if name!='lecturer' else .6)
    dark=mix(hair,'211632',.39)
    mid=mix(hair,'581833',.12) if name!='lecturer' else 'b9c4fa'
    # The mass finishes behind the ears. Side locks recede in steps, leaving
    # the mouth and nose in silhouette. Fringes are intentionally asymmetric.
    sl(7,11,10,9,hair,cut=3,z=.5)
    sl(8,11,8,8,mid,cut=2)
    b(-8,-5,3.5,8,8,10,dark)
    b(-9,-3,2,9,7,8,hair)
    nape={
      'printer':[4,6,8,6,4],'lecturer':[11,16,20,17,10],
      'stapler':[3,4,6,4,3],'archer':[5,7,9,7,3],
      'barista':[13,17,18,15,11],'broadcaster':[4,6,5,4,3]
    }[name]
    for j,drop in enumerate(nape):
        x=3.5*(j-2)
        end=drop+2
        f(x,3.5-drop*.5,9,4,drop+7,5,dark if j%2 else hair)
        f(x-.5,1-drop*.5,10,3,drop+2,4,mid if j%2 else hair)
        f(x-1,-drop+.5,11,2,3,3,mid)
        if grid.fine:f(x+.5,2.5,12,1,6,1,light)
    if name=='printer':spectacles(grid)
    locks={
     'printer':(-4,-2),'lecturer':(-13,-8),'stapler':(-1,-3),'archer':(-7,-10),
     'barista':(-9,-13),'broadcaster':(-3,-7)
    }[name]
    for s,low in zip(SIDES,locks):
        f(s*9.25,4,2,3,8,7,mid)
        f(s*9.5,5.75,-3.5,3,5.5,7,hair)
        f(s*9,5,-6,3,6,4,mid)
        f(s*8.5,4.5,-7.5,2.5,7,3,hair)
        if name!='stapler':
            for i in range(3):
                x=s*(8.25+.5*i)
                y=1+(low-1)*(i+.5)/3
                z=-6.25+1.25*i
                f(x,y,z,2.5,(1-low)/3+2,4,mid if i==2 else hair)
                if grid.fine:f(x+s,y,z-1.75,1,(1-low)/3+1,1,light)
            f(s*9,low,-3,2,3,3,dark)
        else:
            f(s*9,1,-6,2.5,5,3,dark)
            f(s*8.5,-.75,-5,2,2,3,hair)
        if name=='archer':
            f(s*9,2,-4,2,2,2,GOLD,.62)
            f(s*9.5,-3.5,-2.5,1,3,1,LEMON,.6)
            f(s*9.5,-5.5,-2.5,2,2,2,gem,.9)
        if name=='barista':
            f(s*10,low+3,1,3,5,5,dark)
            f(s*10.5,low+2,0,3,3,4,hair)
        if name=='lecturer':
            f(s*10,low+3,1,2,8,6,hair)
            f(s*10,low+5,-1,2,4,5,hair)
            f(s*10,low+6,1.5,2.5,1,5,GOLD,.64)
            f(s*10,low-.5,3,1.5,3,2,gem,.9)
        if name=='printer':
            f(s*10,-3,-3,2,2,2,GOLD,.6)
            f(s*10,-4.5,-3,1.5,2,1.5,c,.43)
    bangs={
      'printer':[(7,5),(6,3),(5,2),(6,3),(7,5)],
      'lecturer':[(2,3),(4,3),(6,2),(7,2),(5,4)],
      'stapler':[(5,3),(6,4),(4.5,4),(5,3),(4,3)],
      'archer':[(6,3),(7,3),(5,3),(4,2),(1.5,3)],
      'barista':[(4,3),(5,4),(6,3),(5,3),(3,3)],
      'broadcaster':[(2,3),(4.5,4),(5.5,4),(6.5,3),(6,4)]
    }[name]
    for j,(y,width) in enumerate(bangs):
        x=(j-2)*3.5
        f(x,7,-7,4,6,4,hair)
        f(x,(y+10)*.5,-8.5,4,10-y,4,mid if j==1 else hair)
        f(x+.5,(y+9)*.5,-10,width,9-y,2,light if j==1 else hair)
        f(x+(.5 if j<2 else -.5),y,-10.5,width-1,1,1.5,mid)
        if grid.fine and j in (0,2,4):f(x,6,-11,1,2,1,light)
    if name=='archer':
        for j in range(6):
            f(-2+j,7-j*2,10+3*j,6-j*.5,6,6,mid if j%2 else hair)
        f(-1,7,13,6,6,4,c)
    if name=='broadcaster':
        for s in SIDES:
            f(s*9,7,-4,4,5,5,dark)
            f(s*7,7,-8,5,4,4,mid)
    if name=='stapler':
        for j in [-1,0,1]:f(6+j,4+j,-9,1,2,4,hair)
