// Stage the same visible fight through the normal damage and target selection
// APIs in both standalone modes. No renderer, input or client timing needed.
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {Campus} from './battle.js';
import {League} from './match.js';
import {HZ} from '../lineup/practice.js';
import {helpSeconds} from '../../server/moba/lanes.mjs';

for(const mode of ['garden','match']){
 const make=()=>{
  const s=mode==='match'?new League('printer',{seed:8}):new Campus('printer');
  s.t=20*HZ;
  if(s.match)s.sendWave();
  const t=s.forts.find(q=>q.side==='bot'&&q.j===2&&q.l===1);
  const m=side=>s.troops.find(u=>u.hp&&u.side===side&&u.l===1);
  const hero=side=>s.rivals.find(q=>q.side===side&&q.art!==s.p.art);
  const a=s.p,b=hero('ally'),def=hero('bot'),enemy=m('ally'),guard=m('bot');
  const place=(u,k)=>Object.assign(u,{x:t.x-k,z:t.z+k});
  for(const u of s.everyone)if(u.kind==='minion'||u.kind==='hero'){
    if(![a,b,def,enemy,guard].includes(u))u.hp=0;
  }
  place(a,2.1);place(b,3);place(def,1.4);place(enemy,4);place(guard,2.8);
  guard.travel=s.match?76:74;
  return {s,t,guard,a,b,def,enemy,place};
 };
 {
  const {s,t,guard,a,b,def,enemy,place}=make();
  s.laneAction(t,s.t);
  assert.equal(t.aggro?.id,enemy.id,'on first contact a minion should take priority');
  assert(s.harm(def,10,'ap','印记',a)>0);
  assert.equal(t.aggro?.id,a.id);
  assert.notEqual(guard.aggro?.id,a.id);
  s.t=t.attackT;s.laneAction(t,s.t);
  assert.equal(t.ramp,1);
  assert(s.harm(def,10,'ad','普攻',b)>0);
  assert.equal(t.aggro?.id,a.id,'second attacker must not reset a tower lock');
  assert.equal(guard.aggro?.id,b.id);
  assert.equal(guard.helpEnd,s.t+Math.round(helpSeconds*HZ));
  s.t=t.attackT;s.laneAction(t,s.t);
  assert.equal(t.ramp,2);
  place(a,10);s.laneAction(t,s.t);
  assert.equal(t.aggro?.id,enemy.id);
  assert.equal(t.ramp,0);
  place(b,13);s.laneAction(guard,s.t);
  assert.notEqual(guard.aggro?.id,b.id);
  assert.equal(guard.helpEnd,0);
 }
 {
  const {s,t,a,b,def,enemy,place}=make();
  place(enemy,10);s.laneAction(t,s.t);
  assert.equal(t.aggro?.id,a.id);
  place(enemy,2);s.laneAction(t,++s.t);
  assert.equal(t.aggro?.id,a.id,'a new wave does not cancel an exposed hero');
  place(def,12);assert(s.harm(def,7,'ad','普攻',b)>0);
  assert.equal(t.aggro?.id,a.id,'outside the protected zone');
  a.hp=0;s.laneAction(t,++s.t);
  assert.equal(t.aggro?.id,enemy.id);
  assert.equal(t.ramp,0);
 }
 console.log('AGGRO_OK',mode);
}
