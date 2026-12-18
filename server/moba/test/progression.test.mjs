import assert from 'node:assert/strict';
import test from 'node:test';
import {MobaWorld} from '../world.mjs';
import {HERO_IDS,KEYS,defaultTeam,RULES,stats,canLearn} from '../catalog.mjs';
import {parameters,plan,natural,period,mitigation,baseHit,skillLine,STUDY,LEVEL_CAP,DISTANCE} from '../progression.mjs';
import {rankedCast,ticks} from '../kits.mjs';

const roster=[...defaultTeam(0),...defaultTeam(1)].map((heroId,i)=>({id:'seat'+i,heroId,team:i<5?0:1,connected:true}));
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' != '+b);
function world(id,level=4,d=3,other){
 const w=new MobaWorld({roster});
 w.botAt=w.nextWave=1e5;
 const h=w.heroes.find(u=>u.heroId===id);
 const e=w.heroes.find(u=>u.team!==h.team&&(!other||other===u.heroId));
 for(const u of [h,e]){
  u.level=level;u.skillRanks=plan(level);u.exitBoost=false;w.refreshStats(u);u.hp=u.maxHp;u.mana=u.maxMana;
 }
 Object.assign(h,{x:0,z:0});Object.assign(e,{x:d,z:0});
 return {w,h,e,c:w.fighter(h.id)};
}
const advance=(w,n)=>{for(let i=0;i<n;i++)w.step()};
const cast=(w,h,key,e)=>assert(w.input(h,{type:'cast',skill:key,target:e.id,x:e.x,z:e.z}).ok);
test('published base stats, max rank, resource pools and all fifteen study points',()=>{
 assert.equal(RULES.maxLevel,15);
 for(const [id,hp,mp,ad,speed,range,as] of [
  ['stapler',3318,600,175,365,825,.12],['archer',3362,600,166,370,825,.1],
  ['printer',3295,640,172,360,650,.05],['lecturer',3328,640,172,360,650,.05],
  ['guardian',3628,0,175,385,225,0],['custodian',3547,0,176,380,240,0],
  ['broadcaster',3504,600,174,380,250,0],['barista',3539,600,180,375,225,0],
  ['mechanic',3475,580,171,385,225,.05],['courier',3468,580,175,385,200,.05]
 ]){
  const b=natural(id);
  assert.deepEqual([b.hp,b.mana,b.attack,b.armor,b.magicResist,b.attackSpeed,b.crit,b.critScale],[hp,mp,ad,150,75,as,0,1.85]);
  close(b.speed*55,speed);close(b.range*DISTANCE,range);
  const hero={heroId:id,level:0,skillRanks:plan(0),items:[]};
  let prev=b;
  for(let level=1;level<=LEVEL_CAP;level++){
   const key=KEYS[STUDY[level-1]-1];
   hero.level=level;
   assert(canLearn(hero,key));hero.skillRanks[key]++;
   assert.deepEqual(hero.skillRanks,plan(level));
   assert(!KEYS.some(k=>canLearn(hero,k)));
   const now=stats(hero);
   assert(now.hp>=prev.hp&&now.armor>=prev.armor&&now.magicResist>=prev.magicResist&&now.attack>=prev.attack);
   assert(now.interval<=prev.interval&&now.power===0&&now.mana>=prev.mana);
   assert.equal(now.baseHp,now.hp);assert.equal(now.baseAttack,now.attack);
   close(now.manaRegen,mp/200*(1+(level-1)/14));
   prev=now;
  }
  assert.deepEqual(plan(15),{q:6,e:6,r:3});assert.equal(prev.mana,mp*2);
  assert.equal(stats({...hero,items:['battery']}).mana,mp?mp*2+100:0);
 }
});
test('same-level naked stats do not count as bonus AD, AP or bonus health',()=>{
 for(const id of HERO_IDS)for(const level of [1,4,8,12,15]){
  const {c,h}=world(id,level);assert.equal(c.extraHP,0);
  const naked=stats(h);
  const equipped=stats({...h,items:['stapler','battery']});
  for(const key of KEYS){
   const r=parameters(id,key,plan(level)[key]);
   close(baseHit(r,naked),(r.hit||0)+(r.total||0)*naked.attack);
   close(baseHit(r,equipped)-baseHit(r,naked),((r.bonus||0)+(r.total||0))*66+(r.power||0)*135);
   assert(!/NaN|undefined/.test(skillLine(id,KEYS.indexOf(key)+1,r.rank,level)));
  }
 }
 close(mitigation(602),.5);close(mitigation(-15),1);close(period(2.6),1/3);
});
for(const id of HERO_IDS)test(id+' uses all 15 ranked costs, windups, cooldowns and delayed data across a hand-off',()=>{
 for(const [index,key] of KEYS.entries())for(let rank=1;rank<=(key==='r'?3:6);rank++){
  const {w,h,e,c}=world(id,15);
  h.skillRanks[key]=rank;
  const def=rankedCast(id,key,rank),v=parameters(id,key,rank),mp=h.mana;
  assert.equal(c.learned(index+1),rank);assert.equal(def.cd,v.cd);
  cast(w,h,key,e);assert.equal(h.mana,mp-v.cost);close(h.cooldowns[key],v.cd);
  assert.equal(w.casts[0].rank,rank);assert.equal(w.casts[0].action.rank,rank);
  assert.equal(w.casts[0].action.recovery,ticks(def.recovery));
  advance(w,ticks(def.wind)-1);assert.equal(e.hp,e.maxHp);
  assert.equal(w.casts.length,1);
  const after=new MobaWorld({state:JSON.parse(JSON.stringify(w.serialize()))});
  advance(w,42);advance(after,42);
  assert(MobaWorld.validate(w.serialize()));
  assert.equal(after.entity(e.id).hp,e.hp);assert.equal(after.entity(h.id).mana,h.mana);
  assert.deepEqual(JSON.parse(JSON.stringify(after.entity(h.id).combat)),JSON.parse(JSON.stringify(h.combat)));
 }
});
test('a projectile keeps the paid rank when the player learns a new one in flight',()=>{
 const {w,h,e}=world('printer',8,8);
 h.skillRanks={q:1,e:1,r:1};
 cast(w,h,'q',e);advance(w,13);assert(w.input(h,{type:'learn',skill:'q'}).ok);
 const saved=w.serialize(),next=new MobaWorld({state:saved});advance(next,23);
 close(next.entity(h.id).damage,570*mitigation(stats(e).magicResist));
 assert.equal(next.entity(h.id).skillRanks.q,2);close(next.entity(h.id).cooldowns.q,5);
 assert.throws(()=>{saved.heroes.find(x=>x.id===h.id).combat.beats[0].rank=7;MobaWorld.validate(saved)});
});
test('dash distance scales with skill rank only, stance grants one stored dash for four seconds',()=>{
 const {w,h,c}=world('courier',15);
 for(let i=1;i<=6;i++){
  h.skillRanks.q=i;
  for(const ratio of [.35,.55,.93]){
   h.hp=h.maxHp*ratio;
   close(c.shape(1)[1]*DISTANCE,350+(i-1)*20);close(c.shape(2)[1],4.6);
  }
 }
 advance(w,1);h.hp=h.maxHp*.35;advance(w,1);
 assert(c.reCast(1));assert(MobaWorld.validate(w.serialize()));
 advance(w,119);assert(c.reCast(1));advance(w,1);assert(!c.reCast(1));
});
test('full deployment grants eight rounds, 400 points of each defence and no permanent range',()=>{
 const {w,h,e,c}=world('stapler',15,8);
 cast(w,h,'r',e);advance(w,22);
 assert.equal(c.marks.belt.ammo,8);assert.equal(h.perks.fortifyArmor,400);
 for(let i=0;i<8;i++){
  w.attack(h,e);advance(w,11);assert.equal(c.marks.belt?.ammo??0,7-i);
  assert(MobaWorld.validate(w.serialize()));
  advance(w,16);
 }
 assert.equal(c.attackRange(),10);assert(!h.perks.fortified);
});
test('a melee hero can hit the near edge of the exposed core without walking through it',()=>{
 const {w,h}=world('courier',15);
 const core=w.units.find(u=>u.kind==='core'&&u.team!==h.team);
 for(const u of w.units)if(u.team===core.team&&['tower','inhibitor'].includes(u.kind)){u.hp=0;u.respawnAt=999}
 Object.assign(core,{x:4,z:0,attackAt:999});w.time=700;
 assert(w.attackableStructure(core));
 assert(w.input(h,{type:'attack',target:core.id}).ok);advance(w,14);
 assert(core.hp<core.maxHp);assert.equal(h.x,0);
});
test('single attack at the published edge connects, a centre one hundredth of a grid unit beyond misses',()=>{
 for(const id of HERO_IDS)for(const more of [0,.01]){
  const {w,h,e,c}=world(id,8);
  e.x=c.attackRange()+more;
  w.attack(h,e);advance(w,37);
  assert.equal(e.hp<e.maxHp,more===0,id+' '+more);
 }
});
test('the charged range, recast and captain controls do not leak into later lives',()=>{
 const {w,h,e,c}=world('custodian',8);
 c.charge(1);cast(w,h,'r',e);advance(w,22);assert(c.marks.fleet);
 w.damage(e,h,h.maxHp*2,'attack','true');assert.equal(h.hp,0);
 const again=w.fighter(h.id);
 assert(!again.marks.fleet);assert.equal(again.meter,0);assert.equal(again.reCast(3),'');
});

test('projector stacks fade independently per target and survive a hand-off',async()=>{
 const {heatLayers,HEAT_STEP}=await import('../combat.mjs');
 const {w,h,e,c}=world('lecturer',4,3);
 const f=c.entity(e.id);
 for(let j=0;j<5;j++)c.skill(f,5,'ap','pulse');
 const alt=w.heroes.find(u=>u.team!==h.team&&u!==e);
 c.skill(c.entity(alt.id),2,'ap','pulse');
 assert.equal(c.gauge,6);assert.equal(e.perks.heatN,5);
 advance(w,89);assert.equal(heatLayers(e.perks,w.tick),5);
 const next=new MobaWorld({state:w.serialize()});
 advance(next,1);
 const actor=next.fighter(h.id),enemy=actor.entity(e.id);
 assert.equal(heatLayers(enemy.perks,actor.t),4);
 assert.equal(heatLayers(next.entity(alt.id).perks,actor.t),0);
 assert.equal(actor.gauge,5);
 advance(next,HEAT_STEP);
 assert.equal(heatLayers(enemy.perks,actor.t),3);
 const raw=5+3*(await import('../progression.mjs')).growth(h.level,10,20);
 const before=enemy.hp;
 actor.skill(enemy,5,'ap','pulse');
 close(before-enemy.hp,raw*mitigation(stats(e).magicResist));
 assert.equal(enemy.perks.heatN,4);assert.equal(actor.gauge,5);
 advance(next,90+4*HEAT_STEP);
 assert.equal(heatLayers(enemy.perks,actor.t),0);assert.equal(actor.gauge,0);
});

test('every role has six distinct purchases, keeping the first three items',async()=>{
 const {ITEMS,RECOMMENDED,equipmentOrder}=await import('../catalog.mjs');
 for(const id of HERO_IDS)for(const magic of [true,false]){
  const list=equipmentOrder(id,magic).slice(0,RULES.itemSlots);
  assert.equal(new Set(list).size,6,id);
  assert(list.every(q=>ITEMS[q]?.price>0));
  assert.deepEqual(list.slice(0,3),RECOMMENDED[id]);
  const hero={heroId:id,level:15,items:list,itemRanks:Object.fromEntries(list.map(k=>[k,1]))};
  assert(Object.values(stats(hero)).every(Number.isFinite));
  if(!natural(id).mana)assert.equal(stats(hero).mana,0);
 }
});
