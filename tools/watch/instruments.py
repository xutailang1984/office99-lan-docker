"""Fetch only the pinned orchestral notes, with their existing Office99 checksums."""
from pathlib import Path
import sys,os,json,hashlib,concurrent.futures,datetime
from urllib.parse import quote
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lineup/sound'))
from get_samples import db,fetch,out
out.mkdir(parents=True,exist_ok=True)
keys={k:a for k,a in db['wav'].items() if k.split('_')[0] in ('horn','flute','violin','spicc','pizz','viola','cello','bass','harp','glock','marimba','kick','boom','snare','snare2','ghost','bells','chick','shake','crash','cymbal','swell','tri','rim')}
logs=Path(os.environ['LINEUP_OUTPUT'])/'instruments.json'
def take(name):
    k=keys[name]
    url='https://raw.githubusercontent.com/sgossner/VSCO-2-CE/'+db['commit']+'/'+quote(k['path'])
    n,cache=fetch(name+'.wav',url,k['sha'],True)
    assert n==k['size']
    return {'bytes':n,'cache':cache,'hash':hashlib.sha256((out/(name+'.wav')).read_bytes()).hexdigest()}
info=dict(total=len(keys),pid=os.getpid(),ok={},errors={})
with concurrent.futures.ThreadPoolExecutor(3) as pool:
    jobs={pool.submit(take,k):k for k in keys}
    for f in concurrent.futures.as_completed(jobs):
        k=jobs[f]
        try:info['ok'][k]=f.result()
        except Exception as err:info['errors'][k]=str(err)
        info.update(time=datetime.datetime.now(datetime.timezone.utc).isoformat())
        logs.write_text(json.dumps(info,indent=2)+'\n')
        print(info['time'],k,len(info['ok']),'/',info['total'],'failed',len(info['errors']),flush=True)
assert not info['errors'],info['errors']
