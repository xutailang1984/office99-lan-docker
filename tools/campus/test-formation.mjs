import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {League} from './match.js';
import {dist,HZ} from '../lineup/practice.js';
import {MobaWorld} from '../../server/moba/world.mjs';
import * as config from '../../server/moba/catalog.mjs';
const {HERO_IDS,RULES,xpForNext}=config;

const round=n=>Number(n.toFixed(3));
const avg=arr=>arr.reduce((s,n)=>s+n,0)/Math.max(arr.length,1);
const side=u=>u.team??Number(u.side==='bot');
const lane=u=>u.lane??u.l;
const count=6;
function simulate(live,seed=8) {
 const roster=HERO_IDS.map((heroId,i)=>({id:'p'+i,team:i<5?0:1,connected:true,heroId}));
 const s=live?new MobaWorld({roster}):new League('printer',{seed});
 if(live){s.time=RULES.firstWave;s.spawnWave();s.nextWave=1000;s.botAt=1000}
 else{s.captains=[];s.t=10*HZ;s.sendWave();s.spawnNext=100000}
 const all=(live?s.units:s.troops).filter(u=>u.hp&&u.kind==='minion');
 assert.equal(all.length,36);
 const groups=Array.from({length:count},(_,i)=>all.filter(u=>lane(u)*2+side(u)===i));
 const contact=groups.map(()=>null),positions=[],distances={march:[],engaged:[]};
 for(let j=0;j<=(live?79:39)*HZ;j++){
  if(j)live?s.step(1/HZ):s.advance();
  for(const [i,g] of groups.entries()){
   if(contact[i]==null&&g.some(u=>u.hp<u.maxHp||u.hp<u.max))contact[i]=round(j/HZ);
   if(j%6!==0)continue;
   const group=g.filter(u=>u.hp>0);
   if(j%(HZ*3)===0)positions.push([j/HZ,i,group.map(u=>[round(u.x),round(u.z)])]);
   if(group.length<2)continue;
   const before=j<16*HZ;
   if(!before&&(contact[i]===null||j/HZ-contact[i]>6))continue;
   const samples=before?distances.march:distances.engaged;
   for(const u of group)samples.push(Math.min(...group.filter(v=>v!==u).map(v=>dist(u,v))));
  }
 }
 function summary(list){
  list.sort((a,b)=>a-b);
  return {samples:list.length,mean:round(avg(list)),p10:round(list[Math.floor(list.length*.1)]??0),median:round(list[Math.floor(list.length*.5)]??0),min:round(list[0]??0)};
 }
 return {march:summary(distances.march),engaged:summary(distances.engaged),contact,positions};
}
const before=process.argv.includes('--baseline');
if(!before){
 const {c,gates}=globalThis.O99_PACE;
 const timing={firstWave:c.first,waveSeconds:c.period,waveMeet:c.meet,exitBoost:c.exitBoost,
  exitUntil:c.exitUntil,jungleStart:c.jungleStart,objectiveStart:c.crab,ultimateEvery:4};
 for(const [k,v] of Object.entries(timing))assert.equal(RULES[k],v,k);
 assert.equal(RULES.objectiveStart,c.archive);
 for(let level=1;level<gates.length;level++)
  assert.equal(xpForNext(level),gates[level]-gates[level-1],'XP for level '+level);
}
for(const live of [false,true]){
 const {positions,...data}=simulate(live);
 console.log(live?'server':'campus',JSON.stringify(data));
 if(process.argv.includes('--positions'))console.log(JSON.stringify(positions));
 if(before)continue;
 assert(data.contact.every(Boolean),'each of the six groups should meet opposition');
 assert(data.contact.every(t=>t>=18&&t<=22)&&Math.max(...data.contact)-Math.min(...data.contact)<1.5,'unopposed lanes meet together');
 assert(data.march.p10>(live?1.6:1.35),'no single-file bunching during advance');
 assert(data.engaged.p10>(live?1.3:1.05),'room to fight');
 assert.deepEqual(simulate(live).positions,positions,'replay must be deterministic');
 if(!live)assert.notDeepEqual(simulate(live,91).positions,positions,'vary with match seed');
}
