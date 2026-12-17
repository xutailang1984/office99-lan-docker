import test from 'node:test';
import assert from 'node:assert/strict';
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
test('the desk countdown follows entry and exit and yields to the active press',()=>{
 const {w,h}=arena('stapler'),label=()=>w.playerState(h.id).combat.label;
 assert(!label().includes('工位'));
 assert(cast(w,h,'q',h).ok);advance(w,.38);assert.match(label(),/工位 [0-9]/);
 h.x+=4;assert(!label().includes('工位'));h.x-=4;
 assert(cast(w,h,'r',{x:6,z:0}).ok);advance(w,.58);
 assert.match(label(),/连印/);assert(!label().includes('工位'));
});
const outcomes={
 stapler:[h=>h.combat.marks.desk,h=>h.combat.marks.road,h=>h.combat.marks.belt],
 archer:[(h,e)=>h.combat.marks.pin&&e.hp<e.maxHp,h=>h.x>4,(h,e)=>e.stunUntil>0&&h.damage>0],
 courier:[h=>h.combat.marks.ticket&&h.x>5&&h.damage>0,(h,e)=>e.signedBy===h.id,(h,e)=>h.x>1&&e.liftUntil>0],
 printer:[(h,e)=>h.combat.marks.copy.target===e.id,(h,e)=>e.x>4,h=>h.damage>200],
 guardian:[(h,e)=>e.silenceUntil>0,h=>h.combat.marks.guard,(h,e)=>e.stunUntil>0],
 custodian:[(h,e)=>e.slowUntil>0&&h.combat.marks.dry.length,h=>h.combat.marks.board,(h,e)=>Math.abs(e.z)>2],
 mechanic:[h=>h.healing>0&&h.damage>100,h=>h.x>4,(h,e)=>e.x>3.5&&h.combat.marks.overdrive],
 lecturer:[(h,e)=>h.combat.marks.screen&&e.slowUntil>0,h=>h.damage>40,(h,e)=>h.damage>130&&e.rootUntil>0],
 barista:[(h,e,a)=>a.hot>0&&h.healing>0,(h,e,a)=>a.coffee===2,(h,e,a)=>h.hot>0&&a.hot>0],
 broadcaster:[(h,e)=>h.combat.marks.call.target===e.id,(h,e,a)=>a.hasteUntil>0&&!a.slowUntil,(h,e,a)=>a.enhanced>0&&h.cleanUntil>0]
};
for(const id of HERO_IDS)for(const key of KEYS)test(id+' '+key+' releases once after a readable windup, survives migration and resolves its own mechanic',()=>{
 const {w,h,enemy,ally}=arena(id),def=HEROES[id].skills[key],goal=def.target==='ally'?ally:enemy;
 if(id==='stapler'&&key==='r'){assert(cast(w,h,'q',h).ok);advance(w,.38)}
 if(id==='mechanic'&&key==='r')h.combat.gauge=2;
 if(id==='broadcaster'&&key==='e')ally.slowUntil=5;
 const mana=h.mana,time=w.time,hp=enemy.hp;
 assert(cast(w,h,key,goal).ok);
 assert.equal(h.mana,mana-def.cost);assert.equal(h.cooldowns[key],time+def.cd);
 assert.equal(h.action,'cast_'+key);assert.equal(h.castWindup,def.wind);
 assert.equal(cast(w,h,key,goal).ok,false);
 assert.equal(w.casts.length,1);assert.equal(h.mana,mana-def.cost);
 const wind=Math.round(def.wind*30);
 for(let i=0;i<wind-1;i++)w.step();
 assert.equal(enemy.hp,hp);assert.equal(h.x,0);assert.equal(w.casts.length,1);
 const resumed=new MobaWorld({state:JSON.parse(JSON.stringify(w.serialize()))});
 w.step();resumed.step();assert(!w.casts.some(c=>c.key===key));assert(MobaWorld.validate(w.serialize()));
 assert.equal(w.events.filter(e=>e.kind==='cast'&&e.skill===key).length,1);
 for(let i=0;i<19;i++){w.step();resumed.step();assert(MobaWorld.validate(w.serialize()))}
 assert(outcomes[id][KEYS.indexOf(key)](h,enemy,ally),id+' '+key);
 assert.deepEqual(JSON.parse(JSON.stringify(resumed.serialize())),JSON.parse(JSON.stringify(w.serialize())));
});
test('root blocks movement and dashes, not attacks or ordinary spells; silence blocks only spells',()=>{const{w,h,enemy}=arena('archer');w.control(enemy,h,'root',2);assert.equal(w.command(h.id,{seq:++h.lastSeq,type:'move',x:5,z:0}).code,'STALE_INPUT');let seq=h.lastSeq;assert.equal(w.command(h.id,{seq:++seq,type:'move',x:5,z:0}).code,'ROOTED');assert.equal(cast(w,h,'e',enemy).code,'ROOTED');assert(cast(w,h,'q',enemy).ok);assert(w.command(h.id,{seq:h.lastSeq+1,type:'attack',target:enemy.id}).ok);h.rootUntil=0;w.control(enemy,h,'silence',1);assert.equal(cast(w,h,'r',enemy).code,'SILENCED');assert(w.command(h.id,{seq:h.lastSeq+1,type:'move',x:5,z:0}).ok);assert(w.command(h.id,{seq:h.lastSeq+1,type:'attack',target:enemy.id}).ok);advance(w,1.1);assert(cast(w,h,'r',enemy).ok);});
test('sustained hits heal the mechanic only on a confirmed second strike',()=>{
 for(const connects of [true,false]){
  const {w,h,enemy}=arena('mechanic');assert(cast(w,h,'q',enemy).ok);
  advance(w,.25);assert.equal(h.healing,0);assert(h.damage>0);
  if(!connects)enemy.z=6;
  advance(w,.5);assert.equal(h.healing,connects?42:0);
 }
});
test('pin reload requires separation; stepping toward it cannot manufacture a new shot',()=>{
 const {w,h,enemy}=arena('archer');enemy.x=5;cast(w,h,'q',enemy);advance(w,.33);
 const pin=h.combat.marks.pin;assert(pin.high);w.attack(h,enemy);advance(w,.5);assert(!pin.high);
 assert(w.events.some(e=>e.kind==='hit'&&e.style==='拉满'));advance(w,1);assert(!pin.high);
 h.x=2.8;w.step();h.x=0;w.step();assert(pin.high);
});
test('dry front divides a charging group, leaving enemies behind the cleaner unhurt',()=>{
 const {w,h,enemy}=arena('custodian'),rear=w.heroes.find(e=>e.team!==h.team&&e!==enemy);
 Object.assign(rear,{x:-3,z:0});cast(w,h,'r',enemy);advance(w,1.2);
 assert(Math.abs(enemy.z)>2);assert.equal(rear.z,0);assert.equal(rear.hp,rear.maxHp);
});
test('broadcast helps without healing and earns an assist through a buffed ally hit',()=>{
 const {w,h,enemy,ally}=arena('broadcaster'),hp=ally.hp;cast(w,h,'e',ally);advance(w,.2);
 assert(ally.hasteUntil>w.time&&ally.hp<hp+2);Object.assign(h,{x:-20,z:0});
 w.damage(ally,enemy,99999);assert.equal(h.assists,1);assert.equal(h.healing,0);
});
test('active marks, delayed hits and drink buffs restore then clear on death and respawn',()=>{
 const {w,h,enemy}=arena('custodian');cast(w,h,'q',enemy);advance(w,.3);
 Object.assign(h,{rootUntil:3,silenceUntil:4,coffee:2,hot:120,enhanced:100});
 const restored=new MobaWorld({state:w.serialize()}).entity(h.id);assert.equal(restored.coffee,2);
 assert.equal(restored.combat.beats.length,1);assert.equal(restored.combat.marks.dry.length,1);
 w.damage(enemy,h,99999);h.respawnAt=w.time+.1;advance(w,.2);
 for(const k of ['rootUntil','silenceUntil','coffee','hot','enhanced'])assert.equal(h[k],0);
 assert.deepEqual(h.combat.beats,[]);assert.deepEqual(h.combat.marks,{});
});
test('all ten bots leave fountains, use valid role paths and can continue without mana',()=>{const w=new MobaWorld({roster:roster()});for(const h of w.heroes)h.bot=true;advance(w,20);for(const h of w.heroes){assert(distance(h,MAP.spawn[h.team])>9,h.heroId);h.mana=0;assert.doesNotThrow(()=>w.bot(h));}});
test('root arriving during dash windup prevents displacement at resolution',()=>{for(const [id,key]of [['archer','e'],['courier','q'],['courier','r'],['guardian','q']]){const{w,h,enemy}=arena(id);assert(cast(w,h,key,enemy).ok);w.control(enemy,h,'root',2);advance(w,.3);assert.equal(h.x,0,id+' '+key);}});
test('silence during attack windup preserves the already started basic attack',()=>{const{w,h,enemy}=arena('archer');const hp=enemy.hp;w.attack(h,enemy);assert(w.casts.some(c=>c.source===h.id&&c.auto));w.control(enemy,h,'silence',2);assert(w.casts.some(c=>c.source===h.id&&c.auto));advance(w,.5);assert(enemy.hp<hp);});
test('root and slow affect minion and monster locomotion without disabling attacks',()=>{const{w,h}=arena('lecturer');for(const kind of ['minion','monster']){const u={kind,x:0,z:0,radius:.5,path:[{x:5,z:0}],rootUntil:2};w.move(u,.1,5);assert.equal(u.x,0);u.rootUntil=0;u.slowUntil=2;u.slow=.5;w.move(u,.1,5);assert.equal(u.x,.25);}});
test('fountain immunity blocks displacement before position changes, while shields do not grant crowd-control immunity',()=>{const{w,h,enemy}=arena('custodian'),spawn=MAP.spawn[enemy.team];Object.assign(h,{x:spawn.x,z:spawn.z+8});Object.assign(enemy,{x:spawn.x,z:spawn.z+2});assert(cast(w,h,'r',enemy).ok);advance(w,1.45);assert.equal(enemy.x,spawn.x);assert.equal(enemy.z,spawn.z+2);assert.equal(enemy.stunUntil,0);Object.assign(enemy,{x:spawn.x-6,z:spawn.z+10,shield:5000,shieldUntil:10});w.control(h,enemy,'stun',1);assert(enemy.stunUntil>w.time);});


for(const id of HERO_IDS)test(id+' basic attacks reach contact after their own release and travel, never twice during recovery',()=>{
 const {w,h,enemy}=arena(id),def=HEROES[id].basic;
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
test('radio echo survives a handoff in flight and credits the supporting hero exactly once',()=>{
 const {w,h,enemy,ally}=arena('broadcaster');
 assert.equal(ally.heroId,'archer');enemy.x=6;
 assert(cast(w,h,'r',ally).ok);advance(w,.6);assert(ally.enhanced>w.tick);
 w.attack(ally,enemy);advance(w,ally.castWindup);
 const state=JSON.parse(JSON.stringify(w.serialize()));
 const p=state.projectiles.find(p=>p.source===ally.id);
 assert.equal(p.shot.radioOwner,h.id);assert(p.shot.echo);assert.equal(ally.enhanced,0);
 const resumed=new MobaWorld({state:structuredClone(state)});
 for(const id of [enemy.id,ally.id,'nonexistent']){
  p.shot.radioOwner=id;assert.throws(()=>MobaWorld.validate(state));
 }
 for(const sim of [w,resumed]){
  advance(sim,1.1);
  const a=sim.entity(ally.id),e=sim.entity(enemy.id);
  sim.attack(a,e);advance(sim,.8);
  const impacts=sim.events.filter(e=>e.kind==='hit'&&e.target===enemy.id);
  assert.deepEqual(impacts.filter(e=>e.style==='扩音').map(e=>e.source),[h.id]);
  assert.equal(impacts.filter(e=>e.source===ally.id&&e.style==='attack').length,2);
 }
 assert.deepEqual(JSON.parse(JSON.stringify(resumed.serialize())),JSON.parse(JSON.stringify(w.serialize())));
});

test('held indicators stop on the actual wall or tower clearance, including the return path',()=>{
 for(const [x,z]of [[-103,64],[-123,-34],[0,0]]){
  const {w,h}=arena('courier');Object.assign(h,{x,z});
  const point={x,z:z-12},goal=w.fighter(h.id).intent(1,point);
  const landing=landingDistance(w.snapshot(h.team,h.id),x,z-6.5,false);
  assert.equal(landing<6.49,x!==0);assert(landing>1);
  assert(cast(w,h,'q',point).ok);advance(w,.65);
  assert(Math.abs(z-h.z-landing)<.001);
  const back=landingDistance(w.snapshot(h.team,h.id),x,z,false);
  assert(cast(w,h,'q',goal.a).ok);advance(w,.6);
  assert(Math.abs(h.z-(z-landing+back))<.001);
  assert.equal(h.x,x);
 }
 const {w,h}=arena('archer');Object.assign(h,{x:-103,z:64});
 const tip=w.fighter(h.id).intent(3,{x:h.x,z:47}).b;
 const reach=landingDistance(w.snapshot(h.team,h.id),h.x,47,true);
 assert(reach>3&&reach<4);assert.equal(reach,distance(h,tip));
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
