// Shared, side-aware skill interactions for two independent lineups.
import {Drill,at,clamp,dist,pos,ticks} from '../lineup/practice.js';

// Drill delegates all motion to its owner. In the courtyard an actor has a
// separate controller. Keep the path, caster and target in the same timeline.
export function advanceMotion(w,u){
 const actor=w.positionBots.get(u.id)||w,r=u.motion;
 if(!r||!u.hp)return;
 const k=clamp((w.t-r.start)/r.steps,0,1),here=pos(u);
 const next=at(r.a.x+(r.b.x-r.a.x)*k,r.a.z+(r.b.z-r.a.z)*k);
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
 return Drill.prototype.moveUnit.call(c,u,to,active);
}
export function walk(w,c,u,d,speed){
 if(u.exitBoost){
  if(w.t>=ticks(26)||c.recent||u.combat||u.side==='ally'&&u.x>=u.z||u.side==='bot'&&u.x<=u.z)u.exitBoost=false;
  else speed*=1.6;
 }
 return Drill.prototype.walk.call(c,u,d,speed);
}
export function persistent(c){Drill.prototype.persistent.call(c)}
export function stopCast(w,u,reason,kind){
 const c=w.positionBots.get(u.id)||w;
 Drill.prototype.cancel.call(c,u,reason,kind);
}
