import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {natural} from '../../server/moba/progression.mjs';
import {combos} from './inputs.mjs';
import '../../docs/lineup/heroes.js';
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
const wait=async id=>page.waitForFunction(id=>{
 const r=O99_ROOM.training();
 return r.open&&!r.loading&&r.view?.id===id&&r.game?.id===id;
},id);
const resize=async (width,height)=>{
 await page.setViewportSize({width,height});
 await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
};
const click=selector=>page.locator(selector).click();
const tap=selector=>page.locator(selector).tap();
const sel=async id=>{await page.selectOption('#dojoHero',id);await wait(id)};
try{
 note('Start '+process.pid);
 await page.goto(file+'#heroes/printer');
 await page.waitForFunction(()=>window.O99_ROOM?.inspect().loaded);
 await click('#enterTraining');await wait('printer');await snap('main');
out.layout=[];
async function layout(w,h,take=true){
 await resize(w,h);
 const obj=await page.evaluate(()=>{
  const s='#dojo';
  const ui=document.querySelector(s);
  const count=[...ui.querySelectorAll('.cast-key,#stick,.dojo-sound button,#leaveDojo,#dojoReset,#dojoPause,#dojoMenu,#dojoHero')].map(el=>{
   const {left:x,top:y,width:w,height:h}=el.getBoundingClientRect();return {key:el.id||el.dataset.cast,x,y,w,h};
  });
  const clip=count.filter(o=>o.x<-.2||o.y<-.2||o.x+o.w>innerWidth+.2||o.y+o.h>innerHeight+.2);
  const overlap=[];
  for(const [i,r]of count.entries())for(const a of count.slice(i+1)){
   if(Math.min(a.x+a.w,r.x+r.w)-Math.max(a.x,r.x)>.2&&Math.min(a.y+a.h,r.y+r.h)-Math.max(a.y,r.y)>.2)overlap.push([r.key,a.key]);
  }
  return {clip,overlap,scroll:ui.scrollWidth,inner:innerWidth,small:Math.min(...count.filter(u=>['0','1','2','3','4'].includes(u.key)).map(u=>Math.min(u.w,u.h))),height:document.querySelector('#dojoCanvas').clientHeight};
 });
 out.layout.push({w,h,...obj});if(take||obj.overlap.length||obj.clip.length)await snap('view-'+w);
 assert.deepEqual(obj.clip,[],String(w)+' '+JSON.stringify(obj.clip));assert.deepEqual(obj.overlap,[],String(w)+' '+JSON.stringify(obj.overlap));
 assert(obj.scroll<=w+1&&obj.small>=40&&obj.height>140,JSON.stringify(obj));
}
for(const [w,h]of [[320,568],[360,740],[375,812],[390,844],[430,932],[540,800],[568,320],[667,375],[768,1024],[844,390],[912,420],[1024,768],[1366,768],[1536,920]]){
 await layout(w,h,[320,390,430,540,568,768,844,1024,1366].includes(w));
}
for(const id of Object.keys(combos)){
 await sel(id);
 for(const [w,h] of [[320,568],[568,320],[390,844]])await layout(w,h,false);
 if(id==='barista')await snap('barista-phone');
}
await sel('printer');
note('14 viewports · 10 x 3 phone layouts · first touch');
const waitT=async n=>page.waitForFunction(n=>{
 const s=O99_ROOM.training();return !s.loading&&(s.game.t>=n||s.game.ended);
},n);
const pressed=async sel=>await page.locator(sel).getAttribute('aria-pressed')==='true';
const center=async s=>{
 const r=await page.locator(s).boundingBox();return {x:r.x+r.width*.5,y:r.y+r.height*.5};
};
const cast=n=>'[data-cast="'+n+'"]';
await tap('#liveFx');await tap('#liveSong');
await page.waitForFunction(()=>{const u=O99_ROOM.training().audio;return u.fx&&u.running&&u.state==='running'});
assert(await pressed('#liveFx')&&await pressed('#liveSong'));
await tap(cast(2));let a=(await snapshot()).game;await waitT(a.t+16);
await tap(cast(3));a=(await snapshot()).game;await waitT(a.t+34);
await tap(cast(1));a=(await snapshot()).game;await waitT(a.t+20);await snap('phone-stamp');
let b=await snapshot();
assert(b.game.stats.finished&&b.audio.played>3&&b.game.stats.acts[1]===1&&b.game.stats.acts[3]===1,JSON.stringify(b.game.stats));
out.audio=b.audio;
await tap('#dojoPause');await snap('pause');b=await snapshot();
assert(b.paused&&!b.audio.running&&!b.audio.voices);
const frozen=b.game.t;
await tap('#dojoMenu');await snap('menu');assert((await snapshot()).game.t===frozen);
await page.selectOption('#dojoLevel','light');await page.waitForFunction(()=>O99_ROOM.training().view.mode==='light'&&!O99_ROOM.training().loading);
assert((await snapshot()).game.t===frozen);
await page.selectOption('#dojoZoom','near');
await tap('#dojoBot');await wait('printer');await tap('#dojoCd');await wait('printer');
b=await snapshot();assert(b.options.assist&&b.options.mobileEnemy&&b.game.stats.hurt===0&&b.help);
await tap('#dojoCloseCfg');await tap(cast(1));a=(await snapshot()).game;await waitT(a.t+48);
await snap('moving');b=await snapshot();
assert(b.game.foes[0][2]!==0&&b.game.stats.received>0);
await click('#dojoMenu');await tap('#dojoBot');await wait('printer');await tap('#dojoCd');await wait('printer');
await page.selectOption('#dojoZoom','auto');await tap('#dojoApply');await snap('ready-after');
note('sound · pause · switch tier · moving enemy · reset');
const devtools=await page.context().newCDPSession(page);
const touch=async(type,points)=>devtools.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([id,x,y])=>({id,x,y,radiusX:2,radiusY:2,force:.55}))});
const j=await center('#stick'),q=await center(cast(1));
let origin=(await snapshot()).game;
await touch('touchStart',[[12,j.x,j.y]]);await touch('touchMove',[[12,j.x+34,j.y]]);
await waitT(origin.t+5);await touch('touchStart',[[12,j.x+34,j.y],[14,q.x,q.y]]);
await touch('touchMove',[[12,j.x+34,j.y],[14,q.x+29,q.y-20]]);
const heldAim=(await snapshot()).view.held;assert.equal(heldAim?.slot,1);
await snap('drag-two');await touch('touchEnd',[]);
assert.equal((await snapshot()).view.held,null);out.heldAim=heldAim;
b=await snapshot();assert(b.game.stats.acts[1]===1&&b.game.point.x>origin.point.x,JSON.stringify(b.game));
await waitT(b.game.t+18);let z=(await snapshot()).game;
await waitT(z.t+8);assert.equal((await snapshot()).game.point.x,z.point.x);
out.twoThumbs=z;
await tap('#dojoReset');await wait('printer');
const beforeCancel=(await snapshot()).game;
assert.equal(beforeCancel.mp,natural(beforeCancel.id,4).mana);
const cancelFrom=await center(cast(1));
await page.mouse.move(cancelFrom.x,cancelFrom.y);await page.mouse.down();await page.mouse.move(cancelFrom.x+108,cancelFrom.y-73,{steps:6});await page.mouse.move(cancelFrom.x,cancelFrom.y,{steps:5});
await page.mouse.up();z=(await snapshot()).game;assert.equal(z.stats.acts[1],0);assert.equal(z.mp,beforeCancel.mp);
assert.equal((await snapshot()).view.held,null);
await tap('#dojoNext');await wait('lecturer');
await tap('#leaveDojo');assert(!(await snapshot()).open);assert(!(await snapshot()).audio.running);
await snap('room');note('two pointers · cancel · leave');
await resize(1280,816);await click('#enterTraining');await wait('printer');
const stepKeys=['Space','KeyQ','KeyE','KeyR','KeyF'];
out.heroes={};
for(const [id,actions] of Object.entries(combos)){
 if((await snapshot()).game.id!==id)await sel(id);
 const track=[];
 for(const [slot,n]of actions){
  const before=(await snapshot()).game;
  if(slot<0)await page.keyboard.down('KeyD');
  else await page.keyboard.press(stepKeys[slot]);
  await waitT(before.t+n);
  if(slot<0)await page.keyboard.up('KeyD');
  const now=await snapshot();track.push([slot,before.t,now.game.t,now.game.note]);
 }
 const end=await snapshot();
 out.heroes[id]={end,track};
 await snap('done-'+id);
 assert(end.game.stats.finished,JSON.stringify({id,track,end:end.game}));
 note(id+' complete');
}
await sel('printer');let prev=(await snapshot()).game;
await page.keyboard.down('KeyD');await waitT(prev.t+10);await page.keyboard.up('KeyD');
assert((await snapshot()).game.point.x>-2.6);
await page.keyboard.press('KeyT');await wait('printer');
await page.keyboard.press('KeyF');
assert((await snapshot()).game.stats.acts[4]===1);
await page.keyboard.press('KeyP');assert((await snapshot()).paused);
await page.keyboard.press('KeyP');assert(!(await snapshot()).paused);
await page.keyboard.press('Escape');assert(!(await snapshot()).open);
await click('#enterTraining');await wait('printer');
const textbox=await center('#dojoMap');
await page.mouse.click(textbox.x+21,textbox.y+97);
await waitT((await snapshot()).game.t+8);assert((await snapshot()).game.stats.moves>.5);
await click('#leaveDojo');
assert.equal(errors.length,0,errors.join('\n'));
note('hotkeys · movement · click path · leave');
 out.end=new Date();note('DONE');
}catch(e){
 console.error(e);out.failed=e.message;out.last=await snapshot().catch(()=>null);
 await page.screenshot({path:path.join(log,'first-error.png')}).catch(()=>{});
 process.exitCode=1;note('failure '+new Date().toISOString());
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
