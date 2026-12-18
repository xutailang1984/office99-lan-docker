/** Two independent browser profiles on an isolated loopback service. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {randomBytes} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const [address,flag,...args]=process.argv.slice(2),url=new URL(address);
assert(flag==='--isolated'&&url.hostname==='127.0.0.1'&&url.protocol==='http:'&&url.port&&!['8080','8199'].includes(url.port)&&!url.username&&!url.password);
const relay=args.includes('--relay');
const health=await(await fetch(url.origin+'/health',{redirect:'error'})).json();
assert(health.ready&&health.moba.enabled&&!health.moba.rooms&&!health.moba.online&&!health.platform.online&&!health.platform.rooms&&!health.platform.storage.adventures);
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser','package.json'))('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/duo');
await mkdir(out,{recursive:true});
const rows=[],errors=[],browsers=[],pages=[];
const report=passed=>writeFile(path.join(out,'duo.json'),JSON.stringify({relay,rows,errors,passed},null,2));
const stamp=async(step,values={})=>{
 const at=new Date().toISOString();
 rows.push({at,step,...values});await report(false);console.log(at,step,JSON.stringify(values).slice(0,250));
};
const shot=async(name)=>Promise.all(pages.map((p,i)=>p.screenshot({path:path.join(out,name+'-'+i+'.png')})));
const observe=p=>p.evaluate(()=>{
 const v=window.mobaRenderDiagnostics,d=window.mobaDiagnostics?.(),s=d?.state,h=s?.entities?.find(e=>e.id===s.selfId);
 return {host:d?.hosting,ready:d?.frameReady,room:d?.room,net:d?.transport,tick:s?.tick,self:s?.selfId,team:s?.team,
  hero:h&&{x:h.x,z:h.z},saved:d?.checkpointReceipt,locked:v?.cameraLocked,
  side:v?.cameraSide,span:v?.cameraSpan,frame:v?.viewCorners,pack:performance.getEntriesByType('resource').filter(v=>v.name.endsWith('.pck')).length};
});
const running=p=>p.waitForFunction(()=>{
 const d=window.mobaDiagnostics?.();
 return d?.frameReady&&d.room?.status==='running'&&d.room.slots===10&&d.state?.self&&d.state.tick>0;
},undefined,{timeout:90000});
try {
 for(let i=0;i<2;i++){
  const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  browsers.push(browser);
  const p=await browser.newPage({viewport:{width:1440,height:900},locale:'zh-CN'});
  pages.push(p);
  if(relay)await p.addInitScript(()=>Object.defineProperty(window,'RTCPeerConnection',{value:undefined,configurable:true}));
  p.on('pageerror',e=>errors.push([i,e.message.slice(0,200)]));
  p.on('console',m=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))errors.push([i,m.text().slice(0,200)])});
  await p.goto(url.origin+'/');
  await p.locator('#night-profile').selectOption(i?'light':'balanced');
  await p.locator('#auth-toggle').click();
  await p.locator('#username').fill('duo-'+randomBytes(6).toString('hex'));
  await p.locator('#password').fill(randomBytes(24).toString('base64url'));
  await p.locator('#display-name').fill(i?'茶水间':'文印室');
  await p.locator('#auth-submit').click();
  await p.locator('#moba-open').click();await p.waitForSelector('#create:enabled');
 }
 const [a,b]=pages;
 await stamp('connected');
 await a.locator('#create').click();
 await a.locator('#ready').waitFor();await b.locator('#refresh').click();
 await b.locator('#room-list button').click();
 await Promise.all(pages.map(p=>p.waitForFunction(()=>mobaDiagnostics().room?.slots===2)));
 await a.locator('[data-hero="lecturer"]').click();
 await b.locator('[data-hero="printer"]').click();
 await a.waitForSelector('[data-hero="lecturer"].selected');await b.waitForSelector('[data-hero="printer"].selected');
 await shot('ready');
 for(const p of pages)await p.locator('#ready').click();
 await a.locator('#begin').click();await stamp('start');
 await Promise.all(pages.map(running));
 await Promise.all(pages.map(p=>p.waitForFunction(()=>window.mobaRenderDiagnostics?.viewCorners?.length===4&&
  window.mobaRenderDiagnostics.selfId===mobaDiagnostics()?.state?.selfId)));
 await b.waitForFunction(net=>mobaDiagnostics()?.transport===net,relay?'relay':'direct',{timeout:18000});
 const initial=await Promise.all(pages.map(observe));await stamp('playing',{initial});
 assert(initial[0].host&&!initial[1].host&&initial[0].team!==initial[1].team);
 assert(initial[0].self!==initial[1].self);await shot('play');
 for(const [i,p]of pages.entries()){
  // Walk across the open strip below the core. The old short click can
  // land inside one side's core and correctly route around it first.
  await p.locator('#game-frame').click({position:{x:720,y:400}});
  const {frame,team,span,side,locked}=initial[i];
  assert(locked===false&&span>23&&span<34&&side===(team===1?-1:1));
  assert((frame[1].x-frame[0].x)*side>0&&(frame[3].z-frame[0].z)*side>0);
  await p.keyboard.press('y');
  await p.waitForFunction(()=>window.mobaRenderDiagnostics?.cameraLocked);
  await p.locator('#game-frame').click({position:{x:929,y:554},button:'right'});
  await p.waitForFunction(({hero:h,side})=>{
   const d=mobaDiagnostics(),e=d.state.entities.find(v=>v.id===d.state.selfId);
   return e&&(e.x-h.x)*side>1;
  },initial[i],{timeout:12000});
 }
 await a.waitForFunction(()=>mobaDiagnostics().checkpointReceipt>=1);
 const moved=await Promise.all(pages.map(observe));await stamp('both-moved',{moved});
 assert(moved.every((s,i)=>s.tick>initial[i].tick&&(s.hero.x-initial[i].hero.x)*s.side>.5));
 await shot('forward');
 for(const [i,p]of pages.entries()){
  const side=initial[i].side;
  await p.keyboard.press('Escape');
  await p.waitForFunction(()=>!mobaDiagnostics().input.pointer.locked);
  const rect=await p.locator('#minimap').boundingBox();
  await p.mouse.move(rect.x+rect.width*.64,rect.y+rect.height*.32);
  await p.mouse.down();
  await p.waitForFunction(side=>{
   const v=mobaRenderDiagnostics;
   return v.minimapPeeking&&Math.abs(v.cameraX*side-42)<3&&Math.abs(v.cameraZ*side+54)<3;
  },side,{timeout:4800});
  await stamp('minimap-'+i,{peek:await observe(p)});
  await p.mouse.up();
  await p.waitForFunction(()=>{
   const v=mobaRenderDiagnostics;
   return v.cameraLocked&&!v.minimapPeeking&&Math.hypot(v.x-v.cameraX,v.z-v.cameraZ)<3;
  });
 }
 await b.reload();await running(b);
 await b.waitForFunction(start=>mobaDiagnostics()?.state?.tick>start,moved[1].tick);
 await b.waitForFunction(()=>window.mobaRenderDiagnostics?.selfId===mobaDiagnostics().state.selfId);
 const resumed=await observe(b);
 assert.equal(resumed.locked,false,'reloading the match restores desktop edge scrolling');
 assert(resumed.self===initial[1].self&&resumed.room.epoch===initial[1].room.epoch);
 await stamp('peer-rejoined',{resumed});
 await a.locator('#menu-open').click();await a.locator('#exit-match').click();
 await a.waitForSelector('#create');
 await b.waitForFunction(when=>{
  const d=mobaDiagnostics();
  // Renderer readiness can precede the first snapshot of a new host epoch.
  return d?.hosting&&d?.frameReady&&d.room?.status==='running'&&d.room.epoch>when.room.epoch&&d.state?.tick>when.tick+10;
 },resumed,{timeout:45000});
 const migrated=await observe(b);
 assert.equal(migrated.self,initial[1].self);
 assert.equal(migrated.side,initial[1].side);
 await stamp('host-handoff',{migrated});await shot('handoff');
 await b.locator('#game-frame').click({position:{x:720,y:400}});
 if(!(await observe(b)).locked)await b.keyboard.press('y');
 await b.waitForFunction(()=>window.mobaRenderDiagnostics?.cameraLocked);
 await b.locator('#game-frame').click({position:{x:585,y:405},button:'right'});
 await b.waitForFunction(before=>{
  const d=mobaDiagnostics(),hero=d?.state?.entities?.find(e=>e.id===before.self);
  return d?.hosting&&hero&&d.state.tick>before.tick&&Math.hypot(hero.x-before.hero.x,hero.z-before.hero.z)>1;
 },migrated,{timeout:12000});
 await stamp('new-host-moved',{after:await observe(b)});
 await b.locator('#menu-open').click();await b.locator('#exit-match').click();
 await b.waitForSelector('#create');await Promise.all(pages.map(p=>p.locator('#back').click()));
 await Promise.all(pages.map(p=>p.waitForSelector('#moba-open')));
 assert.deepEqual(errors,[]);
 await stamp('returned');await report(true);
}catch(e){
 console.error('Review',process.pid,e,errors);
 await stamp('error',{reason:e.message,clients:await Promise.all(pages.map(p=>observe(p).catch(()=>null)))});
 await shot('diagnostic').catch(()=>{});
 if(process.env.ART_PRESERVE==='1')await new Promise(r=>process.once('SIGUSR2',r));
 throw e;
}finally{await Promise.all(browsers.map(b=>b.close()))}
