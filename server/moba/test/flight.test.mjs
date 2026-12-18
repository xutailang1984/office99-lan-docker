import test from 'node:test';
import assert from 'node:assert/strict';
import {MobaWorld} from '../world.mjs';
import {HERO_IDS,RULES} from '../catalog.mjs';
import {openGround} from '../network-combat.mjs';
import {MAP,clearLine} from '../map.mjs';

function arena(){
 const w=new MobaWorld({roster:HERO_IDS.map((heroId,i)=>({id:'seat'+i,heroId,team:i<5?0:1,connected:true}))});
 w.nextWave=w.botAt=3600;
 for(const h of w.heroes){
  h.level=6;h.skillRanks={q:1,e:1,r:1};w.refreshStats(h);
  h.hp=h.maxHp;h.mana=h.maxMana;h.exitBoost=false;
 }
 return w;
}
const place=(u,x,z)=>Object.assign(u,{x,z});
const advance=(w,n)=>{while(n-->0)w.step()};
const command=(w,h,data)=>assert.deepEqual(w.command(h.id,{seq:h.lastSeq+1,...data}).ok,true);

test('off-axis misses retire on their last sweep, including a partial step at nonzero world coordinates',()=>{
 const w=arena(),a=place(w.heroes[0],-5.89,-3.27);
 const kinds=['staple','arrow','stamp_bolt','light_bolt','shell','bullet','tower'];
 const until=new Map();
 for(let i=0;i<70;i++){
  const angle=i*.125+1.3,length=1.86+i*.065;
  const speed=[32,30,24,30,24,38,25][i%7];
  w.projectile(a,{x:a.x+length*Math.cos(angle),z:a.z+length*Math.sin(angle)},{damage:1,speed,kind:kinds[i%7]});
  const p=w.projectiles.at(-1);
  until.set(p.id,Math.ceil(RULES.hz*p.remaining/speed-1e-9));
 }
 for(let tick=1;tick<=18;tick++){
  w.step();
  const expected=[...until.keys()].filter(id=>until.get(id)>tick);
  assert.deepEqual(w.projectiles.map(p=>p.id),expected);
  assert.deepEqual(w.snapshot(0,a.id).projectiles.map(p=>p.id),expected);
 }
 const ends=w.events.filter(e=>e.kind==='projectile_end');
 assert.equal(ends.length,until.size);
 assert.equal(new Set(ends.map(e=>e.projectileId)).size,until.size);
 assert(!w.events.some(e=>e.kind==='hit'));
});

test('an exhausted shot restored beside a late target cannot hit or reappear',()=>{
 const w=arena(),a=place(w.heroes[0],0,0),enemy=place(w.heroes[5],3,0);
 w.projectile(a,enemy,{damage:500,speed:24,target:enemy.id});
 const saved=w.serialize(),p=saved.projectiles[0];
 Object.assign(p,{x:3,remaining:1.11e-16});
 const next=new MobaWorld({state:saved});
 advance(next,3);
 assert.equal(next.entity(enemy.id).hp,enemy.maxHp);
 assert(!next.projectiles.length);
 assert.equal(next.events.filter(e=>e.kind==='projectile_end').length,1);
 for(const prop of ['remaining','endAt']){
  const invalid=structuredClone(saved);delete invalid.projectiles[0][prop];
  assert.throws(()=>MobaWorld.validate(invalid),/飞行物/);
 }
});

test('a homing attack that loses its target or source has one terminal event and never retargets',()=>{
 for(const reason of ['source','target','return']){
  const w=arena(),a=place(w.heroes[0],0,0),enemy=place(w.heroes[5],5.1,0);
  const bystander=place(w.heroes[6],3.2,0);
  w.projectile(a,enemy,{damage:500,speed:24,target:enemy.id});
  const shot=w.projectiles[0];
  w.step();const at={x:shot.x,z:shot.z};
  if(reason==='source')shot.source='removed';
  if(reason==='target'){enemy.hp=0;enemy.respawnAt=60}
  if(reason==='return')enemy.returning=true;
  advance(w,5);
  assert(!w.projectiles.length);
  const ends=w.events.filter(e=>e.kind==='projectile_end');
  assert.equal(ends.length,1);assert.deepEqual(ends[0].at,at);
  assert.equal(bystander.hp,bystander.maxHp);
 }
});

test('a manual free shot hits a later crossing, can be sidestepped and never hits after passing',()=>{
 for(const restore of [false,true]){
  for(const [z,delay,expected] of [[-5.1,0,1],[-5.1,8,1],[0,0,0],[-5.1,21,0]]){
   let w=arena();
   const a=place(w.heroes[2],0,0),enemy=place(w.heroes[5],8,z);
   const hp=enemy.hp;
   command(w,a,{type:'cast',skill:'q',x:11,z:0,target:''});
   for(let t=0;t<55;t++){
    if(t===delay)command(w,w.entity(enemy.id),{type:'move',x:8,z:7});
    w.step();
    if(t===12){
     assert.equal(w.entity(enemy.id).hp,hp);
     assert(Math.abs(w.entity(enemy.id).z)>1.8);
     if(restore)w=new MobaWorld({state:w.serialize()});
    }
   }
   assert(w.entity(enemy.id).z>1.8);
   const hits=w.events.filter(e=>e.kind==='hit'&&e.source===a.id&&e.target===enemy.id);
   assert.equal(hits.length,expected);
   assert.equal(w.entity(enemy.id).hp<hp,!!expected);
   if(expected)assert(hits[0].time>.65&&hits[0].time<.91);
   if(!restore){
    const wave=w.events.find(e=>e.kind==='ability'&&e.shape==='inkWave');
    assert.equal(wave.to.z,0);assert(wave.to.x>=10);
    assert(wave.time<.4);
   }
  }
 }
});

test('landing previews agree with legal throws and jumps without treating a crossed wall as a blocked landing',()=>{
 const w=arena(),a=w.heroes[0],fighter=w.fighter(a.id);
 const wall=MAP.walls.find(p=>p.d<=8);
 const x=wall.x;
 let checks=0,over=0;
 for(const point of [wall,w.units.find(u=>u.kind==='tower')]){
  place(a,point.x,point.z-5.2);
  const state=w.snapshot(a.team,a.id);
  for(const shape of ['place','leap','blink']){
   for(let i=0;i<=104;i++){
    const pt={x:point.x,z:a.z+i*.1};
    const expected=!!fighter.limit(a,pt,shape==='place'?.02:a.radius,true);
    assert.equal(openGround(state,pt.x,pt.z,shape),expected);
    if(expected&&!clearLine(a,pt,.03))over++;
    checks++;
   }
  }
 }
 assert.equal(checks,630);
 assert(over>0);
 assert.equal(openGround(null,x,0,'leap'),false);
 assert.equal(openGround(w.snapshot(a.team,a.id),NaN,1,'place'),false);
});

test('a flight deadline between ticks limits the final sweep, including on a restored clock',()=>{
 const w=arena(),a=place(w.heroes[0],0,0);
 const other=place(w.heroes[5],1.7,0);
 w.projectile(a,{x:5,z:0},{damage:150,speed:45,width:.1,kind:'arrow'});
 w.projectiles[0].endAt=1/90;
 const next=new MobaWorld({state:w.serialize()});
 next.step();
 const ends=next.events.filter(e=>e.kind==='projectile_end');
 assert.equal(ends.length,1);
 assert(Math.abs(ends[0].at.x-.5)<1e-6);
 assert.equal(next.entity(other.id).hp,other.hp);
 assert.equal(next.projectiles.length,0);
});

test('a missed throw leaves only its live field, then expires or trips once; victory clears both',()=>{
 for(const [hero,kind,duration] of [['stapler','traps',45],['lecturer','vortex',3]]){
  const w=arena();
  const a=place(w.heroes.find(h=>h.heroId===hero),0,0);
  const target=place(w.heroes.find(h=>h.team!==a.team),7,8);
  const zones=g=>g.snapshot(a.team,a.id).zones.filter(z=>z.source===a.id&&z.kind===kind);
  command(w,a,{type:'cast',skill:'e',x:6,z:0,target:''});
  advance(w,36);
  assert.equal(zones(w).length,1);
  const zone=zones(w)[0];
  assert(Math.abs(zone.endAt-zone.startAt-duration)<1e-6);
  const triggered=new MobaWorld({state:w.serialize()});
  const victim=place(triggered.entity(target.id),zone.x,zone.z);
  advance(triggered,16);
  assert(victim.hp<target.hp);
  assert.equal(zones(triggered).length,kind==='traps'?0:1);
  const finished=new MobaWorld({state:w.serialize()});
  const owner=finished.entity(a.id);
  finished.projectile(owner,target,{damage:5,speed:30});
  assert(finished.snapshot(a.team,a.id).projectiles.length);
  finished.kill(owner,finished.units.find(u=>u.kind==='core'&&u.team!==a.team));
  assert.equal(finished.phase,'finished');
  assert.deepEqual(zones(finished),[]);
  assert.deepEqual(finished.snapshot(a.team,a.id).projectiles,[]);
  const deadline=Math.round(zone.endAt*RULES.hz);
  advance(w,deadline-w.tick-1);
  assert.equal(zones(w).length,1);
  w.step();assert.equal(zones(w).length,0);
  place(target,zone.x,zone.z);
  advance(w,16);assert.equal(target.hp,target.maxHp);
 }
});
