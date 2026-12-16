// Drive only the training render clock. These synthetic frame intervals do not measure phone performance.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const base=path.resolve(process.env.LINEUP_OUTPUT);
const dir=path.join(base,process.env.LINEUP_RUN||'adapter');
fs.mkdirSync(dir,{recursive:true});
const dest=path.resolve(process.env.LINEUP_DELIVERY||path.join(base,'../deliverables'));
const entry=process.env.TEST_PAGE||pathToFileURL(path.join(dest,'Office99.html')).href;
const remote=entry.startsWith('http:');
if(remote)assert.equal(new URL(entry).hostname,'127.0.0.1');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
const summary={pid:process.pid,browser:browser.version(),remote,syntheticMs:78,steps:[],errors:[]};
function record(s){
 console.log(s);summary.steps.push([s,new Date().toISOString()]);
 fs.writeFileSync(path.join(dir,'result.json'),JSON.stringify(summary,null,2));
}
const probe=()=>page.evaluate(()=>O99_ROOM.training());
const capture=name=>page.screenshot({path:path.join(dir,name+'.png')});
page.setDefaultTimeout(9500);
page.on('pageerror',e=>summary.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')summary.errors.push(m.text())});
await page.route(/^https?:/,r=>{
 if(remote&&r.request().url()===entry)return r.continue();
 summary.errors.push(r.request().url().slice(0,74));return r.abort();
});
try{
 record('portrait · 2x · '+process.pid);
 await page.addInitScript(step=>{
  for(const key of ['hardwareConcurrency','deviceMemory'])Object.defineProperty(navigator,key,{value:8});
  const frame=requestAnimationFrame.bind(window);
  let clock=0;
  window.__stats={frames:0,voices:0,decodes:0};
  const decode=AudioContext.prototype.decodeAudioData;
  AudioContext.prototype.decodeAudioData=function(...a){__stats.decodes++;return decode.apply(this,a)};
  const stop=AudioBufferSourceNode.prototype.stop;
  AudioBufferSourceNode.prototype.stop=function(...a){
   if(this.loop)__stats.voices++;return stop.apply(this,a);
  };
  window.requestAnimationFrame=cb=>{
   if(cb.name!=='frame')return frame(cb);
   return frame(t=>{
    clock+=step;__stats.frames++;
    cb(clock);
   });
  };
 },summary.syntheticMs);
 if(remote){
  await page.goto(entry+'#practice/lecturer');
  await page.waitForFunction(()=>{const t=window.O99_ROOM?.training();return t?.open&&!t.loading&&t.game?.id==='lecturer'});
  await page.tap('#leaveDojo');
  await page.evaluate(()=>{location.hash='#heroes/printer'});
  await page.waitForFunction(()=>O99_ROOM.inspect().loaded&&O99_ROOM.inspect().id==='printer');
  await page.tap('[data-page="listening"]');
  record('direct practice · lecturer');
 }else await page.goto(entry+'#listening');
 await page.tap('[data-listen="seal"]');
 const bytes=await page.evaluate(async()=>{
  const snd=await O99_AUDIO.decode('fx');
  return snd.numberOfChannels*snd.length*4;
 });
 summary.bytes=bytes;
 await page.tap('[data-page="heroes"]');
 await page.waitForFunction(()=>globalThis.O99_ROOM?.inspect().loaded);
 await page.tap('#enterTraining');
 await page.waitForFunction(()=>{const t=O99_ROOM.training();return t.open&&!t.loading&&t.view?.mode==='studio'});
 await page.tap('#liveSong');await page.tap('#liveFx');
 await page.waitForFunction(()=>{const a=O99_ROOM.training().audio;return a.fx&&a.running});
 const before=summary.before=await probe();
 assert.equal(before.quality,'auto');assert.equal(before.game.id,'printer');
 await page.tap('[data-cast="1"]');
 await page.keyboard.down('Space');
 await page.waitForFunction(()=>O99_ROOM.training().game.stats.acts[0]>=1);
 await page.waitForFunction(()=>O99_ROOM.training().view.mode==='light');
 const now=summary.now=await probe();assert(!now.loading&&now.audio.running);
 assert.equal(now.game.stats.acts[1],1);assert(now.game.t>=before.game.t);
 assert.equal(now.quality,'auto');assert(now.view.width<before.view.width);
 await page.waitForFunction(n=>O99_ROOM.training().game.stats.acts[0]>n,now.game.stats.acts[0]);
 await page.keyboard.up('Space');
 summary.released=await probe();
 await capture('portrait-low');
 record('swapped geometry · one Q · continuous attack and music');
 await page.setViewportSize({width:844,height:390});
 await page.waitForFunction(()=>{const v=O99_ROOM.training().view;return v.width>v.height});
 await capture('landscape-low');
 const result=summary.landscape=await probe();
 assert(result.audio.running&&result.game.t>now.game.t);
 const state=summary.state=await page.evaluate(()=>__stats);
 assert.equal(state.decodes,2);assert.equal(state.voices,0);
 await page.tap('#dojoMenu');
 await page.selectOption('#dojoLevel','studio');
 await page.waitForFunction(()=>{const t=O99_ROOM.training();return !t.loading&&t.view.mode==='studio'});
 await page.tap('#dojoApply');
 const start=await page.evaluate(()=>__stats.frames);
 await page.waitForFunction(n=>__stats.frames>=n+57,start);
 summary.manual=await probe();
 assert.equal(summary.manual.view.mode,'studio');
 assert.equal(summary.manual.quality,'studio');
 assert.equal(summary.manual.game.stats.acts[1],1);
 await page.tap('#leaveDojo');
 assert(!(await probe()).audio.running);
 const burst=summary.burst=await page.evaluate(async()=>{
  const p=O99_AUDIO.player();p.enable(true);p.run(true);
  await O99_AUDIO.decode('fx');await Promise.resolve();
  for(let i=0;i<42;i++)p.play('seal',.001,1,0,1);
  const active=p.inspect();p.clear();return {active,stopped:p.inspect(),decodes:__stats.decodes};
 });
 assert.equal(burst.active.voices,20);assert.equal(burst.active.played,42);assert.equal(burst.stopped.voices,0);
 assert.equal(burst.decodes,2);
 assert.deepEqual(summary.errors,[]);
 record('landscape · manual override · shared samples · 20 voices');
 // Restart in automatic mode and keep a real touch contact on the virtual stick.
 await page.tap('#enterTraining');
 await page.waitForFunction(()=>!O99_ROOM.training().loading);
 await page.tap('#dojoMenu');await page.selectOption('#dojoLevel','auto');
 await page.tap('#dojoApply');
 const cdp=await page.context().newCDPSession(page);
 const box=await page.locator('#stick').boundingBox();
 const point={id:27,x:box.x+box.width*.56,y:box.y+box.height*.5,radiusX:1,radiusY:1,force:.5};
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
 await page.waitForFunction(()=>O99_ROOM.training().view.mode==='light');
 const first=await probe();
 await page.waitForFunction(t=>O99_ROOM.training().game.t>t+14,first.game.t);
 const second=await probe();
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.waitForFunction(t=>O99_ROOM.training().game.t>t+5,second.game.t);
 const third=await probe();
 summary.stick=[first,second,third].map(u=>({t:u.game.t,x:u.game.point.x}));
 assert(second.game.point.x>first.game.point.x);
 await page.waitForFunction(t=>O99_ROOM.training().game.t>t+4,third.game.t);
 assert.equal((await probe()).game.point.x,third.game.point.x);
 await page.tap('#leaveDojo');
 assert.deepEqual(summary.errors,[]);
 record('sustained joystick · finish release');
 record('DONE');
}catch(e){
 console.error(e);summary.error=e.message;summary.last=await probe().catch(()=>null);
 await capture('first-error').catch(()=>{});record('failed');process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
