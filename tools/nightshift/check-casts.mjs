/** Local-only visual drill. Arrange positions and unlock the three skills
 * once in a disposable worker. The stock UI, game clock, casts, damage,
 * visibility and WebGL renderer handle every subsequent frame and input.
 * No fixture code or commands are installed in the served game.
 */
import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {HEROES,HERO_IDS,KEYS} from '../../server/moba/catalog.mjs';
import {parameters} from '../../server/moba/progression.mjs';
const [address,flag,...only]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&url.port&&!['8080','8199'].includes(url.port)&&url.pathname==='/');
const h=await (await fetch(url.origin+'/health',{redirect:'error'})).json();
assert(h.ready&&h.moba.enabled&&!h.moba.rooms&&!h.moba.online&&!h.platform.rooms&&!h.platform.online&&!h.platform.storage.adventures);
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/cast-drill');
await mkdir(out,{recursive:true});
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR,'package.json'))('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM,
 args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']});
const ids=only.length?only:HERO_IDS;
const report={started:new Date(),browser:browser.version(),mode:'Level 6, no bots walking, two stationary enemies at river',ids,rows:[],errors:[],passed:false};
const save=()=>writeFile(out+'/casts.json',JSON.stringify(report,null,2)+'\n');
let page,current;
function arrange(w){
 const me=w.heroes.find(h=>!h.bot&&h.connected);
 if(!me||w.tick)throw Error('Fixture requires a new single-player room');
 w.nextWave=w.botAt=3600;
 for(const h of w.heroes){
  h.level=6;h.skillRanks={q:1,e:1,r:1};w.refreshStats(h);
  h.hp=h.maxHp;h.mana=h.maxMana;h.exitBoost=false;
 }
 const enemies=w.heroes.filter(h=>h.team!==me.team).sort((a,b)=>b.hp-a.hp);
 const distance=['archer','lecturer','stapler','printer'].includes(me.heroId)?6:2.26;
 Object.assign(me,{x:-2,z:0});
 Object.assign(enemies[0],{x:me.x+distance,z:0});
 Object.assign(enemies[1],{x:3.4,z:-3.4});
 Object.assign(w.heroes.find(h=>h.team===me.team&&h!==me),{x:-2,z:3.48});
}
function observe(){
 const make=window.makeMobaTransport;
 const seen=new Set(),trace=window.castDrill={inputs:[],effects:[],starts:[],samples:[],orders:[]};
 window.makeMobaTransport=(...args)=>{
  const api=make(...args),send=api.send,poll=api.poll;
  api.send=text=>{
   const cmd=JSON.parse(text);trace.inputs.push(cmd);
   return send(text);
  };
  api.poll=()=>{
   const raw=poll();
   for(const s of JSON.parse(raw)){
    if(s.type!=='state')continue;
    const me=s.entities.find(e=>e.id===s.selfId);
    const v=window.mobaRenderDiagnostics;
    const row={t:s.time,x:me.x,z:me.z,angle:me.angle,cd:s.self.cooldowns,stance:me.stance,
     hits:s.entities.filter(e=>e.team!==me.team&&e.kind==='hero').map(e=>[e.id,e.hp,e.stunned,e.silenced]),
     fields:s.zones.filter(q=>q.source===me.id).map(q=>[q.kind,q.ammo,q.dir]),
     guard:me.shield,keys:v?.motifs,guide:v?.guide};
    trace.samples.push(row);
    for(const event of s.events){
     if(seen.has(event.id)||event.source!==me.id)continue;
     seen.add(event.id);
     if(event.kind==='cast')trace.starts.push({key:event.skill,t:event.time,wind:event.windup});
     else if(event.kind==='ability')trace.effects.push({t:event.time,shape:event.shape});
     else if(event.kind==='attack')trace.orders.push({t:event.time,id:event.target});
    }
   }
   return raw;
  };
  return api;
 };
}
function status(){
 const {state:s}=mobaDiagnostics(),v=mobaRenderDiagnostics;
 const me=s.entities.find(e=>e.id===s.selfId);
 return {id:me.heroId,t:s.time,step:s.tick,x:me.x,z:me.z,angle:me.angle,aim:v.aim,guide:v.guide,guard:me.shield,
  fields:s.zones.filter(q=>q.source===me.id),combat:s.self.combat,mp:s.self.mana,regen:s.self.stats.manaRegen,ranks:s.self.skills,cd:s.self.cooldowns,
  foes:s.entities.filter(e=>e.kind==='hero'&&e.team!==s.team).sort((a,b)=>b.maxHp-a.maxHp).map(e=>{
   const hit=v.screenHeroes.find(k=>k.id===e.id);
   return {id:e.id,hp:e.hp,x:e.x,z:e.z,px:hit?.x/v.viewport.w*1440,py:hit?.y/v.viewport.h*900}
  })};
}
const read=()=>page.evaluate(status);
const screenshot=label=>page.screenshot({path:out+'/'+current+'-'+label+'.jpg',quality:92});
const wait=(fn,arg)=>page.waitForFunction(fn,arg,{timeout:3400});
async function cast(key,recast=false){
 const s=await read();
 const shape=s.combat.shapes[key][0];
 const press=s.combat.recast[key];
 const click=shape==='self'||['停机','撤台'].includes(press);
 const index=await page.evaluate(()=>castDrill.starts.length);
 await page.click('#skill-'+key);
 if(!click){
  await wait(k=>mobaRenderDiagnostics.aim===k,key);
  const q=s.foes[0];
  const pt=current==='stapler'&&key==='r'?[663,535]:[q.px,q.py+13];
  await page.mouse.move(...pt);
  if(shape==='pick')await wait(id=>mobaRenderDiagnostics.selectedTarget===id,q.id);
  await page.mouse.click(...pt);
 }
 if(recast){
  await wait(()=>{const c=mobaDiagnostics().state.self.combat;return !c.channel&&!c.deployed});
  const after=await read();assert(after.mp>=s.mp-1&&!after.aim);return;
 }
 await wait(([i,k])=>castDrill.starts[i]?.key===k,[index,key]);
 const start=await page.evaluate(()=>castDrill.starts.at(-1));
 assert.equal(start.wind,HEROES[current].skills[key].wind);
 await wait(t=>mobaDiagnostics().state.time>=t,start.t+start.wind+.15);
 const after=await read();assert(!after.aim&&!after.guide,current+' '+key+' aim residue');
 const {cost,cd}=parameters(current,key,s.ranks[key]);
 const label=current+' '+key;
 assert.equal(s.ranks[key],1,label+' rank');
 assert(Math.abs(after.cd[key]-start.t-cd)<1e-6,label+' cooldown');
 if(cost===0)assert.equal(after.mp,s.mp,label+' free cast');
 else{
  const paid=s.mp-after.mp;
  assert(paid<=cost+1e-6&&paid>=cost-(after.t-s.t)*s.regen-1e-6,label+' mana '+paid+' vs '+cost);
 }
 await screenshot(key);
}
async function basic(i){
 const q=(await read()).foes[i];
 await page.mouse.click(q.px,q.py,{button:'right'});
 await wait(id=>castDrill.orders.some(s=>s.id===id),q.id);
}
async function run(id){
 current=id;
 assert(HERO_IDS.includes(id));
 page=await browser.newPage({viewport:{width:1440,height:900}});
 page.setDefaultTimeout(10000);
 page.on('pageerror',e=>report.errors.push(e.message.slice(0,240)));
 page.on('console',m=>{if(/SHADER ERROR|SCRIPT ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))report.errors.push(m.text().slice(0,202))});
 await page.route(url.origin+'/moba/host-worker.mjs',async route=>{
  const response=await route.fetch(),text=await response.text(),at='members(m.roster);';
  assert(text.includes(at));
  await route.fulfill({response,body:text.replace(at,at+'('+arrange.toString()+')(world);')});
 });
 await page.addInitScript(()=>localStorage.setItem('moba-capture-cursor','false'));
 await page.goto(address);
 await page.selectOption('#night-profile',process.env.ART_PROFILE||'studio');
 await page.click('#auth-toggle');
 await page.fill('#username','cast-'+randomBytes(6).toString('hex'));
 await page.fill('#password',randomBytes(24).toString('base64url'));
 await page.fill('#display-name','技能演练');
 await page.click('#auth-submit');await page.click('#moba-open');
 await page.waitForSelector('#create:enabled');
 await page.evaluate(observe);
 await page.click('#create');await page.click('[data-hero="'+id+'"]');
 await page.waitForSelector('[data-hero="'+id+'"].selected');
 await page.click('#ready');await page.click('#begin');
 await page.waitForFunction(()=>mobaDiagnostics().state?.time>.6&&window.mobaRenderDiagnostics?.ready,undefined,{timeout:35000});
 const start=await read();assert.equal(start.id,id);assert.equal(start.foes.length,2);
 assert.equal(await page.locator('#skill-buttons .skill-cell button[id]').count(),3);
 console.log(new Date().toISOString(),id,'ready',start.t);
 if(id==='lecturer'){
  await cast('e');await cast('q');await cast('r');
  await wait(()=>mobaDiagnostics().state.self.combat.channel);
  const x=await read();assert(x.guard>0);
  await page.mouse.click(705,275,{button:'right'});
  await wait(a=>{const s=mobaDiagnostics().state;return Math.abs(s.entities.find(v=>v.id===s.selfId).angle-a)>.52},x.angle);
  const b=await read();assert(Math.hypot(x.x-b.x,x.z-b.z)<.1);
  await screenshot('turn');await cast('r',true);
 }else if(id==='stapler'){
  await cast('e');await cast('r');
  await wait(()=>mobaDiagnostics().state.self.combat.deployed);
  await basic(0);await basic(1);
  await wait(()=>mobaDiagnostics().state.zones.some(q=>q.kind==='belt'&&q.ammo<=4));
  await screenshot('switch');await cast('q');
  assert(!(await read()).combat.deployed);
 }else if(id==='barista'){
  await cast('q');await basic(0);
  await wait(()=>castDrill.effects.some(e=>e.shape==='updraft'));
  await page.keyboard.press('s');
  await cast('r');await cast('e');
  assert((await read()).fields.some(z=>z.kind==='spin'));
 }else{
  const keys={printer:'erq',mechanic:'qre',courier:'req',guardian:'qer',archer:'qer',custodian:'qer',broadcaster:'qer'}[id];
  for(const key of keys){
   await cast(key);
   if(id==='courier')await page.waitForTimeout(key==='e'?680:420);
  }
 }
 await page.waitForTimeout(370);
 const trace=await page.evaluate(()=>castDrill);
 await writeFile(out+'/'+id+'.json',JSON.stringify(trace));
 assert.deepEqual(trace.starts.map(t=>t.key).sort(),[...KEYS].sort());
 const rows=trace.samples,fx=new Set(rows.flatMap(t=>t.keys||[]).filter(Boolean));
 const fields=new Set(rows.flatMap(t=>t.fields.map(q=>q[0])));
 assert(fx.size>=3,id+' missing visual effects');
 assert(rows.some(t=>t.hits.some(([k,hp])=>hp<start.foes.find(q=>q.id===k)?.hp)),id+' damage');
 const row={id,keys:trace.starts,attacks:trace.orders,fields:[...fields],fx:[...fx],count:rows.length};
 report.rows.push(row);assert.deepEqual(report.errors,[]);
 await save();console.log(new Date().toISOString(),id,'PASS',report.rows.length,ids.length,row.fields,row.fx.length);
 await page.click('#menu-open');await page.click('#exit-match');await page.waitForSelector('#create');
 await page.close();
}
try{
 for(const id of ids)await run(id);
 assert.deepEqual(report.errors,[]);report.passed=true;report.finished=new Date();await save();
}catch(error){
 console.error(error.message,report.errors);
 report.failure=String(error.stack).slice(0,780);report.id=current;
 report.last=await read().catch(()=>null);await save();
 await page.screenshot({path:out+'/diagnostic.png'}).catch(()=>{});
 await writeFile(out+'/partial.json',JSON.stringify(await page.evaluate(()=>window.castDrill||null).catch(()=>null)));
 if(process.env.ART_PRESERVE==='1'){console.log('Evidence preserved. Send SIGUSR2 to release.');await new Promise(r=>process.once('SIGUSR2',r))}
 throw error;
}finally{await browser.close()}
