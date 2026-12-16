import {at,dist,HZ,pos} from '../lineup/practice.js';
import {route,trace} from './navigation.js';
import {rotate,sites,safe,open} from './plan.js';
import {openers} from './habitats.js';

// Crossing an employee turnstile is a single directed traversal. Both
// endpoints are on solid ground; projectiles still hit the hedge between.
export const gates=['ally','bot'].map((side,i)=>{
 const sign=i?-1:1;
 return {side,sign,entry:rotate(at(32.74,48.91),sign),exit:rotate(at(37.34,48.91),sign)};
});
export const activeGate=(s,u)=>u.kind==='hero'&&(!s.match||s.t<240*HZ)?gates[u.side==='ally'?0:1]:null;
const metric=(start,steps)=>steps.reduce((d,q,i)=>d+dist(i?steps[i-1]:start,q),0);
export function walkRoute(s,u,goal){
 const gate=activeGate(s,u),normal=route(u,goal);
 if(!gate||dist(u,gate.entry)>20||dist(goal,gate.exit)>19||goal.x*gate.sign<37||u.x*gate.sign>33.2)return normal;
 const a=route(u,gate.entry),b=route(gate.exit,goal);
 if(!a.length||dist(a.at(-1),gate.entry)>.01||!b.length||metric(u,a)+metric(gate.exit,b)+1.5>=metric(u,normal))return normal;
 a.at(-1).cross=gate.side;
 return a.concat(b);
}
export function cross(s,u,ctrl){
 const npc=ctrl!==s,q=npc?ctrl.dest:s.goal;
 const g=activeGate(s,u);
 if(!u.hp||u.motion||u.stun>s.t||u.root>s.t||ctrl.active)return;
 if(q?.cross&&!g){
  const final=npc?ctrl.path.at(-1):s.paths.at(-1);
  if(npc){ctrl.dest=null;ctrl.anchor=null;ctrl.path=[]}
  else if(final)s.go(final);
  return;
 }
 if(!g||dist(u,g.entry)>1.25)return;
 const manual=!npc&&s.dir.x*g.sign>.54&&Math.abs(s.dir.z)<.78&&u.x*g.sign>=32.56;
 if(!q?.cross&&!manual)return;
 Object.assign(u,pos(g.exit));u.hidden=null;u.d=at(g.sign,0);
 if(npc){ctrl.dest=ctrl.path.shift()||null;ctrl.anchor=null;ctrl.nextBrain=s.t+1}
 else{s.goal=s.paths.shift()||null;s.voyage++;s.info('员工通道 · 已到边路出口',1.3)}
}
export function approach(q){
 // A tap must leave both members of a nest within the shortest melee
 // reach (2.4), including the final 0.23 of click-to-walk tolerance.
 const k=q.owner==='bot'?-1:1;
 const pack=q.nest?sites.filter(a=>a.owner===q.owner&&a.nest===q.nest):[q];
 const viable=p=>safe(p,.81)&&pack.every(a=>dist(p,a)<=2.10&&trace(p,a,.23)===Infinity)
   &&!sites.some(v=>dist(p,v)<1.33);
 if(pack.length===2){
  const [a,b]=pack,r=1.67/dist(a,b);
  for(const sign of [1,-1]){
   const p=at((a.x+b.x)/2+sign*(a.z-b.z)*r,(a.z+b.z)/2+sign*(b.x-a.x)*r);
   if(viable(p))return p;
  }
 }
 for(const [dx,dz] of [[-1.62,1.1],[-1.84,-.82],[1.42,1.45],[1.41,-1.38],[0,2]]){
  const p=at(q.x+dx*k,q.z+dz*k);
  if(viable(p))return p;
 }
 return open(q);
}
export const circuit=(side,kind)=>openers[kind].map(k=>sites.find(v=>v.owner===side&&v.code===k));
