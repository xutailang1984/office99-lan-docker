// Follow the visible six stops with actual UI clicks and key events. Only the
// animation clock is stepped. Never place the player, select a victim in the
// simulation, change the monsters, pause the other nine players or grant XP.
import {smiteDamage} from '../../server/moba/progression.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,uri,out,playable} from './chrome.mjs';
import {openers} from './habitats.js';
const target=process.argv[2]||playable;
const items=[],external=[],save=()=>fs.writeFileSync(out+'/player-jungle.json',JSON.stringify({items,external},null,2));
await local(async(p,ctx,errors)=>{
 ctx.on('request',req=>{if(/^https?:/.test(req.url()))external.push(req.url())});
 const state=async(code,n=0)=>p.evaluate(([code,n])=>{
  const o=office99,s=o.sim;
  if(n)o.step(n);
  const q=s.teamCamps.ally.find(v=>v.site.code===code);
  const health=q.pack.map(a=>Math.ceil(a.hp));
  return {t:s.t,going:!!s.goal||!!s.paths.length,x:s.p.x,z:s.p.z,level:s.p.level,hp:s.p.hp,xp:s.p.xp,amt:s.p.farm,
   health,sustain:s.p.level>=2&&!s.cooldown(2),ready:!s.active&&!s.cooldown(4),casts:s.stats.acts.slice(),shoot:s.aimInfo(0)?.target?.title,
   gl:o.view.renderer.getContext().getError(),errors:o.app.errors.length,bonus:document.querySelector('#bonus').textContent};
 },[code,n]);
 for(const hero of ['courier','mechanic'])for(const [kind,order]of Object.entries(openers)){
  await p.goto(uri(target)+'?hero='+hero+'&mode=match&layer=jungle&route='+kind);
  await p.waitForFunction(()=>window.office99?.app.menu==='map');
  const meta=await p.evaluate(()=>{office99.freeze();const s=office99.sim;return {seed:s.seed,bots:s.captains.length,hero:s.id,t:s.t}});
  assert.equal(meta.bots,9);assert.equal(meta.hero,hero);assert.equal(meta.t,0);
  const row={...meta,kind,stops:[]};items.push(row);
  for(const [j,key]of order.entries()){
   if(j)await p.keyboard.press('m');
   const btn=p.locator('[data-camp]').nth(j);
   assert.equal(await btn.evaluate(b=>office99.sim.everyone[+b.dataset.camp].site.code),key);
   await btn.click();
   let r=await state(key);
   for(let i=0;i<43&&(r.going||r.t<901);i++)r=await state(key,Math.min(30,r.t<901?901-r.t:30));
   const a=r;assert(!r.going&&r.hp&&r.health.every(Boolean)&&r.shoot,JSON.stringify([hero,kind,key,a]));
   if(j===2)await p.screenshot({path:out+'/arrival-'+hero+'-'+kind+'.jpg',quality:91});
   if(r.sustain){await p.keyboard.press('e');r=await state(key)}
   await p.keyboard.down('Space');
   try{
    for(let k=0;k<104&&r.hp>0&&r.health.some(Number);k++){
     if(r.health.some(v=>v>0&&v<=smiteDamage(r.level))&&r.ready){
      await p.keyboard.up('Space');await p.keyboard.press('f');await p.keyboard.down('Space');
     }
     r=await state(key,7);
    }
   }finally{await p.keyboard.up('Space')}
   const record={key,start:a,end:r};row.stops.push(record);save();
   console.log(hero,kind,key,Math.round(r.t/3)/10,r.amt,r.xp,r.casts[4],r.health);
   assert(!r.gl&&!r.errors&&r.hp>0&&r.health.every(v=>!v),JSON.stringify(record));
   assert(Math.hypot(a.x-r.x,a.z-r.z)<.01);
  }
  const end=row.stops.at(-1).end;
  assert(end.casts[2]>=2&&end.casts[4]>=1&&end.casts[0]>0&&end.xp===846&&end.level===4&&end.amt===8);
  assert.equal(await p.evaluate(()=>office99.sim.captains.length),9);
  await p.screenshot({path:out+'/first-clear-'+hero+'-'+kind+'.jpg',quality:91});
 }
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);save();console.log('PASS',items.length,'player openings');
},'player-jungle');
