/** Play through the public lobby, with both the iframe and the parent HUD active. */
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
const [address,flag]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&url.port&&!['8080','8199'].includes(url.port));
const h=await (await fetch(url.origin+'/health',{redirect:'error'})).json();
assert(h.ready&&h.moba.enabled&&!h.moba.rooms&&!h.moba.online&&!h.platform.rooms&&!h.platform.online&&!h.platform.storage.adventures);
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/lock-test');
await mkdir(out,{recursive:true});
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR,'package.json'))('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const report={started:new Date(),records:[],errors:[],passed:false};
page.on('pageerror',e=>report.errors.push(String(e).slice(0,160)));
page.on('console',m=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))report.errors.push(m.text().slice(0,180))});
page.setDefaultTimeout(8000);
const save=()=>writeFile(path.join(out,'pointer.json'),JSON.stringify(report,null,2));
const stats=()=>page.evaluate(()=>{
 const d=window.mobaDiagnostics?.(),v=window.mobaRenderDiagnostics,doc=document.querySelector('#game-frame')?.contentDocument;
 return {pointer:d?.input.pointer,keys:d?.input.keys,captured:doc?.pointerLockElement?.tagName,menu:document.querySelector('dialog[open]')?.id,
  following:v?.cameraLocked,centered:v?.temporaryCenter,span:v?.cameraSpan,hero:[v?.x,v?.z],
  cursor:document.querySelector('#battle-cursor')?.style.display,aim:v?.aim,edge:v?.edgeDirection,camera:[v?.cameraX,v?.cameraZ],
  peek:v?.minimapPeeking,drag:v?.middleDragging,right:v?.rightHeld,blocked:d?.input.blocked,time:d?.state?.time};
});
const note=async (step,shot=false)=>{
 const rec={step,...await stats()};report.records.push(rec);await save();
 console.log(new Date().toISOString(),step,JSON.stringify(rec));
 if(shot)await page.screenshot({path:path.join(out,step+'.png')});
 return rec;
};
const until=f=>page.waitForFunction(f,null,{timeout:3600});
const locked=()=>until(()=>window.mobaDiagnostics().input.pointer.locked&&document.querySelector('#game-frame').contentDocument.pointerLockElement?.tagName==='CANVAS');
const released=()=>until(()=>!window.mobaDiagnostics().input.pointer.locked&&!document.querySelector('#game-frame').contentDocument.pointerLockElement);
let px=720,py=420;
async function move(x,y){
 const state=await stats(),p=state.pointer;
 const dx=Math.round(x-p.x*p.width),dy=Math.round(y-p.y*p.height);
 px+=dx;py+=dy;await page.mouse.move(px,py,{steps:3});
}
const center=async sel=>{
 const b=await page.locator(sel).boundingBox();assert(b,sel);return [Math.round(b.x+b.width/2),Math.round(b.y+b.height/2)];
};
const tap=async sel=>{
 await move(...await center(sel));await page.mouse.down();await page.mouse.up();
};
const capture=async()=>{px=720;py=420;await page.mouse.click(px,py);await locked()};
try{
 await page.goto(address);
 await page.selectOption('#night-profile','balanced');
 await page.click('#auth-toggle');
 await page.fill('#username','control-'+randomBytes(6).toString('hex'));
 await page.fill('#password',randomBytes(24).toString('base64url'));
 await page.fill('#display-name','木木');
 await page.click('#auth-submit');await page.click('#moba-open');await page.click('#create');
 await page.click('[data-hero="lecturer"]');await page.waitForSelector('[data-hero="lecturer"].selected');
 await page.click('#ready');await page.click('#begin');
 await page.waitForFunction(()=>window.mobaDiagnostics?.().state?.self&&window.mobaRenderDiagnostics?.ready,undefined,{timeout:90000});
 const objective=await page.locator('#objective-status').textContent();
 assert.match(objective,/巨蟹.*巨像/);
 assert.equal(await page.locator('.skill-cell:has(#skill-r) .learn').isVisible(),false);
 report.objectives=objective;
 await page.click('.skill-cell:has(#skill-q) .learn');
 await until(()=>window.mobaDiagnostics().state.self.skills.q>0);
 assert(!(await note('hud-before')).pointer.locked);
 await capture();const start=await note('capture');
 assert.equal(start.cursor,'block');
 // Pointer lock must not imply camera lock. Exercise the first edge
 // gesture without a key press or any camera settings.
 assert.equal(start.following,false);
 assert.match(await page.locator('#camera-hint').textContent(),/自由视角/);
 await move(2300,384);
 await until(()=>mobaRenderDiagnostics.edgeDirection.x>0&&mobaDiagnostics().input.pointer.x>.997);
 await page.waitForTimeout(320);
 const edge=await note('edge',true);
 assert(edge.camera[0]>start.camera[0]+3&&edge.pointer.inside);
 const arrow=await page.locator('#battle-cursor').boundingBox();
 assert(arrow&&arrow.x+arrow.width<=1442&&arrow.x>=1416,'cursor should remain visible at right edge');
 await move(725,414);
 await until(()=>!mobaRenderDiagnostics.edgeDirection.x&&!mobaRenderDiagnostics.edgeDirection.y);
 const stopped=await note('center',true);
 assert(stopped.camera[0]>=edge.camera[0]&&!stopped.following);
 await page.mouse.wheel(0,-120);
 await page.waitForFunction(span=>mobaRenderDiagnostics.cameraSpan<span-2,start.span);
 const near=await note('wheel-in',true);
 await page.mouse.wheel(0,120);
 await page.waitForFunction(span=>Math.abs(mobaRenderDiagnostics.cameraSpan-span)<.04,start.span);
 const normal=await note('wheel-back');
 for(const sample of [near,normal]){
  assert.equal(sample.following,false);
  assert.deepEqual(sample.camera,stopped.camera,'centering the pointer must stop panning without recentering the hero');
 }
 await page.keyboard.down('Space');
 await until(()=>mobaRenderDiagnostics.temporaryCenter&&Math.abs(mobaRenderDiagnostics.cameraX-mobaRenderDiagnostics.x)<.1);
 const centered=await note('space',true);
 assert(!centered.following&&centered.camera[0]<stopped.camera[0]-3);
 await page.keyboard.up('Space');
 await until(()=>!mobaRenderDiagnostics.temporaryCenter&&!mobaRenderDiagnostics.cameraLocked);
 await page.mouse.down({button:'middle'});
 await until(()=>mobaRenderDiagnostics.middleDragging);
 await move(612,355);await page.mouse.up({button:'middle'});
 await until(()=>!mobaRenderDiagnostics.middleDragging);
 const dragged=await note('middle');
 assert(!dragged.following&&dragged.camera[0]>centered.camera[0]+1);
 await move(...await center('#minimap'));await page.mouse.down();
 await until(()=>mobaRenderDiagnostics.minimapPeeking);await move(453,257);await page.mouse.up();
 await until(()=>!mobaRenderDiagnostics.minimapPeeking);
 const dragEnd=await note('map');
 assert(Math.max(...dragEnd.camera.map(Math.abs))<143,'outside drag must not teleport to a corner');
 await tap('#skill-q');await until(()=>mobaRenderDiagnostics.aim==='q');
 await move(812,438);await note('skill',true);
 await page.keyboard.press('Escape');await released();
 await until(()=>!mobaRenderDiagnostics.aim);
 const esc=await note('escape');
 assert(!esc.menu&&!esc.right&&!esc.drag&&!esc.keys.length&&esc.cursor==='none');
 await capture();await move(845,417);await page.mouse.down({button:'right'});
 await until(()=>mobaRenderDiagnostics.rightHeld);
 await page.keyboard.press('Escape');await released();await page.mouse.up({button:'right'});
 await until(()=>!mobaRenderDiagnostics.rightHeld);await note('released-right');
 await capture();await tap('#menu-open');await page.waitForSelector('#menu[open]');
 await released();await note('menu',true);
 await page.uncheck('#capture-cursor');await page.click('[data-close="menu"]');
 await page.mouse.click(750,402);await page.waitForTimeout(160);
 assert(!(await note('optional')).pointer.locked);
 await page.click('#menu-open');await page.check('#capture-cursor');await page.click('[data-close="menu"]');
 await capture();await note('resume');
 await page.evaluate(()=>document.querySelector('#game-frame').contentDocument.exitPointerLock());await released();
 await capture();await tap('#shop-open');await page.waitForSelector('#shop[open]');await released();
 await page.click('[data-close="shop"]');await note('shop');
 // Exercise a rejection in the actual iframe with the full HUD still active.
 await page.evaluate(()=>{
  const win=document.querySelector('#game-frame').contentWindow;
  win.Element.prototype.requestPointerLock=()=>Promise.reject(new win.DOMException('denied','NotAllowedError'));
 });
 await page.mouse.click(720,420);await until(()=>mobaDiagnostics().input.pointer.failed);
 assert.match(await page.locator('#toast').textContent(),/方向键/);
 await page.mouse.move(701,426);const free=await note('denied');
 assert(!free.pointer.locked&&!free.captured&&!free.blocked);
 await page.keyboard.down('ArrowRight');
 await page.waitForFunction(x=>mobaRenderDiagnostics.cameraX>x+2,free.camera[0],{timeout:3400});
 await page.keyboard.up('ArrowRight');await until(()=>mobaDiagnostics().input.keys.length===0);
 await note('free-pan',true);
 await page.click('#menu-open');await page.click('#exit-match');await page.waitForSelector('#create');
 assert.equal(await page.locator('#battle-cursor').count(),0);assert.deepEqual(report.errors,[]);
 report.passed=true;await save();console.log('LIVE_POINTER_OK');
}catch(e){
 report.error=e.message.slice(0,450);await note('diagnostic',true).catch(save);console.error(e.message,report.errors);
 if(process.env.ART_PRESERVE==='1'){console.log('inspect PID',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
 throw e;
}finally{await browser.close()}
