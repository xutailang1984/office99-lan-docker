import fs from 'node:fs';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {local,out,work,base} from './chrome.mjs';
import {compile} from './build.mjs';
const kind=process.argv[2]||'crew',review=process.argv.includes('--review');
const code=await compile('movie.js',false,true);
const crew=kind==='crew',repair=kind==='repair',pairs=kind==='pairs',live=kind==='live',fps=30,chapters=pairs?9:repair?2:10,span=pairs||live?180:crew?315:210,frames=span*chapters;
const dir=work+'/movies',name=dir+'/'+kind;
const shots=dir+'/'+kind+'-stills';fs.mkdirSync(shots,{recursive:true});
const begin=Date.now();let sampleTotal=0;
const status=(n,chapter,stage='encode',errors=0)=>{
 const elapsed=(Date.now()-begin)*.001;
 const info={pid:process.pid,stage,kind,review,n,total:review?sampleTotal:frames,chapter,success:n,errors,updated:new Date(),elapsed:Math.round(elapsed),rate:+(n/elapsed).toFixed(2),eta:n?Math.round(elapsed*((review?sampleTotal:frames)-n)/n):null};
 fs.writeFileSync(base+'/logs/'+kind+'-state.json',JSON.stringify(info,null,2));
 console.log(info.updated.toISOString(),stage,n,'/',info.total,chapter,info.rate,'frames/s ETA',info.eta+'s');
};
await local(async (p,ctx,errors)=>{
 await p.setViewportSize({width:1920,height:1080});
 await p.setContent('<!DOCTYPE html><html lang="zh"><meta charset="utf-8"><style>*{margin:0}canvas{display:block}#gl{position:fixed;top:0;z-index:-1;width:1920px;height:1080px}</style><canvas id="gl"></canvas><canvas id="screen"></canvas>');
 if(kind==='tour')await p.evaluate(cut=>{window.O99_MATCH_CUT=cut},JSON.parse(fs.readFileSync(out+'/siege.json')));
 if(repair&&review&&process.env.TEST_ACTOR)await p.evaluate(id=>{globalThis.O99_REPAIR_TEST=id},process.env.TEST_ACTOR);
 await p.addScriptTag({content:code});
 const labels=await p.evaluate(k=>prepare(k),kind);
 if(labels.length!==chapters)throw Error('Film chapter list');
 const sample=live?[4,15,27,34,46,58,74,87,98,113,125,140,151,165,179]:pairs?[6,31,42,64,80,94,107,120,132,140,145,151,166]:repair?[2,27,34,45,71,84,105,112,130,148,152,167,190,207]:crew?[9,55,96,128,158,185,210,241,261,285,301]:[4,32,47,62,81,92,108,117,138,146,159,176,184,195,204];
 const selected=process.env.FRAMES?process.env.FRAMES.split(',').map(Number):labels.flatMap((l,j)=>sample.map(s=>span*j+s));
 sampleTotal=selected.length;
 const seq=review?selected:Array.from({length:frames},(_,j)=>j);
 const meta=[';FFMETADATA1','title=Office99 · '+(crew?'十位同事':live?'原速连招':repair?'受击与复原':pairs?'受击对照':'天台花园'),'artist=Office99'];
 for(let j=0;j<labels.length;j++)meta.push('[CHAPTER]','TIMEBASE=1/1000','START='+span*1000*j/fps,'END='+span*1000*(j+1)/fps,'title='+labels[j]);
 fs.writeFileSync(name+'.txt',meta.join('\n')+'\n');
 let encoder,end;
 if(!review){
  encoder=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','pipe:0','-filter:v','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-an','-threads','8','-c:v','libx264','-crf','16.5','-preset','medium','-g','60','-force_key_frames',labels.map((_,i)=>i*span/fps).join(','),'-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',name+'-silent.mp4'],{stdio:['pipe','ignore','inherit']});
  end=once(encoder,'exit');console.log('encoder',encoder.pid);encoder.stdin.on('error',e=>console.error(e.message));
 }
 let last=0;
 try{
  for(let i=0;i<seq.length;i++){
   const n=seq[i],save=selected.includes(n),index=Math.floor(n/span);last=n;
   const buf=Buffer.from(await p.evaluate(({n,save})=>frame(n,save),{n,save}),'base64');
   if(buf.length<2500)throw Error('Blank frame '+n);
   if(save)fs.writeFileSync(shots+'/'+String(n).padStart(4,'0')+'.jpg',buf);
   if(encoder){if(encoder.exitCode!=null)throw Error('ffmpeg exited');if(!encoder.stdin.write(buf))await once(encoder.stdin,'drain')}
   if(i===0||(i+1)%(review?sample.length:60)===0||n%span===span-1||i===seq.length-1)status(i+1,labels[index],review?'review':'encode');
   if(errors.length)throw Error(errors.join(' / '));
  }
  const ev=await p.evaluate(()=>evidence());
  fs.writeFileSync(out+'/'+(review?'review-':'takes-')+kind+'.json',JSON.stringify({fps,frames,labels,...ev},null,2));
 }catch(e){status(last,labels[Math.floor(last/span)],'error',1);throw e}
 finally{
  if(encoder){encoder.stdin.end();const [code]=await end;if(code)throw Error('encoder returned '+code)}
 }
 status(seq.length,labels.at(-1),review?'proofs ready':'frames ready');
},kind+(review?'-proof':'-main'));
