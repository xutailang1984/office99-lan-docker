// Both sides of a comparison use real practice inputs. The timeline
// stretches each performance over a shared window for side-by-side review.
// A seek resets only this view, never its companion or the player's drill.
import {Drill,HZ,at,dist,towards} from './practice.js';
import {combos,input,performDemo} from './inputs.mjs';
import {chapters} from '../moba/guide-notes.mjs';
import {movePose,obstacle} from './field.js';
import {cases,windup,showEffect} from './effects.mjs';
import {motifs} from './signature.js';
import {pushPartner} from './sparring.js';
export const length=5.6;
const seconds=5.31,lead=.15;
const counts={},cueCache=new Map(),playing=new WeakMap();
export const cuts={};
for(const [id,plan]of Object.entries(combos)){
 let n=0;const order=plan.map(([key,wait])=>{const item={at:n,key};n+=wait;return item});
 const ticks=counts[id]=n+30;
 const sec=t=>lead+seconds*t/ticks;
 const end=order.find(a=>a.key===3)?.at||n;
 const points=[0,1,2,3].map(k=>sec(order.find(a=>a.key===k)?.at??Math.max(0,end-8)));
 const [,beat1,beat2]=chapters[id];
 cuts[id]=[points,[sec(beat1),sec(beat2)],sec(beat2+15),sec(beat2+22)];
}
// Give the same opponents a chance to counter a different play. Outcome,
// damage, CC and target selection remain properties of the real simulation.
function mistake(s,slot,t){
 const {id,foes,p}=s;
 if(id==='stapler'&&slot===0&&!s.stats.acts[0])s.request(3);
 if(id==='mechanic'){
  if(slot===3)return input(s,2);
  if(slot===2)return input(s,3);
 }
 if(id==='guardian'&&slot===0)return;
 if(id==='barista'){
  if(slot===0)return;
  if(slot===2)return s.request(slot,at(p.x,p.z+4));
 }
 if(id==='courier'&&slot===3)return s.request(slot,at(1.2,2.34));
 if(id==='lecturer'&&slot===3)s.after(.82,()=>{
  s.fx('foe',.34,{a:at(foes[1].x,foes[1].z),b:at(p.x,p.z)});
  s.harm(p,1450,'ad','侧翼反击',foes[1]);s.lock(p,'silence',1);
 });
 if(id==='custodian'&&t===0)s.after(.97,()=>s.lock(p,'slow',2,.49));
 return input(s,slot);
}
export function newScene(id,bad,sounds){
 const sim=new Drill(id,{assist:true,emit:e=>sounds?.push([lead+e.t*seconds/counts[id],e.name,e.volume,e.pitch])});
 const plan=combos[id],{foes,allies}=sim;
 if(bad)switch(id){
  case 'printer':foes[1].goal=at(.2,1.4);break;
  case 'archer':foes[1].goal=at(8.8,3.8);foes[2].goal=at(5.84,-5.77);break;
  case 'courier':foes[0].goal=at(1.74,-4.8);break;
  case 'broadcaster':allies[1].goal=at(3.14,1.8);break;
 }
 const state={sim,model:{pose(){}},frame:-1,bad};
 let next=0,j=0;
 state.advance=to=>{
  while(state.frame<to){
   if(state.frame>=0&&!sim.ended){
    if(bad){
     for(const u of sim.everyone)if(u.goal&&sim.canWalk(u)&&dist(u,u.goal)>.04)sim.walk(u,towards(u,u.goal),u.stats.speed);
    }else{
     performDemo(sim);
    }
    sim.advance();
   }
   const n=++state.frame;
   if(next===n&&j<plan.length){
    const [key,dt]=plan[j++];
    if(bad)mistake(sim,key,n);
    else input(sim,key);
    next+=dt;
   }
  }
 };
 return state;
}
export function cueTrack(id,bad=false){
 const key=id+(bad?'!':'');
 if(!cueCache.has(key)){
  const list=[];
  newScene(id,bad,list).advance(counts[id]);
  cueCache.set(key,list);
 }
 return cueCache.get(key);
}
export function storyboard(id,d,t,bad,solo=false){
 const end=counts[id];
 const frame=Math.min(end,Math.max(0,Math.floor((t-lead)*end/seconds)));
 let scene=playing.get(d);
 if(!scene||scene.sim.id!==id||scene.bad!==bad||scene.frame>frame){
  scene=newScene(id,bad);
  playing.set(d,scene);
 }
 scene.advance(frame);
 const {sim:s,model}=scene,{p}=s;
 const color=parseInt(s.h.color.slice(1),16),fx=motifs(d,!!d.cheap);
 const pose=movePose(s,model,solo?1:id==='guardian'?.85:.93);
 pose.clock=s.t/HZ;
 d.drill=s;
 if(d.company){
  for(const rig of d.company)if(rig)rig.root.visible=false;
  if(!solo)for(const u of s.everyone.slice(1))pushPartner(d,s,u,d.company[u.id-1],d.cheap);
 }
 if(!solo){
  d.shadow(p.x,p.z,2.2,1.58,.43);
  for(const w of s.walls)obstacle(d,w);
  cases(d,s,fx,color);
  if(s.active)windup(d,s,s.active,fx,color);
  for(const v of s.aura)showEffect(d,fx,v,s.t,color,d.cheap);
 }
 return pose;
}
