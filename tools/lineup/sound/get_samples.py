"""Verify the specific CC0 recordings used for Office99. Only run on request."""
from pathlib import Path
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor,as_completed
from datetime import datetime,timezone
import hashlib, json, subprocess, os
ROOT=Path(__file__).resolve().parent
out=Path(os.environ['LINEUP_DEPS']).resolve()/'audio'
db=json.loads((ROOT/'samples.json').read_text())
zips={
 '202-more-sound-effects':('MoreSounds.zip','9428c1437137d9ea06ba94e13da12488d4c57990a1c32d83db9e7707e69fb3af'),
 '100-cc0-metal-and-wood-sfx':('100-CC0-wood-metal-SFX.zip','be6eba63b03409ac0c77787a956b1503a7c186403d04aef9725c52644a4b7878'),
 '50-rpg-sound-effects':('RPGsounds_Kenney.zip','3ae398ad63e293f9c450bda22d5d81c3af69c74df66fc1400f33c012c0bbc231'),
 '80-cc0-rpg-sfx':('80-CC0-RPG-SFX_0.zip','1c2f06ff4e8563b5b8b745b23cf213c1474142a69bb82bd8f5e10d9b3f7a7bbd'),
 'og':('150gameeffectsounds.zip','11891df177ed5f74bcf6798e149733258e5550dc1a4951af323bbf66be30cd47')
}
def sha(data):
 return hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()
def fetch(name,uri,digest,wav=True):
 path=out/name
 exists=path.exists()
 selected=path if exists else path.with_suffix('.part')
 if not exists:
  subprocess.run(['curl','-fsSL','--connect-timeout','10','--max-time','130','--proto','=https','-o',str(selected),uri],check=True)
 data=selected.read_bytes()
 if (sha(data) if wav else hashlib.sha256(data).hexdigest())!=digest:raise ValueError(name+' hash differs')
 if not exists:selected.rename(path)
 return len(data),exists
if __name__=='__main__':
 out.mkdir(exist_ok=True,parents=True)
 jobs=[]
 for name,(file,hash_value) in zips.items():jobs.append((name+'.zip','https://opengameart.org/sites/default/files/'+file,hash_value,False))
 for name,entry in db['wav'].items():jobs.append((name+'.wav','https://raw.githubusercontent.com/sgossner/VSCO-2-CE/'+db['commit']+'/'+quote(entry['path']),entry['sha'],True))
 stats=dict(pid=os.getpid(),total=len(jobs),success=0,verified=0,bytes=0,errors=[])
 with ThreadPoolExecutor(max_workers=3)as pool:
  futures={pool.submit(fetch,*args):args[0] for args in jobs}
  for future in as_completed(futures):
   name=futures[future]
   try:
    size,verified=future.result()
    stats['success']+=1
    stats['bytes']+=size
    stats['verified']+=int(verified)
   except Exception as e:stats['errors'].append([name,str(e)[:400]])
   stats.update(time=datetime.now(timezone.utc).isoformat(),current=name)
   (out/'download.json').write_text(json.dumps(stats,indent=1))
   print(stats['time'],name,stats['success'],stats['total'],'error',len(stats['errors']),flush=True)
 if stats['errors']:raise RuntimeError(stats['errors'])
