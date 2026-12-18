import test from 'node:test';
import assert from 'node:assert/strict';
import {MobaWorld} from '../world.mjs';
import {HERO_IDS,RULES,stats,skillPoints} from '../catalog.mjs';
import {MAP,blocked,clearLine,findPath,distance,nearestOpen} from '../map.mjs';
const roster=()=>Array.from({length:10},(_,i)=>({id:'test-'+i,name:'测试席位'+i,heroId:HERO_IDS[i%5],team:Math.floor(i/5),bot:false,connected:true}));
// Combat fixtures explicitly learn legal rank-one skills; fresh-match cases opt out.
const world=(combat=true)=>{const w=new MobaWorld({roster:roster()});if(combat)for(const h of w.heroes){h.level=6;h.skillRanks={q:1,e:1,r:1};w.refreshStats(h);h.hp=h.maxHp;h.mana=h.maxMana;}return w;};
const advance=(w,s)=>{for(let i=0;i<Math.ceil(s*30);i++)w.step(1/30);};
const cmd=(w,h,m)=>w.command(h.id,{seq:h.lastSeq+1,...m});
const place=(h,x,z)=>Object.assign(h,{x,z,path:[],order:null});
test('exactly five different heroes per team and ten stable seats',()=>{assert.throws(()=>new MobaWorld({roster:roster().slice(1)}));const r=roster();r[1].heroId=r[0].heroId;assert.throws(()=>new MobaWorld({roster:r}));assert.equal(world().heroes.length,10);});
test('fresh matches ignore PVE balances and inventories',()=>{const r=roster();r[0].gold=999999;r[0].items=['stapler'];const w=new MobaWorld({roster:r});assert.equal(w.heroes[0].gold,500);assert.deepEqual(w.heroes[0].items,[]);assert.equal(w.heroes[0].level,1);assert.deepEqual(w.heroes[0].skillRanks,{q:0,e:0,r:0});assert.equal(skillPoints(w.heroes[0]),1);});
test('right click move and stale input rejection',()=>{const w=world(),h=w.heroes[0];place(h,-5,5);assert(cmd(w,h,{type:'move',x:2,z:5}).ok);const before=h.x;advance(w,.5);assert(h.x>before);assert.equal(w.command(h.id,{seq:h.lastSeq,type:'move',x:50,z:50}).code,'STALE_INPUT');assert.equal(cmd(w,h,{type:'move',x:NaN,z:0}).code,'INVALID_POINT');});
test('paths avoid every visible office wall',()=>{for(const wall of MAP.walls){const pairs=[3,6,10].flatMap(gap=>[[{x:wall.x-wall.w/2-gap,z:wall.z},{x:wall.x+wall.w/2+gap,z:wall.z}],[{x:wall.x,z:wall.z-wall.d/2-gap},{x:wall.x,z:wall.z+wall.d/2+gap}]]).map(pair=>pair.map(p=>nearestOpen(p)));const pair=pairs.find(([a,b])=>a&&b&&!clearLine(a,b,.65));assert(pair,'no valid cross-wall fixture');const[a,b]=pair,route=findPath(a,b);assert(route.length>1);let prev=a;for(const p of route){assert(clearLine(prev,p,.65));assert(!blocked(p.x,p.z,.65));prev=p;}assert(distance(prev,b)<.01);}});
test('skill preview is client-only; casting consumes once and rejects cooldown',()=>{const w=world(),h=w.heroes[0];place(h,0,0);const mana=h.mana;assert(cmd(w,h,{type:'cast',skill:'q',x:10,z:0}).ok);assert.equal(h.mana,mana-40);assert.equal(cmd(w,h,{type:'cast',skill:'q',x:10,z:0}).code,'COOLDOWN');advance(w,.05);assert(!h.combat.marks.haste);advance(w,.1);assert(h.combat.marks.haste);});
test('ultimate requires level four and an explicitly spent skill point',()=>{const w=world(false),h=w.heroes[0];assert.equal(cmd(w,h,{type:'cast',skill:'r'}).code,'LEVEL_REQUIRED');h.level=3;assert.equal(cmd(w,h,{type:'learn',skill:'r'}).code,'INVALID_SKILL_RANK');h.level=4;assert.equal(cmd(w,h,{type:'cast',skill:'r'}).code,'LEVEL_REQUIRED');assert(cmd(w,h,{type:'learn',skill:'r'}).ok);assert.equal(h.skillRanks.r,1);place(h,0,0);
 assert(cmd(w,h,{type:'cast',skill:'r',x:4,z:0}).ok);
 advance(w,.7);assert.equal(h.skillRanks.q,0);assert(h.combat.marks.belt.end>w.time*30);});
test('dash cannot tunnel through walls',()=>{const w=world(),h=w.heroes[1],wall=MAP.walls[0],edge=wall.x-wall.w/2;place(h,edge-3,wall.z);assert(!blocked(h.x,h.z,h.radius));assert(cmd(w,h,{type:'cast',skill:'q',x:wall.x+3,z:wall.z}).ok);advance(w,.2);assert(h.x<edge-h.radius);assert(!blocked(h.x,h.z,h.radius));});
test('orbiting doors move with the tank and only the front line support receives its pressure shield',()=>{
 const w=world(),tank=w.heroes[3],support=w.heroes[4],ally=w.heroes[0];place(tank,0,0);place(support,0,2);place(ally,2,2);ally.hp-=250;place(w.heroes[5],3,0);
 assert(cmd(w,tank,{type:'cast',skill:'e',x:4,z:0}).ok);advance(w,.3);
 assert(w.heroes[5].hp<w.heroes[5].maxHp);const hp=ally.hp;assert(cmd(w,support,{type:'cast',skill:'q'}).ok);advance(w,.5);
 assert(support.shield>0&&support.combat.marks.knock);assert(!ally.shield&&Math.abs(ally.hp-hp-stats(ally).regen*.5)<1e-6);
});
test('auto attacks have windup and projectile travel before damage',()=>{const w=world(),a=w.heroes[0],b=w.heroes[5];place(a,0,0);place(b,7,0);const hp=b.hp;assert(cmd(w,a,{type:'attack',target:b.id}).ok);w.step();assert.equal(b.hp,hp);advance(w,.12);assert.equal(b.hp,hp);advance(w,.35);assert(b.hp<hp);});
test('team attacks and hidden targeted skills are rejected',()=>{const w=world(),h=w.heroes[1];assert.equal(cmd(w,h,{type:'attack',target:w.heroes[0].id}).code,'INVALID_TARGET');h.level=6;assert.equal(cmd(w,h,{type:'cast',skill:'r',target:w.heroes[5].id}).code,'INVALID_TARGET');});
test('store only at base, unique items and six slots',()=>{const w=world(),h=w.heroes[0];h.gold=7000;place(h,0,0);assert.equal(cmd(w,h,{type:'buy',item:'boots'}).code,'SHOP_AT_BASE');place(h,MAP.spawn[0].x,MAP.spawn[0].z);assert(cmd(w,h,{type:'buy',item:'boots'}).ok);const paid=h.gold;assert.equal(cmd(w,h,{type:'buy',item:'boots'}).code,'SLOTS_FULL');assert.equal(h.gold,paid);for(const item of ['stapler','vest','belt','battery','flask'])assert(cmd(w,h,{type:'buy',item}).ok);assert.equal(cmd(w,h,{type:'buy',item:'badge'}).code,'SLOTS_FULL');assert.equal(h.items.length,6);assert(stats(h).speed>6.7);assert(MobaWorld.validate(w.serialize()));});
test('all lane defenses and both nexus towers gate the core in order',()=>{const w=world(),a=w.heroes[0],core=w.entity('core-1'),chain=['tower-1-0-0','tower-1-0-1','tower-1-0-2','inhibitor-1-0'];for(const id of [...chain.slice(1),'nexus-tower-1-0','nexus-tower-1-1','core-1'])assert.equal(w.damage(a,w.entity(id),99999),0,id);for(const id of chain){assert(w.damage(a,w.entity(id),99999)>0,id);assert.equal(w.entity(id).hp,0);assert.equal(w.damage(a,core,99999),0);}assert(w.damage(a,w.entity('nexus-tower-1-0'),99999)>0);assert.equal(w.damage(a,core,99999),0);assert(w.damage(a,w.entity('nexus-tower-1-1'),99999)>0);w.damage(a,core,99999);assert.equal(w.phase,'finished');assert.equal(w.winner,0);const count=w.events.filter(e=>e.kind==='victory').length;w.damage(a,core,99999);w.step();assert.equal(w.events.filter(e=>e.kind==='victory').length,count);});
test('death pays once, then respawns same identity and equipment',()=>{const w=world(),a=w.heroes[0],b=w.heroes[5];place(a,0,0);place(b,2,0);b.items=['boots'];const gold=a.gold;w.damage(a,b,99999);assert.equal(b.hp,0);assert.equal(a.kills,1);assert.equal(a.gold,gold+180);w.damage(a,b,99999);assert.equal(a.kills,1);advance(w,b.respawnAt-w.time+.1);assert(b.hp>0);assert.equal(b.id,'test-5');assert.deepEqual(b.items,['boots']);assert(distance(b,MAP.spawn[1])<1);});
test('damage interrupts recall, and successful recall returns to fountain',()=>{const w=world(),a=w.heroes[0],b=w.heroes[5];place(a,0,0);place(b,2,0);assert(cmd(w,a,{type:'recall'}).ok);w.damage(b,a,10);assert.equal(a.recallAt,0);assert(cmd(w,a,{type:'recall'}).ok);assert.equal(a.recallAt-w.time,8);advance(w,7.8);assert(distance(a,MAP.spawn[0])>10);advance(w,.3);assert(distance(a,MAP.spawn[0])<1);});
test('first wave at 10 seconds has six minions per lane and camps respawn',()=>{const w=world();advance(w,9.9);assert.equal(w.units.filter(u=>u.kind==='minion').length,0);advance(w,.2);assert.equal(w.units.filter(u=>u.kind==='minion').length,36);for(let team=0;team<2;team++)for(let lane=0;lane<3;lane++){const line=w.units.filter(u=>u.kind==='minion'&&u.team===team&&u.lane===lane);assert.equal(line.length,6);assert.equal(line.filter(u=>u.ranged).length,3);}const a=w.heroes[1],camp=w.entity('camp-0-a');assert.equal(camp.spawnAt,30);assert(!w.active(camp));advance(w,20);place(a,camp.x+1,camp.z);w.damage(a,camp,99999);assert.equal(camp.hp,0);assert.equal(camp.respawnAt-w.time,120);place(a,0,0);advance(w,119.8);assert.equal(camp.hp,0);advance(w,.3);assert(camp.hp>0);assert(w.units.filter(u=>u.kind==='minion'&&u.hp>0).length<=RULES.maxUnits);});
test('fog excludes hidden enemy positions and associated event target IDs',()=>{const w=world(),a=w.heroes[0],b=w.heroes[5];place(a,-45,45);place(b,40,-40);const snap=w.snapshot(0,a.id);assert(!snap.entities.some(e=>e.id===b.id));assert(!('x'in snap.score.find(e=>e.id===b.id)));w.emit('cast',{source:b.id,at:{x:b.x,z:b.z},skill:'q'});assert(!w.snapshot(0,a.id).events.some(e=>e.source===b.id));place(b,-43,43);assert(w.snapshot(0,a.id).entities.some(e=>e.id===b.id));});
test('full checkpoint restores simulation, never resets money or kills',()=>{const w=world();advance(w,35);w.heroes[0].gold=1234;const state=w.serialize();assert(MobaWorld.validate(state));const restored=new MobaWorld({state});assert.deepEqual(restored.serialize(),state);assert.equal(restored.heroes[0].gold,1234);assert.throws(()=>new MobaWorld({state:{...state,schema:'pve'}}));});
test('team experience cannot resurrect a dead hero',()=>{const w=world(false),h=w.heroes[0];h.hp=0;h.respawnAt=40;w.reward(h,100,300);assert.equal(h.hp,0);assert.equal(h.respawnAt,40);assert(h.level>1);});
test('every targeted spell rejects hidden enemy coordinates and remote casts do not reveal globally',()=>{const w=world(),h=w.heroes[2],enemy=w.heroes[5];assert.equal(cmd(w,h,{type:'cast',skill:'e',target:enemy.id}).code,'INVALID_TARGET');enemy.revealUntil=10;assert(!w.visible(0,enemy));});
test('ordinary damage does not silently cancel paid skills',()=>{const w=world(),h=w.heroes[2],enemy=w.heroes[5];place(h,0,0);place(enemy,3,0);assert(cmd(w,h,{type:'cast',skill:'e',target:enemy.id}).ok);w.damage(enemy,h,1);assert(w.casts.some(c=>c.source===h.id));advance(w,.5);assert(enemy.stunUntil>w.time&&enemy.hp<enemy.maxHp);});
test('ranged hits aggro a camp within its leash',()=>{const w=world(),h=w.heroes[0],camp=w.entity('camp-0-a');camp.spawnAt=0;place(h,camp.x,camp.z+8);w.damage(h,camp,25);assert.equal(camp.focus,h.id);const before=distance(h,camp);advance(w,.5);assert(distance(h,camp)<before);});
test('valid destinations next to walls are reachable despite grid rounding',()=>{const wall=MAP.walls[0],edge=wall.x-wall.w/2,from={x:edge-10,z:wall.z};for(const gap of [.01,.05,.1]){const to={x:edge-.65-gap,z:wall.z},route=findPath(from,to);assert(!blocked(to.x,to.z));assert(route.length>0);let p=from;for(const q of route){assert(clearLine(p,q,.65));p=q;}assert(distance(p,to)<.01);}});
test('minion budget allocates mirror pairs without favoring blue',()=>{const w=world();for(let i=0;i<RULES.maxUnits-1;i++)w.units.push({id:'fixture'+i,kind:'minion',team:i%2,hp:1});const before=w.units.length;w.spawnWave();assert.equal(w.units.length,before);w.units.pop();w.spawnWave();const added=w.units.slice(before-1);assert.equal(added.length,2);assert.deepEqual(added.map(e=>e.team),[0,1]);});
test('navigation circles prevent paths through living structures but leave attack sightlines intact',()=>{const w=world(),h=w.heroes[0];for(const tower of w.units.filter(e=>e.kind==='tower')){const a={x:tower.x-5,z:tower.z},b={x:tower.x+5,z:tower.z},route=w.route({...h,...a},b);assert(route.length>0);let p=a;for(const q of route){for(let i=1;i<=20;i++){const f=i/20,at={x:p.x+(q.x-p.x)*f,z:p.z+(q.z-p.z)*f};assert(distance(at,tower)>=tower.radius+h.radius);}p=q;}assert(clearLine(a,tower,.1));}});
test('bots leave both fountains and continue beyond the first lane marker',()=>{const w=world(false);for(const h of w.heroes){h.bot=true;h.connected=false;}advance(w,20);for(const h of w.heroes)assert(distance(h,MAP.spawn[h.team])>9,h.heroId+' team '+h.team+' stalled at fountain');});
test('checkpoint rejects invalid nested numerics, missing cooldowns and inconsistent endings',()=>{const state=world().serialize();for(const mutate of [s=>s.heroes[0].path=[{x:NaN,z:0}],s=>s.heroes[0].cooldowns=null,s=>s.winner=0,s=>{s.phase='finished';s.winner=0;}]){const s=structuredClone(state);mutate(s);assert.throws(()=>MobaWorld.validate(s));}});
test('support without mana still attacks and trained jungler uses basic skills on active camps',()=>{const w=world(),support=w.heroes[4],ally=w.heroes[0],enemy=w.heroes[5],courier=w.heroes[1],camp=w.entity('camp-0-a');place(support,0,0);place(ally,1,0);place(enemy,4,0);ally.hp=100;support.mana=0;w.bot(support);assert.equal(support.order?.type,'attack');place(courier,camp.x+2,camp.z);camp.spawnAt=0;courier.summoners.f=999;w.bot(courier);assert(w.casts.some(c=>c.source===courier.id&&['q','e'].includes(c.key)));});
test('successive magical hits reduce resistance before ultimate unlock and expire after three seconds',()=>{
 const w=world(false),h=w.heroes[2],enemy=w.heroes[5];h.level=3;h.skillRanks={q:1,e:1,r:0};
 place(h,0,0);place(enemy,3,0);assert(cmd(w,h,{type:'cast',skill:'q',x:3,z:0}).ok);
 advance(w,.6);assert.equal(enemy.perks.inkN,1);
 assert(cmd(w,h,{type:'cast',skill:'e',target:enemy.id}).ok);advance(w,.5);
 assert.equal(enemy.perks.inkN,2);assert(enemy.stunUntil>w.time);
 advance(w,4);assert(!w.snapshot(0,h.id).entities.find(e=>e.id===enemy.id).inkStacks);
});
test('a sprung clip cannot push a hero through a tower after checkpoint transfer',()=>{
 const w=world(),source=w.heroes[0],target=w.heroes[5],tower=w.entity('tower-0-1-1');
 place(source,tower.x-6,tower.z);place(target,tower.x-3,tower.z);
 assert(cmd(w,source,{type:'cast',skill:'e',x:target.x,z:target.z}).ok);advance(w,.4);
 assert(target.motion?.forced);const next=new MobaWorld({state:w.serialize()});advance(next,.45);
 assert(distance(next.entity(target.id),tower)>=tower.radius+target.radius-.01);
});
test('batched team snapshots preserve per-player state and team visibility exactly',()=>{const w=world();advance(w,13);for(const{seat,state}of w.snapshots(w.heroes))assert.deepEqual(state,w.snapshot(seat.team,seat.id));});
test('courier landing uses the point, lifts the center and electrifies the outer band',()=>{
 const w=world(),h=w.heroes[1],target=w.heroes[5],other=w.heroes[7];place(h,0,0);place(target,4.5,0);place(other,4.5,2.4);
 assert(cmd(w,h,{type:'cast',skill:'r',x:4.5,z:0}).ok);
 advance(w,8/30);assert.equal(h.x,0);advance(w,.55);assert(distance(h,target)<1.5);
 assert(w.events.some(e=>e.kind==='ability'&&e.shape==='voltaic'));
 assert(w.snapshot(0,h.id).entities.find(e=>e.id===target.id).lift>0);
 assert(!other.stunUntil&&other.perks.volt>0);
});
test('tank locks onto one hero, lifts the front rank and leaves a damaging floor',()=>{
 const w=world(),h=w.heroes[3],target=w.heroes[5],other=w.heroes[6];place(h,0,0);place(target,3,2);place(other,3,.5);
 assert(cmd(w,h,{type:'cast',skill:'r',target:target.id}).ok);advance(w,.8);
 assert(target.stunUntil>w.time&&other.stunUntil>w.time);assert(h.combat.marks.seal);
 const hp=target.hp;advance(w,1.1);assert(target.hp<hp);assert(!w.snapshot(0,h.id).entities.find(e=>e.id===target.id).stunned);
});
test('barista may clamp and attack while spinning without sending a heal to an ally',()=>{
 const w=world(),h=w.heroes[4],ally=w.heroes[0],enemy=w.heroes[5];place(h,0,0);place(ally,0,3);place(enemy,2,0);ally.hp-=350;
 assert(cmd(w,h,{type:'cast',skill:'r'}).ok);advance(w,.4);assert(h.combat.marks.spin);
 assert(cmd(w,h,{type:'cast',skill:'e',x:3,z:0}).ok);advance(w,.5);assert(enemy.stunUntil>w.time);
 w.attack(h,enemy);advance(w,.5);assert(w.events.some(e=>e.kind==='hit'&&e.style==='attack'));assert(h.combat.marks.spin);assert(Math.abs(ally.maxHp-ally.hp-(350-1.4*stats(ally).regen))<1e-5);
});
test('five terminal seals have travel and separate impacts on a single target',()=>{
 const w=world(),h=w.heroes[2],enemy=w.heroes[5];place(h,0,0);place(enemy,5,0);const hp=enemy.hp;
 assert(cmd(w,h,{type:'cast',skill:'r'}).ok);advance(w,.3);assert.equal(enemy.hp,hp);
 advance(w,.28);assert.equal(w.events.filter(e=>e.shape==='imprint').length,1);assert(enemy.hp<hp);
 advance(w,.6);assert.equal(w.events.filter(e=>e.shape==='imprint').length,5);assert.equal(enemy.perks.inkN,3);
});
test('manual skill points and level cap retain legal ranks through checkpoints',()=>{const w=world(false),h=w.heroes[0];assert(cmd(w,h,{type:'learn',skill:'q'}).ok);assert.equal(cmd(w,h,{type:'learn',skill:'e'}).code,'NO_SKILL_POINT');h.level=3;assert(cmd(w,h,{type:'learn',skill:'q'}).ok);assert.equal(cmd(w,h,{type:'learn',skill:'q'}).code,'INVALID_SKILL_RANK');assert(cmd(w,h,{type:'learn',skill:'e'}).ok);h.level=4;assert(cmd(w,h,{type:'learn',skill:'r'}).ok);h.level=7;assert.equal(cmd(w,h,{type:'learn',skill:'r'}).code,'INVALID_SKILL_RANK');h.level=8;assert(cmd(w,h,{type:'learn',skill:'r'}).ok);h.level=11;assert.equal(cmd(w,h,{type:'learn',skill:'r'}).code,'INVALID_SKILL_RANK');h.level=12;assert(cmd(w,h,{type:'learn',skill:'r'}).ok);w.reward(h,0,999999);assert.equal(h.level,15);assert.equal(h.skillRanks.r,3);assert(MobaWorld.validate(w.serialize()));});
