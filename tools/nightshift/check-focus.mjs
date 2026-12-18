/** Isolated movement and aim test. Only placement and opponent orders are
 * scripted for hero casts. The expiry drill also launches test projectiles.
 * Never publish the intercepted worker.
 */
import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const [address,flag]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&url.port&&!['8080','8199'].includes(url.port)&&url.pathname==='/');
const h=await (await fetch(url.origin+'/health',{redirect:'error'})).json();
assert(h.ready&&h.moba.enabled&&!h.moba.rooms&&!h.moba.online&&!h.platform.rooms&&!h.platform.online&&!h.platform.storage.adventures);
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/focus-drill');
await mkdir(out,{recursive:true});
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR,'package.json'))('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM,
 args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']});
const report={started:new Date(),browser:browser.version(),steps:[],errors:[]};
const save=()=>writeFile(path.join(out,'focus.json'),JSON.stringify(report,null,2));
let page;
function drill(w,which){
 const me=w.heroes.find(h=>!h.bot&&h.connected);
 if(!me||w.tick)throw Error('Requires a new local room');
 w.nextWave=w.botAt=3600;
 for(const h of w.heroes){
  h.level=6;h.skillRanks={q:1,e:1,r:1};w.refreshStats(h);
  h.hp=h.maxHp;h.mana=h.maxMana;h.exitBoost=false;
 }
 const rival=w.heroes.find(h=>h.team!==me.team);
 Object.assign(me,{x:0,z:0,angle:-Math.PI/2});
 if(which==='pan'||which==='mine')return;
 if(which==='miss'){
  const command=w.command.bind(w);
  w.command=(id,m)=>{
   const result=command(id,m);
   if(id===me.id&&m.type==='stop'&&result.ok){
    // Use seven native projectiles, no targets and one common duration.
    for(const [i,kind] of ['staple','arrow','stamp_bolt','light_bolt','shell','bullet','tower'].entries()){
     const a=-.54+i*.17;
     w.projectile(me,{x:8.3*Math.cos(a),z:8.3*Math.sin(a)},{speed:11.3,width:.3,kind,damage:1});
    }
   }
   return result;
  };
  return;
 }
 Object.assign(rival,{x:8,z:which==='dodge'?0:-5.1});
 // React only after the player's manual shot has been committed.
 const command=w.command.bind(w);
 w.command=(id,m)=>{
  const result=command(id,m);
  if(id===me.id&&m.type==='cast'&&m.skill==='q'&&result.ok){
   command(rival.id,{type:'move',x:8,z:8,seq:rival.lastSeq+1});
  }
  return result;
 };
}
function instrument(){
 const make=window.makeMobaTransport;
 window.focusTrace={events:[],orders:[],samples:[],frames:[]};
 const seen=new Set();
 window.makeMobaTransport=(...args)=>{
  const api=make(...args),send=api.send,poll=api.poll;
  api.send=text=>{focusTrace.orders.push(JSON.parse(text));return send(text)};
  api.poll=()=>{
   const raw=poll();
   for(const s of JSON.parse(raw))if(s.type==='state'){
    for(const e of s.events)if(e.source===s.selfId&&!seen.has(e.id)){
     seen.add(e.id);focusTrace.events.push(e);
    }
    focusTrace.frames.push({t:s.time,shots:s.projectiles.length,zones:s.zones.map(z=>z.kind)});
    const rival=s.entities.find(e=>e.kind==='hero'&&e.team!==s.team);
    if(rival)focusTrace.samples.push({t:s.time,hp:rival.hp,z:rival.z,x:rival.x});
   }
   return raw;
  };
  return api;
 };
}
const wait=(f,a)=>page.waitForFunction(f,a,{timeout:6000});
async function record(step){
 const state=await page.evaluate(()=>{
  const v=mobaRenderDiagnostics,s=mobaDiagnostics().state;
  return {tick:s.tick,at:s.time,span:v.cameraSpan,side:v.cameraSide,peek:v.cameraPeek,origin:[v.cameraX,v.cameraZ],
   corners:v.viewCorners,guide:v.guide,point:v.guidePoint,mouse:v.cursor,mode:v.castMode,roles:v.screenHeroes,
   hero:s.self.heroId,hp:s.self.hp,speed:v.fps,selected:v.selectedTarget,locked:v.cameraLocked,fx:v.motifs,shots:v.shots,zones:v.zoneKinds};
 });
 console.log(step,state.tick,state.span,state.guide,state.peek);
 report.steps.push({step,...state});await save();
 await page.screenshot({path:path.join(out,step+'.jpg'),quality:92});
 return state;
}
async function start(which,mode,hero){
 page=await browser.newPage({viewport:{width:1440,height:900}});
 page.setDefaultTimeout(12000);
 page.on('pageerror',e=>report.errors.push(e.message.slice(0,225)));
 page.on('console',m=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))report.errors.push(m.text().slice(0,195))});
 await page.route(url.origin+'/moba/host-worker.mjs',async route=>{
  const response=await route.fetch(),text=await response.text(),at='members(m.roster);';
  assert(text.includes(at));
  await route.fulfill({response,body:text.replace(at,at+'('+drill.toString()+')(world,"'+which+'");')});
 });
 await page.addInitScript(m=>{
  localStorage.setItem('moba-capture-cursor','false');
  localStorage.setItem('moba-cast-mode',m);
 },mode);
 await page.goto(address);await page.selectOption('#night-profile',process.env.ART_PROFILE||'balanced');
 await page.click('#auth-toggle');
 await page.fill('#username','focus-'+randomBytes(6).toString('hex'));
 await page.fill('#password',randomBytes(24).toString('base64url'));
 await page.fill('#display-name','预判训练');
 await page.click('#auth-submit');await page.click('#moba-open');
 await page.waitForSelector('#create:enabled');
 await page.evaluate(instrument);await page.click('#create');
 await page.click('[data-hero="'+hero+'"]');await page.waitForSelector('[data-hero="'+hero+'"].selected');
 await page.click('#ready');await page.click('#begin');
 await page.waitForFunction(()=>mobaDiagnostics().state?.time>.5&&window.mobaRenderDiagnostics?.viewCorners?.length===4,undefined,{timeout:50000});
 const v=await record(which+'-start');
 assert.equal(v.mode,mode);assert.equal(v.hero,hero);assert(v.locked===false&&v.span>23&&v.span<34);
 const [a,b,c,d]=v.corners;
 assert(Math.abs((b.x-a.x)/(c.z-b.z)-1.6*Math.sin(.932))<.001);
 assert(Math.abs(b.x-c.x)+Math.abs(a.x-d.x)<.0001);
 return v;
}
async function close(){
 await page.click('#menu-open');await page.click('#exit-match');await page.waitForSelector('#create');
 await page.close();page=null;
}
async function cross(which,mode,hit){
 const v=await start(which,mode,'printer');
 const [a,,c]=v.corners;
 const x=Math.round(1440*(10.9-a.x)/(c.x-a.x)),y=Math.round(900*(-a.z)/(c.z-a.z));
 await page.mouse.move(x,y);await page.keyboard.down('q');
 if(mode!=='quick'){
  await wait(()=>mobaRenderDiagnostics.guide);
  const s=await record(which+'-aim');
  assert(Math.abs(s.point[1])<.06&&s.point[0]>10&&!s.selected);
 }
 await page.keyboard.up('q');
 if(mode==='normal')await page.mouse.click(x,y);
 await wait(()=>focusTrace.events.some(e=>e.shape==='inkWave'));
 await page.waitForTimeout(135);await record(which+'-sweep');
 await wait(()=>focusTrace.samples.at(-1)?.z>=3);
 const data=await page.evaluate(()=>focusTrace);
 report[which]=data;
 const fire=data.events.find(e=>e.kind==='cast'),wave=data.events.find(e=>e.shape==='inkWave');
 const orders=data.orders.filter(m=>m.type==='cast'),hits=data.events.filter(e=>e.kind==='hit');
 assert.equal(orders.length,1);
 assert.equal(orders[0].target,'');
 assert(Math.abs(wave.to.z)<.07&&Math.abs(wave.to.x-11.5)<.01);
 assert.equal(hits.length,Number(hit));
 assert.equal(data.samples[0].hp>data.samples.at(-1).hp,hit);
 if(hit){
  assert(data.samples.some(s=>s.t>=wave.time-.08&&s.z< -1.8));
  assert(hits[0].time>fire.time+fire.windup+.16);
 }
 await wait(()=>!mobaRenderDiagnostics.guide&&!mobaRenderDiagnostics.motifs.some(x=>x==='inkWave'||x==='inkHit'));
 await record(which+'-end');await close();
}
async function misses(){
 await start('miss','normal','stapler');
 await page.keyboard.press('s');
 await wait(()=>mobaRenderDiagnostics.shots===7);
 await page.waitForTimeout(300);
 const first=await record('miss-flight');
 assert.equal(first.shots,7);
 await wait(()=>focusTrace.events.filter(e=>e.kind==='projectile_end').length===7&&!mobaRenderDiagnostics.shots);
 const end=await record('miss-end');
 const data=await page.evaluate(()=>focusTrace);
 const born=data.events.filter(e=>e.kind==='projectile_spawn');
 assert.equal(born.length,7);
 for(const b of born){
  const done=data.events.filter(e=>e.projectileId===b.projectileId&&e.kind==='projectile_end');
  assert.equal(done.length,1);
  assert(done[0].time-b.time<=b.range/b.speed+1/30+.001);
  assert(Math.abs(Math.hypot(done[0].at.x-b.at.x,done[0].at.z-b.at.z)-b.range)<.002);
 }
 assert(!end.shots&&!end.zones.length&&!data.frames.at(-1).shots);
 report.miss=data;await close();
}
async function mine(){
 const v=await start('mine','release','stapler');
 const [a,,c]=v.corners;
 await page.mouse.move(1440*(6-a.x)/(c.x-a.x),900*(-a.z)/(c.z-a.z));
 await page.keyboard.down('e');await wait(()=>mobaRenderDiagnostics.guide);
 await page.keyboard.up('e');
 await wait(()=>focusTrace.events.some(e=>e.shape==='clipMine'));
 await wait(()=>mobaRenderDiagnostics.zoneKinds.includes('zone_traps')&&!mobaRenderDiagnostics.motifs.includes('clipMine'));
 await page.waitForTimeout(480);
 const end=await record('mine-armed');
 assert(!end.shots&&end.zones.length===1&&end.zones[0]==='zone_traps');
 report.mine=await page.evaluate(()=>focusTrace);
 await close();
}
async function pan(){
 const v=await start('pan','release','archer');
 await page.mouse.move(745,455);
 // Dragging should take over from deliberate hero follow. Only an
 // explicit Y should resume it and enable the long-range look-ahead.
 await page.keyboard.press('y');
 await wait(()=>mobaRenderDiagnostics.cameraLocked);
 await page.mouse.down({button:'middle'});await page.mouse.move(566,458,{steps:5});
 await wait(()=>mobaRenderDiagnostics.middleDragging&&mobaRenderDiagnostics.cameraX>3);
 await page.mouse.up({button:'middle'});
 await wait(()=>!mobaRenderDiagnostics.middleDragging&&!mobaRenderDiagnostics.cameraLocked);
 const held=await record('pan-dropped');
 assert(held.origin[0]>3);
 await page.keyboard.press('y');
 await wait(()=>mobaRenderDiagnostics.cameraLocked&&Math.abs(mobaRenderDiagnostics.cameraX)<.05);
 await page.mouse.wheel(0,-120);await wait(n=>mobaRenderDiagnostics.cameraSpan<n-2,v.span);
 await page.mouse.wheel(0,120);await wait(n=>Math.abs(mobaRenderDiagnostics.cameraSpan-n)<.05,v.span);
 await page.mouse.move(796,713);
 await page.keyboard.down('r');
 await wait(()=>mobaRenderDiagnostics.guide&&mobaRenderDiagnostics.cameraPeek[1]>2);
 const first=await record('pan-peek');
 await page.waitForTimeout(550);
 const next=await record('pan-stable');
 assert(Math.hypot(...next.peek)<=v.span*.17);
 assert(Math.hypot(next.mouse.x-first.mouse.x,next.mouse.z-first.mouse.z)<.035);
 assert(Math.hypot(next.point[0]-first.point[0],next.point[1]-first.point[1])<.035);
 await page.keyboard.up('r');
 await wait(()=>focusTrace.events.some(e=>e.shape==='skiff'));
 const info=await page.evaluate(()=>({cmd:focusTrace.orders.find(m=>m.type==='cast'),shot:focusTrace.events.find(e=>e.shape==='skiff')}));
 assert(Math.hypot(next.mouse.x-info.cmd.x,next.mouse.z-info.cmd.z)<.035);
 assert(Math.abs(next.point[0]*info.shot.dir.z-next.point[1]*info.shot.dir.x)<.035);
 await wait(()=>!mobaRenderDiagnostics.guide&&Math.hypot(...mobaRenderDiagnostics.cameraPeek)<.01);
 await record('pan-return');report.pan=info;
 await page.click('#menu-open');await page.uncheck('#aim-pan');await page.click('[data-close="menu"]');
 await page.mouse.move(796,713);await page.keyboard.down('r');
 await wait(()=>mobaRenderDiagnostics.guide);
 const off=await record('pan-disabled');
 assert(Math.hypot(...off.peek)<.01);
 await page.mouse.click(796,713,{button:'right'});await page.keyboard.up('r');
 await wait(()=>!mobaRenderDiagnostics.guide);
 assert.equal(await page.evaluate(()=>focusTrace.orders.filter(o=>o.type==='cast').length),1);
 await close();
}
try{
 await cross('lead','normal',true);
 await cross('dodge','release',false);
 await cross('quick','quick',true);
 await misses();
 await mine();
 await pan();
 assert.deepEqual(report.errors,[]);
 report.passed=true;report.finished=new Date();await save();
 console.log('BATTLE_FOCUS_OK');
}catch(e){
 report.error=e.stack.slice(0,670);
 report.last=await page?.evaluate(()=>({trace:window.focusTrace,view:window.mobaRenderDiagnostics})).catch(()=>null);
 await save();await page?.screenshot({path:path.join(out,'diagnostic.png')}).catch(()=>{});
 console.error(process.pid,e,report.errors);
 if(process.env.ART_PRESERVE==='1')await new Promise(r=>process.once('SIGUSR2',r));
 throw e;
}finally{await browser.close()}
