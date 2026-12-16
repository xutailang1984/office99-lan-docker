"""Mux actual browser frames against the recorded Web Audio clock, at real speed.
No interpolated motion or sound replacement. Each argument is one contiguous clip.
"""
from pathlib import Path
import os,sys,json,subprocess,math,re
import numpy as np, soundfile as sf
home=Path(os.environ['WATCH_ROOT'])
work=home/'work'
evidence=home/'evidence'
deliver=home/'deliverables'
R=48000
fps=60
picture=[]
edits=[]
audio=[]
output=os.environ.get('WATCH_FILM','第一人称实录')
assert output and '/' not in output
chapter_titles={'courier':'单人搜集与撤回','trial':'自由试用','watchfinal':'两人守南门','route':'单人出营回程','show':'自由试用','twilight':'双人夜袭观察','defend':'双人主动守门'}
for cue in sys.argv[1:]:
    parts=cue.split(',')
    tag=parts[0]
    assert re.fullmatch('[a-z0-9-]+',tag)
    source=evidence/tag
    data=json.loads((source/'clock.json').read_text())
    frames=data['timeline']
    t=np.asarray([v['time']-data['start'] for v in frames])
    assert len(t)>60 and np.isfinite(t).all()
    # CDP will sometimes stamp the same compositor frame twice.
    raw=subprocess.check_output(['ffmpeg','-hide_banner','-v','error','-i',str(source/'walk.webm'),
        '-ar',str(R),'-ac','2','-f','f32le','-'])
    x=np.frombuffer(raw,dtype='<f4').reshape((-1,2))
    assert abs(np.max(t)-len(x)/R)<.39 and float(np.max(np.abs(x)))>.001
    finish=min(np.max(t),len(x)/R)
    lo=round((float(parts[1]) if len(parts)>1 else 0.)*fps)
    hi=math.floor(min(finish,float(parts[2]) if len(parts)>2 else finish)*fps)
    assert hi>lo>=0
    order=np.argsort(t,kind='stable')
    ts=t[order]
    moments=np.arange(lo,hi)/fps
    right=np.clip(np.searchsorted(ts,moments),1,len(t)-1)
    index=order[np.where(abs(ts[right]-moments)<abs(ts[right-1]-moments),right,right-1)]
    voice=x[lo*(R//fps):hi*(R//fps)].copy()
    edge=np.linspace(0.,1.,round(.035*R),dtype='f')[:,None]
    voice[:len(edge)]*=edge
    voice[-len(edge):]*=edge[::-1]
    audio.append(voice)
    edit=dict(source=tag,sound=len(x)/R,start=lo/fps,stop=hi/fps,at=len(picture)/fps,
              sourceFrameCount=len(frames),outFrames=len(index),selected=len(set(index)),
              p95ms=round(float(np.percentile(np.diff(ts),95))*1000,2),maxIntervalMs=round(float(np.max(np.diff(ts)))*1000,2))
    print(edit,flush=True)
    edits.append(edit)
    picture.extend(work/('frames-'+tag)/('%05d.jpg'%frames[i]['index'])for i in index)
wav=work/(output+'.wav')
mix=np.concatenate(audio)
assert np.isfinite(mix).all() and np.max(np.abs(mix))<1.
sf.write(wav,mix,R,subtype='PCM_24')
final=deliver/(output+'.mp4')
pending=work/(output+'-pending.mp4')
meta={'name':final.name,'edits':edits,'frames':len(picture),'fps':fps,'seconds':len(picture)/fps,
      'peakDb':round(float(20*np.log10(np.max(np.abs(mix)))),2)}
marks=[';FFMETADATA1','title=办公守夜 · '+output]
for x in edits:
    start=round(x['at']*fps)
    marks+=['[CHAPTER]',f'TIMEBASE=1/{fps}',f'START={start}',f'END={start+x["outFrames"]}',
            'title='+chapter_titles.get(x['source'],x['source'])]
tags=work/(output+'.ffmetadata')
tags.write_text('\n'.join(marks)+'\n',encoding='utf8')
with subprocess.Popen(['ffmpeg','-v','error','-progress','pipe:1','-y',
   '-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','pipe:0','-i',str(wav),
   '-i',str(tags),'-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2',
   '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
   '-c:v','libx264','-preset','fast','-crf','17','-threads','7','-pix_fmt','yuv420p','-colorspace','bt709',
   '-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','224k','-ar',str(R),
   '-movflags','+faststart','-metadata','title=办公守夜 · '+output,str(pending)],stdin=subprocess.PIPE) as mov:
    for p in picture:mov.stdin.write(p.read_bytes())
    mov.stdin.close()
    if mov.wait():raise RuntimeError('Video encode')
assert pending.stat().st_size>1024
pending.replace(final)
meta['bytes']=final.stat().st_size
(evidence/(output+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
print('Captured',final.name,len(picture),len(picture)/fps,meta['bytes'])
