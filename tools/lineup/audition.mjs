import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const dir=path.resolve(import.meta.dirname,'../../docs/lineup');
const base=path.resolve(process.env.LINEUP_OUTPUT),dest=path.resolve(process.env.LINEUP_DELIVERY||path.join(base,'../deliverables'));
const solo=process.argv.includes('--single'),tag=process.env.LINEUP_RUN||'input';
const log=path.join(base,tag);fs.mkdirSync(log,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const file=pathToFileURL(solo?path.join(dest,'Office99.html'):path.join(dir,'index.html')).href;
const errors=[],out={solo,pid:process.pid,begin:new Date(),browser:browser.version(),errors,steps:[],screens:[],counts:{}};
const page=await browser.newPage({viewport:{width:1440,height:920},reducedMotion:'reduce',hasTouch:true,deviceScaleFactor:1});
page.setDefaultTimeout(6500);
const snapshot=()=>page.evaluate(()=>O99_ROOM.training());
const note=s=>{
 out.steps.push([s,new Date().toISOString()]);fs.writeFileSync(path.join(log,'result.json'),JSON.stringify(out,null,2));
 console.log(out.steps.at(-1).join(' '));
};
page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
page.on('console',m=>{if(m.type()==='error'){console.error(m.text());errors.push(m.text())}});
page.on('request',r=>{if(/^https?:/i.test(r.url()))errors.push('remote asset '+r.url().slice(0,50))});
await page.route(/^https?:/,route=>route.abort());
const snap=async label=>{
 await page.screenshot({path:path.join(log,label+'.png')});
 out.screens.push(label);assert.equal(errors.length,0,errors.join('\n'));
};
const resize=async (width,height)=>{
 await page.setViewportSize({width,height});
 await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
};
const click=selector=>page.locator(selector).click();
try{
 note('Start '+process.pid);

 await page.addInitScript(()=>{
  const play=AudioBufferSourceNode.prototype.start;
  window.plays=[];
  AudioBufferSourceNode.prototype.start=function(when,t,len){
   if(len){
    const buffer=this.buffer;
    const ix=Math.floor(t*buffer.sampleRate);
    let e=0;
    for(const y of buffer.getChannelData(0).subarray(ix,ix+Math.floor(len*buffer.sampleRate)))e+=y*y;
    plays.push({t,len,rms:Math.sqrt(e/(len*buffer.sampleRate)),rate:buffer.sampleRate,context:this.context.state});
   }
   return Reflect.apply(play,this,arguments);
  };
 });
 await page.goto(file+'#listening');
 await page.locator('[data-listen]').first().waitFor({state:'visible'});
 await snap('mix');
 assert.equal(await page.locator('[data-listen]').count(),64);
 assert.equal(await page.locator('[data-song]').count(),5);
 const q=code=>page.evaluate(code);
 out.jumps=[];
 for(const t of [42,56,0,14,28]){
  await click('[data-song="'+t+'"]');
  await page.waitForFunction(t=>{
   const s=document.querySelector('#listenSong');
   return !s.paused&&s.currentTime>t+.02&&s.currentTime<t+2&&s.readyState>=2;
  },t,{timeout:2600});
  out.jumps.push(await q(()=>{const s=document.querySelector('#listenSong');return [s.currentTime,s.duration]}));
 }
 note('All five chapters played');
 const cues=await q(()=>Object.entries(O99_SOUND.index));
 for(const [i,[k,[t,length]]] of cues.entries()){
  const key='[data-listen="'+k+'"]';
  await click(key);
  await page.waitForFunction(i=>plays.length===i+1,i,{timeout:2000});
  const p=await q(()=>plays.at(-1));
  assert.equal(p.t,t,k);assert.equal(p.len,length,k);assert(p.rms>.001,k);assert.equal(p.context,'running');
  assert(await q(()=>document.querySelector('#listenSong').paused));
  assert.equal(await page.locator('.samples [aria-pressed=true]').count(),1,k);
  assert.equal(await page.locator(key).getAttribute('aria-pressed'),'true',k);
  if(i===0||i===47||i===63){
   await page.waitForFunction(()=>!document.querySelector('.samples [aria-pressed=true]'));
  }
  if(i%16===15)note('Played '+(i+1)+' of 64 effects');
 }
 out.plays=await q(()=>plays);
 await click('[data-listen="stamp"]');await click('#listenStop');
 assert.equal(await page.locator('.samples [aria-pressed=true]').count(),0);
 await click('[data-song="42"]');
 await page.waitForFunction(()=>!document.querySelector('#listenSong').paused);
 await click('[data-page="research"]');
 await page.waitForFunction(()=>document.querySelector('#listening').hidden&&document.querySelector('#listenSong').paused);
 await click('[data-page="listening"]');await page.locator('#listenStop').waitFor();
 out.sizes=[];
 for(const [w,h] of [[1440,900],[1080,740],[941,768],[940,768],[820,1050],[730,385],[701,375],[700,390],[699,390],[568,320],[428,926],[390,844],[360,640],[320,568]]){
  await resize(w,h);
  const check=await q(()=>({
   width:innerWidth,total:document.body.scrollWidth,overflow:[...document.querySelectorAll('#listening button,nav a,nav,.jump-box,.track-row')].filter(b=>{
    const r=b.getBoundingClientRect();return r.left< -1||r.right>innerWidth+1||b.clientWidth+2<b.scrollWidth;
   }).map(b=>[b.tagName,b.textContent,b.clientWidth,b.scrollWidth])
  }));
  out.sizes.push(check);
  if([320,390,701,820,940].includes(w))await snap('mix-'+w);
 }
 assert.deepEqual(out.sizes.filter(x=>x.total>x.width+1||x.overflow.length),[]);
 await page.tap('[data-listen="seal"]');await page.waitForFunction(()=>document.querySelector('[data-listen="seal"]').getAttribute('aria-pressed')==='true');
 await page.tap('#listening a[href="#heroes/printer"]');await page.waitForFunction(()=>window.O99_ROOM?.inspect().loaded);
 assert.equal(errors.length,0);assert.equal(await page.locator('.samples [aria-pressed=true]').count(),0);
 note('Checked 14 sizes, mute, navigation and touch');
 out.end=new Date();note('DONE');
}catch(e){
 console.error(e);out.failed=e.message;out.last=await snapshot().catch(()=>null);
 await page.screenshot({path:path.join(log,'first-error.png')}).catch(()=>{});
 process.exitCode=1;note('failure '+new Date().toISOString());
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
