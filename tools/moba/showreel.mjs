// Run each solo and each passive combo through the actual 30 Hz practice
// world. Nothing in the gallery infers a second hit from an animation.
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import {Drill} from '../lineup/practice.js';
import {combos} from '../lineup/inputs.mjs';
import {HEROES} from '../../server/moba/catalog.mjs';
import {HZ,at,pos,unit,angle} from '../../server/moba/combat.mjs';
import assert from 'node:assert/strict';

function record(id,key){
 const hero=HEROES[id];
 const combo=key==='chain',attack=key==='attack',slot=['attack','q','e','r'].indexOf(key);
 const sounds=[];
 const sim=new Drill(id,{assist:true,emit:({name,t,volume,pitch})=>sounds.push([t,name,volume,pitch])});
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
  if(id==='stapler'&&slot===3){m.desk={a:pos(p),start:0,end:181};sim.gauge=3;sim.lastStrike=0;m.anchor=pos(p)}
  if(id==='stapler'&&slot===2){sim.gauge=3;sim.lastStrike=0;m.anchor=pos(p)}
  if(id==='archer'&&slot===2)m.pin={a:at(4,-2),high:true,reset:true,start:0,end:211,hp:2,blocked:0};
  if(id==='printer'&&slot>=2)m.copy={a:at(3.05,0),target:main.id,grace:0,end:98,blocked:0};
  if(id==='lecturer'&&slot>=2)m.screen={a:at(2.65,0),d:slot===2?unit(-1.25):at(1,0),start:0,end:181};
  if(id==='mechanic'){sim.gauge=3;sim.stockTime=200}
  if(id==='courier'&&slot===3){main.signed=100;main.signedBy=p.id;main.walked=0}
  if(id==='broadcaster'&&slot===2)allies[1].root=90;
  if(id==='guardian'&&slot===1)sim.gauge=3;
 }
 const plan=combo?combos[id]:attack?Array.from({length:3},()=>[0,Math.ceil(hero.interval*HZ)]):
   [[slot,slot===3&&id==='stapler'?121:slot===2&&id==='guardian'?76:64]];
 const fx=[],hits=[],motion=[],marks=[],actions=[],targets=[];
 const start=pos(p),point=o=>o&&at(+(o.x-start.x).toFixed(3),+(o.z-start.z).toFixed(3));
 const oldFx=sim.fx.bind(sim);
 sim.fx=(shape,seconds,values={})=>{
  const {a,b,d,j,style,n,small,heavy}=values;
  if(a&&!['text','fletch','foe','incoming','bind','win','deny','out'].includes(shape)){
   if(shape==='contact'&&style!==id&&!combo)return oldFx(shape,seconds,values);
   const event={shape,t:sim.t,duration:seconds,at:point(a),to:point(b),dir:d,j,style,n,small,heavy};
   if(shape==='strike'&&style!==id&&!combo)return oldFx(shape,seconds,values);
   fx.push(event);
   if(shape==='claspHit'){
    const arrow=fx.findLast(f=>f.shape==='arrow');
    if(arrow){arrow.to=point(a);arrow.duration=(sim.t-arrow.t)/HZ}
   }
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
  const before=sim.recent,ok=oldRequest(slot,aim,quiet),act=sim.recent;
  if(ok&&act&&act!==before){
   const key=['attack','q','e','r'][slot],wind=act.until-act.start;
   const event={t:act.start,key,at:point(act.a),to:point(act.b),dir:pos(act.d),combo:act.combo,wind,recovery:act.recovery};
   actions.push(event);
   if(key==='r'&&id==='archer')fx.push({shape:'arrow',t:act.until,duration:.69,at:point(act.a),to:point(act.b),dir:pos(act.d)});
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
   const lock=unit.stun>t||unit.root>t?1:unit.hp<=0?-1:0;
   const last=path.at(-1);
   if(!last||last[1]!==q.x||last[2]!==q.z||last[3]!==lock)path.push([t,q.x,q.z,lock]);
  }
  const stance=m.belt?'belt':m.guard?'guard':m.overdrive?'overdrive':m.board?'board':
    m.split?'split':m.wipe?'wipe':m.pin?.high?'pin':sim.atDesk()?'desk':'';
  const pose=[point(p).x,point(p).z,+angle(p.d).toFixed(3),stance,sim.gauge];
  motion.push(pose);
  const items=[];
  for(const kind of ['desk','screen','board','ticket','copy','pin','guard','dry','corner','road']){
   for(const mark of m[kind]?(Array.isArray(m[kind])?m[kind]:[m[kind]]):[]){
    items.push({kind,at:point(kind==='guard'?p:mark.a),dir:mark.d,n:mark.n});
   }
  }
  const value=JSON.stringify(items);
  if(lasts!==value){marks.push({t:sim.t,items});lasts=value}
  if(advance)sim.advance();
 }
 for(const [slot,wait] of plan){
  const aim=!combo&&((id==='mechanic'&&slot===2)||(id==='archer'&&slot===2)||(id==='lecturer'&&slot===2))?at(5,.27):null;
  const ok=sim.request(slot,aim);
  assert(ok,[id,key,slot,sim.t,sim.note].join(' '));
  for(let i=0;i<wait;i++)tick();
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
 const friendly=['barista','broadcaster'].includes(id)&&!attack;
 for(const actor of company){
  const marked=hits.some(x=>x.id===actor.id);
  if(!marked&&!(friendly&&actor.ally&&actor.id===1)&&!(id==='custodian'&&slot===2&&actor.id===2))continue;
  if(!combo&&key!=='attack'&&friendly&&id==='barista'&&!actor.ally)continue;
  targets.push(actor);
 }
 return {actions,motion,marks,fx,hits,targets,sounds};
}
export const clips=Object.fromEntries(Object.keys(HEROES).map(id=>[id,Object.fromEntries(
 ['attack','q','e','r','chain'].map(k=>[k,record(id,k)]))]));
export const showreel=JSON.stringify(clips);
