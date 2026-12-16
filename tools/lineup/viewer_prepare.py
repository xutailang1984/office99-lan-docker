"""Assemble a disposable standalone viewer using only this run's verified local assets."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile
from io import BytesIO
from contextlib import nullcontext
import json, os, shutil
import numpy as np
import soundfile as sf

def prepare():
    root = Path(__file__).resolve().parent
    work = Path(os.environ['LINEUP_DEPS']).resolve()
    geo = Path(os.environ.get('LINEUP_GEOMETRY',work/'geometry'))
    evidence = Path(os.environ['LINEUP_OUTPUT'])
    dest = work/'viewer'
    dest.mkdir(exist_ok=True)
    for name in ('project.godot','stage.tscn','stage.gd','voxel.gdshader'):
        shutil.copyfile(root/'viewer'/name, dest/name)
    for tier in ['studio','light']:
        folder = geo/tier/'actors'
        manifest = json.loads((folder/'motions.json').read_text())
        assert len(manifest)==10
        out = dest/tier
        out.mkdir(exist_ok=True)
        shutil.copyfile(folder/'motions.json',out/'motions.json')
        for id,v in manifest.items():
            src = folder/(id+'.glb')
            assert sha256(src.read_bytes()).hexdigest()==v['sha256']
            shutil.copyfile(src,out/src.name)
    sheet=json.loads((evidence/'sound/foley.json').read_text())
    voice=dest/'voice'
    voice.mkdir(exist_ok=True)
    (dest/'markers.json').write_text(json.dumps(sheet['events'],ensure_ascii=False))
    # With a visual-only revision the packaged 16-bit audition files can be
    # preserved exactly, without another rounding step on restored masters.
    old=os.environ.get('LINEUP_PREVIOUS')
    source=ZipFile(Path(old)/'Office99-models.zip') if old else nullcontext()
    with source as prior:
        if prior:
            assert json.loads(prior.read('Godot/markers.json'))==sheet['events']
        for name in sheet['layers']:
            a,sr=sf.read(work/'audio'/'print'/(name+'.wav'),dtype='float32')
            assert sr==48000 and a.shape[1]==2 and .001<np.max(np.abs(a))<1
            dst=voice/(name+'.wav')
            if not prior:
                sf.write(dst,a,sr,subtype='PCM_16')
                continue
            data=prior.read('Godot/voice/'+name+'.wav')
            b,rate=sf.read(BytesIO(data),dtype='float32')
            assert sf.info(BytesIO(data)).subtype=='PCM_16'
            assert rate==sr and a.shape==b.shape and np.max(abs(a-b))<=1/32768+1/8388608
            dst.write_bytes(data)
        if prior:
            print('Reused identical voice files',len(sheet['layers']))
    print('PREPARED',dest,len(manifest)*2,'actors',len(sheet['layers']),'sounds')
if __name__=='__main__':
    prepare()
