"""Material library already pinned in the MOBA. No account or external upload."""
import os,sys,datetime,hashlib,zipfile,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lineup/sound'))
from get_samples import out,zips,fetch
keys=['50-rpg-sound-effects','202-more-sound-effects','100-cc0-metal-and-wood-sfx','og']
result={}
for i,name in enumerate(keys):
    filename,digest=zips[name]
    path=out/(name+'.zip')
    size,reused=fetch(path.name,'https://opengameart.org/sites/default/files/'+filename,digest,False)
    result[name]=dict(sha=digest,bytes=size,reused=reused)
    print(datetime.datetime.now(datetime.timezone.utc).isoformat(),i+1,'/',len(keys),name,size,flush=True)
    (Path(os.environ['LINEUP_OUTPUT'])/'sound/foley-pins.json').write_text(json.dumps(result,indent=2)+'\n')
