/** Chromium touch emulation and a controlled frame-load pattern. No game account. */
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser','package.json'))('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/nightshift-check/auto');
const metrics=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
const base=new URL(process.argv[2]);
assert(base.hostname==='127.0.0.1'&&base.port&&base.protocol==='http:');
const p=await (await fetch(new URL('candidate.json',base))).json();
const data={pck:p.sha256,started:new Date().toISOString(),checks:[],errors:[],emulated:true};
await mkdir(out,{recursive:true});await mkdir(metrics,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
let page;
const shot=async id=>page.screenshot({path:path.join(out,id+'.png')});
const write=async()=>writeFile(path.join(metrics,'adaptation.json'),JSON.stringify(data,null,2)+'\n');
const observe=async(id,tier)=>{
  await page.waitForFunction(()=>window.lastStudio?.time>=1.3&&window.office99Graphics?.state().verified);
  const a=await page.evaluate(()=>{
    const buttons=[...document.querySelectorAll('header button,header select,#play,.orbit button,#actors [aria-pressed="true"]')].filter(el=>el.getClientRects().length);
    if(lastStudio.view==='heroes'&&!buttons.includes(document.getElementById('closeup')))throw Error('Missing hero closeup');
    if(lastStudio.view==='arena'&&buttons.includes(document.getElementById('closeup')))throw Error('Unexpected closeup');
    const clipped=buttons.filter(b=>{const r=b.getBoundingClientRect();return r.left<-.1||r.right>innerWidth+.1||r.bottom>innerHeight+.1||r.top<-.1}).map(b=>b.textContent.slice(0,19));
    const at=el=>{const r=el.getBoundingClientRect();return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)};
    const blocked=buttons.filter(el=>!el.contains(at(el))).map(el=>el.id||el.textContent);
    const packs=performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.pck')).map(r=>[new URL(r.name).pathname,r.decodedBodySize]);
    return {device:[innerWidth,innerHeight,devicePixelRatio],clipped,blocked,packs,...office99Graphics.state(),engine:lastStudio,selected:document.querySelector('#quality').value};
  });
  console.log(id,a.device,a.active,a.preference,a.grid,a.engine.faces,a.packs,a.clipped,a.blocked);
  data.checks.push({id,...a});
  await shot(id);await write();
  assert.equal(a.grid,p.tiers[tier].head);
  assert.equal(a.engine.modelTier,tier);assert.equal(a.engine.gridMm,a.grid);
  assert.equal(a.active,tier);assert.equal(a.preference,a.selected);
  const {file,bytes}=p.catalog[tier].index;
  assert.deepEqual(a.packs,[['/'+file,bytes]]);
  assert.deepEqual(a.clipped,[]);assert.deepEqual(a.blocked,[]);
  assert.deepEqual(data.errors,[]);
  return a;
};
const go=async loc=>page.goto(new URL(loc,base).href);
const change=async tier=>{
  await Promise.all([page.waitForEvent('domcontentloaded'),page.selectOption('#quality',tier)]);
};
async function device(width,height,touch,cores,memory,ratio=1){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:ratio,isMobile:touch,hasTouch:touch});
  await context.addInitScript(({cores,memory})=>{
    Object.defineProperty(navigator,'hardwareConcurrency',{value:cores});
    Object.defineProperty(navigator,'deviceMemory',{value:memory});
  },{cores,memory});
  page=await context.newPage();
  page.setDefaultTimeout(20000);
  page.on('console',m=>{if(/SHADER ERROR|SCRIPT ERROR|^ERROR:|WebGL: INVALID|Unexpected Office99/.test(m.text())){
    data.errors.push(m.text().slice(0,230));console.log(data.errors.at(-1))
  }});
  page.on('pageerror',err=>{data.errors.push(err.message.slice(0,220));console.log(data.errors.at(-1))});
}
try{
  await device(390,844,true,4,4,2);
  await go('studio.html');
  const small=await observe('phone-auto','light');assert.equal(small.preference,'auto');
  await page.tap('#closeup');await page.waitForFunction(()=>lastStudio.closeup);
  await page.tap('button[data-move="run"]');await page.waitForFunction(()=>lastStudio.action==='run');
  // Starting a hero motion intentionally restores the full body. Re-enable
  // the close-up during the run before checking it survives a tier change.
  assert.equal(await page.evaluate(()=>lastStudio.closeup),false);
  await page.tap('#closeup');
  await page.waitForFunction(()=>lastStudio.closeup&&lastStudio.action==='run');
  await change('studio');
  const fine=await observe('phone-lock','studio');assert.equal(fine.preference,'studio');assert(fine.engine.closeup&&fine.engine.action==='run');
  await go('studio.html');
  const reload=await observe('phone-remember','studio');assert.equal(reload.preference,'studio');
  await change('auto');
  const back=await observe('phone-reset','light');assert.equal(back.preference,'auto');
  await page.setViewportSize({width:844,height:390});
  await page.tap('[data-scene="arena"]');
  await page.waitForFunction(()=>window.lastStudio.view==='arena');
  await observe('phone-landscape','light');
  await page.context().close();
  await device(820,1050,true,8,8,1.5);
  await go('studio.html?view=camp');
  await observe('tablet-auto','balanced');
  await page.context().close();
  await device(1440,900,false,12,8);
  await go('studio.html?view=arena');
  const a=await observe('desk-auto','studio');assert.equal(a.preference,'auto');
  // Hold the presentation thread for a bounded number of actual frames.
  // No private clock edits and no fake engine statistics. Excluded from FPS tests.
  const stress=page.evaluate(async()=>{
    const from=performance.now();
    let count=0;
    while(performance.now()-from<12200){
      await new Promise(resolve=>requestAnimationFrame(resolve));
      const then=performance.now();
      while(performance.now()-then<53){} count++;
    }
    return count;
  });
  await page.waitForFunction(()=>lastStudio.relief===2,null,{timeout:17800});
  data.stressFrames=await stress;
  const reduced=await observe('desk-pressure','studio');
  assert.equal(reduced.next,'balanced');assert(reduced.engine.renderScale<.8);assert.equal(reduced.engine.msaa,0);
  assert.equal(reduced.engine.zones,4);assert.equal(reduced.engine.flights,6);
  await page.waitForFunction(()=>lastStudio.relief===0,null,{timeout:39000});
  const restored=await observe('desk-restored','studio');
  assert.equal(restored.engine.msaa,1);assert.equal(restored.engine.renderScale,1);
  assert.equal(restored.next,'balanced');assert(restored.changes>=4);
  await go('studio.html?view=arena');
  const switched=await observe('desk-next-entry','balanced');assert.equal(switched.preference,'auto');
  await go('./');await page.waitForSelector('#night-profile');
  assert.equal(await page.locator('#night-profile').inputValue(),'auto');
  assert.equal(await page.locator('#night-profile').getAttribute('data-next'),'studio');
  await page.selectOption('#night-profile','light');
  await page.click('.studio-link');
  assert.equal((await observe('from-lobby','light')).preference,'light');
  data.passed=true;data.finished=new Date().toISOString();
  await write();console.log('ADAPTATION_OK',data.checks.length,data.stressFrames);
}catch(err){
  await shot('diagnostic').catch(()=>{});await write();console.error(err);
  if(process.env.ART_PRESERVE==='1'){console.log('Evidence preserved. Send SIGUSR2 to release.');await new Promise(r=>process.once('SIGUSR2',r))}
  throw err;
}finally{await browser.close()}
