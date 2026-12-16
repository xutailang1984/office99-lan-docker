// Real wall-time intervals in a dedicated Chrome page. No emulated CPU slowdown.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const base=path.resolve(process.env.LINEUP_OUTPUT),dest=path.resolve(process.env.LINEUP_DELIVERY||path.join(base,'../deliverables'));
const log=path.join(base,process.env.LINEUP_RUN||'perf');fs.mkdirSync(log,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN});
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
const report={pid:process.pid,browser:browser.version(),platform:process.platform,arch:process.arch,started:new Date(),runs:[],errors:[]};
const note=s=>{console.log(new Date().toISOString(),s);fs.writeFileSync(path.join(log,'report.json'),JSON.stringify(report,null,2))};
page.setDefaultTimeout(10000);
page.on('pageerror',e=>report.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,400))});
await page.route(/^https?:/,r=>{report.errors.push('remote request');return r.abort()});
const enter=()=>page.waitForFunction(()=>{const t=window.O99_ROOM?.training();return t?.open&&t.view?.id==='barista'&&!t.loading});
try{
 note('Starting '+process.pid);
 const start=Date.now();
 await page.goto(pathToFileURL(path.join(dest,'Office99.html')).href+'#practice/barista');await enter();
 report.fromNavigateMs=Date.now()-start;
 report.runtime=await page.evaluate(()=>{
  const gl=document.querySelector('#dojoCanvas').getContext('webgl2');
  const ext=gl.getExtension('WEBGL_debug_renderer_info');
  const original=O99.Rooftop.prototype.draw;
  window.samples=null;
  O99.Rooftop.prototype.draw=function(...args){
   if(!samples)return original.apply(this,args);
   const a=performance.now(),s=args[0];
   original.apply(this,args);
   const now=performance.now();
   samples.push([a,now-a,s.t,this.renderer.info.render.calls,this.renderer.info.render.triangles,s.stats.acts[1],s.stats.acts[2],s.stats.acts[3]]);
  };
  return {renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unavailable',
   devicePixelRatio,hardwareConcurrency:navigator.hardwareConcurrency,deviceMemory:navigator.deviceMemory};
 });
 note(report.runtime.renderer);
 await page.click('#liveFx');await page.click('#liveSong');
 await page.waitForFunction(()=>O99_ROOM.training().audio.running&&O99_ROOM.training().audio.fx);
 await page.click('#dojoMenu');await page.click('#dojoCd');await enter();await page.click('#dojoBot');await enter();await page.click('#dojoApply');
 for(const [width,height,tier]of [[1920,1080,'studio'],[1920,1080,'light'],[390,844,'studio'],[390,844,'light']]){
  await page.setViewportSize({width,height});
  await page.click('#dojoMenu');
  await page.selectOption('#dojoLevel',tier);
  await page.waitForFunction(k=>{const t=O99_ROOM.training();return !t.loading&&t.view.mode===k},tier);
  await page.click('#dojoApply');await page.click('#dojoReset');await enter();
  const data=await page.evaluate(async()=>{
   const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
   const casts=[[0,'KeyQ'],[530,'KeyE'],[1090,'KeyR'],[3620,'KeyQ'],[4220,'KeyE'],[4870,'KeyR']];
   const begin=performance.now();window.samples=[];
   let now=0;
   while(now<7300){
    await frame();now=performance.now()-begin;
    if(casts[0]&&now>=casts[0][0]){
     const code=casts.shift()[1];
     for(const type of ['keydown','keyup'])document.querySelector('#dojo').dispatchEvent(new KeyboardEvent(type,{code,bubbles:true}));
    }
   }
   const rows=window.samples;window.samples=null;
   return {ms:now,state:O99_ROOM.training(),rows};
  });
  const {rows,state}=data;
  const clean=rows.filter(v=>v[0]>rows[0][0]+640);
  const frameTimes=clean.slice(1).map((a,i)=>a[0]-clean[i][0]);
  function summary(a){
   a.sort((l,r)=>l-r);
   const p=f=>Number(a[Math.min(a.length-1,Math.floor(f*a.length))].toFixed(2));
   return {p50:p(.5),p95:p(.95),p99:p(.99),max:p(1)};
  }
  const metrics={width,height,tier,px:[state.view.width,state.view.height],
   draws:rows.length,sampledFrames:frameTimes.length,fps:Number((1000*frameTimes.length/(clean.at(-1)[0]-clean[0][0])).toFixed(2)),
   interval:summary(frameTimes),over50:frameTimes.filter(n=>n>50).length,submit:summary(clean.map(r=>r[1])),
   peakCalls:Math.max(...rows.map(r=>r[3])),peakTriangles:Math.max(...rows.map(r=>r[4])),
   displayed:state.rate,skills:state.game.stats.acts.slice(1,4),ticks:state.game.t,actors:state.view.cast.length+1};
  report.runs.push(metrics);
  fs.writeFileSync(path.join(log,width+'-'+tier+'.json'),JSON.stringify(data));
  await page.screenshot({path:path.join(log,width+'-'+tier+'.png')});
  note(JSON.stringify(metrics));
  assert(state.audio.running&&state.game.stats.finished&&metrics.skills.every(n=>n>=1)&&metrics.actors===5);
  assert(state.rate&&state.rate.light===(tier==='light'));
  assert(Math.abs(metrics.fps-state.rate.fps)<4);
  await page.click('#dojoMenu');
  assert.equal(await page.locator('#dojoConfig').evaluate(el=>el.scrollTop),0);
  const meter=await page.locator('#dojoRate').textContent();
  assert(meter.includes('帧/秒')&&meter.includes(String(state.view.width)),meter);
  if(tier==='light')await page.screenshot({path:path.join(log,width+'-gauge.png')});
  await page.click('#dojoApply');
  assert(state.view.mode===tier);assert.deepEqual(report.errors,[]);
 }
 report.ended=new Date();note('DONE');
}catch(e){
 report.failed=e.message;process.exitCode=1;console.error(e);
 await page.screenshot({path:path.join(log,'first-error.png')}).catch(()=>{});note('failed');
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
