/** Two ordinary WebGL clients, no GM commands. Disposable loopback data only. */
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
const [address,flag]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&url.port&&!['8080','8199'].includes(url.port));
const relay=process.argv.includes('--relay'),drop=process.argv.includes('--drop');
const h=await (await fetch(url.origin+'/health',{redirect:'error'})).json();
assert(h.ready&&h.moba.enabled&&!h.moba.rooms&&!h.moba.online&&!h.platform.rooms&&!h.platform.online&&!h.platform.storage.adventures);
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/moba-team');
await mkdir(out,{recursive:true});
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR,'package.json'))('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,
 args:['--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--enable-unsafe-swiftshader']});
const report={relay,drop,started:new Date(),browser:browser.version(),checks:[],errors:[],passed:false};
const pages=[];
const save=()=>writeFile(path.join(out,'team.json'),JSON.stringify(report,null,2)+'\n');
async function prepare(name,quality){
 const page=await browser.newPage({viewport:{width:1366,height:820}});
 pages.push(page);page.setDefaultTimeout(14000);
 page.on('pageerror',e=>report.errors.push(String(e).slice(0,180)));
 page.on('console',m=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))report.errors.push(m.text().slice(0,180))});
 if(relay)await page.addInitScript(()=>Object.defineProperty(window,'RTCPeerConnection',{value:undefined,configurable:true}));
 await page.goto(url.href);
 await page.locator('#night-profile').selectOption(quality);
 await page.click('#auth-toggle');
 await page.fill('#username','duo-'+randomBytes(6).toString('hex'));
 await page.fill('#password',randomBytes(24).toString('base64url'));
 await page.fill('#display-name',name);
 await page.click('#auth-submit');await page.click('#moba-open');
 await page.waitForSelector('#create:enabled');
 return page;
}
function inspect(){
 const d=window.mobaDiagnostics(),s=d.state,v=window.mobaRenderDiagnostics;
 return {hosting:d.hosting,transport:d.transport,epoch:d.room?.epoch,checkpoint:d.checkpointReceipt,
  tick:s?.tick,self:s?.self.heroId,side:s?.team,mana:s?.self.mana,rank:s?.self.skills,
  me:s?.selfId,quality:v?.modelTier,zones:v?.zones,fields:s?.zones?.filter(z=>s.team===z.team&&['traps','vortex'].includes(z.kind)).map(({id,kind,x,z,startAt,endAt})=>({id,kind,x,z,startAt,endAt})),played:officeFoley.inspect().played,
  allies:s?.entities.filter(h=>s.team===h.team&&!h.bot&&h.kind==='hero')
   .map(h=>({name:h.name,id:h.heroId,action:h.action,seq:h.actionSeq,at:h.actionAt,wind:h.castWindup}))};
}
async function stage(key){
 const data=await Promise.all(pages.map(p=>p.isClosed()?{closed:true}:p.evaluate(inspect)));
 console.log(new Date().toISOString(),key,data.map(d=>[d.self,d.tick,d.zones,d.played,d.epoch,d.transport]));
 report.checks.push({key,at:new Date(),data});await save();return data;
}
async function cast(p,hero){
 await p.bringToFront();
 await p.locator('.skill-cell:has(#skill-e) .learn').click();
 await p.waitForFunction(()=>mobaDiagnostics().state.self.skills.e===1);
 assert.deepEqual(await p.locator('#skill-buttons .skill-cell button[id]').evaluateAll(bs=>bs.map(b=>b.id)),['skill-q','skill-e','skill-r']);
 await p.click('#skill-e');
 await p.waitForFunction(()=>mobaRenderDiagnostics.aim==='e');
 await p.locator('#game-frame').click({position:{x:706,y:385}});
 await p.waitForFunction(()=>{const s=mobaDiagnostics().state;return s.self.cooldowns.e>s.time});
 await p.keyboard.press('Escape');
 for(const other of pages){
  await other.waitForFunction(id=>mobaDiagnostics().state?.entities?.some(h=>h.heroId===id&&!h.bot&&h.action==='cast_e'&&h.castWindup>0),hero);
 }
}
const leave=async p=>{await p.bringToFront();await p.click('#menu-open');await p.click('#exit-match');await p.waitForSelector('#create')};
try{
 const host=await prepare('山雀','studio');
 await host.click('#create');
 await host.click('[data-hero=stapler]');await host.waitForSelector('[data-hero=stapler].selected');
 const guest=await prepare('白鹭','light');
 await guest.click('#room-list button');
 await guest.click('[data-team="0"]');
 await guest.waitForSelector('#team-0 .seat:not(.empty-seat):nth-child(2)');
 await guest.click('[data-hero=lecturer]');await guest.waitForSelector('[data-hero=lecturer].selected');
 await guest.click('#ready');await host.click('#ready');await host.click('#begin');
 await Promise.all(pages.map(p=>p.waitForFunction(()=>{
   const d=window.mobaDiagnostics();
   return d?.room?.status==='running'&&d.room.slots===10&&d.frameReady&&d.state?.tick&&window.mobaRenderDiagnostics?.ready;
 },null,{timeout:45000})));
 const [a,b]=await stage('playing');
 assert(a.hosting&&!b.hosting&&a.side===b.side&&a.me!==b.me);
 assert.equal(a.quality,'studio');assert.equal(b.quality,'light');
 await guest.waitForFunction(net=>mobaDiagnostics().transport===net,relay?'relay':'direct');
 await cast(host,'stapler');
 await cast(guest,'lecturer');
 // E places a long-lived trap for the host and a drifting film vortex
 // for the guest. Both must be visible in the clients' actual render trees.
 await Promise.all(pages.map(p=>p.waitForFunction(()=>{
  const s=mobaDiagnostics().state;
  return ['traps','vortex'].every(kind=>s.zones.some(z=>z.kind===kind&&z.team===s.team))&&
   mobaRenderDiagnostics.zones>=2&&officeFoley.inspect().played>=3;
 })));
 const [aa,bb]=await stage('same casts');
 assert.deepEqual(aa.allies,bb.allies);
 const trap=aa.fields.find(f=>f.kind==='traps');
 assert.deepEqual(trap,bb.fields.find(f=>f.kind==='traps'));
 const vortex=aa.fields.find(f=>f.kind==='vortex');
 assert.equal(vortex.id,bb.fields.find(f=>f.kind==='vortex').id);
 for(const [i,p] of pages.entries())await p.screenshot({path:path.join(out,'team-'+i+'.png')});
 if(drop){
  // An abrupt disconnect can only resume the last acknowledged world.
  // Wait past a fresh save here to check the spell state actually persisted.
  await host.waitForFunction(old=>mobaDiagnostics().checkpointReceipt>old,aa.checkpoint);
  await stage('saved');await host.close();
 }else{
  await stage('before exit');await leave(host);
 }
 await guest.waitForFunction(prev=>{
   const d=mobaDiagnostics();
   return d.hosting&&d.room?.epoch>prev.epoch&&d.room.status==='running'&&d.state?.tick>prev.tick+6;
 },bb,{timeout:25000});
 // The new host can acknowledge a world before Godot paints its first frame.
 // Require the trap in that very first state; also require it on the canvas
 // after the first render, without admitting a later re-cast.
 const [,restored]=await stage('handoff-state');
 assert.deepEqual(restored.fields.find(f=>f.id===trap.id),trap);
 await guest.waitForFunction(id=>mobaRenderDiagnostics.zones>=1
  &&mobaDiagnostics().state?.zones?.some(z=>z.id===id),trap.id,{timeout:1000,polling:'raf'});
 const [,cc]=await stage('handoff');
 assert.equal(cc.me,b.me);assert(cc.rank.e===1);
 assert(cc.checkpoint>aa.checkpoint);assert(cc.zones>=1);
 assert.deepEqual(cc.fields.find(f=>f.id===trap.id),trap);
 // The first vortex has expired. Only a new release can satisfy this.
 await guest.waitForFunction(id=>!mobaDiagnostics().state.zones.some(z=>z.id===id),vortex.id);
 await guest.waitForFunction(()=>{const s=mobaDiagnostics().state;return s.self.cooldowns.e<=s.time});
 await guest.bringToFront();await guest.click('#skill-e');
 await guest.waitForFunction(()=>mobaRenderDiagnostics.aim==='e');
 await guest.locator('#game-frame').click({position:{x:646,y:374}});
 await guest.waitForFunction(()=>{const s=mobaDiagnostics().state;return s.self.cooldowns.e>s.time&&s.zones.some(z=>z.kind==='vortex'&&z.source===s.selfId)&&mobaRenderDiagnostics.zones>=2});
 await guest.keyboard.press('Escape');
 await stage('cast after handoff');
 await guest.screenshot({path:path.join(out,'handoff.png')});
 await leave(guest);assert.deepEqual(report.errors,[]);
 report.passed=true;await save();console.log('TEAM_OK');
}catch(e){
 await stage('failure').catch(()=>{});report.problem=e.message.slice(0,310);await save();console.error(e,report.errors);
 for(const [i,p] of pages.entries())await p.screenshot({path:path.join(out,'diagnostic-'+i+'.png'),timeout:3000}).catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('Evidence preserved. Send SIGUSR2 to release.');await new Promise(r=>process.once('SIGUSR2',r))}
 throw e;
}finally{await browser.close()}
