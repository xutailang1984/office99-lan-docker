// Decode every frame. Record independent loudness and timing, plus a frame contact sheet.
import {execFileSync as run} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const media=process.env.LINEUP_DELIVERY||process.argv[2];
const out=process.env.LINEUP_OUTPUT||process.argv[3];
const before=process.env.LINEUP_PREVIOUS;
const audio=f=>createHash('sha256').update(run('ffmpeg',['-v','error','-i',f,'-map','0:a:0','-c:a','copy','-f','adts','pipe:1'],{maxBuffer:5e6})).digest('hex');
const summary=[];
const fittings=process.argv.includes('--fittings');
const cases=fittings?[
 ['portraits','Office99-portraits.mp4',1920,1080,30,70],
 ['vertical','Office99-vertical.mp4',1080,1920,30,35],
]:[
 ['reel','Office99.mp4',1600,900,24,70],
 ['spotlight','Office99-solo.mp4',1920,1080,30,70],
];
for(const [name,leaf,w,h,fps,seconds] of cases){
 if(process.argv.includes('--vertical-only')&&name!=='vertical')continue;
 const file=path.join(media,leaf),dir=path.join(out,name),solo=name==='spotlight'||name==='portraits',portrait=name==='portraits',vertical=name==='vertical';
 const fpsReport=run('ffprobe',['-v','error','-show_entries','stream=codec_name,width,height,sample_rate,channels,r_frame_rate,duration,nb_frames','-of','json',file],{encoding:'utf8'});
 mkdirSync(dir,{recursive:true});writeFileSync(path.join(dir,'ffprobe.json'),fpsReport);
 const [v,a]=JSON.parse(fpsReport).streams;
 assert.equal(v.codec_name,'h264');assert.equal(a.codec_name,'aac');
 assert.equal(+v.duration,seconds);assert.equal(+a.duration,seconds);assert.equal(v.width,w);assert.equal(v.height,h);
 assert.equal(v.r_frame_rate,fps+'/1');assert.equal(+v.nb_frames,fps*seconds);assert.equal(a.channels,2);assert.equal(+a.sample_rate,48000);
 const command=['-nostats','-hide_banner','-xerror','-i',file,'-af','ebur128=peak=true:framelog=verbose','-f','null','-'];
 const report=run('/bin/sh',['-c','exec ffmpeg "$@" 2>&1','ffmpeg',...command],{encoding:'utf8'});
 writeFileSync(path.join(dir,'loudness.log'),report);
 const lufs=+report.match(/I:\s+([\d.-]+) LUFS\s+Threshold/)[1],peak=+report.match(/Peak:\s+([\d.-]+) dBFS/)[1];
 assert(peak< -1&&lufs> -20&&lufs< -15);assert(report.includes('frame=')?report.includes(String(fps*seconds)):true);
 const select=vertical?'eq(mod(n,105),30)+eq(mod(n,105),82)':solo?'eq(mod(n,210),26)+eq(mod(n,210),162)':'eq(mod(n,336),136)+eq(mod(n,336),284)';
 const sheet=path.join(dir,solo?'sheet.jpg':'sheet.png');
 run('ffmpeg',['-v','error','-y','-i',file,'-vf',"select='"+select+"',scale="+(vertical?'192:342':solo?'420:236':'664:374')+",tile="+(vertical?'5x4':solo?'4x5':'2x5'),'-q:v','3','-frames:v','1',sheet]);
 assert(readFileSync(sheet).length>50000);
 const sample=audio(file),sameAAC=before&&!portrait?sample===audio(path.join(before,leaf)):null;
 if(before&&!portrait)assert(sameAAC);
 const previous=path.join(dir,'status.json');
 if(existsSync(previous)){
  const status=JSON.parse(readFileSync(previous,'utf8'));
  assert.equal(status.done,fps*seconds);assert.equal(status.failed??status.errors?.length,0);
 }
 const info={leaf,video:fps*seconds,w,h,fps,audio:sample,sameAAC,lufs,peak};console.log(info);
 summary.push(info);
}
const reportFile=path.join(out,fittings?'extra-media.json':'media.json');
if(process.argv.includes('--vertical-only')){
 assert(fittings&&summary.length===1);
 const first=JSON.parse(readFileSync(reportFile)).find(v=>v.leaf==='Office99-portraits.mp4');
 assert(first&&first.audio===audio(path.join(media,first.leaf)));
 summary.unshift(first);
}
writeFileSync(reportFile,JSON.stringify(summary,null,2)+'\n');
