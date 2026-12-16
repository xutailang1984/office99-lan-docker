"""Inspect the same duration, unweighted band energy in both channels, 48 kHz."""
import json, os, sys, base64, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
import pyloudnorm as pyln
from scipy import signal

R=48000
meter=pyln.Meter(R)
def db(p):
    return 10*np.log10(max(1.e-14,float(p)))
def lufs(a):
    return meter.integrated_loudness(np.pad(a,((0,max(0,round(R*.5)-len(a))),(0,0))))
def ratio(p,mask):
    return db(p[mask].sum()/max(p.sum(),1.e-15))
def bands(a):
    # Welch uses a 21.33 ms Hann window, 50% overlap. Calculate both channels
    # before summing power. Do not cancel stereo transients by averaging samples.
    assert a.shape[1]==2 and np.isfinite(a).all()
    freq,s=signal.welch(a,fs=R,nperseg=1024,noverlap=512,detrend=False,axis=0,scaling='spectrum')
    p=s.sum(axis=1)
    s4=(freq>=4000)&(freq<8000)
    top=freq>=8000
    value=dict(duration=len(a)/R,lufs=lufs(a),peak=db((abs(a).max())**2),body=ratio(p,(freq>=160)&(freq<1500)),
            presence=ratio(p,(freq>=2000)&(freq<4000)),high=ratio(p,s4),air=ratio(p,top),treble=ratio(p,freq>=4000),
            centroid=(p*freq).sum()/p.sum())
    return {k:round(float(v),3) for k,v in value.items()}
def read(f):
    a,r=sf.read(f,dtype='float32',always_2d=True)
    assert r==R and a.shape[1]==2
    return a
def bank(js):
    obj=json.loads(js.read_text().split('globalThis.O99_SOUND=',1)[1].split(';',1)[0])
    # Pipe input can miss the last MP3 padding only. Cues all have 72 ms guards.
    data=subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-f','f32le','-ar','48000','-ac','2','pipe:1'],input=base64.b64decode(obj['fx']))
    a=np.frombuffer(data,dtype='<f4').reshape((-1,2))
    return {k:a[round(b*R):round((b+d)*R)]for k,(b,d) in obj['index'].items()}
def report(source,previous):
    if previous:
        fx={p.stem:read(p)for p in sorted((source/'fx').glob('*.flac'))}
        stems={p.stem:read(p) for p in sorted((source/'masters').glob('*.flac'))}
    else:
        names=json.loads((out/'sound/foley.json').read_text())['layers']
        fx={k:read(source/(k+'.wav')) for k in sorted(names)}
        stems={k:read(source/(k+'.wav')) for k in ('score','foley','reel','spotlight-fx','spotlight')}
    assert len(fx)==64 and len(stems)==5
    clips={n:bands(a) for n,a in fx.items()}
    docs=Path(os.environ.get('LINEUP_PREVIOUS_DOCS',root/'ref/docs/lineup')) if previous else Path('docs/lineup')
    compressed={n:bands(a) for n,a in bank(docs/'assets/sound.js').items()}
    assert set(compressed)==set(clips)
    values={k:bands(a)for k,a in stems.items()}
    worst=sorted(clips,key=lambda k:-clips[k]['treble'])[:12]
    print('brightest cues (4k and up / full spectrum, dB)',[(k,clips[k]['treble'])for k in worst],flush=True)
    print('median',np.median([v['treble']for v in clips.values()]))
    print('solo',values['spotlight-fx'])
    return dict(clips=clips,masters=values,web=compressed)
if __name__=='__main__':
    out=Path(os.environ['LINEUP_OUTPUT'])
    prev=bool('--previous' in sys.argv)
    root=Path(os.environ['LINEUP_DEPS'])
    stats=report(root/('old' if prev else 'audio/print'),prev)
    (out/('audio-previous.json' if prev else 'audio-new.json')).write_text(json.dumps(stats,indent=2)+'\n')
