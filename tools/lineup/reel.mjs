// Render the same Office99 keyframes in a review reel, with the authored score and foley print.
// No remote assets. One headless page, with two local WebGL contexts and an encoder.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import {spotlight} from './spotlight.mjs';

const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const root=path.resolve(import.meta.dirname,'../../docs/lineup');
const logs=path.resolve(process.env.LINEUP_OUTPUT),work=path.resolve(process.env.LINEUP_DEPS);
const final=path.resolve(process.env.LINEUP_DELIVERY||path.join(logs,'../deliverables'));
const review=process.argv.includes('--preview'),solo=process.argv.includes('--solo');
const label=solo?(review?'cuts':'spotlight'):(review?'layout':'reel');
const width=solo?1920:1600,height=solo?1080:900;
const out=path.join(logs,label);fs.mkdirSync(out,{recursive:true});fs.mkdirSync(final,{recursive:true});
const {roles}=O99_ROSTER;
const fps=solo?30:24,chapter=solo?7:14,length=14*roles.length,total=fps*length;
const cue=[1.5,7.75];
const music=path.join(work,solo?'audio/print/spotlight.wav':'audio/print/reel.wav');
console.log(new Date().toISOString(),{pid:process.pid,review,total,width,height,fps});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width,height}});
const errors=[];let encoder,exited;
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
const start=Date.now();
try{
 await page.goto(pathToFileURL(path.join(root,'assets/THREE-LICENSE.txt')).href);
 if(solo)await page.setContent('<meta charset=utf-8><style>body{margin:0}canvas{display:block;position:absolute;left:0;top:0;width:1920px;height:1080px}</style><canvas class=player></canvas><canvas width=1920 height=1080 id=screen></canvas>');
 else await page.setContent('<meta charset=utf-8><style>body{margin:0}canvas{display:block}#screen{position:absolute;top:0;left:0}.player{position:absolute;top:0;left:0;width:744px;height:420px}</style><canvas class=player></canvas><canvas class=player></canvas><canvas width=1600 height=900 id=screen></canvas>');
 for(const f of ['heroes.js','decisions.js','glyphs.js','assets/models.js','assets/mobile.js','assets/stage.js'])await page.addScriptTag({path:path.join(root,f)});
 if(solo)await page.evaluate(spotlight,{fps,chapter});
 else await page.evaluate(({fps,cue,chapter})=>{
  const curtain=[...document.querySelectorAll('.player')].map(x=>new O99.Theatre(x));
  const {heroes:H,roles}=O99_ROSTER,{fail}=O99_DESIGN;
  const screen=document.querySelector('#screen'),c=screen.getContext('2d',{alpha:false});
  const paper='#f8f6ec',ink='#152538',yellow='#ffce62',pale='#b1c5da';
  const bg='#0f1c2e',sea='#83ecce',red='#ffab85';
  const pairs=[
   ['追着一个人打，还是封住一条路？','副本还在，人走远了也会中招','幕布向前推进，第二次曝光才会定身','拐进墙后，留下的纸会作废','从短边撤出，别顺着幕布跑'],
   ['同样打后排，站稳还是换边？','靠工位加速，打前排也能溅到后排','先放夹子，再用起跳点做第三个角','侧面逼近，让弩手自己撤台','内圈是空的，远离三条边'],
   ['抓人之前，先选哪条退路？','趁对手落单切入，给自己留一张回执','攒满三格气压，排掉两格还能再跳','靠近被抓的队友，等影客要走再定身','逼他远离实墙，有气压也借不到力'],
   ['保住一名队友，靠血量还是时机？','队伍保持接力距离，下一杯更浓','等锁扣出现再拆，下一击才有机会','让中间的人离开，第三杯送不到','骗出净化再给控制，提前解没有免控'],
   ['团战刚开始，应该合拢还是推开？','正面接伤害，把分散的人夹到一起','只拦第一段突进，随后扫出一条干路','趁柜门还没合上，沿纵向撤走','先绕过挡板，再从背后接近射手']
  ];
  function box(x,y,w,h,fill,r=0){
   c.fillStyle=fill;c.beginPath();c.roundRect(x,y,Math.max(0,w),h,r);c.fill();
  }
  function txt(s,x,y,size,color=paper,bold=560,max=1500,align='left'){
   c.font=bold+' '+size+'px "PingFang SC",system-ui,sans-serif';
   c.textBaseline='middle';c.textAlign=align;c.fillStyle=color;
   if(c.measureText(s).width>max*1.15)throw Error('Review typography '+s);
   c.fillText(s,x,y,max);
  }
  window.output=async (n,preview)=>{
   const index=Math.floor(n/fps/chapter),v=n/fps-index*chapter;
   const r=roles[index],intro=v<cue[0],bad=v>=cue[1],a=bad?red:sea;
   const t=intro?v*.55:Math.min(5.6,v-cue[+bad]);
   const context=pairs[index];
   box(0,0,1600,900,bg);
   box(0,0,1600,7,'#29445c');box(0,0,1600*n/(chapter*5*fps-1),7,yellow);
   box(42,38,44,44,yellow,8);box(50,46,12,12,ink,2);box(66,46,12,12,ink,2);box(50,62,12,12,ink,2);
   txt('OFFICE99',101,61,30,paper,850);txt('十人战术室',267,61,26,pale,620);
   box(456,43,2,36,'#384c5f');
   txt(r.name,486,61,31,yellow,750);
   txt(context[0],640,61,28,paper,560,609);
   box(1289,37,150,48,intro?yellow:a,9);
   txt(intro?'同路对比':bad?'对手破解':'连招成功',1364,62,24,ink,740,139,'center');
   txt('0'+(index+1)+' / 05',1554,62,26,pale,630,102,'right');
   for(const [k,id] of r.pair.entries()){
    const stage=curtain[k],h=H[id],x=42+k*770;
    stage.mode=intro?'close':'play';stage.spin=intro?-.91+.59*v:0;
    if(stage.id!==id||stage.bad!==bad)await stage.choose(id,bad,false,t);
    stage.time=t;stage.render();
    box(x,115,746,684,'#1b324a',20);
    box(x+25,144,9,37,h.color,4);
    txt(h.name,x+48,164,35,paper,730);
    txt(h.role,x+718,164,25,pale,560,369,'right');
    c.drawImage(stage.canvas,x+1,207,744,420);
    const cuts=O99.cuts[id][1],part=t<cuts[0]?0:t<cuts[1]?1:t<4.85?2:3;
    const active=intro?yellow:a;
    const cap=intro?h.pattern:part===3?h.result[+bad]:(bad?fail[id]:h.demo)[part];
    const desc=cap;
    const tag=intro?'打法':part===3?'结果':'0'+(part+1);
    box(x+26,660,68,42,active,7);
    txt(tag,x+60,683,21,ink,780,62,'center');
    txt(desc,x+114,684,32,paper,710,606);
    txt(context[1+k+(bad?2:0)],x+27,747,25,pale,500,698);
    if(!intro){box(x+1,627,744,5,'#36526a');box(x+1,627,744*t/5.6,5,active)}
   }
   for(const [i,l] of roles.entries()){
    const x=48+i*171;
    box(x,843,22,9,i===index?yellow:'#47617e',4);
    txt(l.name,x+33,848,22,index===i?yellow:pale,i===index?670:500);
   }
   txt('PVP 设计分镜　 ·　动作放慢，伤害与距离仅示意',1554,848,21,pale,500,586,'right');
   return screen.toDataURL(preview?'image/png':'image/jpeg',.945).split(',')[1];
  };
 },{fps,cue,chapter});
 if(!review){
  assert(fs.existsSync(music));
  const args=['-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-i',music,'-c:v','libx264','-threads','4','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-c:a','aac','-b:a','320k','-movflags','+faststart','-metadata',solo?'title=Office99 · 天台夜班，十人登场':'title=Office99 · 五路十人，同路对比',path.join(final,solo?'Office99-solo.mp4':'Office99.mp4')];
  encoder=spawn('ffmpeg',args,{stdio:['pipe','ignore','inherit']});
  console.log('encoder pid',encoder.pid);
  encoder.stdin.on('error',e=>errors.push(e.message));exited=once(encoder,'close');
 }
 let count=0;
 const frames=review&&solo?roles.flatMap(r=>r.pair).flatMap((id,i)=>[.23,1.21,2.61,3.92,5.41,5.66,6.53].map(x=>Math.round((i*chapter+x)*fps))):review?roles.flatMap((r,i)=>[.6,2.8,5.72,6.95,10,12.2,13.6].map(x=>Math.round((i*chapter+x)*fps))):Array.from({length:total},(_,i)=>i);
 for(const n of frames){
  const img=Buffer.from(await page.evaluate(([n,prev])=>output(n,prev),[n,review]),'base64');
  assert(img.length>(solo?5000:12000));assert.equal(errors.length,0,errors.join(' | '));
  if(review)fs.writeFileSync(path.join(out,'at-'+n+'.png'),img);
  else if(!encoder.stdin.write(img))await once(encoder.stdin,'drain');
  count++;
  if(count===1||count%40===0||count===frames.length||(review&&count%7===0)){
   const secs=(Date.now()-start)/1000;
   const progress={now:new Date().toISOString(),pid:process.pid,done:count,total:frames.length,seconds:Math.round(secs),failed:errors.length,frame:n,role:roles[Math.floor(n/fps/14)].name,eta:Math.ceil((frames.length-count)*secs/count)};
   console.log(JSON.stringify(progress));
   fs.writeFileSync(path.join(out,'status.json'),JSON.stringify(progress,null,2));
  }
 }
 if(encoder){encoder.stdin.end();const [exit]=await exited;assert.equal(exit,0)}
 console.log('DONE',new Date().toISOString());
}catch(e){
 console.error('Failure',e,errors);process.exitCode=1;
 if(encoder&&!encoder.stdin.destroyed)encoder.stdin.end();
 await page.screenshot({path:path.join(out,'failure.png')}).catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
