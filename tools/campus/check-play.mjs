import fs from 'node:fs';
import assert from 'node:assert/strict';
import {playable,out,base,uri,local} from './chrome.mjs';
import {courtCombos as combos} from '../lineup/inputs.mjs';
import {drills} from '../lineup/practice.js';
import {preview,released} from './phone.mjs';
const stages=process.env.STAGES?.split(',')??['desktop','visual','touch','http'];
const info={};
const record=(k,r)=>{
 info[k]=r;console.log(k,JSON.stringify(r).slice(0,155),new Date().toISOString());
 fs.writeFileSync(out+'/interact'+(process.env.STAGES?'-'+stages.join('-'):'')+'.json',JSON.stringify(info,null,2));
};
await local(async(p,ctx,errors)=>{
 const file=uri(playable);
 const click=s=>p.locator(s).click({timeout:4000});
 const screenshot=label=>p.screenshot({path:out+'/play-'+label+'.jpg',quality:94,timeout:4500});
 const run=n=>p.evaluate(steps=>{while(steps>4){office99.step(4);steps-=4}office99.step(steps);return office99.snapshot()},n);
 const open=async(url=file,w=1440,h=900)=>{
  await p.setViewportSize({width:w,height:h});
  const start=Date.now();await p.goto(url);await p.waitForFunction(()=>window.office99?.sim.t>1,null,{timeout:7000});
  const time=Date.now()-start;
  const boot=await p.evaluate(()=>{office99.freeze();return office99.snapshot()});
  return {time,tier:boot.render.tier,hero:boot.id};
 };
 const hero=async(id,match=false)=>{
  await click(match?'#match':'#pick');
  await click('['+(match?'data-enter':'data-hero')+'="'+id+'"]');
  await p.waitForFunction(([id,flag])=>office99.sim.id===id&&office99.sim.match===flag&&!office99.app.menu&&!office99.app.busy,[id,match],{timeout:3500});
  await run(0);
 };
 const jump=async j=>{
  await p.keyboard.press('m');await click('[data-jump="'+j+'"]');await run(0);
 };
 const settings=async(prop,n)=>{
  await click('#settings');await click('[data-'+prop+'="'+n+'"]');
  if(prop==='tier')await p.waitForFunction(t=>office99.app.options.tier===t&&(t<0||office99.view.tier===t),n-1,{timeout:3900});
  await click('#close');return run(0);
 };
 const get=fn=>p.evaluate(fn),center=q=>p.locator(q).evaluate(o=>{const b=o.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}});
 const key=['Space','q','e','r','f'];
 const screen=(x,z,y=0)=>p.evaluate(([x,z,y])=>office99.view.point({x,z},y),[x,z,y]);
 if(stages.includes('desktop')){
  record('open',await open());
  await click('#sound');await p.waitForFunction(()=>office99.snapshot().audio.fx>0,null,{timeout:5500});
  const first=await run(0);
  await p.keyboard.down('d');const a=await run(9);await p.keyboard.up('d');
  assert(a.p.x>first.p.x+1);
  const ally=await screen(-39.44,10.28,1.18);
  await p.mouse.click(ally.x,ally.y);
  assert.equal(await get(()=>office99.sim.preferred?.art),'stapler');
  const b=await screen(-42.2,4.55);
  await p.mouse.click(b.x,b.y);const dest=await run(18);
  assert(dest.p.x<a.p.x-1&&dest.p.z<a.p.z-1,JSON.stringify(dest.p));
  record('move',{start:first.p,keys:a.p,mouse:dest.p});
  await jump(0);
  const point=await screen(-34.3,5,.8);
  await p.mouse.click(point.x,point.y);
  assert.equal((await run(0)).selected,'瓦楞纸箱');
  await p.keyboard.down('q');await p.mouse.move(point.x+3,point.y,{steps:3});const hold=await run(2);
  assert(hold.aim&&hold.aim.slot===1);await screenshot('holding');
  await p.keyboard.press('Escape');await p.keyboard.up('q');
  const stop=await run(1);assert(!stop.aim&&!stop.acts[1]);
  await p.keyboard.press('q');const release=await run(25);assert(!release.aim&&release.acts[1]===1);
  await screenshot('burst');
  const stats=()=>get(()=>{const b=office99.sim.batch;return {direct:b?.damage,targets:b?.directTargets.size,hits:b?.count,indirect:b?.indirect,broken:b?.objects,chain:b?.links,report:document.querySelector('#report').innerText,toast:document.querySelector('#toast').innerText}});
  const direct=await stats();assert(direct.targets>=3&&direct.direct>=1905);assert(direct.report&&!direct.report.includes('伤害'));
  record('mouseAim',{held:hold.aim,after:release.aim,direct});
  await click('#report');assert.equal((await get(()=>office99.app.menu)),'log');
  await screenshot('record');await click('#close');await run(53);assert(!(await stats()).report);
  await hero('lecturer');await jump(10);await p.keyboard.press('q');const chain=await run(41);
  const relay=await stats();
  assert.deepEqual([relay.hits,relay.targets,relay.direct,relay.chain,relay.indirect,relay.broken],[4,1,558,3,1560,4]);
  assert(!relay.report.includes('558')&&!relay.report.includes('1560')&&relay.report.includes('4'));
  await screenshot('chain');
  await click('#report');const details=await p.locator('#content').innerText();
  assert(details.includes('558')&&details.includes('1560')&&details.includes('3 次'));
  await screenshot('chain-expanded');await click('#close');
  record('relay',{...relay,audio:chain.audio,expanded:details.slice(0,170)});
  await p.keyboard.press('t');const reset=await run(25);assert.equal(reset.selected,'联动分拣机');
  await settings('feedback',1);await p.keyboard.press('q');await run(40);assert(!(await stats()).report);
  await settings('feedback',2);await run(82);assert((await stats()).report.includes('558'));
  await settings('feedback',0);assert(!(await stats()).report);
  await click('#log');await click('[data-clean]');await click('#close');
  assert.equal((await run(0)).log.length,0);record('feedback',{actionsOnly:true,extended:true,cleared:true});
  await jump(0);
  await hero('lecturer');await p.keyboard.press('r');await run(16);
  const target=await screen(-39.44,10.28,1.18);
  await p.mouse.click(target.x,target.y);await run(29);
  const turn=await get(()=>{
   const {p,marks,goal,walkTo}=office99.sim;
   const {d,goal:g}=marks.show;
   const x=-39.44-p.x,z=10.28-p.z;
   return {dot:(g.x*x+g.z*z)/Math.hypot(x,z),angle:d.x*g.x+d.z*g.z,walking:!!(walkTo||goal)};
  });
  assert(turn.dot>.999&&turn.angle>.95&&!turn.walking,JSON.stringify(turn));
  await p.keyboard.press('r');await run(2);
  assert(!await get(()=>office99.sim.marks.show));record('steer',turn);
  // Release a buff while the basic attack is still held. Repeated attacks
  // must resume only for the original key or pointer, even after Escape.
  await hero('archer');await p.keyboard.down('Space');await run(1);
  await p.keyboard.press('q');const rapid=await run(43);
  assert(rapid.acts[0]>=2&&rapid.acts[1]===1&&!rapid.aim);
  await p.keyboard.down('e');await run(2);await p.keyboard.up('Space');
  await p.keyboard.press('Escape');await p.keyboard.up('e');
  const done=await run(42);
  assert.equal(done.acts[0],rapid.acts[0]);assert.equal(done.acts[2],0);
  assert(!await get(()=>office99.sim.held));
  record('holdAndCast',done.acts);
  const validations=[];
  for(const id of Object.keys(combos)){
   await hero(id);const enacted=[];
   for(const [slot,n] of combos[id]){
    const direction=slot===-2?'a':'d';
    if(id==='custodian'&&slot===3)assert(await get(()=>office99.sim.charged));
    if(slot<0)await p.keyboard.down(direction);
    else await p.keyboard.press(key[slot]);
    const frame=await run(n);
    if(slot<0)await p.keyboard.up(direction);
    assert(!frame.aim);enacted.push(frame.acts.slice());
   }
   const row=await get(()=>({id:office99.sim.id,acts:office99.sim.stats.acts,badges:office99.sim.stats.badges,render:office99.view.inspect().hero,life:office99.sim.p.hp}));
   assert(row.id===id&&row.render===id&&row.life>0&&row.badges.includes(drills[id][3]),JSON.stringify(row));
   validations.push(row);
   if(id==='guardian'){await click('#log');const table=await p.locator('#content').innerText();assert(table.includes('眩晕')&&table.includes(' 秒'));await screenshot('control');await click('#close')}
  }
  record('combos',validations);
  const music=await settings('audio',2);
  await p.waitForFunction(()=>office99.snapshot().audio.score>0&&office99.snapshot().audio.running,null,{timeout:5500});
  const live=(await run(0)).audio;assert(!live.err&&live.played>0);
  await click('#sound');const off=(await run(1)).audio;assert(!off.on&&!off.running);
  record('sound',{live,off});
  await hero('printer',true);
  await p.keyboard.press('r');const blocked=await run(1);assert(!blocked.acts[3]);
  await jump(1);
  const route=await get(()=>office99.sim.paths.length+Number(!!office99.sim.goal));
  const state=await run(112);assert(state.p.x>blocked.p.x+3&&route>=1,JSON.stringify({p:state.p,route}));
  assert(await get(()=>office99.view.visible.includes(office99.sim.p)));await screenshot('mid-route');
  await p.keyboard.press('t');const home=await run(153);
  assert(Math.hypot(home.p.x-blocked.p.x,home.p.z-blocked.p.z)<.05);
  await run(39);const playing=await get(()=>({wave:office99.sim.wave,units:office99.sim.troops.filter(t=>t.hp>0).length,t:office99.sim.t,teams:office99.sim.captains.length}));
  assert.equal(playing.units,36);assert.equal(playing.teams,9);
  await click('#match');assert.equal(await p.locator('.who').count(),10);
  await click('[data-open="leave"]');await click('[data-leave]');await p.waitForFunction(()=>!office99.app.menu&&!office99.sim.match);
  record('league',{locked:true,route,move:state.p,home:home.p,playing,leave:true});
 }


 if(stages.includes('visual')){
  await open(file+'?hero=lecturer');const store=[];
  for(let tier=2;tier>=0;tier--){
   const button=await settings('tier',tier+1);
   assert.equal(button.options.tier,tier);assert.equal(button.render.tier,tier);
   await jump(10);await p.keyboard.press('t');await run(27);
   await p.keyboard.press('q');const impact=await run(28);await screenshot('tier-'+tier);
   const finished=await run(21);
   const result=await get(()=>{
    const sim=office99.sim,v=office99.view,a=sim.batch;
    return {hit:[a.damage,a.count,a.links,a.indirect,a.objects],mesh:v.model.kit.code,ratio:v.ratio};
   });
   assert.deepEqual(result.hit,[558,4,3,1560,4]);
   const scan=await get(()=>{
    const sim=office99.sim,v=office99.view,go=n=>{for(let j=0;j<n;j++)office99.step(1)};
    sim.activeBots=false;sim.jump(0,false);sim.resetLocal();go(2);
    const enemy=sim.dummies[0],u=sim.p,m=v.model;
    const face=m.root.getObjectByName('Head').geometry.uuid;
    const id=m.kit.part.geometry.uuid,arm=m.pauldron.part.geometry.uuid,start=[];
    const add=()=>{start.push([m.damageRank,m.kit.part.geometry.uuid,m.pauldron.part.geometry.uuid,m.root.getObjectByName('Head').geometry.uuid===face]);};
    add();
    for(let n=0;n<4;n++){sim.harm(u,u.max*.17,'true','试招',enemy);go(1);add()}
    sim.heal(u,u.max,true);
    const steps=[],shown=[];
    for(let j=0;j<36;j++){
     go(1);if(!steps.length||steps.at(-1)[1]!==m.damageRank)steps.push([j,m.damageRank]);
     shown.push(v.returns);
    }
    add();
    const full=m.pauldron.part.geometry.uuid===arm&&m.kit.part.geometry.uuid===id;
    const targets=sim.everyone.filter(q=>q!==u&&q.hp&&q.x<-29&&q.x>-45&&q.z>3&&q.z<12);
    for(const q of targets)sim.harm(q,1e5,'true','测试');go(1);
    const max=v.chips;go(36);
    const cleared=v.chips;
    return {start,steps,full,shown,max,cleared};
   });
   assert.deepEqual(scan.start.map(q=>q[0]),[0,1,2,3,4,0]);
   assert.deepEqual(scan.steps.map(q=>q[1]),[4,3,2,1,0]);
   assert(scan.full&&scan.start.every(q=>q[3])&&Math.max(...scan.shown)>0&&scan.max<=[42,92,178][tier]&&scan.max>0&&!scan.cleared,JSON.stringify(scan));
   assert.equal(new Set(scan.start.map(q=>q[1])).size,5);assert.equal(new Set(scan.start.map(q=>q[2])).size,5);
   await screenshot('clear-'+tier);
   store.push({tier,impact:impact.render,settled:finished.render,scan,result});
  }
  record('tier',store);
  const auto=await settings('tier',0);assert.equal(auto.options.tier,-1);
  const worn=[];
  for(const id of Object.keys(combos)){
   await hero(id);
   const hit=await get(()=>{
    const {sim:s,view:v}=office99;
    s.activeBots=false;s.rescue=0;
    const layers=[];
    for(const u of [s.p,s.dummies[0]]){
     s.harm(u,u.max*.71,'true','重击',u===s.p?s.dummies[0]:s.p);
     office99.step(1);const a=v.rigs.get(u.id);
     const k=[a.damageRank];
     s.heal(u,u.max,true);
     for(let j=0;j<34;j++){office99.step(1);if(k.at(-1)!==a.damageRank)k.push(a.damageRank)}
     layers.push(k);
    }
    return {id:s.id,layers,draw:v.inspect().calls};
   });
   for(const seq of hit.layers)assert.deepEqual(seq,[4,3,2,1,0]);worn.push(hit);
  }
  record('restore',worn);
 }
 if(stages.includes('touch')){
  const cdp=await ctx.newCDPSession(p);
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  await cdp.send('Emulation.setHardwareConcurrencyOverride',{hardwareConcurrency:4});
  const finger=(q,id,x=0,y=0)=>({x:q.x+x,y:q.y+y,id,force:.68,radiusX:3,radiusY:3});
  const touch=async(type,touchPoints)=>{
   await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
   // Coalesced pointer movement arrives on a compositor frame.
   await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  };
  const tap=async selector=>{
   const q=await center(selector);
   await touch('Start',[finger(q,1)]);await touch('End',[]);
  };
  await p.addInitScript(()=>localStorage.removeItem('office99.roof.garden.v1'));
  const metrics=await open(file+'?hero=lecturer&zone=10',390,844);
  assert.equal(await p.locator('#zone').innerText(),'分拣花园');
  assert.equal(metrics.tier,0);assert(await get(()=>matchMedia('(pointer:coarse)').matches));
  const skill=await center('[data-slot="1"]');
  await tap('[data-slot="1"]');const relay=await run(43);
  assert.equal(await get(()=>office99.sim.batch?.objects),4);
  await screenshot('phone');
  await tap('#report');await p.waitForFunction(()=>office99.app.menu==='log',null,{timeout:2800});
  const detail=await get(()=>{const c=document.querySelector('#content');return {w:c.clientWidth,flow:c.scrollWidth,summary:c.querySelector('.totals').innerText,damage:c.querySelector('.substats').innerText}});
  assert(detail.w+1>=detail.flow&&detail.damage.includes(1560)&&detail.summary.includes(558),JSON.stringify(detail));
  await screenshot('phone-log');
  await tap('#close');await tap('#reset');await run(28);
  const stick=await center('#stick'),s1=finger(stick,1,22,-7),s2=finger(skill,2);
  const before=await run(0);
  await touch('Start',[finger(stick,1)]);await touch('Move',[s1]);
  await touch('Start',[s1,s2]);await touch('Move',[s1,finger(skill,2,1,-30)]);await p.waitForFunction(()=>office99.app.aim?.point!=null,null,{timeout:1400});const blocked=await run(5);
  assert(blocked.p.x>before.p.x&&blocked.aim?.slot===1&&!blocked.aim.valid,JSON.stringify(blocked));
  await screenshot('touch-wall');
  await touch('Move',[s1,finger(skill,2,-7,-13)]);const aimed=await run(1);
  assert(aimed.aim?.valid&&Math.abs(aimed.aim.x+40.85)>.15,JSON.stringify(aimed));
  await screenshot('touch-aim');
  await touch('End',[]);const cast=await run(18);
  assert.equal(cast.acts[1],before.acts[1]+1);assert(!cast.aim);
  await tap('#reset');await run(30);
  const origin=await run(0);
  await touch('Start',[s2]);await run(1);
  await touch('Move',[finger(await center('#cancel'),2)]);const cancel=await run(2);assert(!cancel.aim);
  await touch('End',[]);const after=await run(3);assert.deepEqual(after.acts,origin.acts);
  const landscape=[];
  for(const [w,h] of [[852,393],[360,690],[812,375]]){
   await p.setViewportSize({width:w,height:h});await p.waitForFunction(k=>office99.view.w===k,w);
   await run(1);await tap('#map');await p.waitForFunction(()=>office99.app.menu==='map');await click('[data-jump="11"]');
   await run(3);await tap('[data-slot="1"]');const last=await run(46);
   const b=await get(()=>office99.sim.batch?.objects);
   landscape.push([w,h,b,last.options.tier,last.render.tier]);
   if(b!==4)throw Error(JSON.stringify(last));
   await screenshot('relay-'+w);await tap('#reset');await run(29);
  }
  record('touch',{metrics,detail,relay:relay.log,blocked:blocked.aim,aimed:aimed.aim,cast:cast.acts,after:after.acts,landscape});
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:false});await cdp.detach();
 }
 if(stages.includes('http')){
  const room=await preview('127.0.0.1',{check:true});
  let status;
  try{
   await ctx.setOffline(false);
   await p.route('**/*',r=>r.request().url().startsWith(room.origin+'/')?r.continue():r.abort());
   await p.goto(room.home);
   const qr=await get(()=>document.querySelector('img').naturalWidth);
   assert(qr>60&&room.qr);
   const h=await open(room.url+'#garden',844,390);
   await hero('lecturer');await jump(10);await click('#sound');await p.waitForFunction(()=>office99.snapshot().audio.fx>0,null,{timeout:5500});
   await click('[data-slot="1"]');const cast=await run(44);
   const batch=await get(()=>office99.sim.batch?.objects);assert.equal(batch,4);
   await screenshot('http');
   await click('#book');
   const [detail]=await Promise.all([p.waitForEvent('popup',{timeout:4500}),click('[data-clinic]')]);
   await detail.waitForFunction(()=>window.office99?.snapshot().steps===0,null,{timeout:5300});
   await detail.locator('#knock').click();assert.equal(await detail.evaluate(()=>office99.snapshot().rank),1);
   await detail.locator('#to-garden').click();
   await detail.waitForFunction(()=>window.office99?.app?.s?.id==='lecturer',null,{timeout:5300});
   await detail.close();
   status={...h,qr,repairReturned:true,port:room.port,bytes:room.bytes,gzip:room.gzip,realm:'127.0.0.1',audio:cast.audio,objects:batch};
  }finally{
   await room.close();const code=await released(room.port);
   if(status)record('http',{...status,closed:code});await ctx.setOffline(true);
  }
 }
 if(errors.length)throw Error(errors.join(' / '));console.log('PASS');
},'play');
