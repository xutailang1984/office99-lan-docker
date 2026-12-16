"""Run with a fresh Blender background process. No add-ons or external assets."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
sys.dont_write_bytecode=True
from forge import *
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
packs = ['crew','squad','staff','machines','campus','details','field','props','kit','district','flair','distance','arcade']
for name in args or packs:
    assert name in packs
    scene()
    source = 'crew' if name in ('staff','squad') else name
    exec(compile((SRC/(source+'.py')).read_text(),source+'.py','exec'),{'__name__':'main','collection_mode':name})
    bake(name)
