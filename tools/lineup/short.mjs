// Portrait take from the two actual renderers. Keep simulation, labels and
// the sound cue list on the same integer clock through the final cut.
import {createRequire} from 'node:module';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {combos,input} from './inputs.mjs';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import {Drill,HZ} from './practice.js';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const root=path.resolve(process.env.LINEUP_OUTPUT),work=path.resolve(process.env.LINEUP_DEPS);
const dest=path.resolve(process.env.LINEUP_DELIVERY),preview=process.argv.includes('--preview');
const out=path.join(root,process.env.LINEUP_RUN||(preview?'vertical-layout':'vertical'));
fs.mkdirSync(out,{recursive:true});
const order=O99_ROSTER.roles.flatMap(v=>v.pair),chapter=105,hold=31,release=49,frames=chapter*order.length;
const contacts=JSON.parse(fs.readFileSync(path.join(root,'comparison.json'))).contacts;
const src=path.join(dest,'Office99-compare.html');
const sceneKeys=order.map((id,i)=>{
 const takes=[];
 const s=new Drill(id,{emit:e=>takes.push(e)});
 for(const [slot,wait]of combos[id]){
  if(slot===3)break;
  assert(input(s,slot),id);
  for(let j=0;j<wait;j++)s.advance();
 }
 const t=s.t;takes.length=0;
 assert(input(s,3));const held=s.t;
 for(let j=1;j<chapter-release;j++){
   s.advance();
   if(j===contacts[id].tick)assert(s.aura.some(v=>v.type===contacts[id].effect),id);
 }
 assert(t===held&&contacts[id].tick<chapter-release);
 return {id,start:i*chapter,stop:contacts[id],cues:takes.map(e=>({...e,frame:e.t-t+i*chapter+release}))};
});
const guide={fps:HZ,chapter,hold,release,frames,sceneKeys};
fs.writeFileSync(path.join(out,'take.json'),JSON.stringify(guide,null,2)+'\n');
const movie=path.join(dest,'Office99-vertical.mp4'),music=path.join(work,'audio/print/vertical.wav');
const py=process.env.LINEUP_PYTHON||path.join(work,'venv/bin/python');
if(!preview&&process.env.LINEUP_SAME_SCORE){
 const prior=path.resolve(process.env.LINEUP_SAME_SCORE);
 assert.deepEqual(guide,JSON.parse(fs.readFileSync(path.join(prior,'take.json'))));
 fs.copyFileSync(path.join(prior,'mix.json'),path.join(out,'mix.json'));
 assert(fs.statSync(music).size>1e7);
}else if(!preview)execFileSync(py,[path.join(import.meta.dirname,'sound/portrait.py'),out],{stdio:'inherit'});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
let encoder,closed;
const status={start:new Date(),process:process.pid,preview,errors:[],done:0,browser:browser.version()};
function note(label){
 status.label=label;status.time=new Date();
 console.log(status.time,label,status.done,'/',status.total,status.errors.length,'errors');
 fs.writeFileSync(path.join(out,'status.json'),JSON.stringify(status,null,2)+'\n');
}
page.on('pageerror',e=>status.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')status.errors.push(m.text())});
await page.route(/^https?:/,r=>{status.errors.push(r.request().url().slice(0,80));return r.abort()});
try{
 await page.goto(pathToFileURL(src).href+'#model/lecturer');
 await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().ready,null,{timeout:9000});
 await page.evaluate(async ({chapter,hold,release,combos})=>{
  const {rosters}=O99_COMPARE,sides=[O99_BEFORE,O99];
  const host=document.createElement('div');
  host.style.cssText='position:fixed;inset:0;overflow:hidden;z-index:100000;background:#0b1728';
  document.body.append(host);
  function mount(){
   const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:1400px;height:1028px';
   host.append(c);return c;
  }
  const studio=sides.map(a=>new a.Theatre(mount())),field=sides.map(a=>new a.Rooftop(mount()));
  // Frame all participants, including the last ally and the farthest paper.
  // This affects the offline camera only, leaving both drill states identical.
  const framing={
    printer:[.31,-.89,13.2],lecturer:[1.55,.74,17.32],stapler:[1.76,-.27,15.8],
    archer:[0,.82,14.6],courier:[.58,-1.75,15.3],mechanic:[0,1.41,14.6],
    barista:[.45,-.13,16.56],broadcaster:[.41,-.89,15.83],guardian:[.98,.05,13.51],custodian:[-1.8,-.5,14.26]
  };
  for(const v of field)v.lens=function(s){
    const [x,z,w]=framing[s.id],c=this.cam,h=w/this.aspect;
    c.left=-w*.5;c.right=w*.5;c.top=h*.5;c.bottom=-h*.5;
    c.position.set(x,18.93,z+11.52);c.lookAt(x,.83,z);c.updateProjectionMatrix();c.updateMatrixWorld(true);
    this.cx=x;this.cz=z;this.span=w;this.height=h;this.cos=18.1/Math.hypot(18.1,11.52);
  };
  const screen=mount();screen.width=1080;screen.height=1920;screen.style.cssText='position:absolute;inset:0;width:1080px;height:1920px';
  const ctx=screen.getContext('2d',{alpha:false});
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const night='#0b1728',ivory='#fff9ee',sand='#ffcf68',teal='#90f4d4',grey='#afc4dd';
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const block=(x,y,w,h,col,r=0)=>{
   ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  };
  const word=(txt,x,y,size,color,weight=630,align='left',max=995)=>{
   ctx.font=weight+' '+size+'px "PingFang SC",system-ui,sans-serif';
   ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillStyle=color;
   if(ctx.measureText(txt).width>max+1)throw Error('Too long '+txt);
   ctx.fillText(txt,x,y);
  };
  const comments={
   printer:'五枚飞章分批落印，跟随目标',
   lecturer:'投影盾亮起，光束能连续转向',
   stapler:'滑步展开台架，装入六发重钉',
   archer:'长箭命中首位英雄，展开冲击',
   courier:'跃到落点，中心击飞并通电',
   mechanic:'活塞落锤，追打附加真实伤害',
   barista:'瓷臂旋扫三秒，仍能普攻和夹击',
   broadcaster:'净化同伴，同时撑开护盾',
   guardian:'锁定后跃击，落地留下裁决区',
   custodian:'蓄满后带领一排扫地机推开敌人'
  };
  const sub='按住时只看落点或范围，松手看动作';
  function drawPane(canvas,i){
   const x=36,y=i?938:178,w=1008,h=740;
   ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,30);ctx.clip();
   ctx.drawImage(canvas,x,y,w,h);
   ctx.restore();
   block(x+18,y+18,151,62,'#0b1728e8',14);
   block(x+37,y+41,15,15,i?teal:grey,3);
   word(i?'本次':'上一版',x+64,y+50,30,i?teal:ivory,660);
  }
  let hero,sims,clock=-1,staged=false;
  const prepare=async h=>{
   hero=h;clock=-1;staged=false;
   await Promise.all(studio.map(async v=>{
     v.mode='close';v.reduced=false;await v.choose(hero.id,false,false,.185);
   }));
   await Promise.all(field.map(v=>v.load(hero.id,false)));
   sims=sides.map(api=>{
    const sim=new api.Drill(hero.id);
    for(const [slot,count] of combos[hero.id]){
     if(slot===3)break;
     if(slot<0){sim.start();sim.dir={x:1,z:0}}
     else if(!sim.request(slot))throw Error(hero.id+' prelude');
     for(let j=0;j<count;j++)sim.advance();
     if(slot<0)sim.dir={x:0,z:0};
    }
    return sim;
   });
  };
  window.makeFrame=async(n,test)=>{
   const c=Math.floor(n/chapter),i=n%chapter,h=rosters[c];
   if(h!==hero)await prepare(h);
   block(0,0,1080,1920,night);
   const head=ctx.createLinearGradient(0,0,1080,0);
   head.addColorStop(0,'#1a3253');head.addColorStop(1,'#101d2f');
   block(0,0,1080,178,head);
   for(let j=0;j<4;j++)block(40+j%2*23,38+Math.floor(j/2)*23,18,18,j===2?teal:sand,2);
   word('OFFICE',94,59,38,ivory,790);word('99',240,59,38,sand,790);
   word('天台夜班   /   新旧对照',338,59,31,grey,630);
   word(String(c+1).padStart(2,'0')+'  /  10',1040,59,32,ivory,650,'right');
   word(h.name,36,120,59,ivory,770,'left',470);
   word(h.lane+'   ·   '+h.ultimate,1040,122,40,sand,690,'right',490);
   if(i<hold){
    const angle=-.248-.93*smooth(i/(hold-1));
    for(const [j,v]of studio.entries()){
     v.spin=angle;v.seek(.185);drawPane(v.canvas,j);
    }
   }else{
    const tick=i-release;
    if(tick>=0&&clock<0){
     for(const sim of sims)if(!sim.request(3))throw Error('no ultimate '+h.id);
     clock=0;
    }
    while(tick>clock){for(const sim of sims)sim.advance();clock++}
    if(sims[0].t!==sims[1].t)throw Error('times diverged');
    for(const [j,v]of field.entries()){
      const sim=sims[j];v.draw(sim,tick<0?sim.aimInfo(3):null,true);
      for(const u of sim.everyone)if(u.hp>0){
       const {x,y}=v.pixel(u,1.31);
       if(x<78||x>1322||y<99||y>947)throw Error('Bad framing '+hero.id+' '+n+' '+x+' '+y);
      }
      if(j===1&&((tick<0)!==!!v.info().held))throw Error('held '+n);
      if(tick===h.contact.tick&&!sim.aura.some(e=>e.type===h.contact.effect))throw Error('missing '+h.id);
      drawPane(v.canvas,j);
    }
    staged=true;
   }
   const caption=i<hold?'造型':i<release?'按住':i-release<h.contact.tick?'松手':'生效';
   const clip=i<hold?'同一机位，留意帽檐、衣角和道具的轮廓':i<release?sub:comments[h.id];
   block(36,1712,144,72,i>=release?teal:sand,17);
   word(caption,108,1748,42,night,765,'center');
   word(i<hold?'方块轮廓   ·   同步转动':i<release?'正在瞄准':h.contact.label,207,1749,42,ivory,670,'left',704);
   word(clip,37,1832,38,'#deebf8',545);
   for(let j=0;j<10;j++)block(38+101*j,1883,91,9,j<c?'#55857f':j===c?teal:'#354a64',3);
   if(i===chapter-1&&!staged)throw Error('missing cast');
   return screen.toDataURL(test?'image/png':'image/jpeg',.963).split(',')[1];
  };
 },{chapter,hold,release,combos});
 const timeline=preview?sceneKeys.flatMap(({start,stop})=>[0,17,35,release,release+stop.tick,104].map(t=>start+t)):Array.from({length:frames},(_,n)=>n);
 status.total=timeline.length;note('started');
 if(!preview){
  encoder=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(HZ),'-vcodec','mjpeg','-i','pipe:0','-i',music,
   '-c:v','libx264','-threads','4','-preset','fast','-crf','16','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',
   '-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-c:a','aac','-b:a','320k','-movflags','+faststart','-metadata',
   'title=Office99 · 天台夜班 · 十人新旧对照',movie],{stdio:['pipe','ignore','inherit']});
  closed=once(encoder,'close');status.encoder=encoder.pid;encoder.stdin.on('error',e=>status.errors.push(e.message));
 }
 for(const n of timeline){
  const bytes=Buffer.from(await page.evaluate(([n,p])=>makeFrame(n,p),[n,preview]),'base64');
  assert(bytes.length>26000);assert.deepEqual(status.errors,[]);
  if(preview)fs.writeFileSync(path.join(out,n+'.png'),bytes);
  else if(!encoder.stdin.write(bytes))await once(encoder.stdin,'drain');
  status.done++;status.frame=n;
  if(status.done===1||status.done%(preview?6:35)===0)note(order[Math.floor(n/chapter)]);
 }
 if(encoder){encoder.stdin.end();assert.equal((await closed)[0],0)}
 status.completed=new Date();note('done');
}catch(e){
 console.error(e);status.errors.push(e.message);if(encoder&&!encoder.stdin.destroyed)encoder.stdin.end();
 await page.screenshot({path:path.join(out,'failure.png')}).catch(()=>{});note('failure');process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
