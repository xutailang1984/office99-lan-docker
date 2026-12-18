import test from 'node:test';
import assert from 'node:assert/strict';
import {blocked} from '../map.mjs';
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

test('all ten hero choices describe their own play, their teammate and the counter',()=>{
 assert.deepEqual(Object.keys(TACTICS).sort(),[...HERO_IDS].sort());
 for(const tips of Object.values(TACTICS)){assert.equal(tips.length,3);assert(tips.every(s=>s.length>=8&&s.length<=27));}
});

test('a shielded beam rotates without walking and stops at the first silence after the shield breaks',()=>{
 const {world:w,hero}=fixture(),p=position(hero('lecturer'),0,0),q=position(hero('printer'),7,0),r=position(hero('courier'),0,7);
 cast(w,p,'r',q);advance(w,15);assert(q.hp<q.maxHp);const start=q.hp;
 assert(p.perks.lampHp>0);assert.equal(w.control(q,p,'stun',1),0);
 assert(w.input(p,{type:'move',x:0,z:9}).steering);advance(w,27);
 assert(r.hp<r.maxHp&&q.hp>=start);assert.equal(p.x,0);assert.equal(p.z,0);
 assert.equal(p.perks.lampHp,850);
 w.damage(q,p,849,'attack','true');assert.equal(p.perks.lampHp,1);
 assert.equal(w.control(q,p,'stun',.5),0);
 w.damage(q,p,1,'attack','true');assert.equal(p.perks.lampHp,0);
 assert(w.control(q,p,'silence',.45)>0);assert(!p.combat.marks.show);
 const count=w.events.filter(e=>e.shape==='radiance').length;
 advance(w,60);assert.equal(w.events.filter(e=>e.shape==='radiance').length,count);
});
test('a continuous channel pulses twelve times in three seconds and R cancels it early at no extra cost',()=>{
 for(const cancel of [false,true]){
  const {world:w,hero}=fixture(),p=position(hero('lecturer'),0,0),u=position(hero('barista'),8,0);
  cast(w,p,'r',u);advance(w,40);
  const mp=p.mana,cd=p.cooldowns.r;
  if(cancel){cast(w,p,'r',u);assert.equal(p.mana,mp);assert.equal(p.cooldowns.r,cd);assert(!p.perks.lamp)}
  advance(w,70);assert(!p.combat.marks.show);
  const beats=w.events.filter(e=>e.shape==='radiance');
  assert.equal(beats.length,cancel?4:12);
  for(const [j,e]of beats.entries())assert(Math.abs(e.time-beats[0].time-j/4)<=1/60+.0001);
 }
});
test('broadcast protects nearby allies, can break its own stun and triggers the learned echo on dream exit',()=>{
 const {world:w,hero}=fixture(),p=position(hero('broadcaster'),0,0),q=position(hero('printer'),3,0);
 const near=position(hero('archer'),0,5.5),far=position(hero('mechanic'),7,0);
 for(const u of [p,near,far])w.control(q,u,'stun',1);
 cast(w,p,'r',p);advance(w,6);
 assert(!p.stunUntil&&!near.stunUntil&&far.stunUntil>w.time);
 assert(p.shield&&near.shield&&!far.shield);assert.equal(w.control(q,near,'root',1),0);
 const before=q.hp;cast(w,p,'q',q);advance(w,64);
 assert(q.hp<before);assert.equal(q.perks.harmonyN,1);assert(w.control(q,near,'root',.5)>0);
 assert.equal(near.supportedBy[p.id]>0,true);
});
test('five lens shots can be intercepted, while a wide stamp hits the entire line',()=>{
 for(const id of ['lecturer','printer']){
  const {world:w,hero}=fixture(),p=position(hero(id),0,0),q=position(hero(id==='printer'?'archer':'guardian'),4,0),r=position(hero(id==='printer'?'custodian':'courier'),8,0);
  cast(w,p,'q',r);advance(w,34);
  assert(q.hp<q.maxHp);
  if(id==='lecturer')assert(q.perks.heatN>=1&&r.perks.heatN<5);
  else assert.equal(r.perks.inkN,1);
 }
});
test('skill purges cannot be spent through an invalid target or with no mana, hard and soft control grant different reach',()=>{
 const {world:w,hero}=fixture(),p=position(hero('mechanic'),0,0),q=position(hero('printer'),3,0),a=w.fighter(p.id);
 w.control(q,p,'root',1);assert(!w.cast(p,'r',{target:p.id}).ok);assert.equal(a.gauge,0);
 const mp=p.mana;p.mana=0;
 assert.equal(w.input(p,{type:'cast',skill:'q'}).code,'NO_MANA');assert(p.rootUntil>w.time);
 p.mana=mp;cast(w,p,'q',p);assert.equal(a.gauge,2);assert.equal(p.rootUntil,0);advance(w,7);
 assert(a.attackRange()>5);a.p.slow=90;cast(w,p,'e',q);assert.equal(a.gauge,3);assert(!p.slowUntil);
 advance(w,10);assert.equal(a.marks.overdrive.rate,2);
 advance(w,185);assert.equal(a.gauge,0);assert.equal(a.attackRange(),225/82.5);
});
test('running charges three distinct followups, slowing or stopping drains charge',()=>{
 for(const key of ['q','e','r']){
  const {world:w,hero}=fixture(),p=position(hero('custodian'),-25.8,0),u=position(hero('printer'),4,0);
  const a=w.fighter(p.id);w.input(p,{type:'move',x:3,z:0});while(!a.charged&&w.tick<120)advance(w,1);assert(a.charged);
  w.input(p,{type:'stop'});const before=p.x;cast(w,p,key,u);advance(w,45);
  assert(!a.charged);
  if(key==='r'){assert.equal(p.x,before);assert(u.x>5);assert(a.marks.fleet)}
  if(key==='q'){assert(p.x>before+5);assert(u.x>5)}
  if(key==='e'){assert(p.x>before+2);assert(a.marks.haste)}
  assert(MobaWorld.validate(w.serialize()));
 }
 const {world:w,hero}=fixture(),p=position(hero('custodian'),-25.8,0),a=w.fighter(p.id);
 w.input(p,{type:'move',x:3,z:0});while(!a.charged&&w.tick<120)advance(w,1);assert(a.charged);
 p.slowUntil=w.time+.5;p.slow=.25;advance(w,3);assert.equal(a.meter,.85);
 w.input(p,{type:'stop'});advance(w,28);assert.equal(a.meter,0);
});
test('turret retargets in a different direction, then automatically folds at six shells',()=>{
 const {world:w,hero}=fixture(),p=position(hero('stapler'),0,0),u=position(hero('archer'),13,0),v=position(hero('broadcaster'),2,12);
 cast(w,p,'r',u);advance(w,19);
 for(let i=0;i<6;i++){
  const target=i%2?v:u;
  w.input(p,{type:'attack',target:target.id});advance(w,26);
 }
 assert(!p.combat.marks.belt);assert(!p.perks.fortified);assert(u.hp<u.maxHp&&v.hp<v.maxHp);
 assert.equal(w.events.filter(e=>e.shape==='breech').length,6);
});
test('a vice pauses an ongoing tower windup but cannot open a protected lane',()=>{
 const {world:w,hero}=fixture(),p=hero('barista'),a=hero('stapler');
 const t=w.entity('tower-1-1-0'),inner=w.entity('tower-1-1-1');
 position(p,t.x-3,t.z);position(a,t.x-5,t.z);
 p.hp-=350;const hp=p.hp;
 t.attackAt=1;cast(w,p,'e',t);advance(w,6);t.attackAt=0;
 w.attack(t,a);assert(w.casts.some(c=>c.source===t.id));advance(w,4);
 assert(t.hp<t.maxHp&&p.hp>hp+5);assert(!w.casts.some(c=>c.source===t.id));
 assert(t.jammedUntil>w.tick);const r=w.fighter(p.id);
 const pre=p.hp;r.crash(r.entity(inner.id),200,'双钳合杯',true);assert(!inner.jammedUntil);
 assert.equal(pre,p.hp);assert.equal(inner.hp,inner.maxHp);
 advance(w,29);assert(!w.casts.some(c=>c.source===t.id));
 advance(w,14);assert(w.events.some(e=>e.kind==='attack'&&e.source===t.id&&e.time>1.2));
});
test('bots slow a diver with falling pellets, protect an ally in range and never waste a rescue on a remote target',()=>{
 const {world:w,hero}=fixture(),p=position(hero('archer'),0,0),d=position(hero('printer'),3,0),b=position(hero('broadcaster'),0,3);
 const drop=w.botCounterMove(p,[d]);assert.equal(drop.skill,'e');assert.equal(drop.x,3);
 w.control(d,p,'stun',1);assert.equal(w.botCounterMove(b,[d]).skill,'r');
 p.x=14;assert(!w.botCounterMove(b,[d]));
});

test('one cross-map sail crosses the wall, preserves its flight on transfer and gives a post-stun escape window',()=>{
 const {world:w,hero}=fixture(),p=position(hero('archer'),-65,55),q=position(hero('printer'),65,55);
 assert(!w.visible(p.team,q));
 cast(w,p,'r',{x:0,z:55});advance(w,60);
 const flight=p.combat.beats.find(e=>e.key==='skiff').flight;
 const next=new MobaWorld({state:w.serialize()});
 advance(next,75);
 const u=next.entity(q.id),a=next.entity(p.id);
 const result=next.events.filter(e=>e.kind==='intercept');
 assert.equal(result.length,1);assert.equal(result[0].flight,flight);
 assert.equal(next.events.filter(e=>e.shape==='unfurl').length,1);
 assert(!next.events.some(e=>e.shape==='skiff'&&e.id>result[0].id));
 const c=u.recentControls.find(e=>e.type==='stun');
 assert.equal(c.duration,3);
 assert.equal(next.control(a,u,'root',5),u.controlDeadline-next.time);
 advance(next,80);
 assert(next.time>u.stunUntil);assert.equal(next.control(a,u,'stun',1),0);
 assert(MobaWorld.validate(next.serialize()));
});
test('the first contact retires just that flight and not a piercing stamp or neighbouring lens',()=>{
 for(const [id,k,shape,count]of [['stapler','e','clipMine',1],['lecturer','e','film',1],['lecturer','q','lens',5],['printer','q','inkWave',0]]){
  const {world:w,hero}=fixture(),p=position(hero(id),0,0),q=position(hero(id==='lecturer'?'printer':'lecturer'),4,0);
  cast(w,p,k,{x:4,z:0});advance(w,33);
  const launch=w.events.filter(e=>e.shape===shape);
  const ends=w.events.filter(e=>e.kind==='intercept');
  assert.equal(ends.length,count,id);
  assert.equal(new Set(ends.map(e=>e.flight)).size,count);
  for(const e of ends){
   assert(launch.some(v=>v.flight===e.flight&&v.time<e.time));
   assert.equal(e.at.x,4);assert.equal(e.at.z,0);
  }
  assert(q.hp<q.maxHp);
 }
});
test('one charged fan releases three separate three-shot volleys, spends once and refreshes on final contact',()=>{
 const {world:w,hero}=fixture(),p=position(hero('archer'),0,0),q=position(hero('printer'),5,0);
 position(hero('stapler'),6,-2);position(hero('guardian'),6,2);position(hero('courier'),-4,0);
 const f=w.fighter(p.id),cycle=f.getCast(0).cd;
 for(let j=0;j<3;j++){w.attack(p,q);advance(w,31)}
 assert.equal(f.gauge,3);assert(f.getCast(0).cd<cycle);
 cast(w,p,'q',q);advance(w,7);
 const first=w.eventSeq;
 w.attack(p,q);advance(w,23);
 const e=w.events.filter(v=>v.id>first);
 const volley=e.filter(v=>v.kind==='projectile_spawn');
 assert.equal(e.filter(v=>v.kind==='attack').length,1);
 assert.equal(volley.length,9);
 assert.deepEqual([...new Set(volley.map(v=>v.target))].sort(),[q.id,hero('stapler').id,hero('guardian').id].sort());
 assert.equal(e.filter(v=>v.kind==='hit'&&v.style==='attack').length,9);
 assert.equal(f.stockTime,Math.round(e.filter(v=>v.kind==='hit').at(-1).time*30)+90);
 advance(w,91);assert.equal(f.gauge,0);
});
test('a held movement order does not erase the sweeper swing or charge gained before contact',()=>{
 const {world:w,hero}=fixture(),p=position(hero('custodian'),0,0),q=position(hero('printer'),2.6,0);
 const f=w.fighter(p.id);
 w.attack(p,q);advance(w,2);
 assert(w.input(p,{type:'move',x:4,z:0}).ok);advance(w,8);
 assert(p.x>.4);assert(f.meter>.04);assert(q.hp<q.maxHp);
 assert.equal(w.events.filter(e=>e.shape==='melee').length,1);
});
test('turret attack bonus increases on activation and ends at exactly 45 ticks without a shot',()=>{
 const {world:w,hero}=fixture(),p=position(hero('stapler'),0,0),q=position(hero('mechanic'),5,0),f=w.fighter(p.id);
 const base=f.self.attack;
 cast(w,p,'q',p);advance(w,5);assert(f.self.attack>base);
 w.attack(p,q);advance(w,6);assert.equal(f.gauge,1);
 const hot=f.self.attack;
 cast(w,p,'r',q);advance(w,21);assert.equal(f.marks.belt.ammo,6);
 assert(f.self.attack>hot);assert(p.cooldowns.q<=w.time);
 advance(w,44-(w.tick-f.lastStrike));assert.equal(f.gauge,1);advance(w,1);assert.equal(f.gauge,0);
 cast(w,p,'q',p);assert(!f.marks.belt);assert(!p.perks.fortified);
});
test('a targeted leap outside reach does not break a stun, start a path or consume mana',()=>{
 const {world:w,hero}=fixture(),p=position(hero('mechanic'),0,0),q=position(hero('printer'),8,0);
 const mp=p.mana;
 w.control(q,p,'stun',1);
 assert.equal(w.input(p,{type:'cast',skill:'r',target:q.id}).code,'CONTROLLED');
 assert(!p.pendingCast);assert.equal(p.mana,mp);assert.equal(p.path.length,0);assert.equal(p.stunUntil,1);
});
test('healing, chill and allied haste expire separately from the guardian orbit and impact mark',()=>{
 const {world:w,hero}=fixture(),p=position(hero('guardian'),0,0),q=position(hero('mechanic'),4,0),a=position(hero('stapler'),2,-3);
 p.hp-=600;
 cast(w,p,'q',p);advance(w,6);w.attack(p,q);advance(w,16);
 assert(q.silenceUntil>w.time);assert.equal(q.perks.fileBy,p.id);assert(a.perks.chase>w.tick);
 cast(w,p,'e',p);advance(w,37);
 const hp=p.hp;w.step();const heal=p.hp-hp;
 advance(w,14);const hp2=p.hp;p.slowUntil=w.time+.3;p.slow=.25;w.step();
 assert(heal>135&&heal<137);assert(Math.abs(p.hp-hp2-heal)<1e-5);
 advance(w,109);assert(!p.combat.marks.orbit);
 assert.equal(w.events.filter(e=>e.shape==='orbit').length,5);
 assert(a.perks.chase<=w.tick);
});
test('spinning tea service permits movement and a second skill without truncating its six contacts',()=>{
 const {world:w,hero}=fixture(),p=position(hero('barista'),0,0),q=position(hero('mechanic'),3,0);
 cast(w,p,'r',p);advance(w,14);
 assert(w.input(p,{type:'move',x:1,z:0}).ok);advance(w,6);assert(p.x>.3);
 cast(w,p,'e',q);advance(w,10);assert(q.stunUntil>w.time);
 assert(w.fighter(p.id).marks.spin);advance(w,75);
 assert.equal(w.events.filter(e=>e.shape==='rotate').length,6);assert(!p.combat.marks.spin);
});
test('invalid target status data cannot turn a resumed hit into a non-finite value',()=>{
 const {world:w}=fixture();
 for(const corrupt of [ {ink:27},{heat:3,heatN:11},{reserve:-1},{lamp:3,lampHp:NaN},{plateN:3},{voltBy:'stranger'} ]){
  const s=w.serialize();s.heroes[3].perks=corrupt;assert.throws(()=>MobaWorld.validate(s));
 }
 const s=w.serialize();s.units[1].jammedUntil=Infinity;assert.throws(()=>MobaWorld.validate(s));
});


for(const id of ['courier','custodian'])for(const cc of ['root','stun','forced']){
 test(id+' stops on open ground after '+cc+' mid-leap on a new host',()=>{
  const {world,hero}=fixture(),p=position(hero(id),61,71.21);
  if(id==='custodian')world.fighter(p.id).charge(1);
  const key=id==='courier'?'r':'e';
  const before=p.mana;
  assert.equal(world.command(p.id,{type:'cast',seq:p.lastSeq+1,skill:key,x:61,z:74}).code,'BLOCKED');
  assert.equal(p.mana,before);
  cast(world,p,key,{x:61,z:76.8});
  advance(world,Math.round(p.castWindup*30)+5);
  assert.ok(p.motion&&blocked(p.x,p.z,p.radius));
  const restored=new MobaWorld({state:world.serialize()}),q=restored.entity(p.id);
  const enemy=restored.heroes.find(h=>h.team!==q.team),caster=restored.fighter(enemy.id);
  if(cc==='forced')caster.slide(caster.entity(q.id),{x:1,z:0},1,.2,'plow');
  else restored.control(enemy,q,cc,.5);
  assert.ok(q.z<72&&!blocked(q.x,q.z,q.radius));
  advance(restored,16);
  assert.ok(q.z<72&&!blocked(q.x,q.z,q.radius)&&!q.motion);
 });
}
