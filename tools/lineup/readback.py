"""Read a saved .blend using the actual Blender reader. Do not save over it."""
import bpy, json, numpy as np
from pathlib import Path
from hashlib import sha256

base=Path(bpy.data.filepath).resolve().parent
crew=json.loads((base/'crew.json').read_text())
plans=json.loads((base/'studs.json').read_text())
metrics=[]
assert set(crew)==set(c.name for c in bpy.data.collections if c.name in crew)
assert len(crew)==10 and len(plans)==154
objects=[m for m in bpy.data.objects if m.type=='MESH']
assert len(objects)==154 and {m.name for m in objects}==set(plans)
for obj in objects:
    name,pivot=obj.name.split('__')
    mesh=obj.data
    v=crew[name]['voxel'][pivot]
    plan=plans[obj.name]
    assert v['pitch']==.032/plan['scale']
    if pivot=='Face':
        assert name in {'printer','lecturer','stapler','archer','barista','broadcaster'}
        assert plan['anchor']==plans[name+'__Head']['anchor']
        assert plan['scale']==2*plans[name+'__Head']['scale']
    assert obj['anchor']==pivot and obj['voxel_count']==v['cells']
    assert obj['exposed_faces']==v['exposed']
    assert abs(obj['voxel_pitch']-v['pitch'])<1e-7
    assert mesh.color_attributes['Pigment'].domain=='POINT'
    assert len(mesh.polygons)==v['quads'] and len(mesh.vertices)==4*v['quads']
    assert not any(f.use_smooth for f in mesh.polygons)
    coords=np.empty((len(mesh.vertices),3),dtype='f')
    mesh.vertices.foreach_get('co',coords.reshape(-1))
    raw=coords[:,[0,2,1]].copy()/v['pitch']
    raw[:,2]*=-1
    lattice=np.rint(raw).astype(np.int32)
    assert np.max(abs(raw-lattice))<.0001
    pos=lattice.reshape((-1,4,3))
    low=np.array(v['gridOrigin'])
    data=np.zeros(v['gridSize'],dtype=np.uint16)
    for p,q,col in plan['blocks']:
        data[tuple(slice(i,j)for i,j in zip(p-low,q-low))]=col
    assert sha256(data.tobytes()).hexdigest()==v['latticeSha256']
    assert np.count_nonzero(data)==v['cells']
    # Unmerge the mesh into exposed unit faces. Compare both directions on
    # each axis, including cavities, catching missing and duplicate faces.
    e1=pos[:,1]-pos[:,0]
    e2=pos[:,3]-pos[:,0]
    normals=np.cross(e1,e2)
    assert np.all((normals!=0).sum(axis=1)==1)
    assert np.all(pos[:,0]+pos[:,2]==pos[:,1]+pos[:,3])
    plain=data>0
    units=0
    for ax in [0,1,2]:
        u,w=(ax+1)%3,(ax+2)%3
        for sign in [-1,1]:
            actual=np.zeros_like(data,dtype=np.uint8)
            mask=normals[:,ax]*sign>0
            p=pos[mask]
            for mins,maxs in zip(p.min(axis=1)-low,p.max(axis=1)-low):
                span=[slice(int(a),int(b)) for a,b in zip(mins,maxs)]
                span[ax]=int(mins[ax])-(sign>0)
                actual[tuple(span)]+=1
            expected=plain & ~np.roll(plain,-sign,axis=ax)
            assert np.array_equal(actual,expected),(obj.name,ax,sign)
            units+=int(expected.sum())
    assert units==v['exposed']
    metrics.append((v['cells'],units,v['quads']*2))
print('BLEND PASS',base.name,len(crew),len(metrics),*[int(r) for r in np.sum(metrics,axis=0)],flush=True)
