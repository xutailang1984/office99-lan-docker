import test from 'node:test';
import assert from 'node:assert/strict';
import {HERO_IDS} from '../catalog.mjs';
import {MobaWorld} from '../world.mjs';
import {distance,blocked,MAP} from '../map.mjs';
import {formation} from '../lanes.mjs';

function create(){
 const w=new MobaWorld({roster:HERO_IDS.map((heroId,i)=>({id:'lane-'+i,heroId,team:i<5?0:1,connected:true}))});
 w.time=45;w.botAt=1e5;w.spawnWave();w.nextWave=1e5;
 const t=w.entity('tower-1-1-0'),[a,b,,,,def]=w.heroes;
 const enemy=w.units.find(u=>u.kind==='minion'&&u.team===0&&u.lane===1);
 const m=w.units.find(u=>u.kind==='minion'&&u.team===1&&u.lane===1);
 const put=(u,n)=>Object.assign(u,{x:t.x-n,z:t.z+n});
 put(a,3);put(b,4);put(def,1.8);put(enemy,5);put(m,2.6);
 return {w,t,a,b,def,enemy,m,put};
}
test('crossing lanes: stable formation across restores and new layouts each wave',()=>{
 const {w}=create();w.spawnWave();w.time=274;w.spawnWave();
 const minions=w.units.filter(u=>u.kind==='minion');
 assert.equal(minions.length,114);
 for(const u of minions){
  // Four units were moved to stage a fight. Check the actual spawn, route[0].
  const p=u.route[0];
  assert(!blocked(p.x,p.z,u.radius));
  assert(!w.units.some(v=>['tower','inhibitor','core'].includes(v.kind)&&distance(p,v)<v.radius+u.radius));
 }
 assert.notDeepEqual(formation(9,1,2,1,3),formation(9,2,2,1,3));
 const restored=new MobaWorld({state:JSON.parse(JSON.stringify(w.serialize()))});
 for(let i=0;i<15;i++){w.step();restored.step()}
 assert.deepEqual(JSON.parse(JSON.stringify(w.serialize())),JSON.parse(JSON.stringify(restored.serialize())));
});
test('tower holds the first legal target, protects a nearby hero and resets at a handoff',()=>{
 const {w,t,a,b,def,enemy,put}=create();
 w.step();assert.equal(t.focus,enemy.id);
 w.damage(a,def,24,'spell');assert.equal(t.focus,a.id);
 assert.equal(w.snapshot(a.team,a.id).entities.find(e=>e.id===t.id).tracking,a.id);
 t.attackAt=0;w.attack(t,a);assert.equal(t.ramp,1);
 t.attackAt=0;w.attack(t,a);assert.equal(t.ramp,2);
 w.damage(b,def,14,'attack');assert.equal(t.focus,a.id);
 assert.equal(t.ramp,2);
 put(a,15);w.step();
 assert.equal(t.focus,enemy.id);assert.equal(t.ramp,0);
 w.damage(b,def,12,'attack');assert.equal(t.focus,b.id);
 assert.equal(t.ramp,0);
 const view=w.snapshot(1,def.id);
 put(b,42);assert(!w.snapshot(1,def.id).entities.find(e=>e.id===t.id).tracking);
 assert.equal(view.entities.find(e=>e.id===t.id).tracking,b.id);
});
test('towers keep an exposed hero when a fresh wave walks into range',()=>{
 const {w,t,a,enemy,put}=create();
 put(enemy,18);w.step();assert.equal(t.focus,a.id);
 put(enemy,4);w.step();assert.equal(t.focus,a.id);
 a.hp=0;a.respawnAt=90;w.step();assert.equal(t.focus,enemy.id);
});
test('shielded hits, outside fights, spells and basic attacks have distinct responses',()=>{
 const {w,t,a,def,enemy,m,put}=create();
 w.step();assert.equal(t.focus,enemy.id);
 def.shield=200;def.shieldUntil=100;
 assert.equal(w.damage(a,def,10),0);assert.equal(t.focus,enemy.id);assert.notEqual(m.focus,a.id);
 def.shield=0;put(def,14);w.damage(a,def,10);assert.equal(t.focus,enemy.id);assert.notEqual(m.focus,a.id);
 put(def,2);w.damage(a,def,10,'spell');assert.equal(t.focus,a.id);assert.notEqual(m.focus,a.id);
 w.damage(a,def,10,'attack');assert.equal(m.focus,a.id);assert(m.helpEnd>w.time);
 put(a,16);w.step();assert.notEqual(m.focus,a.id);assert.equal(m.helpEnd,0);
});
test('a soldier stops pursuing, returns to its lane and does not hit through a lost target',()=>{
 const {w,a,m,def}=create();
 Object.assign(m,{x:0,z:0,waypoint:4});Object.assign(def,{x:1,z:1});Object.assign(a,{x:5,z:0});
 w.damage(a,def,12);assert.equal(m.focus,a.id);
 for(let i=0;i<31;i++){a.x+=.13;w.step()}
 assert(m.x>3);
 Object.assign(a,{x:20,z:0});w.step();assert(!m.focus);
 for(let i=0;i<55;i++)w.step();
 assert(!m.anchor&&m.x<2);assert(m.z>0);
});
test('tower loss briefly slows only the enemy wave in that lane; siege units attack from the back',()=>{
 const {w,t,a,m,enemy}=create();
 const next=w.units.find(u=>u.team===0&&u.kind==='minion'&&u.lane===2);
 Object.assign(next,{x:enemy.x,z:enemy.z});
 w.kill(a,t);assert.equal(enemy.towerSlow,.3);assert.equal(enemy.towerSlowUntil,w.time+3);
 assert(!m.towerSlowUntil&&!next.towerSlowUntil);
 enemy.path=[{x:enemy.x+9,z:enemy.z}];const slowed=w.motion(enemy).x;
 w.time+=3.01;assert(Math.abs(w.motion(enemy).x*.7-slowed)<.01);assert(w.motion(enemy).x>4.4);
 enemy.focus=m.id;assert.equal(w.motion(enemy).x,4.4);
 Object.assign(enemy,{x:0,z:0,siege:true,focus:m.id});
 Object.assign(m,{x:6,z:0});
 w.updateLane(enemy,1/30);assert(!enemy.path.length);
 const queued=w.casts.at(-1);assert.equal(queued.source,enemy.id);
 w.resolveAuto(queued);assert(w.projectiles.some(p=>p.source===enemy.id));
});
test('new lane state is checked on host migration',()=>{
 const {w,t}=create();
 for(const attrs of [{ramp:-1},{marchScale:1.9},{strength:9},{guarding:3},{anchor:{x:0}},{helpEnd:-1},{towerSlow:2,towerSlowUntil:99}]){
  const state=w.serialize();Object.assign(state.units.find(v=>v.id===t.id),attrs);
  assert.throws(()=>MobaWorld.validate(state),/兵线/);
 }
});

test('opening speed ends on combat or crossing the river and stays over after a host change',()=>{
 const roster=HERO_IDS.map((heroId,i)=>({id:'speed-'+i,heroId,team:i<5?0:1,connected:true}));
 const w=new MobaWorld({roster});
 const [a,b,,,,other]=w.heroes;
 const east=u=>{u.path=[{x:u.x+20,z:u.z}];return w.motion(u).x};
 const boosted=east(a);
 Object.assign(a,{x:1,z:-1});w.step();assert.equal(a.exitBoost,false);
 Object.assign(a,{x:-80,z:80});assert(Math.abs(east(a)*1.6-boosted)<.01);
 Object.assign(b,{x:-3,z:3});Object.assign(other,{x:-3,z:4});
 assert(b.exitBoost);w.damage(other,b,10);assert(!b.exitBoost&&!other.exitBoost);
 const restored=new MobaWorld({state:JSON.parse(JSON.stringify(w.serialize()))});
 assert(!restored.heroes[1].exitBoost);
});
test('wave timing and strength are fixed at spawn; siege and protection change with phase',()=>{
 const {w}=create();const first=w.units.find(u=>u.kind==='minion');
 assert.equal(first.marchScale,1);
 const spawn=(seconds,wave)=>{
  w.wave=wave-1;w.time=seconds;
  w.units=w.units.filter(u=>u.kind!=='minion');w.spawnWave();
  const siege=w.units.filter(u=>u.kind==='minion'&&u.siege);
  return siege;
 };
 assert.equal(spawn(109,4).length,0);
 assert.equal(spawn(175,6).length,0);
 assert.equal(spawn(274,9).length,6);
 assert.equal(spawn(307,10).length,0);
 const late=spawn(604,19);assert.equal(late.length,6);
 assert(late.every(u=>u.marchScale===1.1&&u.strength>first.strength));
 assert(spawn(1231,38).every(u=>u.marchScale===1.2));
 assert.equal(first.marchScale,1);
});
test('a nearby support does not reduce early solo experience and tower shelter fades',()=>{
 const {w,a,b,def,m,put}=create();
 const support=w.heroes[4];put(support,2);put(b,35);
 w.kill(a,m);assert.equal(a.xp,60);assert.equal(support.xp,45);
 const early=w.damage(a,def,20);
 w.time=240;const middle=w.damage(a,def,20);
 w.time=600;const normal=w.damage(a,def,20);
 assert(early<middle&&middle<normal);
 put(a,18);w.time=100;
 assert.equal(w.damage(a,def,20),normal);
});
test('bots choose the exposed gate with a live wave; a fresh defender still protects the core',()=>{
 const {w,a,enemy}=create();
 w.time=520;
 const gate=w.entity('nexus-tower-1-0');
 const line=w.units.filter(u=>u.team===1&&u.lane===1&&['tower','inhibitor'].includes(u.kind));
 for(const u of line)u.hp=0;
 Object.assign(enemy,{x:gate.x-3,z:gate.z+3});
 const goal=w.botObjective(a);assert.equal(goal.kind,'push');assert.equal(goal.id,gate.id);
 w.units.filter(t=>t.role==='nexus'&&t.team===1).forEach(t=>t.hp=0);
 assert.equal(w.botObjective(a).id,'core-1');
 const core=w.entity('core-0');
 Object.assign(w.heroes[8],{x:core.x+1,z:core.z-2});
 assert.equal(w.botObjective(a).id,core.id);
});
test('an unescorted bot waits outside tower reach, advances with minions and breaks aggro',()=>{
 const {w,a,b,t,enemy,def,put}=create();
 put(a,11);put(b,39);put(def,35);put(enemy,27);
 const defending=w.units.find(u=>u.kind==='minion'&&u.team===1&&u.lane===1);
 put(defending,30);
 w.bot(a);assert.equal(a.order?.type,'hold');
 put(enemy,3);t.focus=enemy.id;
 const second=w.units.find(u=>u.kind==='minion'&&u.team===0&&u.lane===1&&u!==enemy);
 put(second,4);put(def,3);
 w.bot(a);assert.equal(a.order?.target,t.id);
 put(a,7);w.damage(a,def,1);assert.equal(t.focus,a.id);
 w.bot(a);assert.equal(a.order.type,'move');assert.equal(a.avoidTower,t.id);
 put(a,11);t.focus=enemy.id;assert.equal(w.towerRisk(a,t),t);
 w.time+=2;assert(!w.towerRisk(a,t));
});
test('bot meets the new wave after a short wait at a bare tower, including across host migration',()=>{
 const {w,a,b,t,enemy,def,put}=create();
 put(a,11);put(b,39);put(def,35);put(enemy,33);
 put(w.units.find(u=>u.kind==='minion'&&u.team===1&&u.lane===1),36);
 w.bot(a);assert.equal(a.order.type,'hold');
 w.time+=2;w.bot(a);assert.equal(a.order.type,'hold');
 const migrated=new MobaWorld({state:w.serialize()});
 for(const state of [w,migrated]){
  const bot=state.entity(a.id);
  state.time+=1.2;state.bot(bot);
  assert.equal(bot.order.type,'move');assert.equal(bot.order.regroup,t.id);
  assert(distance(bot.order,t)>distance(bot,t));
  const seq=bot.lastSeq;state.bot(bot);assert.equal(bot.lastSeq,seq);
  assert(MobaWorld.validate(state.serialize()));
 }
 const bad=w.serialize();bad.heroes[0].order.regroup=enemy.id;
 assert.throws(()=>MobaWorld.validate(bad),/接应/);
});
test('isolated hurt bots leave to recover, and a human hold never gains a time limit',()=>{
 const {w,a,b,enemy,def,put}=create();
 put(a,11);put(b,39);put(def,35);put(enemy,33);
 put(w.units.find(u=>u.kind==='minion'&&u.team===1&&u.lane===1),36);
 a.hp=.41*a.maxHp;a.lastHurt=w.time-7;a.summoners.f=99;
 w.bot(a);assert.equal(a.order.type,'hold');
 w.time+=3.2;w.bot(a);assert(a.recallAt>w.time);
 assert(w.command(b.id,{type:'hold',seq:b.lastSeq+1}).ok);
 for(let i=0;i<9*30;i++)w.step();
 assert.deepEqual(b.order,{type:'hold'});
});
test('open-lane growth is limited to escorted structural hits and leaves hero combat unchanged',()=>{
 const {w,enemy,t,a,def,put}=create();
 w.time=800;enemy.strength=2;
 const ordinary=w.damage(enemy,t,10);enemy.super=true;
 assert(Math.abs(w.damage(enemy,t,10)-ordinary*2)<1e-6);
 const fighting=w.damage(enemy,def,10),hero=w.damage(a,t,10);
 w.time=1200;assert(Math.abs(w.damage(enemy,t,10)-ordinary*2*1.28)<1e-6);
 assert.equal(w.damage(enemy,def,10),fighting);assert.equal(w.damage(a,t,10),hero);
 put(enemy,24);assert(Math.abs(w.damage(enemy,t,10)-ordinary*.2)<1e-6);
});

test('both river objectives appear with the first tower protection change, then respawn independently',()=>{
 const {w,a}=create(),crab=w.entity('crab'),archive=w.entity('epic-archive');
 for(const t of [180,239.9,240]){
  w.time=t;
  const snap=w.snapshot(0,a.id);
  assert.equal(snap.objectives.length,2);
  for(const point of snap.objectives){
   assert.equal(point.alive,t>=240);
   assert.equal(w.active(w.entity(point.id)),t>=240);
   if(t<240)assert.equal(point.nextAt,240);
  }
 }
 w.kill(a,crab);
 const restored=new MobaWorld({state:JSON.parse(JSON.stringify(w.serialize()))});
 assert.deepEqual(restored.snapshot(0,a.id).objectives.map(o=>o.alive),[false,true]);
 assert.equal(restored.entity(crab.id).respawnAt,540);
 assert.equal(restored.entity(archive.id).spawnAt,240);
});

test('rank gates agree for a client, the bot, and checkpoint validation at every upgrade',()=>{
 const {w,a}=create();
 for(const level of [4,8,12]){
  a.level=level-1;
  assert(!w.playerState(a.id).learnable.includes('r'));
  const corrupt=w.serialize();corrupt.heroes[0].skillRanks.r++;
  assert.throws(()=>MobaWorld.validate(corrupt),/成长/);
  a.level=level;
  assert(w.playerState(a.id).learnable.includes('r'));
  w.bot(a);
  assert.equal(w.playerState(a.id).skills.r,level/4);
  assert(!w.playerState(a.id).learnable.includes('r'));
  assert(MobaWorld.validate(w.serialize()));
 }
});

test('a full opening clear earns the first ultimate and later XP costs match the HUD',()=>{
 const {w,b}=create();
 const camps=w.units.filter(u=>u.id.startsWith('camp-0-'));
 assert.equal(camps.length,6);
 for(const camp of camps.slice(0,5))w.kill(b,camp);
 assert.equal(b.level,3);assert(!w.playerState(b.id).learnable.includes('r'));
 w.kill(b,camps[5]);
 assert.equal(b.level,4);assert.equal(b.xp,0);
 assert(w.playerState(b.id).learnable.includes('r'));
 assert.equal(w.playerState(b.id).nextXp,445);
 for(let level=4;level<15;level++){
  const cost=w.playerState(b.id).nextXp;
  w.reward(b,0,cost-1);assert.equal(b.level,level);
  w.reward(b,0,1);assert.equal(b.level,level+1);assert.equal(b.xp,0);
 }
});

test('first objective catch-up only applies behind the clock and cannot chain past its cap',()=>{
 const {w}=create();w.units=w.units.filter(u=>u.kind!=='minion');
 w.time=170;const [behind,ready]=w.heroes;
 behind.level=3;behind.xp=404.5;ready.level=4;
 for(const h of w.heroes)Object.assign(h,{...MAP.spawn[h.team],order:null,path:[]});
 for(let i=0;i<30;i++)w.step();
 assert.equal(behind.level,4);assert(behind.xp<.068);
 assert.equal(ready.level,4);assert.equal(ready.xp,0);
});

test('a nearby support helps finish a public river fight after the jungler gets hurt',()=>{
 const make=()=>{
  const w=new MobaWorld({roster:HERO_IDS.map((heroId,i)=>({id:'pair-'+i,heroId,team:i<5?1:0,connected:true}))});
  const ally=w.heroes[6],support=w.heroes[9],boss=w.entity('epic-archive');
  w.time=454;
  Object.assign(ally,{x:-58,z:-66,hp:ally.maxHp*.48,order:{type:'attack',target:boss.id}});
  Object.assign(support,{x:-58,z:-63,level:6,wardAt:900});
  return {w,ally,support,boss};
 };
 const {w,support,boss,ally}=make();
 w.damage(ally,boss,55);
 w.bot(support);
 assert(w.casts.some(c=>c.source===support.id&&c.action.type==='self'&&c.key==='r'));
 assert.equal(boss.focus,ally.id);
 for(let i=0;i<27;i++)w.step();
 assert(boss.contributors[support.id]>454);
 assert(ally.cleanUntil>454*30&&ally.hp>ally.maxHp*.35);
 w.bot(support);
 assert(w.casts.some(c=>c.source===support.id&&c.key==='q'&&
   c.action.d.x*(boss.x-support.x)+c.action.d.z*(boss.z-support.z)>0));
 for(let i=0;i<22;i++)w.step();
 w.bot(support);
 assert(w.casts.some(c=>c.source===support.id&&c.key==='e'));
 for(let i=0;i<22;i++)w.step();
 assert.equal(support.summoners.f,0);
 // Trigger emergency first aid with a real hit, independently of attack speed.
 w.damage(boss,ally,ally.maxHp*.16,'attack','true');
 assert(ally.hp>0&&ally.hp<ally.maxHp*.35);
 w.bot(support);
 assert(support.summoners.f>w.time);
 for(let i=0;i<22;i++)w.step();
 w.bot(support);
 assert.equal(support.order?.target,boss.id);
 assert.equal(support.order.type,'attack');
 assert(MobaWorld.validate(w.serialize()));
 for(const reason of ['returning','inactive','unengaged','unseen']){
  const {w,ally,support,boss}=make();
  if(reason==='returning')boss.returning=true;
  if(reason==='inactive')w.time=239;
  if(reason==='unengaged')ally.order=null;
  if(reason==='unseen'){
   const visible=w.visible.bind(w);w.visible=(team,e)=>e!==boss&&visible(team,e);
  }
  w.bot(support);
  assert.notEqual(support.order?.target,boss.id,reason);
  assert(!w.casts.some(c=>c.source===support.id&&(c.key==='q'||c.target===boss.id)),reason);
 }
});

test('support clears abandoned minions but leaves the last hit for a nearby partner',()=>{
 for(const together of [false,true]){
  const {w,def,a,b,m,enemy,put}=create();
  const support=w.heroes[4];
  put(support,17);put(m,15);put(a,together?17:40);put(b,40);put(def,40);put(enemy,40);
  m.hp=15;w.bot(support);
  assert.equal(support.order?.target===m.id,!together);
 }
});

test('a wave at the exposed high ground takes priority over a new river detour',()=>{
 const w=new MobaWorld({roster:HERO_IDS.map((heroId,i)=>({id:'siege-'+i,heroId,team:i<5?0:1,connected:true}))});
 const a=w.heroes[1];
 for(const hero of w.heroes)hero.level=9;
 w.time=720;
 assert.equal(w.botObjective(a)?.kind,'epic');
 const high=w.entity('tower-1-1-2');
 for(const tier of [0,1])w.entity('tower-1-1-'+tier).hp=0;
 w.spawnWave();
 const ally=w.units.find(u=>u.kind==='minion'&&u.lane===1&&!u.team);
 Object.assign(ally,{x:high.x-16,z:high.z+16});
 assert.equal(w.botObjective(a)?.id,high.id);
 const gate=w.entity('inhibitor-1-1');high.hp=0;
 assert.equal(w.botObjective(a)?.id,gate.id);
 gate.hp=0;w.time=1210;
 const old=w.serial;w.spawnWave();
 const fresh=w.units.filter(u=>u.kind==='minion'&&Number(u.id.slice(7))>old);
 const find=(team,lane)=>fresh.find(u=>u.team===team&&u.lane===lane&&u.ranged);
 assert(find(0,1).maxHp>find(1,1).maxHp);
 assert.equal(find(0,2).maxHp,find(1,2).maxHp);
 assert.equal(find(0,1).strength,find(1,1).strength);
 assert(MobaWorld.validate(w.serialize()));
});

test('broadcast purges allies in its radius, the projector instead opens with an intercepting film reel',()=>{
 for(const index of [7,9]){
  const w=new MobaWorld({roster:HERO_IDS.map((heroId,i)=>({id:'shield-'+i,heroId,team:i<5?0:1,connected:true}))});
  const buffer=w.heroes[index],ally=w.heroes[5],foe=w.heroes[2];
  w.time=180;w.nextWave=w.botAt=9999;
  Object.assign(buffer,{x:5,z:1,level:4,wardAt:600});
  Object.assign(ally,{x:5,z:3,hp:ally.maxHp*.66});
  Object.assign(foe,{x:6,z:5});
  w.damage(foe,ally,6);w.control(foe,ally,'stun',1.1);
  w.bot(buffer);
  const cast=w.casts.find(c=>c.source===buffer.id);
  if(index===9)assert(cast.action.type==='self'&&cast.key==='r');
  else assert(cast.key==='e'&&cast.action.d.z>.9);
  for(let i=0;i<18;i++)w.step();
  if(index===9)assert(ally.cleanUntil>5400&&!foe.cleanUntil&&ally.stunUntil===0);
  else assert(foe.perks?.heatN>0&&!ally.perks?.heatN);
  w.bot(buffer);
  assert(!w.casts.some(c=>c.source===buffer.id&&c.key===cast.key));
  assert(MobaWorld.validate(w.serialize()));
 }
});

test('archive strengthens exactly the next two friendly waves across migration and never stacks with its aura',()=>{
 const {w,a,enemy}=create();
 w.time=500;
 w.kill(a,w.entity('epic-archive'));
 assert(!enemy.escort);
 assert.equal(a.pushThrough,w.wave+2);
 const bad=w.serialize();bad.heroes[0].pushThrough++;
 assert.throws(()=>MobaWorld.validate(bad),/强化波次/);
 let sim=w;
 for(let i=1;i<=3;i++){
  sim.time+=33;
  const previous=new Set(sim.units.map(m=>m.id));
  sim.spawnWave();
  const fresh=sim.units.filter(m=>!previous.has(m.id));
  assert(fresh.length>=36);
  for(const m of fresh)assert.equal(m.escort,i<=2&&m.team===a.team);
  const restored=new MobaWorld({state:JSON.parse(JSON.stringify(sim.serialize()))});
  const id=fresh.find(m=>m.team===a.team).id;
  assert.equal(!!restored.snapshot(a.team,a.id).entities.find(e=>e.id===id)?.escort,i<=2);
  sim=restored;
 }
 const troops=sim.units.filter(m=>m.kind==='minion'&&m.escort);
 const source=troops[0],target=sim.entity('tower-1-1-0');
 Object.assign(source,{x:target.x-2,z:target.z+2});
 sim.heroes.forEach(h=>{h.siegeUntil=0});
 const normal=sim.damage({...source,escort:false},target,20);
 const one=sim.damage(source,target,20);
 const ally=sim.entity(a.id);
 Object.assign(ally,{x:source.x,z:source.z,siegeUntil:sim.time+2});
 assert(one>normal);
 assert.equal(sim.damage(source,target,20),one);
 assert.equal(sim.damage({...source,escort:false},target,20),one);
 const invalid=sim.serialize();invalid.units.find(m=>m.id===source.id).escort='false';
 assert.throws(()=>MobaWorld.validate(invalid),/兵线目标/);
});
