// Verify the rendered frame as well as the input state before the next simulation tick.
// Keep diagnostics on a single, network-isolated WebGL page.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {combos} from './inputs.mjs';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const base=path.resolve(process.env.LINEUP_OUTPUT),dest=path.resolve(process.env.LINEUP_DELIVERY);
const single=process.argv.includes('--single'),diagnose=process.argv.includes('--diagnose');
const log=path.join(base,process.env.LINEUP_RUN||('hold-'+(single?'single':'site')));
fs.mkdirSync(log,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1170,height:756},reducedMotion:'reduce',hasTouch:true,deviceScaleFactor:1});
const out={single,diagnose,browser:browser.version(),start:new Date(),pid:process.pid,errors:[],events:[],matrix:[]};
page.setDefaultTimeout(6500);
page.on('pageerror',e=>out.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')out.errors.push(m.text())});
await page.route(/^https?:/,route=>{out.errors.push(route.request().url().slice(0,80));return route.abort()});
const note=label=>{
 out.step=label;out.at=new Date();fs.writeFileSync(path.join(log,'result.json'),JSON.stringify(out,null,2));
 console.log(label,out.at.toISOString(),out.matrix.length,out.events.length);
};
const snap=async name=>page.screenshot({path:path.join(log,name+'.jpg'),quality:93});
const wait=(id,tier)=>page.waitForFunction(([id,tier])=>{
 const s=O99_ROOM.training();
 return s.open&&!s.loading&&s.game?.id===id&&s.view?.id===id&&(!tier||s.view.mode===tier);
},[id,tier]);
const sel=async(id,tier)=>{
 await page.selectOption('#dojoHero',id);await wait(id,tier);
};
const center=async slot=>{
 const r=await page.locator('[data-cast="'+slot+'"]').boundingBox();
 return [r.x+r.width*.5,r.y+r.height*.5];
};
const down=async(slot=1)=>{
 const p=await center(slot);await page.mouse.move(...p);await page.mouse.down();
 return p;
};
const away=async([x,y])=>page.mouse.move(x-111,y-106,{steps:2});
const sample=()=>page.evaluate(()=>window.readHUD());
const check=(obs,tag)=>{
 if(diagnose)return;
 assert.equal(obs.frame,null,tag+' left a preview');
 assert.equal(obs.held,null,tag+' left a light');
 assert.equal(obs.keys,0,tag+' left a key');
 assert(!obs.tip,tag+' left '+obs.hint+' '+obs.line);
};
const inspect=async(tag,shot=false)=>{
 const state=await sample();out.events.push({tag,...state});
 if(shot)await snap(tag);
 check(state,tag);return state;
};
const switchVisibility=hidden=>page.evaluate(hidden=>{
 if(hidden)Object.defineProperty(document,'hidden',{configurable:true,value:true});
 else delete document.hidden;
 document.dispatchEvent(new Event('visibilitychange'));
 return window.readHUD();
},hidden);
const click=s=>page.locator(s).click();
try{
 note('start');
 const file=pathToFileURL(single?path.join(dest,'Office99.html'):path.resolve('docs/lineup/index.html')).href;
 await page.goto(file+'#practice/printer');
 await wait('printer');
 await page.evaluate(()=>{
  window.readHUD=()=>{
   const {view,game,paused}=O99_ROOM.training();
   const hint=document.querySelector('#dojoMessage').textContent,line=document.querySelector('#dojoCaption').textContent;
   return {hero:game.id,t:game.t,held:view.held,frame:view.frame,paused,hint,line,keys:document.querySelectorAll('.cast-key.press,.cast-key.targeting').length,
    tip:/松开取消施法|松手施放|拖回圆心取消|松手取消/.test(line+hint),mp:game.mp,acts:game.stats.acts,marks:game.marks};
  };
  window.endOfRelease=[];
  const capture=e=>{
   if(e.target.closest?.('[data-cast]'))window.endOfRelease.push({type:e.type,...window.readHUD()});
  };
  for(const event of ['pointercancel','pointerup'])document.addEventListener(event,capture);
 });
 const first=await sample();
 let p=await down();await away(p);
 await page.waitForFunction(()=>window.readHUD().tip&&!!window.readHUD().held);
 const hidden=await switchVisibility(true);out.events.push({tag:'hidden',...hidden});
 await switchVisibility(false);await page.mouse.up();
 const visible=await inspect('visible-again',true);assert(visible.paused);
 check(hidden,'hidden');
 await click('#dojoAgain');
 for(const which of ['blur','pause','menu']){
  p=await down();await away(p);
  await page.waitForFunction(()=>window.readHUD().tip&&!!window.readHUD().held);
  if(which==='blur')await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  else if(which==='pause')await page.keyboard.press('KeyP');
  else await page.evaluate(()=>document.querySelector('#dojoMenu').click());
  const s=await inspect(which);assert.equal(s.mp,first.mp);
  if(which==='pause'&&!diagnose)assert(s.paused);
  await page.mouse.up();
  if(which==='pause')await page.keyboard.press('KeyP');
  if(which==='menu')await click('#dojoCloseCfg');
 }
 p=await down();await away(p);await page.keyboard.press('KeyT');await wait('printer');await page.mouse.up();
 await inspect('reset');
 p=await down();await page.evaluate(()=>document.querySelector('#dojoNext').click());await wait('lecturer');await page.mouse.up();
 await inspect('next');
 note('visibility, focus, pause, settings, reset and hero');

 if(!diagnose)for(const tier of ['studio','light']){
  await click('#dojoMenu');await page.selectOption('#dojoLevel',tier);
  await page.waitForFunction(t=>{const r=O99_ROOM.training();return r.view.mode===t&&!r.loading},tier);
  await click('#dojoCloseCfg');
  for(const id of Object.keys(combos)){
   await sel(id,tier);
   const baseState=await sample();
   for(const slot of [1,2,3,4]){
    const point=await down(slot),press=await sample();
    assert.equal(press.keys,1,id+' '+slot+' down');
    if(press.held)assert.equal(press.held.slot,slot);
    await away(point);
    await page.waitForFunction(()=>window.readHUD().tip);
    const move=await sample();
    if(move.held?.valid)assert.equal(move.line,'',id+' repeated the hint over the field');
    await page.mouse.move(...point);
    const back=await sample();
    assert.equal(back.held,null,id+' cancel preview');
    assert.equal(back.line,'',id+' cancel text');
    assert.equal(await page.locator('[data-cast="'+slot+'"] strong').textContent(),'松手取消');
    await page.mouse.up();
    const release=await page.evaluate(()=>window.endOfRelease.at(-1));
    const after=await sample();
    check(release,id+' '+slot+' sync');check(after,id+' '+slot+' up');
    assert.deepEqual(after.acts,baseState.acts);
    assert.equal(after.mp,baseState.mp);
    out.matrix.push({id,tier,slot,press:press.held,move:move.held,clean:!release.held&&!after.held});
   }
   note(tier+' '+id);
  }
 }
 await sel('archer');
 await page.keyboard.press('KeyQ');
 await page.waitForFunction(()=>window.readHUD().marks.includes('fan'));
 const ready=(await sample()).t;
 p=await down(3);await page.mouse.up();
 // Q has just released. R may be buffered until the first legal tick.
 await page.waitForFunction(()=>window.readHUD().acts[3]===1,null,{timeout:900});
 const third=await inspect('third-point',true);
 assert(third.marks.includes('fan'));
 assert.equal(third.acts[3],1);
 assert(third.t>=ready&&third.t<=ready+10,'late archer follow-up '+third.t+' / '+ready);
 await page.waitForFunction(t=>window.readHUD().t>=t,third.t+18,{timeout:1700});
 assert.equal((await sample()).acts[3],1);
 await sel('lecturer');await page.setViewportSize({width:390,height:844});
 const client=await page.context().newCDPSession(page);
 const touch=(type,pos)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:pos?[{id:17,x:pos[0],y:pos[1],radiusX:3,radiusY:3,force:.6}]:[]});
 const settle=()=>page.evaluate(()=>new Promise(resolve=>{
  let count=0;
  const loop=()=>{if(++count>=16)resolve();else requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
 }));
 const inView=({light:{x,y},width,height})=>x>=0&&x<=width&&y>=0&&y<=height;
 const far=await center(1),map=await page.locator('#dojoCanvas').boundingBox();
 const target=[map.x+map.width*.48,map.y+map.height*.42];
 await touch('touchStart',far);
 await touch('touchMove',target);
 await settle();
 for(let i=0;i<2;i++){
  if(i){await touch('touchMove',[target[0]+1,target[1]]);await settle()}
  const actual=await sample();out.events.push({tag:'on-map-'+i,...actual});
  assert(actual.held?.valid);
  assert(Math.abs(actual.frame.light.x+map.x-target[0]-i)<1.1);
  assert(Math.abs(actual.frame.light.y+map.y-target[1])<2);
 }
 await snap('on-map');
 await touch('touchCancel');await inspect('on-map-cancel');
 for(const event of ['touchCancel','return','touchEnd']){
  const initial=await sample(),origin=await center(1);
  await touch('touchStart',origin);await touch('touchMove',[origin[0]-41,origin[1]-107]);
  await page.waitForFunction(()=>window.readHUD().tip&&window.readHUD().held?.slot===1);
  await settle();
  const obs=await sample();
  assert(inView(obs.frame),event+' '+JSON.stringify(obs.frame));
  out.events.push({tag:event+' edge',...obs});
  if(event==='touchCancel'){
   const held=await sample();
   if(held.held.valid)assert.equal(held.line,'');
   await snap('hold');
  }
  if(event==='return'){await touch('touchMove',origin);await page.waitForFunction(()=>!window.readHUD().held);await snap('centre')}
  await touch(event==='touchCancel'?'touchCancel':'touchEnd');
  const actual=await page.evaluate(()=>window.endOfRelease.at(-1));
  check(actual,event+' sync');out.events.push({tag:event+' sync',...actual});
  const after=await inspect(event,true);
  assert.equal(after.acts[1],initial.acts[1]+Number(event==='touchEnd'));
 }
 await click('#leaveDojo');
 assert.deepEqual(out.errors,[]);
 out.finish=new Date();note('DONE');
}catch(e){
 console.error(e);out.failure=e.message;out.last=await sample().catch(()=>null);
 await snap('first-error').catch(()=>{});note('failure');process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(done=>process.once('SIGUSR2',done))}
}finally{await browser.close()}
