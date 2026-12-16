/** File capture exclusively for isolated QA. Tap the game's final stereo bus
 * directly. CDP timestamps and audio start use the same browser wall clock. */
import path from 'node:path';
import {writeFile} from 'node:fs/promises';
import {strict as assert} from 'node:assert';
export async function prepareAudio(page){
 await page.addInitScript(()=>{
   const native=AudioNode.prototype.connect;
   AudioNode.prototype.connect=function(target,...args){
     if(this.constructor.name==='DynamicsCompressorNode'&&target===this.context.destination){
       const dest=this.context.createMediaStreamDestination();
       native.call(this,dest);
       const chunks=[];
       let rec;
       const create=()=>{
       const stream=dest.stream;
       rec=new MediaRecorder(stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:192000});
       rec.ondataavailable=e=>chunks.push(e.data);
       const done=new Promise(resolve=>{rec.onstop=()=>{
         const r=new FileReader();r.addEventListener('load',()=>resolve(r.result));
         r.readAsDataURL(new Blob(chunks,{type:rec.mimeType}));
         stream.getTracks().forEach(t=>t.stop());
       }});
       rec.start(300);return ()=>{rec.stop();return done};
       };
       window.top.captureWatch={start(){this.stop=create();return Date.now()/1000}};
     }
     return native.call(this,target,...args);
   };
 });
}
export function camera(page,frame,out,log=console.log){
 let session;
 const report={},timeline=[];
async function startFilm(){

 const {mkdir}=await import('node:fs/promises');
 const dir=path.resolve(process.env.WATCH_ROOT,'work','frames-'+path.basename(out));
 await mkdir(dir);
 session=await page.context().newCDPSession(page);
 session.on('Page.screencastFrame',({sessionId,metadata,data})=>{
   void session.send('Page.screencastFrameAck',{sessionId}).catch(()=>{});
   const index=timeline.length;
   timeline.push({index,time:metadata.timestamp});
   writes.push(writeFile(path.join(dir,String(index).padStart(5,'0')+'.jpg'),Buffer.from(data,'base64')));
 });
 await session.send('Page.startScreencast',{format:'jpeg',quality:96,maxWidth:1460,maxHeight:910,everyNthFrame:1});
}
const writes=[];
async function finishAudio(){
 const raw=await frame.evaluate(()=>window.top.captureWatch.stop());
 if(session){
   await session.send('Page.stopScreencast');await session.detach();
   await Promise.all(writes);
   await writeFile(path.join(out,'clock.json'),JSON.stringify({start:report.origin,timeline}));
   log('film',timeline.length);
   assert(timeline.length>120);
 }
 const opus=Buffer.from(raw.split(',')[1],'base64');
 assert(opus.length>15000);
 await writeFile(path.join(out,'walk.webm'),opus);
 return opus.length;
}

 return {
   async start(video=true){
    if(video)await startFilm();
    report.origin=await frame.evaluate(()=>{window.parent.auditAfter=window.office99Mix.audit;return window.top.captureWatch.start()});
    return report.origin;
   },
   finish:finishAudio
 };
}
