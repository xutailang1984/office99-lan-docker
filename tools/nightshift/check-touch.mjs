import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';

const [address,flag]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&
  url.port&&url.port!=='8080'&&url.port!=='8199'&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password);
const pkg=path.join(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser'),'package.json');
const {chromium}=createRequire(pkg)('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/nightshift-check/touch');
const metrics=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
const json=async route=>{
  const res=await fetch(new URL(route,url),{redirect:'error',signal:AbortSignal.timeout(5000)});
  assert(res.ok);
  return res.json();
};
const health=await json('/health'),pack=await json('/candidate.json');
assert(health.ready&&health.platform.ready&&health.moba.enabled&&!health.platform.rooms&&!health.platform.online&&
  !health.moba.rooms&&!health.moba.online&&!health.platform.storage.adventures&&pack.gamePacks.moba);
const httpFixture=process.argv.includes('--insecure-context');
const errors=[],report={httpFixture,started:new Date().toISOString(),simulation:'Chromium / touch / DPR 2 / 4 GB and 4 CPU hints',checks:[],errors};
await Promise.all([out,metrics].map(d=>mkdir(d,{recursive:true})));
const save=()=>writeFile(path.join(metrics,httpFixture?'touch-http.json':'touch.json'),JSON.stringify(report,null,2)+'\n');
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader',...(httpFixture?['--no-proxy-server','--host-resolver-rules=MAP office99-preview.test 127.0.0.1']:[])]});
const phone=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
await phone.addInitScript(()=>{Object.defineProperty(navigator,'hardwareConcurrency',{value:4});Object.defineProperty(navigator,'deviceMemory',{value:4})});
const page=await phone.newPage(),stream=await phone.newCDPSession(page);
page.setDefaultTimeout(16000);
page.on('pageerror',e=>errors.push(e.message.slice(0,180)));
page.on('console',m=>{if(/SHADER ERROR|SCRIPT ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))errors.push(m.text().slice(0,180))});
const tap=s=>page.tap(s);
const shot=async(id,values={},pause=230)=>{
  await delay(pause);await page.screenshot({path:path.join(out,id+'.png')});
  const bounds=await page.evaluate(()=>[innerWidth,innerHeight,document.documentElement.scrollWidth,document.documentElement.dataset.look]);
  console.log(new Date().toISOString(),id,bounds,JSON.stringify(values).slice(0,205));
  report.checks.push({id,bounds,...values});await save();
};
const touch=(type,...pts)=>stream.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
const graphics=async(f,mode)=>{
  const d=await f.evaluate(()=>({state:office99Graphics.state(),touch:!!window.office99Touch,
    canvas:[canvas.width,canvas.height],viewport:[innerWidth,innerHeight,devicePixelRatio],
    packs:performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.pck')).map(r=>[new URL(r.name).pathname,r.decodedBodySize])}));
  const {file,bytes,sha256}=pack.catalog.light[mode];
  console.log(mode,d.packs,d.state);
  assert(d.touch&&d.state.preference==='auto'&&d.state.active==='light'&&d.state.grid===32);
  assert.deepEqual(d.packs,[['/'+file,bytes]]);
  report[mode]={...d,sha256};await save();
};
const moba=()=>page.evaluate(()=>{
  const s=mobaDiagnostics().state,v=mobaRenderDiagnostics;
  const h=s.entities.find(e=>e.id===s.selfId);
  return {x:h.x,z:h.z,locked:v.cameraLocked,aim:v.aim,guide:v.guide,model:v.modelTier,cd:s.self.cooldowns.q-s.time,blocked:v.blocked};
});
const diff=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
try{
  if(httpFixture){
    // Local DNS override for HTTP like a LAN origin. No exposure to other hosts.
    const base='http://office99-preview.test:'+url.port;
    await page.goto(base+'/studio.html');
    await page.waitForFunction(()=>window.lastStudio?.time>1.3&&office99Graphics.state().verified);
    const showroom=await page.evaluate(()=>({secure:isSecureContext,isolated:crossOriginIsolated,model:lastStudio.modelTier,webgl:!!document.querySelector('canvas').getContext('webgl2')}));
    assert(!showroom.secure&&!showroom.isolated&&showroom.webgl&&showroom.model==='light');
    await shot('http-studio',showroom);await tap('#play');
    await page.waitForSelector('#auth-toggle');
  }else await page.goto(url.href);
  await shot('login');
  await tap('#auth-toggle');
  await page.fill('#username','mobile-'+randomBytes(6).toString('hex'));
  await page.fill('#password',randomBytes(24).toString('base64url'));
  await page.fill('#display-name','方块糖');
  await tap('#auth-submit');await page.waitForSelector('#moba-open');await shot('lobby');
  await page.setViewportSize({width:844,height:390});
  await tap('#moba-open');await page.waitForSelector('#create');await shot('versus');
  await tap('#create');await page.waitForSelector('[data-hero="lecturer"]');await shot('roster');
  await tap('[data-hero="lecturer"]');await tap('#ready');await tap('#begin');
  await page.waitForFunction(()=>window.mobaDiagnostics?.().frameReady&&window.mobaRenderDiagnostics?.ready,null,{timeout:45000});
  await delay(1600);
  const mf=page.frames().find(fr=>fr.url().includes('/moba-play.html'));
  const start=await moba();
  await shot('battle',start);
  await graphics(mf,'moba');
  assert(start.locked&&!start.blocked&&start.model==='light');
  assert(!await page.isVisible('#chat-body'));
  await page.touchscreen.tap(555,150);
  await delay(900);
  const moved=await moba();await shot('moved',moved);
  assert(diff(moved,start)>1);
  await tap('[aria-label="升级 Q"]');
  await delay(430);await tap('#skill-q');
  await page.waitForFunction(()=>window.mobaRenderDiagnostics.aim==='q');
  await shot('aim',await moba());
  await tap('#skill-q');await page.waitForFunction(()=>!window.mobaRenderDiagnostics.aim);
  const dock=await page.locator('#skill-q').boundingBox();
  const finger=[dock.x+dock.width/2,dock.y+dock.height/2];
  const drag=async()=>{
    await touch('touchStart',finger);await touch('touchMove',[550,158]);
    await page.waitForFunction(()=>mobaRenderDiagnostics.aim==='q'&&mobaRenderDiagnostics.guide);
    assert((await moba()).cd<=0);
  };
  await drag();await shot('drag',await moba());
  await touch('touchMove',finger);await touch('touchEnd');
  await page.waitForFunction(()=>!mobaRenderDiagnostics.guide&&!mobaRenderDiagnostics.aim);
  assert((await moba()).cd<=0,'Dropping back on the dock fired a skill');
  await shot('drag-cancelled',await moba());
  await drag();await touch('touchEnd');
  await page.waitForFunction(()=>{const s=mobaDiagnostics().state;return !mobaRenderDiagnostics.aim&&s.self.cooldowns.q>s.time});
  report.cast=await moba();assert(!report.cast.guide);await shot('cast',report.cast,80);
  await page.setViewportSize({width:667,height:375});await shot('battle-compact');
  await page.setViewportSize({width:844,height:390});await tap('#menu-open');await shot('settings');
  await page.selectOption('#match-profile','studio');
  const swap=await mf.evaluate(()=>office99Graphics.state());
  await shot('manual',{swap});
  assert(swap.active==='light'&&swap.next==='studio'&&swap.preference==='studio');
  await page.selectOption('#match-profile','auto');
  await tap('#exit-match');await page.waitForSelector('#create');await tap('#back');await tap('#mission-entry-primary');
  await page.waitForSelector('#game-enter',{timeout:45000});await shot('mission');
  await tap('#game-enter');await delay(1600);
  const f=page.frames().find(fr=>fr.url().includes('/play.html'));
  const pve=()=>f.evaluate(()=>{
    const ds=document.body.dataset,g=JSON.parse(ds.gameState),c=JSON.parse(ds.controlsState);
    return {x:g.x,z:g.z,slot:g.heldSlot,overlay:g.overlay,model:g.modelTier,...c};
  });
  const key=k=>f.tap('[data-control="'+k+'"]');
  const a=await pve();await shot('pve',a);await graphics(f,'pve');
  assert(a.touch&&!a.pointerLocked&&a.model==='light'&&a.ready&&!a.controlsBlocked);
  const pad=await f.locator('#move-pad').boundingBox();
  const x=pad.x+pad.width/2,y=pad.y+pad.height/2;
  await touch('touchStart',[x,y]);await touch('touchMove',[x,y-40]);
  await delay(350);await touch('touchStart',[x,y-40],[484,175]);
  await touch('touchMove',[x,y-40],[551,202]);await delay(360);
  const walk=await pve();await shot('walk',walk,0);
  await touch('touchEnd');await delay(520);const still=await pve();
  assert(Math.abs(walk.yaw-a.yaw)>.05&&diff(a,walk)>.5&&walk.touchY<-.8);
  assert.equal(still.touchY,0);await delay(400);
  const stopped=await pve();await shot('still',stopped);
  assert(diff(still,stopped)<.15);
  await touch('touchStart',[x,y]);await touch('touchMove',[x+70,y]);
  await delay(290);await touch('touchCancel');await delay(440);
  const cancel=await pve();await shot('cancel',cancel);assert.equal(cancel.touchX,0);
  await key('one');await delay(390);assert.equal((await pve()).slot,'weapon');
  await key('two');await delay(480);const tools=await pve();
  await shot('tools',tools);assert.equal(tools.slot,'rod');
  await key('settings');await f.waitForSelector('#touch-quality[open]');
  await f.tap('[data-grade="balanced"]');
  const selected=await f.evaluate(()=>office99Graphics.state());
  await shot('display',{selected});assert(selected.active==='light'&&selected.next==='balanced');
  assert.equal(await page.evaluate(()=>office99Graphics.preference()),'balanced');
  await f.tap('[data-grade="studio"]');assert.equal((await f.evaluate(()=>office99Graphics.state())).next,'studio');
  await f.tap('[data-grade="light"]');assert.equal((await f.evaluate(()=>office99Graphics.state())).next,'light');
  await f.tap('[data-grade="auto"]');await f.tap('#quality-done');
  await page.setViewportSize({width:667,height:375});await shot('compact');
  await key('menu');await delay(370);
  const settings=await pve();await shot('game-menu',settings);assert.equal(settings.overlay,'mission');
  await page.setViewportSize({width:390,height:844});await shot('portrait');
  assert.deepEqual(errors,[]);report.finished=new Date().toISOString();await save();
  console.log('TOUCH_OK',report.checks.length);
}catch(e){
  console.error(e.stack.slice(0,850),errors.slice(0,3));
  await shot('diagnostic').catch(()=>{});
  if(process.env.ART_PRESERVE==='1')await new Promise(r=>process.once('SIGUSR2',r));
  throw e;
}finally{await browser.close()}
