// Run each solo and each passive combo through the actual 30 Hz practice
// world. Nothing in the gallery infers a second hit from an animation.
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import {Drill} from '../lineup/practice.js';
import {combos,input,performDemo} from '../lineup/inputs.mjs';
import {HEROES} from '../../server/moba/catalog.mjs';
import {HZ,at,pos,unit,angle} from '../../server/moba/combat.mjs';
import assert from 'node:assert/strict';

function record(id,key){
 const hero=HEROES[id];
 const combo=key==='chain',attack=key==='attack',slot=['attack','q','e','r'].indexOf(key);
 const sounds=[];
 const sim=new Drill(id,{assist:false,emit:({name,t,volume,pitch})=>sounds.push([t,name,volume,pitch])});
 const {p,marks:m,foes,allies}=sim;
 const main=foes.find(u=>u.kind==='hero');
 if(!combo){
  // Place a real legal target in front of the pedestal. A dependent skill
  // starts with the same prerequisite its owner would have in a match.
  sim.foeActs=()=>{};
  sim.walls=[];
  p.x=0;p.z=0;p.hp=p.max*.84;
  for(const [j,u] of foes.entries()){
   u.x=j?5.36+.68*j:attack?Math.min(hero.range*.78,4.55):3.05;
   u.z=j?(j%2?1.92:-1.81):0;u.max=u.hp=8500;
  }
  for(const [j,u]of allies.slice(1).entries()){
   u.x=3.36+j*1.17;u.z=[0,1.52,-1.72][j];
  }
  // Give the demonstration the same targets as the attack it leads into.
  if(id==='broadcaster'&&slot===3){allies[1].stun=90;allies[1].z=1.6}
  if(id==='mechanic'&&slot===1)p.root=45;
  if(id==='mechanic'&&slot===2)main.x=2.32;
  if(id==='printer'&&slot===3){foes[1].x=9.5;main.x=5.94}
  if(id==='printer'&&slot===2)main.x=5.39;
  if(id==='stapler'&&slot===2)main.x=5.9;
  if(id==='lecturer'&&slot===1)main.x=6.38;
  if(id==='courier'&&slot===2)main.x=4.02;
  if(id==='courier'&&slot===1)main.x=2.41;
  if(id==='custodian'&&slot===3){main.x=5.13;foes[1].x=6.78}
  if(id==='barista'&&slot===2)main.x=2.69;
  if(id==='barista'&&slot===3)main.x=2.49;
  if(id==='lecturer'&&slot===3){main.x=5.1;foes[1].x=7.4;foes[2].x=7.2}
  if(id==='stapler'&&slot===3){main.x=7;foes[1].x=7.1;foes[2].x=8.8}
  if(id==='archer'&&slot===3)main.x=8.5;
  if(id==='guardian'&&slot===2)main.x=2.62;
  if(id==='courier'&&slot===3)main.x=5.15;
  if(id==='custodian'&&!attack){
   // Walk up to the podium, keeping a charged start under the actual rules.
   sim.runIn(24.25);
  }
 }
 const plan=combo?combos[id]:attack?Array.from({length:3},()=>[0,Math.ceil(sim.getCast(0).cd*HZ)]):
   slot===1&&id==='courier'?[[1,17],[0,37]]:
   slot===2&&id==='guardian'?[[2,24],[0,36],[0,36],[0,59]]:
   slot===3&&id==='barista'?[[3,27],[0,80]]:
   slot===1&&['mechanic','guardian','barista','stapler','archer'].includes(id)?[[1,15],[0,37]]:
   slot===3&&id==='stapler'?[[3,25],[0,34],[0,42]]:
   slot===2&&id==='mechanic'?[[2,14],[0,16],[0,29]]:
   [[slot,slot===3&&id==='lecturer'?107:
     slot===2&&id==='lecturer'?117:slot===1&&id==='broadcaster'?86:slot===3&&id==='guardian'?157:64]];
 const fx=[],hits=[],motion=[],marks=[],actions=[],targets=[];
 // Leave room for an impact silhouette when several opponents overlap.
 if(combo&&id==='stapler')Object.assign(foes[1],{x:4.07,z:-1.93});
 if(combo&&id==='barista')foes[1].z=-1.32;
 const start=pos(p),point=o=>o&&at(+(o.x-start.x).toFixed(3),+(o.z-start.z).toFixed(3));
 const travelling=new Map(),oldIntercept=sim.intercept.bind(sim);
 sim.intercept=(flight,at)=>{
  const event=travelling.get(flight);
  if(event){
   event.to=point(at);
   event.duration=(sim.t-event.t)/HZ;
   travelling.delete(flight);
  }
  oldIntercept(flight,at);
 };
 const oldFx=sim.fx.bind(sim);
 sim.fx=(shape,seconds,values={})=>{
  const {a,b,d,j,style,n,small,heavy}=values;
  if(a&&!['text','fletch','foe','incoming','bind','win','deny','out'].includes(shape)){
   if(shape==='contact'&&style!==id&&!combo)return oldFx(shape,seconds,values);
   const event={shape,t:sim.t,duration:seconds,at:point(a),to:point(b),dir:d,j,style,n,small,heavy};
   if(shape==='strike'&&style!==id&&!combo)return oldFx(shape,seconds,values);
   if(values.flight!=null)travelling.set(values.flight,event);
   fx.push(event);
  }
  return oldFx(shape,seconds,values);
 };
 const oldHarm=sim.harm.bind(sim),oldHeal=sim.heal.bind(sim);
 for(const [name,fn] of [['harm',oldHarm],['heal',oldHeal]]){
  sim[name]=(who,...args)=>{
   const was=who?.hp;
   const result=fn(who,...args);
   if(who&&who.hp<was&&['普攻','同事普攻'].includes(args[2]))sim.sound('hit',who,.53,.92);
   if(who&&who.hp!==was)hits.push({t:sim.t,at:point(who),id:who.id,heal:who.hp>was,delta:Math.round(who.hp-was)});
   return result;
  };
 }
 const oldRequest=sim.request.bind(sim);
 sim.request=(slot,aim,quiet)=>{
  const def=sim.getCast(slot),before=sim.recent,ok=oldRequest(slot,aim,quiet),act=sim.recent;
  if(ok&&act&&act!==before){
   const key=['attack','q','e','r'][slot],wind=act.until-act.start;
   const event={t:act.start,key,at:point(act.a),to:point(act.b),dir:pos(act.d),combo:act.combo,wind,recovery:act.recovery,charged:act.charged,accent:act.accent,
    level:sim.level,rank:slot?act.rank:0,reach:+act.n.toFixed(2),cd:act.rec?0:def.cd,cost:act.rec?0:def.cost,repeat:act.rec};
   actions.push(event);
  }
  return ok;
 };
 // Keep the target's actual path and CC, including pushes and rescues.
 // Static poses need one sample for the entire clip.
 const company=sim.everyone.slice(1).map(u=>({id:u.id,ally:u.side==='ally',camp:u.kind==='camp',path:[]}));
 let lasts='';
 function tick(advance=true){
  for(const {id:key,path}of company){
   const unit=sim.entity(key),q=point(unit),t=sim.t;
   const lock=unit.stun>t||unit.root>t||unit.silence>t?1:unit.hp<=0?-1:0;
   const lift=unit.liftUntil>t?+(.93*Math.sin(Math.PI*(unit.liftUntil-t)/unit.liftTicks)).toFixed(3):0;
   const last=path.at(-1);
   if(!last||last[1]!==q.x||last[2]!==q.z||last[3]!==lock||last[4]!==lift)path.push([t,q.x,q.z,lock,lift]);
  }
  const stance=sim.stance(),r=p.motion;
  motion.push([point(p).x,point(p).z,+angle(p.d).toFixed(3),stance,sim.gauge,(m.show||m.spin)?.start||0,
   r?.kind||'',r?+((sim.t-r.start)/r.steps).toFixed(3):0]);
  const items=[];
  for(const kind of ['belt','traps','fan','show','vortex','orbit','seal','spin','dream','fleet','knock','redline']){
   for(const mark of m[kind]?(Array.isArray(m[kind])?m[kind]:[m[kind]]):[]){
    items.push({kind,at:point(mark.a||p),dir:mark.d||p.d,ammo:mark.ammo,start:mark.start,guarding:p.perks.lampHp>0});
   }
  }
  const value=JSON.stringify(items);
  if(lasts!==value){marks.push({t:sim.t,items});lasts=value}
  if(advance)sim.advance();
 }
 for(const [slot,wait] of plan){
  const ok=input(sim,slot);
  assert(ok,[id,key,slot,sim.t,sim.note].join(' '));
  for(let i=0;i<wait;i++){
   if(combo)performDemo(sim);
   else if(m.show)sim.steer(unit(.31*Math.sin((i-13)*.073)));
   else if(m.spin)sim.dir=sim.t<28?at(0,0):unit(-1.04+.132*i);
   tick();
  }
  if(id==='stapler'&&slot===0&&m.belt)sim.selected=foes[1];
 }
 sim.held=false;
 for(let i=0;i<(combo?33:attack?12:15);i++)tick();
 // Let contacts already emitted on the final step finish before looping.
 // Stop asking the bots for orders while the last effects settle.
 const through=Math.max(...hits.map(h=>h.t+12),...fx.map(f=>f.t+Math.ceil(f.duration*HZ)),...sounds.map(row=>row[0]+1));
 if(through>=motion.length){
  tick(false);
  while(motion.length<=through)motion.push(motion.at(-1));
 }
 assert(hits.every(h=>h.t<motion.length)&&sounds.every(s=>s[0]<motion.length),id+' incomplete '+key);
 assert(actions.length&&fx.length,id+' '+key);
 if(combo)assert(sim.stats.badges.includes(sim.task[3]),id+' combo');
 if(attack)assert.equal(actions.length,3,id+' three attacks');
 for(const actor of company){
  const marked=hits.some(x=>x.id===actor.id)||actor.path.some(q=>q[3]!==0);
  if(!marked&&!(id==='broadcaster'&&actor.ally&&!attack))continue;
  targets.push(actor);
 }
 return {actions,motion,marks,fx,hits,targets,sounds};
}
export const clips=Object.fromEntries(Object.keys(HEROES).map(id=>[id,Object.fromEntries(
 ['attack','q','e','r','chain'].map(k=>[k,record(id,k)]))]));
export const showreel=JSON.stringify(clips);

// x64 and arm64 may round normalized unit vectors one double apart.
// Keep the checked-in export byte-stable. Reconcile only those components
// on a private copy before the exact comparison of all fields and events.
export function verifyShowreel(text){
 if(text===showreel)return;
 const saved=JSON.parse(text);
 const stale='Run node tools/moba/sync-data.mjs to refresh showroom';
 assert(JSON.stringify(saved)===text,stale);
 const direction=(a,b)=>{
  if(!a||!b)return;
  for(const axis of ['x','z']){
   const x=a[axis],y=b[axis];
   if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x)>1||Math.abs(y)>1)continue;
   if(Math.abs(x-y)<=Number.EPSILON*Math.max(Math.abs(x),Math.abs(y)))a[axis]=y;
  }
 };
 for(const [id,group] of Object.entries(clips))for(const key of Object.keys(group)){
  const a=saved[id]?.[key],b=group[key];
  assert(a,stale+' ('+id+' '+key+')');
  for(const which of ['actions','fx']){
   b[which].forEach((e,i)=>direction(a[which]?.[i]?.dir,e.dir));
  }
  b.marks.forEach((m,i)=>m.items.forEach((e,j)=>direction(a.marks?.[i]?.items?.[j]?.dir,e.dir)));
  assert(JSON.stringify(a)===JSON.stringify(b),stale+' ('+id+' '+key+')');
 }
 assert(JSON.stringify(saved)===showreel,stale);
}
