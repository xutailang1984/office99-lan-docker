import test from 'node:test';
import assert from 'node:assert/strict';
import {MobaWorld} from '../world.mjs';
import {defaultTeam,HERO_IDS,TACTICS} from '../catalog.mjs';

function fixture(){
 const roster=[...defaultTeam(0),...defaultTeam(1)].map((heroId,i)=>({id:'seat'+i,heroId,team:Math.floor(i/5),connected:true}));
 const world=new MobaWorld({roster});
 world.nextWave=world.botAt=99999;
 for(const hero of world.heroes){
  hero.level=6;hero.skillRanks={q:1,e:1,r:1};world.refreshStats(hero);hero.hp=hero.maxHp;hero.mana=hero.maxMana;
 }
 return {world,hero:id=>world.heroes.find(h=>h.heroId===id)};
}
function cast(world,hero,key,point){
 assert.ok(world.command(hero.id,{type:'cast',seq:hero.lastSeq+1,skill:key,target:point.id,x:point.x,z:point.z}).ok);
}
function advance(world,ticks){for(let i=0;i<ticks;i++)world.step(1/30);}
const position=(entity,x,z)=>Object.assign(entity,{x,z});

test('chained roots and stuns leave a usable escape window across a host handover',()=>{
 const {world,hero}=fixture(),target=position(hero('archer'),2,0);
 world.time=10;world.control(hero('guardian'),target,'stun',.65);
 world.time=10.6;world.control(hero('printer'),target,'root',1.25);
 assert.equal(target.rootUntil,11.8);
 const restored=new MobaWorld({state:world.serialize()}),runner=restored.entity(target.id);
 restored.time=11.81;
 assert.equal(restored.control(restored.entity(hero('guardian').id),runner,'stun',.9),0);
 assert.equal(restored.snapshot(runner.team,runner.id).entities.find(e=>e.id===runner.id).steady,true);
 assert.ok(restored.command(runner.id,{type:'move',seq:0,x:4,z:0}).ok);
 const start=runner.x;advance(restored,5);assert.ok(runner.x>start);
 restored.control(restored.entity(hero('printer').id),runner,'silence',1);
 assert.ok(runner.silenceUntil>restored.time);
 restored.time=12.56;assert.ok(restored.control(restored.entity(hero('guardian').id),runner,'stun',.9)>.89);
});

test('spaced controls keep full duration; weaker shields cannot prolong a stronger shield',()=>{
 const {world,hero}=fixture(),caster=hero('guardian'),enemy=position(hero('mechanic'),1,0),ally=hero('stapler');
 world.time=2;world.control(caster,enemy,'stun',.65);
 world.time=3.2;assert.ok(world.control(caster,enemy,'root',1.4)>1.39);
 world.shield(caster,ally,200,3);const until=ally.shieldUntil;
 world.time+=2;world.shield(hero('barista'),ally,100,3);
 assert.equal(ally.shield,200);assert.equal(ally.shieldUntil,until);
 world.time=until+.01;world.shield(hero('barista'),ally,100,3);assert.equal(ally.shield,100);
});

test('brace softens frontal hits on the guardian and nearby allies but leaves flanks open',()=>{
 const {world,hero}=fixture(),tank=position(hero('guardian'),0,0),ally=position(hero('stapler'),-1,0);
 const foe=position(hero('archer'),5,0);
 cast(world,tank,'e',foe);advance(world,6);
 const own=world.damage(foe,tank,30),guarded=world.damage(foe,ally,30);
 position(foe,-5,0);
 assert(Math.abs(own/world.damage(foe,tank,30)-.68)<1e-6);
 assert(Math.abs(guarded/world.damage(foe,ally,30)-.84)<1e-6);
 position(foe,5,0);position(ally,-5,0);
 assert(Math.abs(guarded/world.damage(foe,ally,30)-.84)<1e-6);
 advance(world,60);assert(!tank.combat.marks.guard);
});
test('tea relay checks missing health and range again between all three handoffs',()=>{
 const {world,hero}=fixture(),healer=position(hero('barista'),0,0);
 const allies=world.heroes.filter(h=>h.team===healer.team&&h!==healer);
 allies.forEach((h,i)=>{position(h,1,i*1.5);h.hp=h.maxHp*(.1+i*.11)});
 cast(world,healer,'r',allies[0]);advance(world,11);
 const healed=()=>world.events.filter(e=>e.kind==='heal'&&e.amount>5).map(e=>e.target);
 assert.deepEqual(healed(),[allies[0].id]);
 allies[1].hp=allies[1].maxHp;advance(world,15);
 assert.deepEqual(healed(),[allies[0].id,allies[2].id]);
 position(allies[1],20,0);allies[1].hp=1;advance(world,14);
 assert.deepEqual(healed(),[allies[0].id,allies[2].id,allies[3].id]);
 advance(world,30);assert.equal(healed().length,3);
});
test('projector advances five distinct fronts and stops on movement or silence',()=>{
 for(const interrupt of ['move','silence',null]){
  const {world,hero}=fixture(),mage=position(hero('lecturer'),0,0);
  const target=position(hero('stapler'),4,0),distant=position(hero('guardian'),8,0);
  cast(world,mage,'r',{x:8,z:0});advance(world,15);
  assert(target.hp<target.maxHp);assert.equal(distant.hp,distant.maxHp);
  advance(world,9);assert(target.rootUntil>world.time);
  if(interrupt==='move')assert(world.input(mage,{type:'move',x:0,z:2}).ok);
  if(interrupt==='silence')world.control(target,mage,'silence',1);
  advance(world,30);
  assert.equal(world.events.filter(e=>e.shape==='slice').length,interrupt?2:5);
  assert.equal(distant.hp===distant.maxHp,!!interrupt);
  assert(!mage.combat.marks.show&&!mage.combat.marks.screen);
 }
});
test('all ten hero choices describe their own play, their teammate and the counter',()=>{
 assert.deepEqual(Object.keys(TACTICS).sort(),[...HERO_IDS].sort());
 for(const tips of Object.values(TACTICS)){assert.equal(tips.length,3);assert(tips.every(s=>s.length>=8&&s.length<=27));}
});

test('a board stops one dash at the crossing and leaves walking and blink available',()=>{
 for(const kind of ['walk','blink','dash']){
  const {world,hero}=fixture(),cleaner=position(hero('custodian'),0,0),enemy=position(hero('courier'),4,0);
  cast(world,cleaner,'e',enemy);advance(world,6);
  const input=kind==='dash'?{type:'cast',skill:'q'}:kind==='blink'?{type:'summoner',skill:'d'}:{type:'move'};
  assert(world.input(enemy,{...input,x:-2,z:0}).ok);
  advance(world,20);
  if(kind==='dash'){
   assert.equal(enemy.x,1.5);assert(enemy.rootUntil>world.time);assert(!cleaner.combat.marks.board);
  }else{assert(enemy.x<1.5);assert(cleaner.combat.marks.board)}
  advance(world,35);assert(!cleaner.combat.marks.board);
 }
});
test('radio cleanses twice, blocks incoming control briefly, then allows a new slow',()=>{
 const {world,hero}=fixture(),speaker=position(hero('broadcaster'),0,1),friend=position(hero('archer'),3,0);
 const foe=position(hero('printer'),4,0),actor=world.fighter(foe.id),target=actor.entity(friend.id);
 friend.slowUntil=5;friend.slow=.3;friend.stunUntil=1;
 cast(world,speaker,'r',friend);advance(world,8);
 assert.equal(friend.slowUntil,0);assert.equal(friend.stunUntil,0);
 assert.equal(actor.lock(target,'slow',1,.5),0);assert.equal(world.control(foe,friend,'root',1),0);
 advance(world,20);assert(world.control(foe,friend,'root',1)>0);
 advance(world,2);assert.equal(friend.rootUntil,0);assert(actor.lock(target,'slow',1,.5)>0);
 assert(friend.slowUntil>world.time);
});
test('a copied hero absorbs three timed transfers into shield before health',()=>{
 function run(shield){
  const {world,hero}=fixture(),caster=position(hero('printer'),0,0),target=position(hero('archer'),3,0);
  cast(world,caster,'q',target);advance(world,14);target.hp=target.maxHp;
  position(target,7,0);target.shield=shield;target.shieldUntil=10;
  cast(world,caster,'r',{x:3,z:0});advance(world,17);
  const impacts=()=>world.events.filter(e=>e.shape==='carbon').length;assert.equal(impacts(),0);
  advance(world,1);assert.equal(impacts(),1);advance(world,6);assert.equal(impacts(),2);
  advance(world,6);assert.equal(impacts(),3);assert(!caster.combat.marks.copy);
  return {health:target.maxHp-target.hp,shield:target.shield};
 }
 const bare=run(0),small=run(10),large=run(1800);
 assert(Math.abs(bare.health-small.health-10)<.001);
 assert.equal(large.health,0);assert(Math.abs((1800-large.shield)-bare.health)<1);
});
test('a forced landing on the release tick suppresses the later action, even if it was ready',()=>{
 const {world,hero}=fixture(),tank=position(hero('guardian'),0,0),enemy=position(hero('lecturer'),3,1);
 cast(world,tank,'r',{x:5,z:0});advance(world,12);cast(world,enemy,'q',tank);
 advance(world,10);assert(enemy.motion?.forced);assert(!enemy.combat.marks.screen);
 assert(!world.events.some(e=>e.source===enemy.id&&e.shape==='screen'));
});
test('bots roll away from a diver, peel for the shooter and rally a slowed ally',()=>{
 const {world,hero}=fixture(),archer=position(hero('archer'),0,0),diver=position(hero('courier'),3,0);
 world.bot(archer);advance(world,8);assert(archer.x<0);
 position(archer,0,0);const board=position(hero('custodian'),1,0);
 world.bot(board);assert.equal(board.action,'cast_r');advance(world,30);
 assert(Math.abs(diver.z)>2);
 const support=position(hero('broadcaster'),0,1);
 archer.slow=.4;archer.slowUntil=world.time+4;
 world.bot(support);advance(world,8);
 assert(archer.hasteUntil>world.time);assert.equal(archer.slowUntil,0);
});
