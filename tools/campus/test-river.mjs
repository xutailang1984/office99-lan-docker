// Isolated controls for the same two teams used in real games. Do not replace
// movement, target selection or line of sight with simulated outcomes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {HZ,pos} from '../lineup/practice.js';
import {League} from './match.js';
import {init} from './battle.js';

const out=process.env.CAMPUS_DIR+'/evidence',rows=[];
const fixture=(side,id=null,index=0)=>{
 const s=new League(id||'printer',{autoplay:!id,seed:8}),line=s.teams[side],pit=s.pit[index];
 s.t=HZ*600;
 for(const q of s.pit)init(q,s.t);
 const locate=(u,d=0)=>Object.assign(u,{x:pit.home.x+d,z:pit.home.z});
 const jg=line[2],mate=line[1],plan=s.expeditions[side];
 locate(jg,2);locate(mate,3);
 return {s,line,jg,mate,pit,locate,plan,driver:s.positionBots.get(jg.id)};
};
const check=(side,condition)=>rows.push({side,condition});
for(const side of ['ally','bot']){
 for(const k of [0,1]){
  const {s,line,jg,mate,pit,driver,plan}=fixture(side,null,k);
  s.t--;assert.equal(s.riverTrip(jg),undefined);
  s.t++;assert.deepEqual(line.filter(u=>s.riverTrip(u)===pit).map(u=>u.id),[mate.id,jg.id]);
  assert.equal(plan.partner.id,mate.id);
  driver.t=s.t;driver.decide();assert.equal(driver.target?.id,pit.id);
  s.t=plan.until;assert.equal(s.riverTrip(jg),undefined);
  assert(!plan.pit&&plan.next===s.t+23*HZ);
  s.t=plan.next;assert.equal(s.riverTrip(jg)?.id,pit.id);
  pit.hp=0;s.t+=12;assert(!s.riverTrip(mate));assert(!plan.partner);
  check(side,'pair + timeout + defeat '+pit.art);
 }
 for(const post of ['core','tower']){
  const {s,jg,mate,driver,plan}=fixture(side);
  assert(s.riverTrip(mate));
  const home=s.forts.find(f=>f.side===side&&f.kind===post&&(post==='core'||f.j===0));
  home.combat=s.t;s.t+=12;
  driver.t=s.t;driver.decide();
  assert(!plan.pit&&!s.riverTrip(jg));
  assert.equal(driver.defending?.id,home.id);assert(!driver.target?.boss);
  check(side,'defend '+post);
 }
 {
  const {s,jg,mate,line}=fixture(side);
  for(const u of line)if(u!==jg)u.hp=u.max*.16;
  assert(!s.riverTrip(jg));
  mate.hp=mate.max;s.t+=60;
  assert(s.riverTrip(jg));jg.hp=jg.max*.28;s.t+=12;
  assert(!s.riverTrip(mate));
  check(side,'no partner + disengage');
 }
 {
  const {s,jg,mate,pit,driver}=fixture(side);
  for(const u of [jg,mate])Object.assign(u,{x:0,z:0});
  assert(!s.known(pit,jg));
  driver.t=s.t;driver.decide();
  assert(!driver.target?.boss);
  const original=[driver.dest,driver.path];
  assert(original[0]);assert(s.riverTrip(jg));
  const b=fixture(side);
  for(const u of [b.jg,b.mate])Object.assign(u,{x:0,z:0});
  b.pit.hp=1;b.pit.x+=4;b.pit.aggro=b.s.teams[side==='ally'?'bot':'ally'][1];
  b.driver.t=b.s.t;b.driver.decide();
  assert.deepEqual([b.driver.dest,b.driver.path],original);assert(!b.driver.target?.boss);
  check(side,'hidden health, position and enemy aggro');
 }
 {
  const {s,jg,mate,pit}=fixture(side);
  s.t=HZ*1200-1;assert(s.riverTrip(mate));
  s.t++;assert(!s.riverTrip(jg)&&!s.riverTrip(mate));
  check(side,'end of two-pit phase');
 }
}
for(const id of ['mechanic','courier','printer']){
 const {s,line,jg,mate,pit,locate}=fixture('ally',id);
 locate(s.p,1);assert(!s.positionBots.has(s.p.id));
 const humanJg=jg===s.p,partner=humanJg?mate:jg;
 if(humanJg)assert(!s.riverTrip(mate));
 s.t+=12;assert(s.harm(pit,100,'true','普攻',s.p)>0);
 assert.equal(pit.aggro?.id,s.p.id);
 const last=pos(s.p);
 assert.equal(s.riverTrip(partner)?.id,pit.id);
 assert.equal(line.filter(u=>u!==s.p&&s.riverTrip(u)).length,1);
 const c=s.positionBots.get(partner.id);
 c.t=s.t;c.decide();assert.equal(c.target?.id,pit.id);assert.deepEqual(pos(s.p),last);
 Object.assign(s.p,s.p.home);s.t+=12;
 assert(!s.riverTrip(partner));
 check('ally','player initiation '+id);
}
console.log('PASS river',rows.length);
fs.writeFileSync(out+'/river.json',JSON.stringify(rows,null,2)+'\n');
