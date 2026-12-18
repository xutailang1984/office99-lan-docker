// Presentation only. The simulator, hit tests and input handlers always see
// the current integer tick. One reusable sample pair per moving object.
import {clamp,turn,dist,HZ} from '../lineup/practice.js';

export const response=(weight,dt)=>1-Math.pow(1-weight,60*dt);

// Only the stationary practice partners watch the player. A lane defender
// keeps its combat heading between attacks, even when its stride reaches zero.
export function crewFacing(rig,u,s,dt){
 const reset=rig.face===undefined||rig.life!==u.born||rig.visit!==s.voyage||s.t<rig.poseTick-1;
 if(reset)rig.close=false;
 rig.life=u.born;rig.visit=s.voyage;rig.poseTick=s.t;
 let aim=Math.atan2(-u.d.x,-u.d.z);
 const watching=u.station&&s.t-u.fire>9&&s.t>=u.attackT&&s.p.hp>0;
 if(watching){
  // The bearing is undefined while the player crosses a partner's centre.
  // Reacquire outside the inner disc, without toggling on its boundary.
  rig.close=dist(u,s.p)<(rig.close?1.05:.68);
  if(!rig.close)aim=Math.atan2(u.x-s.p.x,u.z-s.p.z);
  else if(!reset)aim=rig.face;
 }
 if(reset)return aim;
 if(!u.hp||u.stun>s.t)return rig.face;
 const delta=turn(rig.face,aim);
 const limit=Math.PI*(watching?2:3)*dt;
 return rig.face+clamp(delta*response(watching?.22:.32,dt),-limit,limit);
}

// A bot can backpedal while attacking. Its walk vector is a simulation
// input, not necessarily the bearing of the chest. Never write it back.
export function botFacing(rig,c,dt){
 const {p,t,marks,active:cast}=c;
 const reset=rig.angle===undefined||rig.life!==p.born||rig.actor!==p.id||
  t<rig.poseTick-1||t-rig.poseTick>9;
 if(reset)rig.close=false;
 rig.life=p.born;rig.actor=p.id;rig.poseTick=t;
 if(!reset&&(!p.hp||p.stun>t||p.motion?.forced))return rig.angle;
 const lock=marks.show?.d;
 // A self buff has no aim. Keep the displayed bearing through the start
 // lock, instead of snapping back to the last shot while choosing a route.
 const own=cast||c.recent;
 if(!reset&&!lock&&!p.motion&&own?.type==='self'&&
   (cast||t<c.combat.lockUntil))return rig.angle;
 const aim=lock||cast?.d||p.d;
 let yaw=Math.atan2(-aim.x,-aim.z);
 const target=c.target&&c.everyone[c.target.id];
 // A planted ranged actor follows through on the shot, not every tentative
 // target between attacks. A cast, movement or withdrawal releases the hold.
 const shot=c.recent;
 const planted=p.stats.range>6&&!c.dest&&!c.kiting&&!c.retreat&&!c.defending;
 // Do not track a runner during recoil, then reverse as they leave reach.
 // Target selection and the next cast still use the live position.
 const held=planted&&shot?.target&&t-shot.until<(shot.target.boss?HZ:shot.slot===0?6:0);
 if(!lock&&!p.motion&&!c.retreat&&!c.defending&&target?.hp>0&&(!cast||cast.slot===0)){
  const n=dist(p,target);
  rig.close=n<(rig.close ? .92 : .62);
  if(!reset&&rig.close)return rig.angle;
  if(!cast&&!held&&(c.kiting||n<=p.stats.range))yaw=Math.atan2(p.x-target.x,p.z-target.z);
 }else if(!lock&&!p.motion&&!cast&&c.lastSeen?.back){
  yaw=Math.atan2(p.x-c.lastSeen.x,p.z-c.lastSeen.z);
 }
 if(reset)return yaw;
 const d=turn(rig.angle,yaw);
 const rate=(cast?.moves?4:cast?3:2.25)*Math.PI;
 return rig.angle+clamp(d*response(cast?.moves?.52:.32,dt),-rate*dt,rate*dt);
}

export class MotionFrames{
 constructor(){
  this.world=null;
  this.tick=-1;
  this.dt=1/60;
 }
 reset(){this.tick=-1}
 bind(world){
  this.world=world;
  this.actors=world.everyone.map(u=>{
   // Read live effects, wounds and status through the prototype. Only
   // position and stride are owned by the display copy.
   const shown=Object.create(u);
   return {unit:u,shown,x:u.x,z:u.z,stride:u.stride,born:u.born,alive:u.hp>0};
  });
  const everyone=this.actors.map(a=>a.shown);
  const controller=c=>Object.assign(Object.create(c),{p:everyone[c.p.id],everyone});
  this.controllers=[controller(world)];
  if(world.positionBots)for(const [id,c] of world.positionBots)this.controllers[id]=controller(c);
 }
 // Only the last substep matters when a frame straddles multiple ticks.
 capture(world){
  if(world!==this.world||world.everyone.length!==this.actors.length)this.bind(world);
  this.tick=world.t;this.voyage=world.voyage;
  for(const a of this.actors){
   const u=a.unit;
   a.x=u.x;a.z=u.z;a.stride=u.stride;a.born=u.born;a.alive=u.hp>0;
  }
 }
 sample(world,alpha,seconds){
  if(world!==this.world||world.t!==this.tick+1||this.tick<0||world.voyage!==this.voyage)return null;
  this.dt=clamp(seconds,0,.19);
  const blend=clamp(alpha,0,1),back=1-blend;
  this.time=world.t-back;
  this.cut=false;
  for(const a of this.actors){
   const u=a.unit,shown=a.shown,dx=u.x-a.x,dz=u.z-a.z;
   // Never construct a path between lives, across a blink or a reset.
   const cut=u.born!==a.born||!a.alive||u.hp<=0||dx*dx+dz*dz>3.24||
    (u.kind==='hero'&&(dx||dz)&&world.aura.some(v=>v.type==='flash'&&v.from>=this.tick&&v.b?.x===u.x&&v.b.z===u.z));
   const lag=cut?0:back;
   shown.x=u.x-dx*lag;shown.z=u.z-dz*lag;
   shown.stride=u.stride+(a.stride-u.stride)*lag;
   const ctrl=this.controllers[u.id];
   if(ctrl)ctrl.t=this.time;
   if(u===world.p&&cut)this.cut=true;
  }
  return this;
 }
 get(u){
  const a=this.actors[u.id];
  return a?.unit===u?a.shown:u;
 }
}
