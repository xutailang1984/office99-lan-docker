/** Exercise the isolated gallery. No account creation or gameplay connection. */
import {createRequire} from 'node:module';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs/promises';
import {strict as assert} from 'node:assert';
const repo=path.resolve(import.meta.dirname,'../..');
const browserHome=process.env.OFFICE99_SMOKE_BROWSER_DIR||path.join(repo,'.runtime/browser');
const {chromium}=createRequire(path.resolve(browserHome,'package.json'))('playwright');
const channel=process.env.ART_CHANNEL||'preview';
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||path.join(repo,'.runtime/nightshift-check'));
const metric=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
const full=process.argv.includes('--benchmark');
const origin=new URL(process.argv[2]||'http://127.0.0.1:18992/');
assert(origin.protocol==='http:' && origin.hostname==='127.0.0.1' && origin.port && !origin.username && !origin.password);
const standalone=process.argv.includes('--offline');
const target=standalone?pathToFileURL(process.env.OFFICE99_OFFLINE||path.join(repo,'.runtime/Office99 离线展示厅.html')).href:origin.origin+'/studio.html';
const version=standalone?JSON.parse(await fs.readFile(path.join(process.env.WATCH_ROOT||path.join(repo,'release'),'web/candidate.json'),'utf8')):await (await fetch(origin.origin+'/candidate.json')).json();
assert(version.profiles.includes('studio') && version.sha256.length===64);
await fs.mkdir(out,{recursive:true});
await fs.mkdir(metric,{recursive:true});
const viewport={width:1440,height:900};
const errors=[],report={pck:version.sha256, checks:[], mode:channel};
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport});
page.on('websocket',ws=>errors.push('Unexpected WebSocket in offline preview'));
page.on('pageerror',e=>errors.push(e.message.slice(0,500)));
if(standalone){
  report.externalRequests=[];
  await page.context().setOffline(true);
  page.on('request',r=>{
    if(!/^(data|blob|file):/.test(r.url())){
      report.externalRequests.push(r.url().slice(0,150));
      errors.push('Unexpected request from standalone');
    }
  });
}
let enteringLobby=false;
page.on('response',r=>{
  if(r.status()<400)return;
  if(enteringLobby&&r.url()===origin.origin+'/api/platform/me'&&r.status()===401)return;
  errors.push(new URL(r.url()).pathname+' unexpectedly returned '+r.status());
});
page.on('console',m=>{if(/SHADER ERROR|SCRIPT ERROR|^ERROR:|WebGL: INVALID/.test(m.text())){errors.push(m.text().slice(0,500));if(errors.length<4)console.log('error',errors.at(-1))}});
page.setDefaultTimeout(18000);
const now=()=>page.evaluate(()=>window.lastStudio);
const check=async(name,target)=>{
  await page.waitForFunction(t=>Object.entries(t).every(([k,v])=>window.lastStudio?.[k]===v),target);
  const d=await now();
  assert.equal(errors.length,0,errors.slice(0,3).join(' '));
  if(d.view==='arena')assert.equal(d.msaa,d.loaded&&d.modelTier==='studio'?1:0);
  assert.equal(d.gridMm,version.tiers[d.modelTier].head);
  report.checks.push({name,d});
  console.log(name,JSON.stringify(d));
};
const shot=async name=>page.screenshot({path:path.join(out,name+'.png')});
const tab=async view=>page.click('nav [data-scene="'+view+'"]');
async function impact(label,view,rank){
  await page.click(view==='staff'?'[data-move=repair]':'[data-move=hit]');
  const action=view==='staff'?'repair':'hit';
  await page.waitForFunction(action=>lastStudio?.action===action,action);
  const voices=await page.evaluate(()=>officeFoley.inspect().played);
  await page.click('#slow');
  await page.click('#foley');
  await page.waitForFunction(({view,rank})=>{
    const s=window.lastStudio;
    return s?.view===view&&s.rate===.5&&s.contact?.rank===rank&&Math.abs(s.contact.side)>.025;
  },{view,rank});
  const contact=await now();
  assert(contact.contact.rigid && contact.contact.rank===rank,label+' impact');
  await shot(label+'-contact');
  await page.waitForFunction(n=>officeFoley.inspect().played>n,voices);
  await page.click('#foley');
  await page.click('#slow');
  await page.waitForFunction(()=>lastStudio.rate===1&&!officeFoley.inspect().on);
  await page.waitForFunction(t=>{
    const s=window.lastStudio;
    return s?.time>t+1 && s.contact?.rank===0 && !s.contact.glint && s.contact.rigid;
  },contact.time);
  await check(label+' recovery',{view,action});
  assert.equal(await page.locator('#phase').textContent(),'完整');
  await page.click('[data-move=idle]');
  await check(label+' cancel',{view,action:'idle',effects:false});
}
async function sample(quality,slow=1){
  await page.waitForFunction(()=>window.lastStudio?.time>3.5&&window.lastStudio.fps>0);
  const profile=await page.evaluate(async({quality,length})=>{
    const canvas=document.querySelector('canvas');
    const gl=canvas.getContext('webgl2');
    const extension=gl.getExtension('WEBGL_debug_renderer_info');
    const times=[],samples=[];
    let last=performance.now(),start=last,stamp=0;
    while(last-start<length && times.length<3600){
      await new Promise(resolve=>requestAnimationFrame(resolve));
      const current=performance.now();times.push(current-last);last=current;
      const d=window.lastStudio;
      if(d.time!==stamp){stamp=d.time;samples.push(d)}
    }
    return {quality,times,engine:samples,graphics:extension?gl.getParameter(extension.UNMASKED_RENDERER_WEBGL):'',canvas:[gl.drawingBufferWidth,gl.drawingBufferHeight]};
  },{quality,length:Number(process.env.ART_TIME||12000)});
  profile.cpuThrottle=slow;
  profile.webPack=version.sha256;
  assert(profile.engine.length>3 && profile.engine.every(a=>a.cast===10 && a.minions===24 && a.zones===4 && a.flights===6 && Math.abs(a.renderScale-version.tiers[a.modelTier].scale)<.02 && a.modelTier===quality));
  await fs.writeFile(path.join(metric,channel+'-arena-'+quality+(slow===1?'':'-cpu'+slow)+'.json'),JSON.stringify(profile));
  console.log('Frame sample',quality,slow,profile.times.length,'frames',profile.engine.map(e=>e.fps).join('/'));
}
try {
  const first=new URL(target);
  first.searchParams.set("quality","studio");
  await page.goto(first.href);
  await check('Default hero',{loaded:true,lite:false,view:'heroes',selected:'lecturer',action:'idle'});
  await page.waitForFunction(()=>window.lastStudio.time>1.4);
  if(standalone){
    assert.equal(await page.evaluate(()=>window.office99Pack),version.sha256);
    assert.equal(await page.evaluate(()=>Array.from(document.images).filter(e=>!e.naturalWidth).length),0);
    assert.equal(await page.evaluate(()=>navigator.onLine),false);
  }
  await shot('studio');
  await page.click('#closeup');
  await check('Facial voxels',{selected:'lecturer',closeup:true});
  await shot('studio-close');
  await page.click('[data-actor="barista"]');
  await check('Retain close-up across characters',{selected:'barista',closeup:true});
  await page.click('[data-actor="lecturer"]');
  await page.click('#closeup');
  await check('Restore portrait camera',{selected:'lecturer',closeup:false});
  await page.mouse.move(780,421);await page.mouse.down();await page.mouse.move(963,412,{steps:12});await page.mouse.up();
  await page.waitForFunction(()=>window.lastStudio.yaw>1.5);
  await page.click('#more');await page.waitForFunction(()=>window.lastStudio.zoom>1.1);
  await page.click('#reset');
  await page.click('#spin');
  await page.waitForFunction(()=>window.lastStudio.yaw>.025 && window.lastStudio.zoom===1);
  await page.click('#reset');
  await page.keyboard.press('r');
  await check('Rotate, zoom, recenter and cast',{action:'r'});
  await page.waitForFunction(()=>window.lastStudio.effects===true);
  await shot('cast');
  if(process.argv.includes('--all-skills')){
    assert.equal(await page.evaluate(()=>officeFoley.inspect().played),0);
    await page.click('#foley');
    await page.waitForFunction(()=>officeFoley.inspect().played>=3);
    report.audio=await page.evaluate(()=>officeFoley.inspect());
    assert(report.audio.fx>30&&report.audio.state==='running'&&!report.audio.err);
    await page.click('#foley');
    await page.waitForFunction(()=>!officeFoley.inspect().on&&!officeFoley.inspect().voices);
    const glyphs=report.emblems=[],passives=report.passives=[],combos=report.combos=[];
    assert.equal(await page.locator('[data-move=w]').count(),0);
    const roster=await page.locator('[data-actor]').evaluateAll(list=>list.map(el=>el.dataset.actor));
    assert.equal(roster.length,10);
    for(const id of roster){
      await page.click('[data-actor="'+id+'"]');
      const badge=await page.evaluate(()=>{
        const h=officeHeroes[document.body.dataset.presenting],p=document.getElementById('detail');
        const style=getComputedStyle(p,'::before');
        return {name:h.passiveName,match:p.textContent.includes(h.passiveName),pos:style.backgroundPosition,
          visible:style.content!=='none'&&style.backgroundImage.startsWith('url("data:image/png;base64,')&&parseFloat(style.width)>0};
      });
      assert(badge.match&&badge.visible,JSON.stringify(badge));passives.push(badge);
      for(const k of ['attack','chain']){
        await page.click('[data-move="'+k+'"]');
        await page.waitForFunction(({id,k})=>lastStudio?.selected===id&&lastStudio?.action===k&&lastStudio?.effects&&!lastStudio.closeup,{id,k});
        const timing=await page.locator('#timing').textContent();
        await page.waitForFunction(()=>lastStudio.targets>0&&lastStudio.beat);
        if(id==='stapler'&&k==='attack'){
          await page.click('#slow');await page.waitForFunction(()=>lastStudio.rate===.5&&lastStudio.cue==='命中');
          await page.click('#slow');await page.waitForFunction(()=>lastStudio.rate===1);
        }
        assert(timing.includes(k==='chain'?'→':'出手'),id+' '+timing);
        if(k==='attack')assert(timing.includes('4 级')&&timing.includes('间隔')&&timing.includes('射程'),id+' '+timing);
        if(k==='chain')combos.push({id,timing});
      }
      for(const k of 'qer'){
        const selector='[data-move="'+k+'"]';
        await page.click(selector);
        await page.waitForFunction(({id,k})=>{
          const s=window.lastStudio;
          return s?.view==='heroes'&&s.selected===id&&s.action===k&&s.effects;
        },{id,k});
        const timing=await page.locator('#timing').textContent();
        const gesture=await page.evaluate(()=>lastStudio.gesture);
        assert(gesture.level===4&&gesture.rank===(k==='q'?2:1)&&gesture.key===k,id+' '+timing);
        assert(timing.includes('出手')&&timing.includes('冷却 '+gesture.cd+' 秒'),id+' '+timing);
        const result=await page.locator(selector).evaluate((el,{id,k})=>{
          const keycap=el.querySelector('kbd'),style=getComputedStyle(keycap,'::before'),name=el.querySelector('span');
          return {id,key:k,label:name.textContent,expected:window.officeHeroes[id].skills[k].name,
            selected:el.getAttribute('aria-pressed')==='true'&&document.body.dataset.presenting===id,
            fit:name.getBoundingClientRect().width<=el.clientWidth&&name.scrollWidth<=el.clientWidth,
            glyph:parseFloat(style.width)>0&&parseFloat(style.height)>0&&style.content!=='none'&&keycap.textContent.trim().toLowerCase()===k,
            icon:style.backgroundImage.startsWith('url("data:image/png;base64,'),
            pos:style.backgroundPosition};
        },{id,k});
        assert(result.selected&&result.icon&&result.glyph&&result.label===result.expected&&result.fit,JSON.stringify(result));
        glyphs.push(result);
        if(k==='r'&&['printer','guardian','barista','broadcaster'].includes(id))await shot('move-'+id);
      }
      assert.equal(errors.length,0,errors.slice(0,3).join(' '));
      console.log('SKILLS',glyphs.length,'/ 30',id);
    }
    assert.equal(new Set(glyphs.map(t=>t.pos)).size,30);
    assert.equal(new Set(passives.map(t=>t.pos)).size,10);
    assert.equal(combos.length,10);
  }
  await page.click('[data-actor=guardian]');await page.click('[data-move=run]');
  await check('Hero movement',{selected:'guardian',action:'run'});
  await impact('guardian','heroes',4);
  await tab('staff');
  await check('Watch uniform',{view:'staff',selected:'stapler',survival:true});
  await impact('uniform','staff',2);
  await page.click('[data-move=repair]');
  await check('Watch wear',{view:'staff',action:'repair'});
  await shot('staff');
  await tab('bosses');
  await check('Boss windup',{view:'bosses',selected:'auditor',action:'windup'});
  await page.waitForFunction(()=>window.lastStudio.effects===true && window.lastStudio.time>1.42);
  await shot('boss');
  await impact('auditor','bosses',2);
  await page.click('[data-actor=overload]');await page.click('[data-move=weak]');
  await check('Boss variant',{selected:'overload',action:'weak'});
  await tab('camp');await page.click('[data-move=night]');
  await check('Night',{view:'camp',action:'night'});
  await shot('camp');
  await page.click('[data-move=day]');
  await check('Day',{view:'camp',action:'day'});
  await tab('arena');
  await check('Stress scene',{view:'arena',action:'cast',cast:10,minions:24,zones:4,flights:6});
  await page.click('[data-move=run]');
  await check('Clear zones',{view:'arena',action:'run',zones:0,flights:0});
  await page.click('[data-move=cast]');
  await check('Reset zones',{view:'arena',action:'cast',zones:4});
  await page.waitForFunction(()=>window.lastStudio.time>1.5);
  await shot('crowd');
  if(process.argv.includes('--self-test')){
    await page.click('#run-test');
    await page.waitForSelector('#run-test:disabled');
    await page.click('#more');
    await page.waitForSelector('#run-test:enabled');
    assert.match(await page.innerText('#result'),/变动/);
    await page.click('#reset');
    await page.waitForFunction(()=>window.lastStudio.zoom===1);
    await page.click('#run-test');
    await page.waitForFunction(()=>window.office99Measurement?.ms>=12000,null,{timeout:33000});
    const m=report.selfTest=await page.evaluate(()=>window.office99Measurement);
    assert(m.fps>0 && m.count>=10 && m.slow<=m.count && m.p95>0);
    assert.deepEqual(m.viewport,[1440,900]);
    assert.equal(m.profile,'精细');
    await shot('measured');
    console.log('SELF_TEST_OK',JSON.stringify(m));
    await check('Measurement and camera cancellation',{view:'arena',action:'cast',zoom:1});
  }
  if(full)await sample('studio');
  for(const quality of ['balanced','light','studio']){
    await Promise.all([page.waitForEvent('domcontentloaded'),page.selectOption('#quality',quality)]);
    await check('Switch to '+quality,{loaded:true,modelTier:quality,lite:quality==='light',view:'arena',cast:10,minions:24,zones:4});
    if(quality!=='studio'){
      await page.waitForFunction(()=>window.lastStudio.time>1.65);
      if(full)await sample(quality);
      await shot('crowd-'+quality);
    }
  }
  if(full){
    const client=await page.context().newCDPSession(page);
    for(const q of ['studio','light']){
      if(q==='light'){
        await Promise.all([page.waitForEvent('domcontentloaded'),page.selectOption('#quality',q)]);
        await check('Light under CPU throttle',{loaded:true,lite:true,view:'arena',cast:10,minions:24,zones:4});
      }
      await client.send('Emulation.setCPUThrottlingRate',{rate:4});
      await sample(q,4);
      await client.send('Emulation.setCPUThrottlingRate',{rate:1});
    }
    await client.detach();
  }
  if(full){
    await Promise.all([page.waitForEvent('domcontentloaded'),page.selectOption('#quality','studio')]);
    await check('Restore full quality',{loaded:true,lite:false,view:'arena',cast:10,minions:24,zones:4,flights:6});
  }
  await tab('heroes');
  await check('Return from arena',{view:'heroes',selected:'lecturer'});
  await page.setViewportSize({width:1280,height:720});
  await page.waitForFunction(()=>Math.abs(document.getElementById('canvas').clientWidth-1280)<2);
  await page.waitForFunction(()=>window.lastStudio.time>1.65);
  await shot('studio-small');
  await page.setViewportSize({width:390,height:844});
  await page.waitForFunction(()=>Math.abs(document.getElementById('canvas').clientWidth-390)<2);
  await page.click('[data-move=run]');
  await check('Compact controls',{action:'run'});
  await shot('studio-phone');
  await page.setViewportSize(viewport);
  if(standalone){
    await page.click('#play');
    await page.waitForSelector('#usage[open]');
    await shot('instructions');
    await page.press('#usage button','Enter');
    await page.waitForSelector('#usage:not([open])',{state:'attached'});
    await check('Standalone help and local assets',{view:'heroes'});
  }else{
    enteringLobby=true;
    const [session]=await Promise.all([
      page.waitForResponse(r=>r.url()===origin.origin+'/api/platform/me'),
      page.click('#play')
    ]);
    assert.equal(session.status(),401);
    assert.equal((await session.json()).error.code,'AUTH_REQUIRED');
    await page.waitForSelector('#auth-submit');
    report.guestLanding='AUTH_REQUIRED';
    await shot('gallery-exit');
  }
  assert.equal(errors.length,0,errors.slice(0,3).join(' '));
  report.passed=true;
  console.log('GALLERY_CHECK_OK',report.checks.length);
}catch(e){
  report.passed=false;
  report.error=e.message;
  console.error(e.message,errors.slice(0,6));
  await shot('failure-studio').catch(()=>{});
  if(process.env.ART_PRESERVE==='1'){
    console.log('Evidence preserved',process.pid);
    await new Promise(r=>process.once('SIGUSR2',r));
  }
  process.exitCode=1;
}finally{
  report.errors=errors.slice(0,8);
  await fs.writeFile(path.join(metric,channel+'-gallery.json'),JSON.stringify(report,null,2));
  await browser.close();
}
