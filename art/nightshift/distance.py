"""One low-poly animated silhouette per standard enemy. Built offline so a wave
never walks imported vertex buffers in the browser. All offsets come from
the game rather than the artist's table layout. Regenerate binds after rig edits.
"""
from forge import *

for source in ('field','machines'):
    exec(compile((SRC/(source+'.py')).read_text(),source+'.py','exec'),{'__name__':'catalog'})
received=parts.copy()
parts.clear()
for collection in list(groups.values()):
    bpy.data.collections.remove(collection)
groups.clear()
poses=json.loads((SRC/'binds.json').read_text())
group('distant')
for i,(species,anchors) in enumerate(poses.items()):
    joint(species,((i%5-2)*2.55,0,(i//5-1)*2.64))
    combined=parts['distant__'+species]
    for name,at in anchors.items():
        original=received[name]
        index=len(combined['verts'])
        combined['solids'].extend(x+index for x in original['solids'])
        delta=V(xyz(at))
        combined['verts'].extend(tuple(V(point)+delta) for point in original['verts'])
        combined['faces'].extend(tuple(i+index for i in face) for face in original['faces'])
        for key in ('surf','pigment','smooth'):
            combined[key].extend(original[key])
