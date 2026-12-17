"""Export the same pivot-local brick plans that ship in the garden.

Only the camera budget changes. The compact mesh folds the occlusion bands
into the base pigment so adjacent coplanar faces can merge at battle scale.
"""
from pathlib import Path
import json, os, sys

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'tools/lineup'))
from gridwork import Bench, hero_lattice, hero_plans

def roster(name):
    tier=os.environ.get('OFFICE99_TIER','studio')
    spec=json.loads((ROOT/'art/nightshift/profiles.json').read_text())[tier]
    work=Path(os.environ.get('OFFICE99_VOX_OUT',ROOT/'art/nightshift')).resolve()
    primary=work==ROOT/'art/nightshift'
    if primary:
        assert tier=='studio' and not os.getenv('OFFICE99_FINE_CONTROL')
    else:
        assert work.is_relative_to((ROOT/'.runtime').resolve())
    compact=name=='squad'
    source='light' if compact or tier=='light' else 'studio'
    plans=hero_plans(ROOT,source)
    bench=Bench(tier,work)
    for key,p in plans.items():
        role,part=key.split('__')
        who='squad_'+role if compact else role
        i=list(bench.models).index(who) if who in bench.models else len(bench.models)
        g=hero_lattice(p,part,source,spec['overview' if compact else 'head'],compact)
        bench.add(who,part,p['anchor'],g,(4*(i%5-2),0,4*(i//5-.5)))
    assert len(bench.models)==10 and len(bench.objs)==154
    bench.export(name,ROOT/'client/nightshift/assets' if primary else work,plans=False)
