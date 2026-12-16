// Deterministic 5v5 decisions that are hard to isolate with a live camera.
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {at,dist,HZ,onSegment} from '../lineup/practice.js';
import {League} from './match.js';
import {safe} from './plan.js';
import {route,trace} from './navigation.js';

for(const sign of [1,-1]){
 const s=new League('printer',{seed:8}),point=(x,z)=>at(sign*x,sign*z);
 const c=s.roles[sign===1?'guardian':'custodian'],p=c.p;
 const enemy=f=>f.side!==p.side&&f.hp;
 const tower=s.forts.find(f=>enemy(f)&&f.l===1&&f.j===2);
 const minion=s.troops.find(m=>m.side===p.side&&m.l===1);
 for(const q of s.rivals)if(q!==p)q.hp=0;
 const decide=t=>{s.t=c.t=t;c.decide()};
 p.l=1;
 // Neither the retreat vector from the first tower nor that from the
 // second is safe on its own. A sideways exit must clear both.
 Object.assign(p,point(17.7,-17.7));
 const near=s.forts.filter(f=>enemy(f)&&dist(f,p)<16);
 assert.equal(near.length,2);
 decide(5994);
 assert(c.escape&&safe(c.escape,.56)&&trace(p,c.escape,.56)===Infinity);
 assert(near.every(f=>dist(f,c.escape)>11.65));
 c.spawn();
 Object.assign(p,point(5.15,-5.15));
 decide(6000);
 const out=c.escape;
 assert(out&&dist(tower,out)>11.65);
 // A wave that disappears by the next decision must not reverse the exit.
 Object.assign(minion,point(9,-9),{hp:minion.max,travel:87});
 decide(6006);
 assert.equal(c.escape,out);
 minion.hp=0;decide(6012);
 assert.equal(c.escape,out);
 minion.hp=minion.max;decide(6018);
 assert.equal(c.escape,out);
 decide(6024);
 assert.equal(c.target,tower);
 assert.equal(c.escape,null);
 p.hp=p.max*.15;decide(6030);
 assert(c.retreat&&!c.target&&!c.escape&&dist(c.path.at(-1)||c.dest,p.home)<.1);
 s.nextWave(p);
 assert(!c.retreat&&!c.dest&&!c.lastSeen&&!c.kiting&&!c.escape&&!c.bypass&&!c.waitFor.size);
 // Late-game push rules still apply when support is absent.
 minion.hp=0;Object.assign(p,point(5.15,-5.15));decide(1200*HZ);
 assert(!c.escape&&c.target===tower);

 // Reproduce a lane rotation obstructed by the two remaining mid towers.
 // The same player route must stay unchanged after a filtered search.
 c.spawn();Object.assign(p,point(34.28,-21.88));tower.hp=0;
 const goal=point(-1.19,1.46),plain=route(p,goal);
 const hazards=s.forts.filter(enemy),local=hazards.filter(f=>dist(f,p)<16);
 const allowed=(a,b)=>hazards.every(f=>onSegment(a,b,f)>=11.2);
 assert(!allowed(p,plain[0]));
 for(let i=0;i<=HZ;i+=6){
  c.t=3000+i;c.pathfind(goal);c.guardRoute(local,goal);
  if(i<HZ)assert(!c.dest&&!c.bypass);
 }
 assert(c.bypass&&c.dest&&dist(c.bypass.via.at(-1),goal)<.01);
 let a=p;
 for(const b of c.bypass.via){
  assert(allowed(a,b)&&trace(a,b,.56)===Infinity);
  a=b;
 }
 assert.deepEqual(route(p,goal),plain);
 assert.deepEqual(route(p,goal,()=>false),[]);
 p.hp=p.max*.14;decide(3036);
 assert(c.retreat&&!c.bypass);
 console.log('PASS 5v5',p.side,'cover, retreat, respawn, endgame, safe detour');
}
