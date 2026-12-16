// Check both real renders, the occupied volume, sound switching, pointer
// release and phone layout. One local tab and one process at a time.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import '../../docs/lineup/heroes.js';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const stats=JSON.parse(fs.readFileSync('docs/lineup/geometry.json'));
const d=path.resolve(process.env.LINEUP_DELIVERY),out=path.resolve(process.env.LINEUP_OUTPUT,process.env.LINEUP_RUN||'compare');
const url=pathToFileURL(path.join(d,'Office99-compare.html')).href;
fs.mkdirSync(out,{recursive:true});
const ids=O99_ROSTER.roles.flatMap(r=>r.pair);
const chrome=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await chrome.newPage({viewport:{width:1440,height:990},hasTouch:true});
const outFile=n=>path.join(out,n);
const report={pid:process.pid,version:chrome.version(),events:[],errors:[],console:[],volume:[],model:[],film:[],preview:[],screens:[],external:[]};
page.on('pageerror',e=>report.errors.push(e.stack||e.message));
page.on('console',m=>{if(['warning','error'].includes(m.type()))report.console.push(m.text());if(m.type()==='error')report.errors.push(m.text())});
page.on('request',r=>{if(/^https?:/.test(r.url()))report.external.push(r.url())});
const record=message=>{
 const now=new Date();
 console.log(now,message,report.errors.length,report.errors.at(-1)?.slice(0,200)||'');
 report.events.push({now,message});fs.writeFileSync(outFile('report.json'),JSON.stringify(report,null,2));
};
const shot=async(name,fullPage=true)=>{
 await page.screenshot({type:'jpeg',quality:95,animations:'disabled',path:outFile(name+'.jpg'),fullPage});report.screens.push(name);
};
const state=()=>page.evaluate(()=>window.O99_COMPARE_STATE?.());
const ready=async()=>{
 await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().ready||window.O99_COMPARE_STATE?.().fallback,null,{timeout:9500});
 const s=await state();assert.deepEqual(report.errors,[]);assert(s.ready);
 const sides=await page.evaluate(()=>[...document.querySelectorAll('#view .pane')].map(p=>[p.querySelectorAll('canvas').length,p.querySelectorAll('.tag').length]));
 assert.deepEqual(sides,[[1,1],[1,1]]);
 return s;
};
const click=async s=>{await page.locator(s).first().click({timeout:2400});return ready()};
const select=key=>click('[data-hero="'+key+'"]');
const tab=key=>click('[data-tab="'+key+'"]');
const slider=(id,v)=>page.locator('#'+id).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},v);
const hash=buf=>createHash('sha256').update(buf).digest('hex').slice(0,12);
const canvasShot=async()=>hash(await page.locator('#bench').screenshot({type:'png',timeout:2600}));
async function layouts(){
 for(const [width,height]of [[1381,920],[1280,800],[1191,760],[1100,820],[900,750],[768,1024],[711,860],[844,390],[600,790],[390,844],[360,740],[320,568]]){
  await page.setViewportSize({width,height});
  for(const t of ['model','build','film','field']){
   const s=await tab(t);
   assert.equal(s.mode,t);
   const check=await page.evaluate(()=>{
    const margin=[...document.querySelectorAll('button,a,canvas,img,label,output')].filter(el=>{
     const b=el.getBoundingClientRect();return b.width>0&&(b.left< -1||b.right>innerWidth+1);
    }).map(e=>e.outerHTML.slice(0,76));
    const crop=[...document.querySelectorAll('button')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(e=>e.textContent);
    return {width:innerWidth,scroll:document.documentElement.scrollWidth,margin,crop};
   });
   assert(check.scroll<=width+1,JSON.stringify(check));assert.deepEqual(check.margin,[]);assert.deepEqual(check.crop,[]);
   if(t==='model'){
    await select('lecturer');
    for(const k of ['bones','grid','shape','portrait']){
     const z=await click('[data-lens="'+k+'"]');assert(z.details.every(d=>d.triangles>0));
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     if(width===390||width===1280)await shot(k+'-'+width);
    }
   }
   if(width===390||width===1280||width===320&&t==='model'){
    if(t==='build')await click('#half');
    if(t==='field')await click('[data-phase=aim]');
    if(t==='film')await slider('scrub',4020);
    await shot(t+'-'+width);
    if(t==='build')await click('#reset');
   }
  }
  record('fitted '+width);
 }
}
async function touchAndStill(){
 await page.setViewportSize({width:390,height:844});
 await tab('model');
 const cdp=await page.context().newCDPSession(page);
 const drag=async(ix)=>{
  const canvas=page.locator('#view canvas').nth(ix);await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox();assert(r?.width>100);
  const x=r.x+r.width*.23,y=r.y+r.height*.53;
  const dispatch=(type,dx=0)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y,id:4}]});
  const before=await state();
  await dispatch('touchStart');
  for(const dx of [15,30,50,72])await dispatch('touchMove',dx);
  await dispatch('touchEnd');
  await page.waitForFunction(s=>O99_COMPARE_STATE().spin>s+.30,before.spin,{timeout:2800});
  const next=await state();
  if(next.lens==='bones')assert.equal(next.details[0].turn,0);
  else assert.equal(next.details[0].turn,next.details[1].turn);
  assert.notEqual(next.details[1].turn,before.details[1].turn);
  return next.spin-before.spin;
 };
 report.swipes={};
 for(const lens of ['portrait','shape','grid','bones']){
  await click('[data-lens='+lens+']');
  await click('button[data-side=pair]');
  await click('[data-angle="-0.399"]');
  const delta=await drag(0);
  await click('button[data-side="1"]');
  assert(await page.locator('#view canvas').first().isHidden());
  const single=await drag(1);
  await shot('swipe-'+lens);
  await click('button[data-side=pair]');
  report.swipes[lens]={delta,single};
 }
 await cdp.detach();
 record('touch rotation in paired and single views');
 await page.addInitScript(()=>{
  const original=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...rest){
    return type==='webgl2'?null:original.call(this,type,...rest);
  };
 });
 await page.goto(url+'#grid/printer');
 // Switching only the fragment does not create a new document.
 await page.reload();
 await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().fallback);
 const read=async()=>{
  await page.waitForFunction(()=>document.querySelectorAll('#view img').length===2&&Array.from(document.querySelectorAll('#view img')).every(v=>v.complete&&v.naturalWidth>300));
  const info=await page.evaluate(()=>({
    labels:[...document.querySelectorAll('.pane .tag')].map(e=>e.textContent),
    same:document.querySelector('#view img').src===document.querySelectorAll('#view img')[1].src,
    bytes:[...document.querySelectorAll('#view img')].map(e=>e.src.length),
    width:document.documentElement.scrollWidth
  }));
  assert(info.width<=390);assert(!info.same,'still pair must differ');return info;
 };
 assert(await page.locator('[data-tab=build]').isDisabled());
 assert(await page.locator('#modelActions').isHidden());
 report.fallback=[];
 for(const id of ids){
  await page.click('[data-hero='+id+']');
  const face=!['guardian','custodian','courier','mechanic'].includes(id);
  for(const key of ['shape','ink','model','portrait',...(face?['clay','grid','bones']:[])]){
    await page.click('[data-lens='+key+']');
    const info=await read();
    assert.deepEqual(info.labels,key==='grid'?['本次 · 16 毫米','本次 · 8 毫米']:key==='bones'?['本次 · 正面','本次 · 斜面']:['上一版','本次']);
    if(id==='barista'||id==='guardian')await shot('poster-'+id+'-'+key);
    report.fallback.push({id,key,...info});
  }
  for(const key of ['film','field']){
   await page.click('[data-tab='+key+']');
   report.fallback.push({id,key,...await read()});
  }
  await page.click('[data-tab=model]');
 }
 assert.equal(report.fallback.length,78);
 record('78 static pairs without WebGL');
}
try{
 await page.goto(url);const first=await ready();
 assert.equal(first.hero,'lecturer');
 await shot('start');
 record('first pair');
 await tab('build');await shot('whole');
 await click('#half');await shot('half');
 await click('#reset');await tab('film');await slider('scrub',4120);assert.equal((await state()).seconds,4.12);await shot('motion');
 await tab('field');await click('[data-phase=aim]');await shot('aim');
 await click('[data-phase=release]');await shot('release');
 record('first views');
 if(process.argv.includes('--touch')){
   await touchAndStill();
 }else if(process.argv.includes('--layout')){
   await layouts();
 }else{
  await tab('model');
  report.lenses=[];
  for(const id of ids){
   await select(id);
   const human=!['guardian','custodian','mechanic','courier'].includes(id);
   const results={id};
   for(const key of ['shape','ink','portrait','clay',...(human?['grid','bones']:[])]){
     const z=await click('[data-lens="'+key+'"]');
     assert.equal(z.lens,key);assert(z.details.every(d=>d.id===id&&d.triangles>0));
     if(key==='bones'){
       assert.equal(z.details[0].turn,0);
       assert(z.details.every(d=>d.objects.join()==='Face'));
     }
     if(key==='grid'){
       const [a,b]=z.details;assert(a.hasFace&&b.hasFace);
       assert(a.triangles<b.triangles);
       assert.equal(a.turn,b.turn);
       assert.deepEqual(a.objects,b.objects);
     }
     if(key==='shape'||key==='ink')assert(z.details.every(d=>d.objects.length===10+(d.hasFace?1:0)));
     if(key==='portrait'&&!human)assert(z.details.every(d=>!d.hasFace));
     if(key!=='grid'){
       const low=await click('#tierOption [data-tier=light]');
       assert(low.details.every(d=>d.tier==='light'));
       await click('#tierOption [data-tier=studio]');
     }
     if(id==='printer'||id==='courier')await shot(key+'-'+id);
     results[key]=z.details;
   }
   if(!human)for(const k of ['bones','grid'])assert(await page.locator('[data-lens="'+k+'"]').isDisabled());
   report.lenses.push(results);
  }
  await click('[data-lens=model]');
  record('10 fittings and 6 two-pitch controls');
  for(const id of ids){
   const s=await select(id);assert.equal(s.hero,id);
   assert(s.stage.every(v=>v.id===id&&v.view==='close'&&v.tier==='studio'));
   await click('[data-angle="-0.967"]');await click('[data-angle="0.58"]');await click('[data-angle="2.61"]');await click('[data-angle="-0.399"]');
   const lite=await click('[data-tier=light]');assert(lite.stage.every(v=>v.id===id&&v.tier==='light'));
   report.model.push([s.stage,lite.stage]);await click('[data-tier=studio]');
  }
  await click('#rotate');await page.waitForFunction(()=>O99_COMPARE_STATE().spin>-.35);
  await click('#rotate');assert.equal((await state()).turning,false);
  await click('[data-angle="-0.399"]');
  record('20 paired closeups');
  await tab('build');
  for(const id of ids){
   await select(id);
   for(const tier of ['studio','light']){
    const s=await click('#desk [data-tier='+tier+']'),v=s.stage;
    assert(v.ready&&v.layers>55&&v.id===id&&v.tier===tier,JSON.stringify(s));
    const m=stats[tier].byId[id];
    assert.equal(v.parts,m.parts);assert.equal(v.count,m.cells);assert.equal(v.count,v.total);
    const before=await canvasShot();
    const counts=[];
    for(const x of [0,.18,.33,.49,.57,.67,.8,.94,1]){
     await slider('slice',Math.round(v.layers*x));
     const z=(await state()).stage;counts.push(z.count);
     if(x===.49&&tier==='studio')await page.locator('#bench').screenshot({type:'jpeg',quality:93,path:outFile('cut-'+id+'.jpg')});
    }
    assert.equal(counts[0],0);assert.equal(counts.at(-1),m.cells);
    assert(counts.every((n,i)=>!i||n>counts[i-1]),JSON.stringify({counts,id,tier}));
    const after=await canvasShot();
    assert.equal(after,before,'Full mesh did not return '+id);
    report.volume.push({id,tier,counts,hash:after,layers:v.layers,triangles:v.triangles,objects:v.objects});
   }
   record('sliced '+id);
  }
  await click('#desk [data-tier=studio]');await click('#grow');
  await page.waitForFunction(()=>O99_COMPARE_STATE().fraction>.1&&O99_COMPARE_STATE().fraction<.9);
  const mid=await click('#grow');assert(mid.fraction>0&&mid.fraction<1&&!mid.assembling);
  await click('#grow');await page.waitForFunction(()=>!O99_COMPARE_STATE().assembling&&O99_COMPARE_STATE().fraction===1);
  await slider('zoom',130);await click('#top');await click('#reset');
  const b=await page.locator('#bench').boundingBox(),x=b.x+35,y=b.y+51;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+140,y+45,{steps:6});await page.mouse.up();
  const pose=(await state()).stage;assert(Math.abs(pose.angle)>.1&&pose.tilt>.32);
  record('rotation and animated assembly');
  await tab('film');
  for(const id of ids){
   await select(id);await slider('scrub',3400);
   const sought=await state();assert.equal(sought.seconds,3.4);assert(sought.stage.every(f=>f.seconds===3.4));
   await click('#play');
   await page.waitForFunction(()=>O99_COMPARE_STATE().seconds>3.54,null,{timeout:4000});
   const a=await state();assert.equal(a.audio.state,'running');assert(a.audio.active[0]>.98);assert(a.audio.frames.every(n=>Math.abs(n-60)<.08));
   assert(a.stage.every(f=>f.seconds===a.seconds&&f.id===id));
   await click('[data-ear="-1"]');
   await page.waitForFunction(()=>O99_COMPARE_STATE().audio.active[0]<.02,null,{timeout:1600});
   const b=await state();assert(b.seconds>a.seconds&&b.audio.active[0]<.02);
   await click('[data-ear="0"]');await page.waitForFunction(()=>O99_COMPARE_STATE().audio.active[0]>.98,null,{timeout:1600});
   const z=await click('#play');assert(!z.playing&&z.audio.active.length===0);
   report.film.push({id,seconds:[a.seconds,b.seconds,z.seconds],muted:b.audio.active,shared:a.audio.active});
  }
  record('10 synchronized takes and sound toggles');
  await slider('scrub',5220);await click('#play');
  await page.waitForFunction(()=>!O99_COMPARE_STATE().playing&&O99_COMPARE_STATE().seconds===5.6,null,{timeout:2800});
  await click('[data-ear="-1"]');await click('#replay');
  await page.waitForFunction(()=>O99_COMPARE_STATE().playing&&O99_COMPARE_STATE().seconds>.16,null,{timeout:2100});
  assert.equal((await state()).audio.active.length,0);
  await click('#play');
  await click('[data-ear="0"]');await page.waitForFunction(()=>O99_COMPARE_STATE().audio.active[0]>.97);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  const off=await state();assert(!off.playing&&!off.audio.active.length);
  record('natural end, replay, mute, blur');
  await tab('field');
  for(const id of ids){
   const s=await select(id);
   assert.equal(s.stage[1].held,null);assert.equal(s.phase,'rest');
   const r=await page.locator('#hold').boundingBox(),x=r.x+10,y=r.y+10;
   await page.mouse.move(x,y);await page.mouse.down();
   const h=await state();assert.equal(h.stage[1].held?.slot,3,JSON.stringify(h));assert.equal(h.phase,'aim');
   await page.mouse.up();
   const release=await state();assert.equal(release.stage[1].held,null);assert.equal(release.held,null);
   await page.waitForFunction(()=>O99_COMPARE_STATE().phase==='live',null,{timeout:4200});
   const landed=await state(),{effect,pair,tick}=landed.contact;
   assert.deepEqual(pair[0],pair[1]);
   assert.equal(pair[1].tick,tick);assert(pair[1].events.includes(effect),id+' missing '+effect);
   assert.equal(landed.stage[1].held,null);
   await shot('contact-'+id);
   const rewind=await click('[data-phase=release]');
   assert.deepEqual(rewind.contact.pair.map(v=>v.tick),[0,0]);
   const again=await click('[data-phase=live]');
   assert.deepEqual(again.contact,landed.contact);
   await click('#cancel');await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x-130,y);await page.mouse.up();
   const cancel=await state();assert.equal(cancel.phase,'rest');assert.equal(cancel.stage[1].held,null);
   report.preview.push({id,aim:h.stage[1].held,release:release.stage[1].held,cancel:cancel.stage[1].held,landed:landed.contact});
  }
  record('released or cancelled 10 paired throws');
  await select('lecturer');await layouts();
  await touchAndStill();
 }
 assert.deepEqual(report.errors,[]);assert.deepEqual(report.external,[]);
 record('done');
}catch(e){
 console.error(e,report.errors);process.exitCode=1;
 report.fatal=String(e);record('failed');await shot('failure').catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await chrome.close()}
