import test from 'node:test';
import assert from 'node:assert/strict';
import {strip,at} from '../combat.mjs';
import {landingDistance} from '../network-combat.mjs';
import {MobaWorld} from '../world.mjs';
import {KEYS,HEROES,HERO_IDS,ROLE_IDS,ROLE_HEROES,RECOMMENDED,defaultTeam,stats} from '../catalog.mjs';
import {distance,MAP} from '../map.mjs';
const roster=(a=defaultTeam(0),b=defaultTeam(1))=>[...a,...b].map((heroId,i)=>({id:'h'+i,heroId,team:i<5?0:1,connected:true,bot:false}));
function arena(id){const w=new MobaWorld({roster:roster()});w.nextWave=w.botAt=99999;const h=w.heroes.find(h=>h.heroId===id),enemy=w.heroes.find(e=>e.team!==h.team),ally=w.heroes.find(e=>e.team===h.team&&e!==h);for(const e of w.heroes){e.level=6;e.skillRanks={q:1,e:1,r:1};w.refreshStats(e);e.hp=e.maxHp;e.mana=e.maxMana;}Object.assign(h,{x:0,z:0,hp:h.maxHp-300});Object.assign(enemy,{x:3,z:0});Object.assign(ally,{x:0,z:2,hp:ally.maxHp-300});return{w,h,enemy,ally};}
const cast=(w,h,key,target)=>w.command(h.id,{seq:h.lastSeq+1,type:'cast',skill:key,x:target?.x??4,z:target?.z??0,target:target?.id});
const advance=(w,n)=>{for(let i=0;i<Math.ceil(n*30);i++)w.step(1/30);};

test('catalog inherited names cannot become heroes, gear or spells or corrupt checkpoints',()=>{for(const id of ['constructor','toString','__proto__','hasOwnProperty']){const r=roster();r[0].heroId=id;assert.throws(()=>new MobaWorld({roster:r}));const w=new MobaWorld({roster:roster()}),h=w.heroes[0],gold=h.gold,mana=h.mana;assert.equal(w.buy(h,id).code,'INVALID_ITEM');assert.equal(w.cast(h,id,{}).code,'INVALID_SKILL');assert.equal(h.gold,gold);assert.equal(h.mana,mana);assert(MobaWorld.validate(w.serialize()));let state=w.serialize();state.heroes[0].heroId=id;assert.throws(()=>MobaWorld.validate(state));state=w.serialize();state.heroes[0].items=[id];assert.throws(()=>MobaWorld.validate(state));}});
test('ten heroes have two variants per role, complete beginner-readable skills and gear',()=>{assert.equal(HERO_IDS.length,10);for(const role of ROLE_IDS)assert.equal(ROLE_HEROES[role].length,2);for(const [id,h]of Object.entries(HEROES)){assert.deepEqual(Object.keys(h.skills),KEYS);assert(h.passive&&h.basic.gesture);assert(RECOMMENDED[id].length===3);assert(h.style&&h.weakness);for(const s of Object.values(h.skills)){assert(['self','direction','point','enemy','ally'].includes(s.target));assert(s.icon&&s.name.length<=6);assert(s.hint.length<=60);}}});
test('all 32 role combinations support mirrors and checkpoints; two heroes in one role are rejected',()=>{for(let mask=0;mask<32;mask++){const team=ROLE_IDS.map((r,i)=>ROLE_HEROES[r][mask>>i&1]),w=new MobaWorld({roster:roster(team,team)});assert.equal(w.heroes.length,10);assert.deepEqual(new MobaWorld({state:w.serialize()}).serialize(),w.serialize());}const r=roster();r[1].heroId='archer';assert.throws(()=>new MobaWorld({roster:r}));const w=new MobaWorld({roster:roster()});w.heroes[1].heroId='archer';assert.throws(()=>MobaWorld.validate(w.serialize()));});
const forTicks=(w,n)=>{for(let j=0;j<n;j++)w.step()};
const outcome={
 stapler:[a=>a.marks.haste,a=>a.p.shield>0,a=>a.marks.belt?.ammo===6],
 archer:[a=>a.marks.fan,(a,u)=>u.slowUntil>a.world.time&&u.spottedUntil>a.world.time,(a,u)=>u.stunUntil>a.world.time],
 printer:[(a,u)=>u.perks?.inkN===1,(a,u)=>u.stunUntil>a.world.time,(a,u)=>u.perks?.inkN===3],
 lecturer:[(a,u)=>u.perks?.heatN===5,a=>a.marks.vortex,a=>a.marks.show&&a.p.perks.lampHp>0],
 courier:[a=>a.marks.knock&&a.p.x>4,(a,u)=>u.hp<u.maxHp&&a.p.hp>a.p.max-250,(a,u)=>u.perks?.volt>a.t],
 mechanic:[a=>a.marks.knock,a=>a.marks.overdrive?.rate===2,a=>a.marks.redline&&a.gauge>0],
 guardian:[a=>a.marks.knock,a=>a.marks.orbit,(a,u)=>a.marks.seal&&u.hp<u.maxHp],
 custodian:[(a,u)=>u.hp<u.maxHp,a=>a.marks.haste,a=>a.marks.fleet],
 barista:[a=>a.marks.knock&&a.p.shield>0,(a,u)=>Math.abs(u.stunUntil-(8/30+1))<1e-5&&u.stunUntil<a.world.time,a=>a.marks.spin],
 broadcaster:[a=>a.marks.dream,(a,u)=>u.perks?.harmonyN===1,(a,u,b)=>b.shield>0&&b.cleanUntil>a.t]
};
for(const id of HERO_IDS)for(const [index,key]of KEYS.entries()){
 test(id+' '+key+' spends once, resolves after windup and survives transfer before and after release',()=>{
  const {w,h,enemy,ally}=arena(id),def=HEROES[id].skills[key],mp=h.mana;
  assert.equal(cast(w,h,key,enemy).ok,true);
  assert.equal(h.mana,mp-def.mana);
  const at=Math.round(def.wind*30);
  assert(at>=3&&def.recovery>.3&&def.lock>0);
  const hp=enemy.hp;
  forTicks(w,at-1);
  assert.equal(enemy.hp,hp);assert.equal(w.casts.length,1);
  let resumed=new MobaWorld({state:JSON.parse(JSON.stringify(w.serialize()))});
  for(let i=0;i<34;i++){
   w.step();resumed.step();
   assert.equal(w.casts.length,0);
   if(i===0&&id==='barista'&&key==='e')assert(enemy.stunUntil>w.time);
   const f=w.fighter(h.id);
   assert(MobaWorld.validate(w.serialize()));
   if(i===4||i===14)resumed=new MobaWorld({state:JSON.parse(JSON.stringify(resumed.serialize()))});
   const own=resumed.entity(h.id),foe=resumed.entity(enemy.id);
   assert.deepEqual(JSON.parse(JSON.stringify(f.combat)),JSON.parse(JSON.stringify(own.combat)));
   assert.equal(foe.hp,enemy.hp);assert.equal(h.hp,own.hp);
   assert.equal(h.mana,own.mana);assert.equal(h.cooldowns[key],own.cooldowns[key]);
  }
  assert.equal(w.events.filter(e=>e.kind==='cast'&&e.source===h.id).length,1);
  assert(outcome[id][index](w.fighter(h.id),enemy,ally),id+' '+key);
 });
}
test('the HUD reports deployment, dynamic range, remaining shells and cancellation without paying twice',()=>{
 const {w,h,enemy}=arena('stapler'),hud=()=>w.playerState(h.id).combat;
 assert(cast(w,h,'q',h).ok);advance(w,.35);assert(h.cooldowns.q>w.time);
 assert(cast(w,h,'r',enemy).ok);advance(w,.65);
 assert.equal(hud().attackRange,15);assert.equal(hud().recast.r,'撤台');assert.match(hud().label,/6 发/);
 assert(h.cooldowns.q<=w.time+.001);
 assert.equal(w.input(h,{type:'move',x:8,z:0}).code,'DEPLOYED');
 w.attack(h,enemy);advance(w,.4);assert.match(hud().label,/5 发/);
 const mp=h.mana,cd=h.cooldowns.r;
 assert(cast(w,h,'r',enemy).ok);assert.equal(h.mana,mp);assert.equal(h.cooldowns.r,cd);
 assert.equal(hud().attackRange,10);assert(!hud().deployed);
});
test('a slow does not prevent normal attacks, root blocks a dash and silence leaves basic attacks',()=>{
 const {w,h,enemy}=arena('courier');enemy.x=2;
 w.control(enemy,h,'root',1);assert.equal(cast(w,h,'q',enemy).code,'ROOTED');
 assert.equal(w.input(h,{type:'move',x:2,z:0}).code,'ROOTED');
 w.control(enemy,h,'silence',.4);assert.equal(cast(w,h,'e',enemy).code,'SILENCED');
 w.attack(h,enemy);advance(w,.32);assert(enemy.hp<enemy.maxHp);
 advance(w,.18);assert(cast(w,h,'e',enemy).ok);
});
test('courier gains a stored dash at a health notch, banks healing and consumes only the stored cooldown',()=>{
 const {w,h,enemy}=arena('courier');advance(w,.1);
 assert(cast(w,h,'q',enemy).ok);advance(w,.5);
 w.damage(enemy,h,h.hp-.34*h.maxHp,'attack','true');advance(w,.1);
 const a=w.fighter(h.id),cd=h.cooldowns.q;assert.equal(a.tier,3);assert(a.reCast(1));
 w.heal(h,h,.12*h.maxHp);assert.equal(h.hp,.4*h.maxHp);assert(h.perks.reserve>0);
 const bank=h.perks.reserve;
 w.damage(enemy,h,12,'attack','true');assert.equal(h.perks.reserve,bank-12);
 assert(cast(w,h,'q',enemy).ok);assert.equal(h.cooldowns.q,cd);assert(!a.reCast(1));
 w.heal(h,h,.4*h.maxHp);assert.equal(h.hp,.7*h.maxHp);
});
test('a death retires delayed seals and temporary statuses before respawn',()=>{
 const {w,h,enemy}=arena('printer');cast(w,h,'r',enemy);advance(w,.31);assert(h.combat.beats.length>0);
 h.perks={ink:100,inkN:3,inkAmount:36};h.rootUntil=1;
 const restored=new MobaWorld({state:w.serialize()});assert.deepEqual(h.combat,restored.entity(h.id).combat);
 w.damage(enemy,h,99999);h.respawnAt=w.time+.1;advance(w,.2);
 assert.equal(h.rootUntil,0);assert.deepEqual(h.perks,{});assert.deepEqual(h.combat.beats,[]);
 assert.equal(enemy.hp,enemy.maxHp);
});
test('all ten bots leave fountains, use valid role paths and can continue without mana',()=>{const w=new MobaWorld({roster:roster()});for(const h of w.heroes)h.bot=true;advance(w,20);for(const h of w.heroes){assert(distance(h,MAP.spawn[h.team])>9,h.heroId);h.mana=0;assert.doesNotThrow(()=>w.bot(h));}});
test('root arriving during dash windup prevents displacement at resolution',()=>{for(const [id,key]of [['stapler','r'],['courier','q'],['courier','r'],['guardian','r']]){const{w,h,enemy}=arena(id);assert(cast(w,h,key,enemy).ok);w.control(enemy,h,'root',2);advance(w,.3);assert.equal(h.x,0,id+' '+key);}});
test('silence during attack windup preserves the already started basic attack',()=>{const{w,h,enemy}=arena('archer');const hp=enemy.hp;w.attack(h,enemy);assert(w.casts.some(c=>c.source===h.id&&c.auto));w.control(enemy,h,'silence',2);assert(w.casts.some(c=>c.source===h.id&&c.auto));advance(w,.5);assert(enemy.hp<hp);});
test('root and slow affect minion and monster locomotion without disabling attacks',()=>{const{w,h}=arena('lecturer');for(const kind of ['minion','monster']){const u={kind,x:0,z:0,radius:.5,path:[{x:5,z:0}],rootUntil:2};w.move(u,.1,5);assert.equal(u.x,0);u.rootUntil=0;u.slowUntil=2;u.slow=.5;w.move(u,.1,5);assert.equal(u.x,.25);}});
test('fountain immunity blocks displacement before position changes, while shields do not grant crowd-control immunity',()=>{const{w,h,enemy}=arena('custodian'),spawn=MAP.spawn[enemy.team];Object.assign(h,{x:spawn.x,z:spawn.z+8});Object.assign(enemy,{x:spawn.x,z:spawn.z+2});h.combat.meter=1;assert(cast(w,h,'r',enemy).ok);advance(w,1.45);assert.equal(enemy.x,spawn.x);assert.equal(enemy.z,spawn.z+2);assert.equal(enemy.stunUntil,0);Object.assign(enemy,{x:spawn.x-6,z:spawn.z+10,shield:5000,shieldUntil:10});w.control(h,enemy,'stun',1);assert(enemy.stunUntil>w.time);});


for(const id of HERO_IDS)test(id+' basic attacks reach contact after their own release and travel, never twice during recovery',()=>{
 const {w,h,enemy}=arena(id),def=w.fighter(h.id).getCast(0);
 enemy.x=def.speed?6:2;const hp=enemy.hp,wind=Math.round(def.wind*30);
 w.attack(h,enemy);
 assert.equal(h.castWindup,def.wind);assert.equal(h.recovery,def.recovery);
 assert(h.recovery>h.castWindup);
 for(let i=1;i<wind;i++){w.step();assert.equal(enemy.hp,hp);assert.equal(w.projectiles.length,0)}
 w.step();
 if(def.speed){
  assert.equal(enemy.hp,hp);assert.equal(w.projectiles.length,1);assert(MobaWorld.validate(w.serialize()));
  const resumed=new MobaWorld({state:w.serialize()});advance(resumed,.32);
  assert.equal(resumed.events.filter(e=>e.kind==='hit'&&e.style==='attack').length,1);
 }else assert(enemy.hp<hp);
 w.attack(h,enemy);advance(w,.33);
 assert.equal(w.events.filter(e=>e.kind==='hit'&&e.style==='attack').length,1);
 assert.equal(w.events.filter(e=>e.kind==='attack').length,1);
 assert.equal(w.events.filter(e=>e.shape==='melee').length,def.speed?0:1);
});
test('host transfer rejects obsolete, malformed and oversized work before resuming it',()=>{
 const {w,h,enemy}=arena('courier');assert(cast(w,h,'q',enemy).ok);
 for(const change of [
  s=>s.casts[0].key='w',s=>s.casts[0].action.id='barista',s=>delete s.casts[0].action.b,
  (s,c)=>c.gauge=4,(s,c)=>c.beats=Array(20).fill({}),(s,c)=>c.marks.board={},
  (s,c)=>c.marks.ticket={ready:0,end:120},(s,c,e)=>e.bufferedCast={skill:'w',expiresAt:1}
 ]){
  const state=w.serialize(),owner=state.heroes.find(e=>e.id===h.id);
  change(state,owner.combat,owner);
  assert.throws(()=>new MobaWorld({state}),/连招|施法/);
 }
 advance(w,.16);const state=w.serialize();state.heroes.find(e=>e.id===h.id).motion.steps=0;
 assert.throws(()=>new MobaWorld({state}),/位移/);
});
test('a player can weave a spell into any basic windup without losing that attack or paying twice',()=>{
 for(const id of HERO_IDS){
  const {w,h,enemy}=arena(id);
  enemy.x=1.85;
  w.attack(h,enemy);
  const strike=w.casts[0],mana=h.mana;
  assert(strike.auto);
  assert(cast(w,h,'q',enemy).queued,id);
  assert.equal(h.mana,mana);
  const n=Math.round(strike.at*30);
  forTicks(w,n-1);
  assert(w.casts.includes(strike),id);
  assert.equal(h.mana,mana);
  const copy=new MobaWorld({state:w.serialize()});
  for(const game of [w,copy]){
   game.step();
   const me=game.entity(h.id);
   assert(!me.bufferedCast);
   assert(!game.casts.some(c=>c.auto&&c.source===h.id));
   assert.equal(game.casts.filter(c=>c.key==='q'&&c.source===h.id).length,1,id);
   assert.equal(me.mana,mana-HEROES[id].skills.q.mana,id);
   assert(me.attackAt>game.time);
   assert(game.fighter(me.id).lastStrike>=n-1,id);
  }
 }
});
test('replacing or stopping a buffered attack combo cancels the old skill before payment',()=>{
 for(const stop of [false,true]){
  const {w,h,enemy}=arena('archer'),mana=h.mana;
  w.attack(h,enemy);
  assert(cast(w,h,'q',enemy).queued);
  if(stop)w.input(h,{type:'stop'});else assert(cast(w,h,'e',enemy).queued);
  advance(w,.7);
  assert.equal(h.cooldowns.q,0);
  assert.equal(h.cooldowns.e>0,!stop);
  if(stop)assert.equal(h.mana,mana);
  assert(!h.bufferedCast);
 }
});
test('last input during recovery pays only at release eligibility; stopping clears the buffered spell',()=>{
 for(const stop of [false,true]){
  const {w,h,enemy}=arena('printer');cast(w,h,'q',enemy);advance(w,.24);
  const mana=h.mana;
  assert(cast(w,h,'r',enemy).queued);assert(cast(w,h,'e',enemy).queued);assert.equal(h.mana,mana);
  assert(MobaWorld.validate(w.serialize()));
  if(stop)w.input(h,{type:'stop'});
  advance(w,.65);assert(!h.bufferedCast);
  assert.equal(w.events.filter(e=>e.kind==='cast'&&e.skill==='e').length,stop?0:1);
  assert.equal(h.cooldowns.r,0);assert.equal(h.cooldowns.e>0,!stop);
 }
});
test('held dash indicators use the same wall/structure clearance and tier as the landing',()=>{
 for(const [x,z]of [[-103,64],[-123,-34],[0,0]]){
  const {w,h}=arena('courier');Object.assign(h,{x,z});
  const point={x,z:z-12},goal=w.fighter(h.id).intent(1,point);
  const landing=landingDistance(w.snapshot(h.team,h.id),x,z-goal.n,false);
  assert(landing>0&&landing<=goal.n+.001);assert(Math.abs(landing-distance(h,goal.b))<.001);
  assert(cast(w,h,'q',point).ok);advance(w,.65);
  assert(Math.abs(z-h.z-landing)<.001);
  assert.equal(h.x,x);
 }
});
test('material cues are positional, deduplicated and suppressed for an interrupted release',()=>{
 for(const cancel of [false,true]){
  const {w,h,enemy}=arena('lecturer');
  assert(cast(w,h,'q',enemy).ok);
  assert.equal(w.events.find(e=>e.kind==='cast').foley,'stand');
  if(cancel)w.control(enemy,h,'stun',1);
  advance(w,.5);
  const heard=w.snapshot(h.team,h.id).events.filter(e=>e.kind==='material'&&e.foley==='frame');
  assert.equal(heard.length,cancel?0:1);
  if(!cancel)assert.equal(heard[0].at.x,3);
 }
});

test('close-range tolerance extends behind the actor without eating into frontal reach',()=>{
 for(const [n,width,from]of [[4,4.1,-.25],[4.6,2.5,-.3],[4,4.8,-1.6],[13,2.65,0]]){
  const testPoint=(x,y=0)=>strip(at(-3,2),at(0,1),at(-3+y,2+x),n,width,from);
  assert.ok(testPoint(n,width*.5)&&testPoint(from,-width*.5));
  assert.ok(!testPoint(n+.001)&&!testPoint(from-.001)&&!testPoint(n,width*.5+.001));
 }
});
