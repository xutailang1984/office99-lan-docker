// Browser acceptance. Only local URLs, a single browser and a single tab at a time.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/decisions.js';
import '../../docs/lineup/pace.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/sources.js';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const dir=path.resolve(import.meta.dirname,'../../docs/lineup');
const base=path.resolve(process.env.LINEUP_OUTPUT),dest=path.resolve(process.env.LINEUP_DELIVERY||path.join(base,'../deliverables'));
const solo=process.argv.includes('--single'),tag=process.env.LINEUP_RUN||(solo?'single':'site');
const save=path.join(base,tag);fs.mkdirSync(save,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const file=pathToFileURL(solo?path.join(dest,'Office99.html'):path.join(dir,'index.html')).href;
const {roles,heroes:H}=O99_ROSTER,ids=Object.keys(H);
const browserVersion=browser.version(),errors=[],warnings=[],requests=[];
const report={pid:process.pid,browserVersion,arch:process.arch,os:process.platform,solo,started:new Date().toISOString(),captures:{},roles:{},abilities:0,combos:0,interactions:0,routes:0,stills:0,layout:[],external:[],errors,warnings};
let page,stage;
const note=(phase)=>{
 stage=phase;report.phase=phase;report.now=new Date().toISOString();
 fs.writeFileSync(path.join(save,'result.json'),JSON.stringify(report,null,2)+'\n');console.log(report.now,phase);
};
const event=(e,label)=>{errors.push(label+': '+e);console.log(label,String(e).slice(0,150))};
async function tab(width=1440,fallback=false,weak=false){
 if(page)await page.context().close();
 page=await browser.newPage({viewport:{width,height:width<=420?852:950},reducedMotion:weak?'no-preference':'reduce',hasTouch:width<700,deviceScaleFactor:1});
 page.setDefaultTimeout(6500);
 page.on('pageerror',e=>event(e,'page'));
 page.on('console',m=>{if(m.type()==='error')event(m.text(),'console');if(m.type()==='warning')warnings.push(m.text().slice(0,128))});
 page.on('request',r=>{if(!r.url().startsWith('data:'))requests.push(r.url())});
 page.on('requestfailed',r=>event(r.url().slice(0,135),'request'));
 await page.route(/^https?:/,route=>{event(route.request().url(),'network');return route.abort()});
 await page.addInitScript(({fallback,weak})=>{
   if(fallback)Object.defineProperty(window,'DecompressionStream',{value:undefined,configurable:true});
   Object.defineProperty(navigator,'hardwareConcurrency',{value:weak?4:8,configurable:true});
   Object.defineProperty(navigator,'deviceMemory',{value:weak?4:8,configurable:true});
 },{fallback,weak});
 await page.goto(file);
 await wait();
}
const assertClean=()=>assert.deepEqual(errors,[]);
const read=()=>page.evaluate(()=>O99_ROOM.inspect());
async function wait(id){
 await page.waitForFunction(who=>{
   if(!window.O99_ROOM)return false;
   const r=O99_ROOM.inspect();
   return r.page==='heroes'&&r.loaded&&(!who||r.id===who)&&(!r.available||r.main?.ready&&r.main.id===r.id&&r.main.bad===r.bad&&(!r.pair||r.peer?.ready&&r.peer.bad===r.bad));
 },id);assertClean();
}
const snap=async (name,locator=null)=>{
 const data=locator?await page.locator(locator).screenshot():await page.screenshot();
 fs.writeFileSync(path.join(save,name+'.png'),data);
 report.captures[name]=createHash('sha256').update(data).digest('hex');return report.captures[name];
};
const btn=(k,v)=>`[data-${k}="${v}"]`;
const click=s=>page.locator(s).first().click();
const on=(key,val)=>click(btn(key,val));
const setRange=(selector,value)=>page.locator(selector).evaluate((node,v)=>{node.value=String(v);node.dispatchEvent(new Event('input',{bubbles:true}))},value);
const seek=t=>setRange('#timeline',Math.round(t*100));
const evaluate=func=>page.evaluate(func);
async function navigate(p){
 await click('nav '+btn('page',p));
 await page.waitForFunction(k=>O99_ROOM.inspect().page===k,p);
 if(p==='heroes')await wait();
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 assert.equal(await evaluate(()=>window.scrollY),0,p+' masthead');
}
async function size(width){
 await page.setViewportSize({width,height:width<=420?852:950});
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const inspected=await page.evaluate(()=>{
  const bad=[...document.querySelectorAll('section:not([hidden]) button,.screen:not([hidden]),.map-img,nav a,input:not([hidden]),.outcomes>div,select')].filter(b=>{
   const r=b.getBoundingClientRect();return r.width&&r.height&&(r.left< -1||r.right>innerWidth+1);
  });
  return {page:O99_ROOM.inspect().page,width:innerWidth,scroll:document.documentElement.scrollWidth,clipped:bad.map(n=>n.outerHTML.slice(0,90)),y:scrollY};
 });
 report.layout.push(inspected);
 if(inspected.scroll>width+1||inspected.clipped.length)await snap('size-'+width+'-'+inspected.page);
}
try{
 note('load '+process.pid);
 await tab();
 assert((await read()).available);assert(!(await read()).low);
 for(const r of roles){
  note('abilities '+r.id);
  await on('lane',r.id);await wait(r.pair[0]);
  for(const id of r.pair){
   await click('#switcher '+btn('hero',id));await wait(id);
   if((await read()).bad){await on('outcome','good');await wait(id)}
   assert.equal((await page.locator('.identity h1').textContent()),H[id].name);
   assert.equal(await page.locator('#every details').count(),4);
   for(const [k,s] of H[id].skills.entries()){
    await on('skill',k);
    const state=await read();
    assert.equal(state.selected,k);assert.equal(state.main.id,id);
    const path=await page.locator('.tabs '+btn('skill',k)+' svg path').evaluate(node=>node.getTotalLength());assert(path>4);
    if(k===2&&id==='broadcaster')await snap('skill-card','#readout');
    assert((await page.locator('.move-title').textContent()).includes(s.name));
    assert((await page.locator('.move').textContent()).includes(s.rule));
    const where=await page.evaluate(([id,k])=>O99.cuts[id][0][k],[id,k]);
    assert(state.main.seconds>=where-1e-3&&state.main.seconds-where<.8,id+' beat '+k);
    await seek(where);
    assert((await read()).main.paused);
    report.abilities++;
   }
   await on('skill',-1);
   for(const bad of [false,true]){
    if((await read()).bad!==bad){await on('outcome',bad?'bad':'good');await wait(id)}
    await seek(await page.evaluate(([id,bad])=>O99.cuts[id][bad?3:2],[id,bad]));
    const hash=await snap(id+(bad?'-counter':'-combo'),'#screens');
    const state=await read();
    assert.equal(state.main.bad,bad);
    if(bad)assert.notEqual(hash,report.captures[id+'-combo']);
    assert(state.main.triangles>15000);
    await seek(5.35);
    assert((await page.locator('#now').textContent()).includes(H[id].result[+bad]));
   }
   const q=O99_TRIALS.trials[id];
   const a=q.inputs[0],v=a.max,option=q.inputs[1].options.length-1;
   await setRange('#trial0',v);await click('[data-test="1"]'+btn('pick',option));
   const x=q.solve(v,option);
   assert.equal(await page.locator('#score b').first().textContent(),x.n);
   assert((await page.locator('#score').textContent()).includes(x.title));
   await click('[data-zero]');assert.equal(await page.locator('#trial0').inputValue(),String(a.value));
   report.interactions++;assertClean();
  }
  for(const k of [0,1])for(const n of [4,8,12,15]){
   await on('level',n);await on('buy',k);
   assert.equal(await page.locator('#numbers '+btn('level',n)).getAttribute('aria-pressed'),'true');
   assert.equal(await page.locator('#numbers '+btn('buy',k)).getAttribute('aria-pressed'),'true');
   assert(!/undefined|NaN/.test(await page.locator('#numbers').innerText()));
  }
  await click('#switcher [data-pair]');await wait(r.pair[1]);
  await seek(3.78);
  const high=await read();assert(high.pair);assert.equal(high.peer.id,r.pair[0]);assert.equal(high.main.seconds,high.peer.seconds);
  await click('#light');await wait();
  const low=await read();assert.equal(low.main.tier,'light');assert.equal(low.peer.tier,'light');
  assert(low.main.triangles<high.main.triangles);assert(low.peer.triangles<high.peer.triangles);
  assert.equal(low.main.seconds,high.main.seconds);assert.equal(low.peer.seconds,high.main.seconds);
  await on('mode','top');assert.equal((await read()).peer.view,'top');
  await on('mode','close');assert.equal((await read()).main.view,'close');
  await click('#mono');assert((await read()).mono);await click('#mono');
  await on('mode','play');await click('#light');await wait();
  await on('outcome','good');await wait();await seek(4.17);
  if(r.id==='mid'||r.id==='clash')await snap('pair-'+r.id,'#sheet');
  await click('#switcher [data-pair]');await wait();
  report.roles[r.id]={high:[high.main,high.peer],low:[low.main,low.peer]};
 }
 note('motion and foley');
 await on('mode','close');
 const before=await snap('before-rotate','#stage');
 const box=await page.locator('#stage').boundingBox();
 await page.mouse.move(box.x+box.width*.32,box.y+box.height*.5);await page.mouse.down();
 await page.mouse.move(box.x+box.width*.63,box.y+box.height*.5,{steps:6});await page.mouse.up();
 assert.notEqual(before,await snap('after-rotate','#stage'));
 await click('#slow');assert((await read()).slow);
 await click('#sound');await page.waitForFunction(()=>!O99_ROOM.inspect().main.paused);
 await click('#replay');await page.waitForFunction(()=>O99_ROOM.inspect().main.seconds>.55);
 await click('#play');assert((await read()).main.paused);
 await click('#sound');await click('#slow');
 await click('#music');await page.waitForFunction(()=>O99_ROOM.inspect().audio.running);
 await click('#music');
 await page.waitForFunction(()=>O99_ROOM.inspect().audio.fx>10);
 report.audio=await page.evaluate(async ()=>{
    const ctx=new OfflineAudioContext(2,1,48000);
    const track=await ctx.decodeAudioData(Uint8Array.from(atob(O99_SOUND.fx),c=>c.charCodeAt(0)).buffer);
    const names=new Set(),all=O99_SOUND.index;
    for(const id in O99_ROSTER.heroes)for(const bad of [false,true]){
     for(const [s,n]of O99_AUDIO.events(id,bad)){
      if(!all[n]||s>5.6)throw Error(n);
      names.add(n);
     }
     for(const v of O99_SOUND.cues[id])if(!all[v])throw Error(v);
    }
    for(const [n,[from,len]] of Object.entries(all)){
      const a=track.getChannelData(0).slice(from*48000,(from+len)*48000);
      if(!a.every(Number.isFinite)||!a.some(v=>Math.abs(v)>.035))throw Error(n);
    }
    return {samples:Object.keys(all).length,used:names.size,read:O99_ROOM.inspect().audio};
 });
 assert.equal(report.audio.samples,64);
 assert(report.audio.read.played>0&&!report.audio.read.music&&report.audio.read.score>=69.9&&!report.audio.read.err);
 await on('mode','play');
 note('draft');
 await navigate('draft');
 for(let m=0;m<32;m++){
  const team=Object.fromEntries(roles.map((r,i)=>[r.id,r.pair[m>>i&1]]));
  const result=await page.evaluate(({team,m})=>{
   for(const [k,v] of Object.entries(team))document.querySelector('[data-slot="'+k+'"][data-value="'+v+'"]').click();
   const entries=O99_DESIGN.plan(team);
   const tasks=[];
   for(let i=0;i<4;i++){
    document.querySelector('[data-phase="'+i+'"]').click();
    tasks.push([...document.querySelectorAll('.assignment p')].map(n=>n.textContent).join('|')===Object.values(team).map(id=>O99_DESIGN.beats[id][i]).join('|'));
   }
   return tasks.every(Boolean)&&document.querySelectorAll('.duet').length===3&&entries.every(p=>document.querySelector('.duo-list').textContent.includes(p.lines[0]));
  },{team,m});
  assert(result,'draft '+m);report.combos++;
 }
 await click('[data-reset]');await click('[data-flip]');await on('phase',1);
 assert.equal(await page.locator('.pick [aria-pressed=true]').count(),5);
 const widths=[320,360,390,430,768,941,1024,1440];
 for(const width of widths)await size(width);
 await snap('draft');
 note('pace, travel map and references');
 await navigate('pace');await on('miss',1);await on('road',1);
 assert((await page.locator('#pace').innerText()).includes('02:49'));await on('road',2);
 assert((await page.locator('#pace').innerText()).includes('01:45'));
 await on('miss',0);await on('road',0);
 const routes=await page.evaluate(()=>{
  const options=(attr,v)=>document.querySelector('[data-map="'+attr+'"][data-opt="'+v+'"]').click();
  let n=0;
  const select=id=>{const t=document.querySelector('#traveller');t.value=id;t.dispatchEvent(new Event('change',{bubbles:true}))};
  for(const r of O99_ROSTER.roles){
   for(const id of r.pair)for(const side of (r.id==='jungle'?[0,1]:[0])){
    select(id);if(r.id==='jungle')options('side',side);
    for(const pit of ['archive','crab'])for(const shoe of [0,1])for(const at of [202,220,235]){
     options('pit',pit);options('shoes',shoe);options('when',at);
     const origin=r.id==='jungle'?(side?'camp-0-f':'camp-0-c'):r.id==='roam'?'farm':r.id;
     const d=O99_PACE.chart.paths[origin][pit].d;
     const secs=Math.ceil(30*d/(O99_ROSTER.heroes[id].stats[2]+shoe))/30;
     const el=document.querySelector('#arrival');
     if(el.classList.contains('tardy')!==(secs+at>240)||!el.textContent.includes(secs.toFixed(1)))throw Error('map '+id);
     n++;
    }
   }
  }
  select('guardian');options('pit','crab');options('shoes',0);options('when',202);
  return n;
 });
 report.routes=routes;assert.equal(routes,144);
 await snap('route-desktop','#atlas');
 for(const width of widths){
   await size(width);
   if(width===390){await snap('route-mobile','#atlas');await snap('mobile-table','.level-matrix')}
 }
 await navigate('research');
 const external=await page.locator('#research a[target="_blank"]').evaluateAll(a=>a.map(n=>n.href));
 const ledger=O99_RESEARCH.reading.flatMap(r=>r[1]).length;
 assert.equal(await page.locator("#research .bykey article").count(),40);
 assert.equal(external.length,ledger+50+Object.values(H).reduce((n,h)=>n+h.ref.length,0));
 report.external=[...new Set(external)];
 for(const width of widths)await size(width);
 await navigate('heroes');
 await on('lane','mid');await wait('printer');
 for(const width of widths){
  await size(width);if(width===390||width===1440)await snap('main-'+width);
 }
 await click('#switcher [data-pair]');await wait();
 for(const width of widths){
  await size(width);if(width===390||width===1440)await snap('compare-'+width);
 }
 note('stress switch and fallback');
 await evaluate(()=>{
   const id=x=>document.querySelector(x).click();
   for(let i=0;i<3;i++){id('[data-lane="mid"]');id('[data-lane="jungle"]');id('#light');id('[data-outcome="bad"]');id('[data-outcome="good"]')}
   id('[data-lane="clash"]');id('#switcher [data-hero="guardian"]');
 });
 await wait('guardian');const final=await read();assert(final.low&&final.main.tier==='light'&&!final.bad&&!final.pair);assertClean();
 await evaluate(()=>document.querySelector('#stage').dispatchEvent(new Event('webglcontextlost',{cancelable:true})));
 await wait();assert(!(await read()).available);
 await tab(390,true);assert(!(await read()).available);
 for(const r of roles){
  await on('lane',r.id);await wait();
  for(const id of r.pair){
   await click('#switcher '+btn('hero',id));await wait(id);
   for(const b of ['good','bad']){
    await on('outcome',b);
    await page.waitForFunction(()=>document.querySelector('#screenA img').naturalWidth===960);
    const [src,alt]=await evaluate(()=>{const p=document.querySelector('#screenA img');return [p.src,p.alt]});
    assert(src.startsWith('data:image/webp;base64,'));assert(alt.includes(H[id].name));report.stills++;
   }
  }
 }
 await click('#switcher [data-pair]');await wait();
 assert(await page.locator('#screenB img').isVisible());await snap('static-mobile');
 assertClean();
 note('low device hint and autoplay');
 await tab(390,false,true);
 await page.waitForFunction(()=>O99_ROOM.inspect().main.seconds>.23);
 report.auto=await read();
 assert(report.auto.low&&report.auto.main.tier==='light'&&!report.auto.main.paused);
 await click('#light');
 await page.waitForFunction(()=>O99_ROOM.inspect().main.tier==='studio');
 await click('#play');
 report.offline=[...new Set(requests.map(v=>new URL(v).protocol))];assert.deepEqual(report.offline,['file:']);
 report.fetches=[...new Set(requests)].length;
 if(solo){
   note('offline documents');
   for(const href of ['SPEC.md','RULES.md','SOUND.md','RESEARCH.md','README.md','assets/THREE-LICENSE.txt']){
    await click('footer a[href="'+href+'"]');
    assert(await page.locator('#reading').isVisible());
    assert((await page.locator('#reading article').innerText()).length>800);
    assert(await evaluate(()=>document.querySelector('#reading').scrollWidth<=document.querySelector('#reading').clientWidth+2));
    if(href==='SPEC.md')await snap('doc-mobile');
    await click('#reading header button');
   }
   await click('footer a[href="RESEARCH.md"]');await page.locator('#reading [data-paper="kpl.json"]').first().click();
   assert((await page.locator('#reading article').innerText()).includes('1135'));await click('#reading header button');
   await click('footer a[href="README.md"]');await page.locator('#reading a[href="#heroes/barista/pair"]').click();await wait('barista');
   assert((await read()).pair);
   assert.equal(await page.locator('#reading').isVisible(),false);
 }
 if(solo)assert.equal(report.fetches,1);
 assertClean();
 assert.deepEqual(report.layout.filter(x=>x.scroll>x.width+1||x.clipped.length),[]);
 if(solo){
  await page.setViewportSize({width:1130,height:920});
  await page.goto(pathToFileURL(path.join(dest,'Office99-icons.svg')).href);
  assert.equal(await page.locator('svg path').count(),40);
  await snap('icon-sheet');
 }
 note('passed');
}catch(e){
 console.error(stage,e);process.exitCode=1;report.failure=String(e).slice(0,700);
 if(page){
  await page.screenshot({path:path.join(save,'failure.png')}).catch(()=>{});
  report.state=await read().catch(()=>null);
 }
 note('blocked at '+stage);
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
