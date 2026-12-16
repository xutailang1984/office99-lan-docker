"""Original low-relief arcade props. Display coordinates are local to the
existing avatar rig. Each shell is a single occupancy grid, including the
previously overlapping HUD frame. Accent swatches match inventory icons.
"""
def field_kit():
    # id, trim, half-width, length, focus window, window shape, rear cap
    shapes = (
        ('carbine','e56950',9,94,32,'arch',13),
        ('shotgun','4db5bc',11,94,34,'open',11),
        ('rifle','e7b84e',8,94,37,'tall',14),
        ('pistol','b580d6',7,54,24,'notch',5),
        ('smg','83b94d',8,73,28,'hood',8),
        ('lmg','5a7fc3',12,96,33,'wide',12),
        ('doublebarrel','c58a57',11,85,30,'split',15),
        ('dmr','d5e6d8',8,105,31,'arc',12),
    )
    # Only the display silhouette matters. Colour planes are painted into
    # cells before extraction. The mesh never lays decals on top of faces.
    for i,(key,trim,w,length,h,rim,rear) in enumerate(shapes):
        start(.01,True)
        edge=tint(trim,.60)
        graphite=['24394b','284357','213546','3b3954','223e43','273955','483434','2b404c'][i]
        hi=['506b7d','4d6475','526372','666078','526e72','546783','785445','5a747e'][i]
        shade='101f30'
        rubber='162737'
        def spine(z0,z1,y,rx,ry,color,cut=1,mat=PA):
            p(0,y,(z0+z1)/2,rx*2,ry*2,z1-z0,color,mat,cut)
        # Near cap, dark core, solid colour wings. Negative space and
        # lengths vary by class even when viewed as a black silhouette.
        z=-[45,43,38,32,34,48,30,44][i]
        spine(z,rear,0,w,9 if i!=3 else 7,graphite,2)
        spine(z+1,rear-1,-6,w-1,5 if i!=3 else 3,shade,2)
        spine(z+1,rear-4,7,w-1,4 if i!=3 else 2,hi,1,BR)
        spine(z+6,rear-1,4,w,2,trim,1)
        for q in sides:
            f(q*(w-.5),-1,z/2+1,2,7,-z-4,rubber)
            f(q*(w+.5),0,z+9,1,4,12,edge,BR)
            for k in range(4 if detail else 2):
                f(q*(w+.55),1,-3-3*k,1.4,4,1,hi,BR)
            if i in (0,2,5,7):
                p(q*w,3,-3,3,7,12,shade,PA,1)
                f(q*(w+.65),4,3,1.7,2,2,V,BR)
        # Docking pad for the avatar's primary glove.
        for k in range(5):
            f(0,-8-3*k,k*.8,11,5,13,rubber)
            if detail:f(0,-8-3*k,k*.8+6,9,1,2,graphite)
        # Rear facing inset with a segmented class stripe.
        cap_z=rear+1
        p(0,0,cap_z,w*2-2,14 if i!=3 else 11,4,rubber,PA,2)
        p(0,1,cap_z+2,w*2-4,10 if i!=3 else 8,2,graphite,BR,1)
        f(0,1,cap_z+3,2*w-7,4,1,shade)
        for k in range(3):
            f((k-1)*(w-2)*.51,1,cap_z+3.5,2 if i!=3 else 1.55,1.8,1,F if k==0 else trim,LIT if k==0 else PA)
        f(0,6 if i!=3 else 5,cap_z+2,7 if i!=5 else 11,1,2,trim,PA)
        if detail:
            for q in sides:
                f(q*(w-2),-3,cap_z+3,1.15,1.15,1,V,BR)
                f(q*3,10,-3,2,2,8,shade)
        # Individual silhouette families.
        far=-length
        if i==6:
            for q in sides:
                p(q*5,2,(far+z)*.5,9,11,z-far+2,hi,BR,2)
                f(q*5,7,(far+z)*.5,2,2,z-far-1,shade)
                p(q*5,2,far+3,10,12,6,rubber,PA,2)
            spine(far+15,z+3,-5,10,5,trim,2)
            for j in range(5):f(0,-2,z-j*6,19,2,3,edge)
        else:
            fw=[6,9,4,6,7,9,9,4][i]
            spine(far+1,z+4,3,fw,5 if i!=1 else 7,rubber,2,BR)
            nose=far+[24,14,30,6,10,19,11,32][i]
            spine(nose,z+4,1,w-1,8,graphite,2)
            spine(nose+2,z+4,6,w-1,3,trim,1)
            # Distinct shoulder and side panel profiles.
            for q in sides:
                if i==1:
                    p(q*8,-1,-56,6,15,34,edge,PA,2)
                    for j in range(6):f(q*10,0,-42-j*5,3,13,2,trim)
                elif i==5:
                    p(q*12,0,-37,5,17,40,edge,BR,2)
                    f(q*14,4,-35,3,4,36,trim,PA)
                elif i==4:
                    for j in range(4):
                        f(q*7,3-j*.6,-37-6*j,4,8,4,trim if j!=1 else 'd1ebc4',PA)
                    f(q*7,-3,-39,5,5,27,graphite)
                elif i==3:
                    for j in range(4):f(q*7,2,-12-2*j,1.5,7,1,trim)
                    f(q*5,6,-37,3,4,19,trim,PA)
                else:
                    f(q*(w-1),0,(nose+z)*.5,3,10,z-nose+2,hi,BR)
                    for k in range(3 if i!=7 else 5):
                        f(q*(w-.5),2,z-3-k*4,3,4,2,rubber)
                    f(q*(w-.5),-4,z-7,2,2,14,trim)
            spine(far,far+8,4,fw+1,6,graphite,2,BR)
            spine(far+6,far+8,4,fw+1,6,trim,2)
            if i in (2,7):
                spine(far+10,far+16,3,fw+1,6,hi,1,BR)
                f(0,8,far+13,4,1,7,trim)
        # Horizontal returns make the upper skyline read without high
        # contrast repetitive subpixel stripes.
        height=10 if i!=3 else 8
        f(0,height-1,(z+far+12)*.5,6,4,z-far-6,shade)
        for j in range(3 if i in (1,3) else 5):
            f(0,height+1,z+6-j*5,8,2,3,hi if j!=1 else graphite,BR)
        if i in (0,2,5,7):
            for q in sides:
                f(q*4.5,11,-28,2,3,20,graphite)
                f(q*4.5,12,-32,2,2,6,trim)
        # One open reticle surround. The middle of the image stays clear.
        half=[8,10,10,7,8,10,9,7][i]
        rise=[5,1,6,0,4,3,-1,7][i]
        low=h-6
        # Move the lower edge into the shell and taper the supports.
        for q in sides:
            for y in range(9,low):
                fw=half-1-int(2*(low-y)/max(1,low-9))
                f(q*fw,y,-14,4,1,7,graphite if y<low-4 else rubber)
                if y in (11,12,low-2):f(q*(fw+.5),y,-11,4,1,2,trim)
            f(q*(half+.5),low+3+rise*.5,-14,2,7+rise,5,shade)
            f(q*(half+.5),low+3+rise*.5,-11.5,1.8,7+rise,1,hi,BR)
            f(q*half,h-2,-10.5,1.45,2,1,F,LIT)
            if rim in ('tall','hood','arch','arc'):
                for j in range(3):
                    f(q*(half-j),h+rise+j-1,-14,2.5,2,5,graphite)
                f(q*(half-1),h+rise+1,-11.5,2,1,1,trim)
        if rim in ('tall','hood','arch','arc'):
            f(0,h+rise+2,-14,half*2-2,1.5,5,rubber)
            f(0,h+rise+2.5,-14,half*2-4,1,4,hi,BR)
        p(0,low-1,-14,half*2+3,4,6,shade,BR,1)
        f(0,low-.5,-11,half*2-1,1,1,hi)
        p(0,low-5,-12,half*2-3,6,3,graphite,PA)
        f(0,low-4,-10,6,1.5,1,trim)
        if detail:
            for q in sides:f(q*(half-3),low-5,-10,1.2,1.2,1,V,BR)
        # A readable silhouette and a different rear motif even at 720p.
        if i==0:
            for q in sides:
                p(6*q,9,3,6,4,11,graphite,BR,1)
                f(6*q,11,2,2,1,9,trim)
            f(0,10,6,4,3,4,shade)
        elif i==1:
            for q in sides:
                p(q*8,6,1,7,11,23,graphite,PA,2)
                f(q*8,11,0,5,2,14,trim)
                f(q*8,7,12,5,3,1,edge)
                p(q*9,11,-3,6,5,4,shade,BR,1)
            p(0,2,cap_z+3,13,9,3,shade,PA,2)
            for q in sides:f(q*3,2,cap_z+5,3,4,1,trim)
        elif i==2:
            for j in range(6):
                for q in sides:
                    f(q*(half-j),h+rise+j-3,-13,3,2,12,graphite)
                    f(q*(half-j),low-j+2,-13,3,2,12,hi,BR)
            f(0,h+rise+1,-13,half+2,4,12,graphite)
            for q in sides:
                p(q*7,13,-6,5,7,12,trim,BR,1)
                f(q*7,14,0,2,2,2,shade)
            p(-12,h,-15,6,8,9,graphite,BR,2)
            f(-14,h,-15,2,6,9,trim)
        elif i==3:
            f(0,9,-2,5,1,16,shade)
            for q in sides:f(q*4,9,0,2,2,9,trim)
        elif i==4:
            p(0,6,1,10,10,20,shade,PA,2)
            f(0,10,0,7,2,17,edge)
            for j in range(3):f(0,11,-7+j*5,8,1,2,trim)
            for q in sides:
                p(q*8,5,1,4,8,18,trim,PA,1)
                f(q*8,5,10,3,3,2,shade)
        elif i==5:
            # Large canted cheek guards and an asymmetric indicator block.
            p(-12,3,-5,12,18,26,graphite,BR,2)
            p(-12,11,-5,10,3,22,hi,PA,1)
            for j in range(4):f(-12,13,-12+j*5,8,2,2,shade)
            f(-12,4,8,8,7,2,rubber)
            for j in range(3):f(-12,2+j*2,9,6,1,1,trim if j!=2 else F)
            p(0,8,7,19,8,13,hi,BR,2)
            f(0,12,7,12,2,12,trim)
            p(0,3,cap_z+3,18,10,3,shade,BR,2)
            f(0,4,cap_z+5,13,2,1,trim)
        elif i==6:
            for q in sides:
                p(q*6,5,4,10,16,26,edge,PA,3)
                f(q*6,13,4,6,1,20,trim)
                p(q*6,5,17,8,10,3,graphite,BR,2)
                f(q*6,5,19,4,4,1,hi,BR)
            f(0,9,1,2,6,23,shade)
        elif i==7:
            for q in sides:
                f(q*5,11,-2,2,2,22,trim)
                p(q*7,6,9,4,8,8,hi,BR,1)
            p(0,12,-2,6,4,12,rubber,BR,1)
            f(0,14,-2,2,1,8,hi)
            f(0,5,cap_z+3,8,2,1,trim)
        # Colour blocks on the distal end; no separate floating posts.
        for q in sides:
            f(q*3.5,12,far+10,2,11,4,rubber)
            f(q*3.5,17,far+11,1.5,2,3,trim)
        save('Field_'+key)
        # Moving game token with its own pivot. Its width and depth are
        # inset from all shell faces, at every quality level.
        start(.01,True)
        width=[11,13,10,8,9,19,12,10][i]
        zpad=22 if i==3 else 0
        p(0,-6,zpad,width,25,13,graphite,BR,2)
        p(0,-15,zpad,width+2,7,15,rubber,PA,1)
        f(0,-15,zpad+7,width-2,2,2,trim,PA)
        if detail:
            for q in sides:f(q*(width*.5),-7,zpad,1.5,10,7,hi)
        save('Token_'+key)

field_kit()
