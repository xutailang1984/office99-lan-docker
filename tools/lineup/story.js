// Both sides of a comparison use real practice inputs. The timeline
// stretches each performance over a shared window for side-by-side review.
// A seek resets only this view, never its companion or the player's drill.
import {Drill,HZ,at,dist,towards} from './practice.js';
import {combos} from './inputs.mjs';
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
 const active=order.filter(a=>a.key);
 cuts[id]=[points,[sec(id==='mechanic'?40:id==='stapler'?20:active[1].at),sec(id==='courier'?order.at(-1).at:end)],
  sec(end+(id==='guardian'?25:id==='printer'?22:20)),sec(end+26)];
}
// One defensive choice per partner. No fake HP changes or forced hit result.
function counter(s,slot,t){
 const {id,foes,allies,p}=s;
 if(id==='archer'&&slot===3)return at(p.x-4,p.z+4);
 if(id==='mechanic'&&slot===2&&t<90)return at(p.x-4,p.z+1);
 if(id==='broadcaster'){
  if(slot===2)return {target:p.id};
  if(slot===3)return 'save';
 }
 if(id==='guardian'&&slot===3)return at(p.x-4,p.z);
 if(id==='custodian'&&slot===2)return at(p.x,p.z+3);
 if(id==='barista'&&slot===3){
  for(const u of allies.slice(2))u.goal=at(8,4);
 }
 if(id==='courier'&&slot===1&&t>20)s.lock(p,'root',1);
 if(id==='stapler'&&slot===3)return at(p.x+5,p.z-3);
 if(id==='lecturer'&&slot===3)s.after(.36,()=>s.lock(p,'stun',.8));
 if(id==='printer'&&slot===2)foes[0].goal=at(9.55,0);
 if(id==='printer'&&slot===3)return 'delay';
 return null;
}
function newScene(id,bad,sounds){
 const sim=new Drill(id,{assist:true,emit:e=>sounds?.push([lead+e.t*seconds/counts[id],e.name,e.volume,e.pitch])});
 const plan=combos[id];
 const state={sim,model:{pose(){}},frame:-1,bad};
 let next=0,j=0;
 state.advance=to=>{
  while(state.frame<to){
   if(state.frame>=0&&!sim.ended){
    if(bad){
     for(const u of sim.everyone)if(u.goal&&sim.canWalk(u)&&dist(u,u.goal)>.04)sim.walk(u,towards(u,u.goal),u.stats.speed);
     if(id==='lecturer'&&!sim.marks.show)sim.dir=at(0,0);
    }
    sim.advance();
   }
   const n=++state.frame;
   if(next===n&&j<plan.length){
    const [key,dt]=plan[j++];
    const aim=bad?counter(sim,key,n):null;
    if(aim==='delay')sim.after(.53,()=>sim.request(key));
    else if(aim!=='save')sim.request(key,aim);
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
