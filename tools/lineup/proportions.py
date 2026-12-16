"""Production-grid audit. Reads Blender plans, never derives shapes from pictures."""
import os, json, hashlib
from pathlib import Path
import numpy as np
from scipy.ndimage import label

root=Path(os.environ['LINEUP_GEOMETRY'])
work=Path(os.environ['LINEUP_DEPS'])
prior=work/'oldgeo/Blender'
report=Path(os.environ['LINEUP_OUTPUT'])/'geometry-audit.json'
humans={'printer','lecturer','stapler','archer','barista','broadcaster'}
limbs=['Torso']+[k+s for k in ['Arm','Forearm','Leg','Knee']for s in 'LR']
mask=['courier','mechanic','guardian','custodian']
read=lambda p:json.loads(p.read_text())
sha=lambda b:hashlib.sha256(b).hexdigest()
def cells(p):
    lo=np.min([u for u,v,k in p['blocks']],axis=0)-2
    upper=np.max([v for u,v,k in p['blocks']],axis=0)+2
    a=np.zeros(upper-lo,dtype='<u2')
    for u,v,k in p['blocks']:
        a[tuple(slice(i,j) for i,j in zip(u-lo,v-lo))]=k
    return a,lo

def solids(p):
    a,lo=cells(p)
    xyz=np.argwhere(a!=0)
    pitch=32/p['scale']
    low=1000*np.array(p['anchor'])+pitch*(xyz.min(axis=0)+lo)
    high=1000*np.array(p['anchor'])+pitch*(xyz.max(axis=0)+lo+1)
    return low,high,len(xyz)*pitch**3

def breadth(plans,key):
    rows={part:solids(plans[key+'__'+part])for part in limbs}
    r=rows['ArmR'][1][0];l=rows['ArmL'][0][0]
    thighSpan=rows['LegL'][1][0]-rows['LegL'][0][0]
    bootSpan=rows['KneeR'][1][0]-rows['KneeR'][0][0]
    return dict(shoulderSpanMm=round(r-l),thighMm=round(thighSpan),bootMm=round(bootSpan),
                hipMm=round(1000*plans[key+'__LegR']['anchor'][1]),
                trunkDepthMm=round(rows['Torso'][1][2]-rows['Torso'][0][2]),
                bodyCm3=round(sum(c for a,b,c in rows.values())/1000))

def face(plan,stats):
    a,lo=cells(plan)
    assert sha(a.tobytes())==stats['latticeSha256']
    p=32/plan['scale']
    footprint=np.any(a,axis=2)
    depth=np.where(footprint,-(np.argmax(a>0,axis=2)+lo[2])*p,0)
    x,y=np.meshgrid(*[(np.arange(n)+lo[d]+.5)*p for d,n in enumerate(a.shape[:2])],indexing='ij')
    def peak(width,low,high):
        return int(np.max(depth[(abs(x)<=width)&(y>=low)&(y<=high)]))
    tip=peak(32,-96,-32)
    bridge=peak(32,32,72)
    eye=int(np.median(depth[(abs(x)>=101)&(abs(x)<=139)&(y>=-21)&(y<=4)]))
    assert tip>eye
    chinY=np.where(footprint)[1].min()
    widths=[int(p*np.sum(footprint[:,chinY+i]))for i in range(0,round(208/p),round(32/p))]
    return dict(pitchMm=int(p),noseMm=tip,noseToEyeMm=tip-eye,bridgeMm=bridge,eyeMm=eye,
                chinUpWidthsMm=widths,frontSha=sha(footprint.tobytes()),
                sideSha=sha(np.any(a,axis=0).tobytes()),triangles=2*stats['quads'],
                occupied=int(np.sum(a>0)))

def digest(t):
    # Compare equivalent submeshes even if glTF writer reorders unrelated nodes.
    return sha(json.dumps(t,sort_keys=True,separators=(',',':')).encode())

data=dict(method='Shoulder span across outer upper sleeves in neutral local anchors. Body volume sums 9 separate solids incl. overlaps. Excludes head, hair and equipment. Eye depth is a median of both iris zones. Y up, front -Z.',tiers={})
control=read(work/'control/studio/studs.json')
cc=read(work/'control/studio/crew.json')
for tier in ['studio','light']:
    keys=read(root/tier/'studs.json')
    before=read(prior/tier/'studs.json')
    c=read(root/tier/'crew.json')
    old=read(prior/tier/'crew.json')
    info=dict(bodies={},identicalMasks={},faces={})
    for name,p in keys.items():
        key,part=name.split('__')
        if part in (limbs+['Head','Face']):
            a,_=cells(p)
            assert sha(a.tobytes())==c[key]['voxel'][part]['latticeSha256']
            assert label(a!=0)[1]==1,(name,tier,'disconnected')
        if part!='Face' and tier=='studio':
            assert p==control[name] and cc[key]['voxel'][part]==c[key]['voxel'][part],name
        if part=='Head' and key in mask:
            assert p==before[name] and old[key]['voxel']['Head']==c[key]['voxel']['Head']
            info['identicalMasks'][key]=digest(p)
        if part=='Face':
            assert key in humans and p['anchor']==keys[key+'__Head']['anchor']
            item=info['faces'][key]=face(p,c[key]['voxel'][part])
            if tier=='studio':item['sameDesign16']=face(control[name],cc[key]['voxel'][part])
    assert set(info['identicalMasks'])==set(mask)
    assert set(info['faces'])==humans
    assert len({v['frontSha']for v in info['faces'].values()})==6
    assert len({v['sideSha']for v in info['faces'].values()})==6
    for key in c:
        a,b=breadth(before,key),breadth(keys,key)
        ratio=round((1-b['bodyCm3']/a['bodyCm3'])*100,1)
        info['bodies'][key]=dict(before=a,current=b,reductionPercent=ratio)
        print(tier,key,a['shoulderSpanMm'],b['shoulderSpanMm'],ratio,info['faces'].get(key,{}).get('noseToEyeMm','mask'),flush=True)
    span=lambda k:info['bodies'][k]['current']['shoulderSpanMm']
    assert span('guardian')>span('custodian')>max(map(span,['printer','lecturer','mechanic']))
    assert min(map(span,['printer','lecturer']))>max(map(span,['stapler','archer','courier']))
    assert span('mechanic')>span('courier') and span('barista')>span('broadcaster')
    info['triangles']={label:sum(v['triangles']for v in table.values())for label,table in [('prior',old),('current',c)]}
    data['tiers'][tier]=info
data.update(control={'matchedNonFaceParts':len(control)-len(humans),'triangles':sum(v['triangles']for v in cc.values()),
                     'studioAddedTriangles':data['tiers']['studio']['triangles']['current']-sum(v['triangles']for v in cc.values())})
report.write_text(json.dumps(data,indent=2)+'\n')
print('GEOMETRY OK',data['control'])
