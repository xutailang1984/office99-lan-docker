// Shared, side-aware skill interactions for two independent lineups.
import {Drill,at,clamp,depth,side,dist,pos,towards,dot,shift,ticks} from '../lineup/practice.js';
const {abs,min,max}=Math;

// Drill delegates all motion to its owner. In the courtyard an actor has a
// separate controller. Keep the path, caster and target in the same timeline.
export function advanceMotion(w,u){
 const actor=w.positionBots.get(u.id)||w,r=u.motion;
 if(!r||!u.hp)return;
 const k=clamp((w.t-r.start)/r.steps,0,1),here=pos(u);
 const next=at(r.a.x+(r.b.x-r.a.x)*k,r.a.z+(r.b.z-r.a.z)*k);
 const guard=w.roles.custodian,b=guard.marks.board;
 if(b&&u.kind==='hero'&&u.side!==guard.p.side&&!r.forced&&guard.p.hp){
  const left=depth(b.a,b.d,here),right=depth(b.a,b.d,next);
  if(left*right<=1e-6&&abs(left-right)>1e-6){
   const f=clamp(left/(left-right),0,1);
   const hit=at(here.x+(next.x-here.x)*f,here.z+(next.z-here.z)*f);
   if(abs(side(b.a,b.d,hit))<2.50001){
    actor.moveUnit(u,hit);guard.marks.board=null;u.motion=null;
    guard.harm(u,65+.25*guard.self.attack,'ad','暂停通行');guard.lock(u,'root',.65);
    guard.fx('break',.54,{a:pos(u),d:b.d});guard.sound('stop',u);guard.win('截停');return;
   }
  }
 }
 actor.moveUnit(u,next,!r.forced);
 if(r.effect){
  const caster=w.positionBots.get(r.owner)||w;
  caster.t=w.t;caster.advanceSlide(u,here,r,k>=1);
 }else r.along?.(u,here,r);
 if(u.motion===r&&k>=1){u.motion=null;r.final?.(u,r.crashed)}
 if(u.lastPush&&!u.motion){
  const n=dist(u.lastPush.a,u);
  if(n>.04)w.record(u,'推移','位移',+n.toFixed(2));
  u.lastPush=null;
 }
}
export function moveUnit(w,c,u,to,active){
 const courier=w.roles.courier;
 if(!u.signed||u.signed<=w.t||!active)return Drill.prototype.moveUnit.call(c,u,to,active);
 const n=dist(to,u),save=u.signed;
 u.signed=0;Drill.prototype.moveUnit.call(c,u,to,active);u.signed=save;
 u.walked+=n;
 if(u.walked>2.49999&&u.side!==courier.p.side&&courier.p.hp)courier.openBox(u);
}
export function walk(w,c,u,d,speed){
 const cleaner=w.roles.custodian,speaker=w.roles.broadcaster;
 if(u.exitBoost){
  if(w.t>=ticks(26)||c.recent||u.combat||u.side==='ally'&&u.x>=u.z||u.side==='bot'&&u.x<=u.z)u.exitBoost=false;
  else speed*=1.6;
 }
 if(cleaner.p.side===u.side&&(c!==cleaner||u.side==='bot')&&cleaner.onDry(u))speed*=1.15;
 const call=w.everyone[speaker.marks.call?.target];
 if(speaker.p.side===u.side&&(c!==speaker||u.side==='bot')&&call&&call.hp&&dist(u,call)<=8&&
    w.visible(u,call)&&dot(d,towards(u,call))>.5)speed*=1.12;
 return Drill.prototype.walk.call(c,u,d,speed);
}
// Only the issuing broadcaster can remove a radio link by running out of range.
export function persistent(c){
 const save=c.allies;
 if(c.id!=='broadcaster')c.allies=[];
 try{Drill.prototype.persistent.call(c)}finally{c.allies=save}
}
export function stopCast(w,u,reason,kind){
 const c=w.positionBots.get(u.id)||w;
 Drill.prototype.cancel.call(c,u,reason,kind);
}
