// Analytic timing model and isolated opening-route rehearsal, independent from the playable game.
import assert from 'node:assert/strict';
import {writeFileSync,readFileSync} from 'node:fs';
import {HEROES,RULES,MINION_REWARDS} from '../../server/moba/catalog.mjs';
import {MAP,distance,pathPoint,findPath} from '../../server/moba/map.mjs';
import '../../docs/lineup/heroes.js';
const {heroes}=globalThis.O99_ROSTER;
const get=name=>JSON.parse(readFileSync(new URL('../../docs/lineup/'+name+'.json',import.meta.url)));
const baseline=get('baseline'), kpl=get('kpl');
const round=x=>Math.round(x*100)/100, tick=x=>Math.ceil(x*30-1e-6)/30;
const gates=[0,135,405,810];
while(gates.length<15)gates.push(gates.at(-1)+445+35*(gates.length-4));
const level=xp=>gates.filter(n=>xp>=n).length;
const ranks=[1,2,1,3,1,2,1,3,1,2,1,3,2,2,2];
// Each basic upgrade respects the odd-level cap. The ultimate is learned at 4/8/12.
const rank=(v,k)=>ranks.slice(0,v).filter(x=>x===k).length;
for(let i=1;i<=15;i++){
 assert(rank(i,1)<=Math.ceil(i/2)&&rank(i,2)<=Math.ceil(i/2));
 assert(rank(i,1)<=6&&rank(i,2)<=6&&rank(i,3)===Math.floor(i/4));
}
const wave=3*(MINION_REWARDS.melee.xp+MINION_REWARDS.ranged.xp);
const c={first:10,period:33,meet:30,exitBoost:1.6,exitUntil:26,jungleStart:30,jungleXP:135,travel:1.35,travelUntil:9,solo:1,top:1.08,farm:1,roam:.75,crab:240,archive:240,upgrade:600,final:1200,max:15};
const pathLength=p=>p.reduce((s,v,i)=>i?s+distance(v,p[i-1]):0,0);
const path=(a,b,r=.65)=>{
 const via=findPath(a,b,r,MAP.structures);
 assert(via.length&&distance(via.at(-1),b)<.001,JSON.stringify({a,b,last:via.at(-1)}));
 return pathLength([a,...via]);
};
const routes=MAP.lanes.map((l,i)=>{
 const pos=pathPoint(l,.5),d=pathLength(l)/2;
 const hids=Object.keys(heroes).filter(id=>HEROES[id].lane===i);
 const times={};
 for(const id of hids){
  const ms=heroes[id].stats[2];
  times[id]=MAP.spawn.map(sp=>{
   const length=path(sp,pos);
   const arrival=(m)=>length<=c.exitUntil*c.exitBoost*m ? length/m/c.exitBoost : c.exitUntil+(length-c.exitUntil*c.exitBoost*m)/m;
   return {distance:round(length),oldNoBoots:round(length/HEROES[id].speed),newNoBoots:round(arrival(ms))};
  });
 }
 return {lane:i,half:round(d),oldMeet:round(RULES.firstWave+d/4.4),newLaneSpeed:round(d/(c.meet-c.first)),times};
});
// Camps are fixed to the existing geometry in both halves. No boots, no speculative attack item.
// Conservative timings: pay full center-to-center movement and attack the same target until dead.
// Basic attacks lock 0.16s. Cast recovery, monster hits, mana and passive effects use fixed ticks.
function routeTrial(id,side,reverse,delay=0,travel=c.travel){
 const fighter=id==='mechanic',hero=heroes[id],S=hero.stats;
 const jungle=MAP.camps.filter(m=>m.team===side);
 const order=reverse?[5,4,3,0,1,2]:[2,1,0,3,4,5];
 const camps=order.map(i=>jungle[i]);
 const start=path(MAP.spawn[side],camps[0]);
 const speed=S[2];
 let at=Math.max(c.jungleStart,tick(start/speed/c.exitBoost)),xp=0,v=1,move=0,hp=S[0],mana=S[1],minimum=hp;
 let ready=[0,0,0],pressure=0,lastCombat=0;
 const steps=[];
 function wait(sec){
  const duration=tick(sec);
  mana=Math.min(S[1]+22*(v-1),mana+duration*4);
  hp=Math.min(S[0]+70*(v-1),hp+duration*2);
  at+=duration;
 }
 function heal(n){hp=Math.min(S[0]+70*(v-1),hp+n)}
 for(let i=0;i<camps.length;i++){
  const camp=camps[i],d=i?path(camps[i-1],camp):0;
  if(i){
   const bonusTime=Math.max(c.travelUntil-delay,0);
   const dt=Math.min(bonusTime,d/speed/travel)+Math.max(0,d/speed-bonusTime*travel);
   move+=tick(dt);wait(dt);
  }
  if(at-lastCombat>=10)pressure=Math.max(0,pressure-Math.floor((at-lastCombat-8)/2));
  const startAt=at,p=S[3]+(v-1)*4;
  let mob=camp.hp,hitAt=at+.16,aaAt=at,procAt=0,aa=0,parcel=false,clock=0;
  if(!i){mob-=600+v*30;heal(100)}
  function hit(n){mob-=n*1.3/1.08}
  while(mob>1e-6){
   assert(++clock<1800);
   if(at>=hitAt-1e-5){hp-=35*100/(100+S[6]+2.4*(v-1));hitAt+=1.1;minimum=Math.min(hp,minimum);assert(hp>0)}
   const k=[1,2].find(k=>ready[k]<=at+1e-6&&mana>=hero.skills[k].cost&&rank(v,k)>0);
   if(k){
    const skill=hero.skills[k],n=rank(v,k)-1;
    ready[k]=at+skill.cd;mana-=skill.cost;
    wait(skill.wind);
    if(fighter){
     if(k===1){
      const boosted=pressure>0;
      if(boosted)pressure--;
      hit(48+11*n+.32*p);
      if(mob>0){wait(.3);hit(48+11*n+.32*p+(boosted?50:0));heal(35+7*n)}
     }else hit(58+13*n+.33*p);
    }else if(k===1)hit(82+18*n+.42*p);
    else{hit(64+16*n+.36*p);parcel=true}
   }else if(at>=aaAt-1e-5){
    aa++;aaAt=at+S[5];wait(.16);hit(p);
    if(fighter){pressure=Math.min(3,pressure+1);if(aa%3===0)heal(65+4*v)}
    else{
     if(at>=procAt-1e-5){hit(44+5*v);heal(42+3*v);procAt=at+5}
     if(parcel){hit(72+.38*p);parcel=false}
    }
   }else wait(1/30);
  }
  xp+=c.jungleXP;
  if(level(xp)>v){v=level(xp);hp+=70;mana+=22}
  if(camp.kind==='printer')mana=Math.min(S[1]+22*(v-1),mana+150);
  lastCombat=at;
  steps.push({id:camp.id,distance:round(d),arrive:round(startAt),end:round(at),level:v,mana:Math.round(mana),hp:Math.round(hp),aa});
  if(i<5)wait(delay)
 }
 return {id,side,reverse,steps,seconds:round(at),move:round(move),distance:round(steps.reduce((s,b)=>s+b.distance,0)),minHP:Math.floor(minimum),xp};
}
const trials=[],withoutRoad=[],slower=[];
for(const id of ['courier','mechanic'])for(const team of [0,1])for(const r of [false,true]){
 trials.push(routeTrial(id,team,r));withoutRoad.push(routeTrial(id,team,r,0,1).seconds);slower.push(routeTrial(id,team,r,2).seconds);
}
const lanes={};
for(const key of ['solo','top','farm','roam']){
 const xp=c[key]*wave;
 const simulate=loss=>Array.from({length:7},(_,i)=>{
  const earned=(i+1-(loss&&i>0?1:0))*xp;
  return {meet:c.meet+i*c.period,clear:c.meet+i*c.period+7,level:level(earned),xp:round(earned)};
 });
 const full=simulate(false),miss=simulate(true);
 lanes[key]={perWave:xp,full,miss,first4:full.find(t=>t.level>=4).clear,minusOne:miss.find(t=>t.level>=4).clear};
}
const checkRole=Object.fromEntries(Object.entries(baseline.perRole).map(([r,x])=>[r,x.levels['4']]));
// Reuse the current navigation graph. Hold the lane midpoint after wave six, or
// start at one of the last two camps. Camp origins are hypothetical at 03:22.
const pick=p=>[round(p.x),round(p.z)];
const points=MAP.camps.filter(p=>p.id==='crab'||p.kind==='archive');
const objective=Object.fromEntries(points.map(p=>[p.kind,pick(p)]));
const paths={};
for(const [i,pt] of [...MAP.lanes.map(l=>pathPoint(l,.5)),...MAP.camps.filter(c=>/-[cf]$/.test(c.id))].entries()){
 const key=pt.id??['clash','mid','farm'][i];
 paths[key]={};
 for(const pit of points){
  const via=findPath(pt,pit,.65,MAP.structures);
  assert(via.length&&distance(via.at(-1),pit)<.001);
  paths[key][pit.kind]={line:[pt,...via].map(pick),d:round(pathLength([pt,...via]))};
 }
}
const chart={paths,objective,lanes:MAP.lanes.map(r=>r.map(pick)),camps:MAP.camps.filter(c=>c.team!==undefined).map(pick),walls:MAP.walls.map(p=>[p.x,p.z,p.w,p.d]),towers:MAP.structures.map(p=>[...pick(p),p.team,p.kind]),spawn:MAP.spawn.map(pick)};
const endgame={};
for(const route of ['solo','top','farm','roam','wild']){
 // Four minutes: clash boost expires, roaming shares normally with one lane partner.
 const table=[],income={solo:1,farm:1,top:1.08,roam:.75};
 let xp=0;
 const waves=Array.from({length:40},(_,i)=>{
  const spawn=c.first+i*c.period,at=spawn+20/(spawn>=1200?1.2:spawn>=600?1.1:1)+7;
  const siege=spawn>=600||(spawn>=240&&(i+1)%3===0);
  const x=wave+(siege?MINION_REWARDS.siege.xp:0);
  return {at,xp:x*(at<240?income[route]:(route==='roam'||route==='farm'?1/Math.sqrt(2):1))};
 });
 // Budget check only. Subsequent jungle rotations target 105 seconds per circuit.
 const events=route==='wild'?Array.from({length:13},(_,i)=>trials[4].steps.map(c=>({at:c.end+105*i,xp:135}))).flat():waves;
 for(const event of events){
  xp+=event.xp;table.push({at:event.at,xp:round(xp),level:level(xp)});
 }
 endgame[route]={gates:[4,8,12,15].map(n=>{const r=table.find(v=>v.level>=n);return r?round(r.at):null}),phases:[240,600,900,1200].map(n=>table.filter(r=>r.at<=n).at(-1)?.level??1)};
}

const report={gates,ranks,endgame,chart,c,wave,routes,trials,withoutRoad,slower,lanes,kpl:kpl.benchmark,oldL4:checkRole};
const src='/* Derived by tools/lineup/pace.mjs */\nglobalThis.O99_PACE='+JSON.stringify(report)+';\n';
const to=new URL('../../docs/lineup/pace.js',import.meta.url);
if(process.argv.includes('--check'))assert.equal(readFileSync(to,'utf8'),src);else writeFileSync(to,src);
console.log({maxXP:gates.at(-1),trials:trials.map(r=>r.seconds),withoutRoad,slower,latestArrival:Math.max(...routes.flatMap(r=>Object.values(r.times).flat().map(x=>x.newNoBoots))),first4:Object.values(lanes).map(r=>r.first4)});
