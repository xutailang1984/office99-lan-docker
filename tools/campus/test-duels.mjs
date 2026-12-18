// Play the built single-file game offline. Only the timer is stepped to
// check the exact end of 18s. Navigation, casting, swapping and resuming
// run through the normal controls.
import {local,uri,out,playable} from './chrome.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const result=[],save=()=>fs.writeFileSync(out+'/duels.json',JSON.stringify(result,null,2)+'\n');
for(const [width,height]of [[1366,856],[390,844],[667,375],[320,568]]){
 const touch=width<800;
 await local(async(p,ctx,errors)=>{
  await p.setViewportSize({width,height});
  const click=sel=>p.locator(sel).first()[touch?'tap':'click']({timeout:3400});
  const snapshot=async label=>p.screenshot({path:out+'/duels-'+width+'-'+label+'.png'});
  const ready=async()=>p.waitForFunction(()=>window.office99&&!office99.app.busy&&document.querySelector('#load').hidden,null,{timeout:4800});
  const state=()=>p.evaluate(()=>{
   const {sim:s,app}=office99;
   const clip=document.getElementById('content');
   return {duel:s.duel,round:s.liveRound,t:s.t,foe:s.partner?.p.art,hp:s.p.hp,
    hits:s.hitsLanded,delta:s.damage?.map(Math.round),level:s.p.level,menu:app.menu,
    pending:app.busy,errors:app.errors,outcome:s.outcome,acts:s.stats.acts,fire:s.returnFire,
    invalid:/NaN|undefined|Infinity/.test(clip.innerText)||clip.scrollWidth>clip.clientWidth+1};
  });
  const check=async menu=>{
   await ready();const v=await state();assert.deepEqual(errors,[]);assert.deepEqual(v.errors,[]);
   assert.equal(v.menu,menu,JSON.stringify(v));assert(!v.invalid,JSON.stringify(v));return v;
  };
  await p.goto(uri(playable)+'#hero=lecturer&duel=printer&level=8');await ready();
  assert.equal(await p.evaluate(()=>innerWidth),width);
  await check('duel');await snapshot('options');
  const data={width,height,touch};result.push(data);
  const choose=(k,v)=>click('[data-compare="'+k+'"][data-value="'+v+'"]');
  const select=async key=>{
   await click('[data-practice="'+key+'"]');
   await p.waitForFunction(()=>!office99.app.busy&&office99.sim.duel&&!office99.app.menu,null,{timeout:3500});
  };
  const ids=await p.locator('[data-compare="foe"]').evaluateAll(els=>els.map(el=>el.dataset.value));
  assert.equal(ids.length,9);
  for(const id of ids){
   await choose('foe',id);await check('duel');
   assert.equal(await p.locator('[data-compare="foe"].on').getAttribute('data-value'),id);
  }
  await choose('level',15);await choose('gear',1);await choose('gap',11);await choose('foe','printer');
  await click('summary');await check('duel');
  await select('still');const v=await check('');
  assert.equal(v.t,0);assert.deepEqual(v.duel,{id:'lecturer',foe:'printer',gear:1,level:15,gap:11});
  await snapshot('ready');await click('[data-slot="3"]');
  await p.waitForFunction(()=>office99.sim.hitsLanded?.[0]>2,null,{timeout:2400});
  await snapshot('lamp');data.hit=await state();
  assert(!data.hit.fire&&data.hit.delta[0]>0&&data.hit.delta[1]===0);
  await p.evaluate(()=>{const o=office99;o.step(541);});
  await p.waitForFunction(()=>office99.app.menu==='result',null,{timeout:1800});
  data.finished=await check('result');await snapshot('end');assert(data.finished.outcome);
  await select('switch');const swap=await check('');assert.equal(swap.duel.id,'printer');assert.equal(swap.foe,'lecturer');
  await click('#map');await check('duel');await choose('gap',7);await choose('level',4);await choose('gear',0);
  await select('fight');
  await click('[data-slot="2"]');
  await p.waitForFunction(()=>office99.sim.hitsLanded?.[1]>0,null,{timeout:5200});
  data.fight=await check('');assert(data.fight.fire&&data.fight.acts[2]===1);
  await snapshot('fight');
  if(touch)await click('#reset');else await p.keyboard.press('KeyT');
  await p.waitForFunction(()=>!office99.app.busy&&office99.sim.t===0);
  const retry=await check('');assert.deepEqual(retry.delta,[0,0]);assert.equal(retry.fire,true);
  await click('#match');await check('result');
  await select('again');await check('');await click('#settings');await check('settings');
  assert.equal(await p.locator('[data-level],[data-bots],[data-cd]').count(),0);
  await click('[data-practice="back"]');const resumed=await check('');
  assert.equal(resumed.level,4);assert(!resumed.duel);
  assert(await p.evaluate(()=>office99.sim.id==='lecturer'&&!office99.app.garden&&office99.sim.everyone.length>40));
  await click(width>1024?'#guidebtn':'#book');await check('book');await click('[data-open="duel"]');await check('duel');
  await click('#close');await click('#match');await click('[data-enter="archer"]');await ready();
  await click('#pick');await check('book');await click('[data-open="duel"]');await check('duel');
  assert.equal(await p.locator('[data-practice]').count(),0);
  await click('#close');assert(await p.evaluate(()=>office99.sim.match&&office99.sim.id==='archer'));
  save();console.log(width,height,'ok',new Date().toISOString());
 },'duels',{hasTouch:touch});
}
