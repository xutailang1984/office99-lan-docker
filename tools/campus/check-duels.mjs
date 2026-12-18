// Keep the playable, two-seat local mode and its comparison sheet on
// the same level, items and real timings as the network simulator.
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/pace.js';
import '../../docs/lineup/rivals.js';
import '../../docs/lineup/teams.js';
import {comparison,Sparring,levels} from './duels.js';
import {comparePanel,resultPanel} from './opponents.js';
import {League} from './match.js';
import {ITEMS,upgradePrice,stats,RECOMMENDED,KEYS} from '../../server/moba/catalog.mjs';
import {dist,ticks} from '../../server/moba/combat.mjs';
import {plan,parameters} from '../../server/moba/progression.mjs';

globalThis.O99_FACES=Object.fromEntries(O99_RIVALS.ids.map(k=>[k,k+'.png']));
const {ids,openings}=O99_RIVALS;
let count=0,shields=0,levelsChecked=0;
const usable=map=>assert(!/undefined|NaN|Infinity/.test(map.join(' ')));
for(const id of ids){
 const s=new League(id);
 const p=s.p;
 for(const v of [...s.teams.ally,...s.teams.bot]){
  v.gold=0;v.items=[];v.itemRanks={};v.spent=v.gear=0;
  for(let i=0;i<3;i++){
   const item=RECOMMENDED[v.art][i];
   v.gold+=ITEMS[item].price-1;s.refresh(v);assert.equal(v.items.length,i);
   v.gold++;s.refresh(v);assert.equal(v.items[i],item);assert.equal(v.spent,v.gold);
  }
  v.gold=1e5;s.refresh(v);assert.equal(v.gear,6);assert(v.allUpgraded);
  assert.equal(v.spent,v.items.reduce((sum,k)=>sum+ITEMS[k].price+upgradePrice(k),0));
  for(let lv=1;lv<=15;lv++){
   v.xp=O99_PACE.gates[lv-1];s.refresh(v);
   assert.deepEqual(v.skillRanks,plan(lv));assert.equal(v.level,lv);
   const expected=stats({heroId:v.art,items:v.items,itemRanks:v.itemRanks,level:lv});
   assert.deepEqual(v.stats,{...expected,health:expected.hp,mr:expected.magicResist});levelsChecked++;
  }
 }
 assert(p.hp>0&&p.hp<=p.max);
 usable(comparePanel({s}));
 assert.equal(comparison(id,1,{foe:'<bad>',gap:-7}).gap,7);
 for(const foe of ids)if(foe!==id)for(const level of levels)for(const gear of [0,1])for(const gap of openings){
  const choice={id,foe,level,gear,gap};
  const w=new Sparring(choice,true),bot=w.partner;
  assert.deepEqual(w.duel,choice);
  assert.equal(w.everyone.length,2);assert.equal(w.positionBots.size,1);
  assert(w.free(w.p,bot.p,.65));assert.equal(dist(w.p,bot.p),gap);
  w.advance();assert.equal(w.t,0);assert(!w.liveRound&&!bot.active);
  for(const actor of [w,bot]){
   const base=stats({heroId:actor.id,level,items:gear?RECOMMENDED[actor.id]:[]});
   assert.equal(actor.p.hp,base.hp);assert.equal(actor.mana,base.mana);
   assert.equal(actor.assist,false);
   assert.deepEqual(actor.p.skillRanks,plan(level));
   for(const [j,k] of KEYS.entries()){
    const a=actor.getCast(j+1),v=parameters(actor.id,k,actor.learned(j+1));
    assert.equal(a.cost,v.cost);assert.equal(a.cd,v.cd*(1-base.haste));
   }
  }
  usable(comparePanel({s:w}));
  w.dir.x=.1;w.advance();w.dir.x=0;
  assert.equal(w.t,1);assert.equal(w.partner.stats.acts.reduce((a,b)=>a+b),0);
  while(!w.outcome&&w.t<ticks(18)){
   if(w.t%4===0&&!w.active){
    for(const slot of w.choices(bot.p))if(w.request(slot,{x:bot.p.x,z:bot.p.z,target:bot.p.id},true))break;
   }
   w.advance();
   for(const v of w.everyone)assert(Number.isFinite(v.x+v.z+v.hp)&&v.hp>=0&&v.hp<=v.max);
  }
  assert(w.outcome);const end=w.t;w.advance();assert.equal(end,w.t);
  assert(w.damage.every((value,i)=>value>=w.burst[i]&&Number.isFinite(value)));
  assert(w.locks.every(v=>v<=w.t));
  for(const [i,hits]of w.hitsLanded.entries())assert.equal(w.damage[i]>0,hits>0);
  shields+=Number(w.everyone.some(v=>v.shield>0));usable(resultPanel(w));count++;
 }
 console.log(id,count,'/ 2160',new Date().toISOString());
}
assert.equal(count,2160);assert.equal(levelsChecked,1500);
console.log({count,levelsChecked,shields});
