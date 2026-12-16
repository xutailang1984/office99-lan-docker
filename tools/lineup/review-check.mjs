// Verify audible track changes, exact chapter navigation and all video encodings.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const base=path.resolve(process.env.LINEUP_OUTPUT),dest=path.resolve(process.env.LINEUP_DELIVERY||path.join(base,'../deliverables'));
const log=path.join(base,process.env.LINEUP_RUN||'review');
fs.mkdirSync(log,{recursive:true});
const url=pathToFileURL(path.join(dest,'index.html')).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:990},hasTouch:true});
const out={pid:process.pid,browser:browser.version(),errors:[],steps:[],checks:[],layouts:[]};
const capture=s=>page.screenshot({path:path.join(log,s+'.png'),fullPage:true});
const note=s=>{
 console.log(s);out.steps.push([s,new Date().toISOString()]);
 fs.writeFileSync(path.join(log,'result.json'),JSON.stringify(out,null,2));
};
page.setDefaultTimeout(6000);
page.on('pageerror',e=>out.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')out.errors.push(m.text())});
await page.route(/^https?:/,r=>{out.errors.push(r.request().url().slice(0,50));return r.abort()});
await page.addInitScript(()=>{
 const sounds=window.auxSources=[];
 window.Audio=new Proxy(Audio,{construct(target,args){const a=new target(...args);sounds.push(a);return a}});
 window.state=()=>{
  const video=document.querySelector('video'),tag=document.querySelector('[data-track][aria-pressed=true]')?.dataset.track;
  const a=auxSources.filter(s=>!s.paused);
  return {cut:document.querySelector('[data-cut][aria-pressed=true]')?.dataset.cut,tag,
    t:video.currentTime,time:a[0]?.currentTime,src:a[0]?.src.split('/').pop(),
    count:a.length,stopped:video.paused,mute:video.muted,loaded:video.readyState,seek:video.seeking,len:video.duration,
    warning:document.querySelector('#warning').textContent,
    chapter:document.querySelector('#who').textContent,link:document.querySelector('#enter').hash};
 };
});
const state=()=>page.evaluate(()=>state());
async function hear(what,expected,at,span=2.75){
 await page.waitForFunction(({what,at})=>{
  const s=state();return s.tag===what&&!s.stopped&&s.loaded>=2&&!s.seek&&s.t>=at+.13&&
   (what==='full'?s.count===0&&!s.mute:s.count===1&&s.mute&&Math.abs(s.t-s.time)<.063);
 },{what,at});
 const s=await state();out.checks.push(s);
 assert.equal(s.src,expected);assert(!s.warning);assert(s.t<at+span);
 assert(Math.abs(s.len-70)<.01);
}
try{
 note('opening '+process.pid);
 await page.goto(url);
 await page.waitForFunction(()=>document.querySelector('video').readyState>=1);
 for(const [width,height]of [[1440,990],[1280,820],[1024,760],[768,1000],[844,390],[390,844],[360,760],[320,568]]){
  await page.setViewportSize({width,height});
  const d=await page.evaluate(()=>{
   const broken=[...document.images].filter(i=>!i.complete||!i.naturalWidth);
   const bad=[...document.querySelectorAll('button,a,.watch h2')].filter(e=>e.offsetWidth&&(e.scrollWidth-e.clientWidth>1||e.getBoundingClientRect().right>innerWidth+1)).map(e=>e.textContent);
   return {broken:broken.length,width:innerWidth,scroll:document.documentElement.scrollWidth,bad};
  });
  out.layouts.push(d);
  if([1440,1280,390,320].includes(width)){
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   await capture('cover-'+width);
  }
  if(width===390||width===320){
   await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
   await page.waitForFunction(()=>scrollY>0&&document.querySelector('footer').getBoundingClientRect().bottom<=innerHeight+1);
   const read=await page.evaluate(()=>({title:document.querySelectorAll('header').length,first:document.querySelector('header').getBoundingClientRect().bottom,footer:document.querySelector('footer').getBoundingClientRect().bottom,inner:innerHeight}));
   assert.equal(read.title,1);assert(read.first<0);assert(read.footer>0);d.bottom=read;
   await page.screenshot({path:path.join(log,'foot-'+width+'.png')});
   await page.evaluate(()=>scrollTo(0,0));
  }
  assert(d.scroll<=width);assert(!d.broken&&!d.bad.length,JSON.stringify(d));
 }
 note('8 layouts');
 await page.setViewportSize({width:1310,height:850});
 await page.click('#start');await hear('full',undefined,0);
 const hasTurn=fs.existsSync(path.join(dest,'Office99-portraits.mp4'));
 if(hasTurn){
  assert.equal((await state()).cut,'turn');
  assert(await page.locator('.ears').isHidden());
  for(let i=0;i<10;i++){
   await page.click('[data-jump="'+i+'"]');await hear('full',undefined,7*i);
   const s=await state();assert.equal(s.cut,'turn');
   assert(s.link.startsWith([4,5,8,9].includes(i)?'#shape/':'#portrait/'));
   assert.equal(s.link,await page.locator('#compare').evaluate(el=>el.hash));
  }
  await capture('ten-turns');
  await page.click('[data-cut=solo]');await hear('full',undefined,63);
  assert(await page.locator('.ears').isVisible());
  note('10 chapters with body and portrait links');
 }
 for(const i of [1,2,3,4,5,6,7,8,9,0]){
  await page.click('[data-jump="'+i+'"]');await hear('full',undefined,7*i);
  assert.equal(await page.locator('[data-jump][aria-pressed=true]').getAttribute('data-jump'),String(i));
  assert((await state()).link.startsWith('#practice/'));
 }
 note('10 chapters');
 await page.click('[data-jump="6"]');
 await page.click('[data-track=fx]');await hear('fx','Office99-solo-fx.m4a',42);
 await page.click('[data-track=music]');await hear('music','Office99-theme.mp3',42);
 await page.click('[data-cut=pair]');await hear('music','Office99-theme.mp3',42);
 await page.click('[data-track=fx]');await hear('fx','Office99-pair-fx.m4a',42);
 await page.click('#replay');await hear('fx','Office99-pair-fx.m4a',42);
 await page.evaluate(()=>document.querySelector('video').currentTime=50.7);
 await hear('fx','Office99-pair-fx.m4a',50.7);
 await capture('listen');
 await page.evaluate(()=>document.querySelector('video').pause());
 await page.waitForFunction(()=>state().count===0&&state().stopped);
 assert.equal((await state()).link,'#heroes/barista/pair');
 await page.click('[data-jump="9"]');await hear('fx','Office99-pair-fx.m4a',56);
 await page.click('[data-track=full]');await hear('full',undefined,56);
 await page.click('[data-cut=solo]');await hear('full',undefined,63);
 note('solo and paired stems · pause · replay · seek');
 await page.click('#enter');
 await page.waitForFunction(()=>{const t=window.O99_ROOM?.training();return t?.open&&!t.loading&&t.game?.id==='custodian'});
 await page.goto(url+'#pair/barista');await page.waitForFunction(()=>state().t>=42&&state().loaded>=2&&!state().seek);
 await page.tap('[data-track=fx]');await hear('fx','Office99-pair-fx.m4a',42);
 await page.click('#enter');
 await page.waitForFunction(()=>{const s=window.O99_ROOM?.inspect();return s?.loaded&&s.pair&&s.id==='barista'});
 if(fs.existsSync(path.join(dest,'Office99-compare.html'))){
  if(hasTurn){
   await page.goto(url+'#turn/courier');
   await page.waitForFunction(()=>state().t>=28&&state().loaded>=2&&!state().seek);
   await page.click('#enter');
   await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().ready);
   assert.equal(await page.evaluate(()=>O99_COMPARE_STATE().lens),'shape');
   assert.equal(await page.evaluate(()=>O99_COMPARE_STATE().hero),'courier');
   await capture('shape-courier');
  }
  await page.goto(url+'#solo/lecturer');
  await page.waitForFunction(()=>document.getElementById('compare').hash==='#portrait/lecturer');
  await page.click('#compare');
  await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().ready);
  assert.equal(await page.evaluate(()=>O99_COMPARE_STATE().hero),'lecturer');
  await page.click('[data-tab=build]');await page.click('#half');
  await page.click('#playLink');
  await page.waitForFunction(()=>{const s=window.O99_ROOM?.training();return s?.open&&!s.loading&&s.game?.id==='lecturer'});
  note('chapter to volume and practice');
 }
 if(hasTurn){
  await page.goto(url+'#turn/stapler');await page.waitForFunction(()=>state().t>=14&&state().loaded>=2&&!state().seek);
  await page.click('[data-cut=pair]');await page.click('[data-track=fx]');await hear('fx','Office99-pair-fx.m4a',14);
  await page.click('[data-cut=turn]');await hear('full',undefined,14);
  assert.equal((await state()).link,'#portrait/stapler');
  assert.equal(await page.locator('.studies a').count(),6);
  for(const k of ['bodies','lineup','silhouette','grain','faces','features']){
   const selector='.studies a[href="Office99-'+k+'.png"]';
   const thumb=await page.locator(selector+' img').evaluate(im=>im.naturalWidth);
   assert.equal(thumb,560);
   await page.click(selector);await page.waitForFunction(()=>document.images.length===1&&document.images[0].naturalWidth>2200);
   await page.goto(url);
  }
  if(fs.existsSync(path.join(dest,'Office99-court.png'))){
    await page.tap('#roof');await page.waitForFunction(()=>document.images.length===1&&document.images[0].naturalWidth===1640);
    note('training camera');
  }
  note('6 full-resolution studies and sound reset');
 }
 if(fs.existsSync(path.join(dest,'Office99-vertical.mp4'))){
  await page.goto(url);
  await page.locator('#portrait').tap();
  await page.waitForFunction(()=>{
    const v=document.querySelector('video');
    return v&&v.readyState>=2&&v.videoWidth===1080&&v.videoHeight===1920;
  });
  await page.evaluate(async()=>{
   const v=document.querySelector('video');
   v.muted=true;v.currentTime=22.29;await v.play();
  });
  await page.waitForFunction(()=>document.querySelector('video').currentTime>=22.48);
  out.vertical=await page.evaluate(()=>{
   const v=document.querySelector('video');v.pause();
   return [v.videoWidth,v.videoHeight,v.duration,v.currentTime];
  });
  assert.equal(out.vertical[2],35);await capture('portrait');note('portrait from footer');
 }
 assert.deepEqual(out.errors,[]);note('DONE');
}catch(e){
 console.error(e);out.error=e.message;out.last=await state().catch(()=>null);
 await capture('first-error').catch(()=>{});note('failed');process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
