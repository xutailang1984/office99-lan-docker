// Match nightshift/impact.gd. The display copy inherits the last confirmed
// contact from its simulation unit. Rendering never consumes or retimes a hit.
import {HZ} from '../../server/moba/kits.mjs';

const brace={guardian:.51,custodian:.58,mechanic:.69,barista:.72,courier:.85,broadcaster:.88};
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const zero=Object.freeze({x:0,z:0});
function pulse(r,t){
 const age=(t-r.start)/HZ;
 if(age<0||age>=.34)return zero;
 const inWeight=smooth(age/.055),force=inWeight*(1-smooth((age-.055)/.285))*r.force;
 return {x:r.dx*force+(1-inWeight)*r.tail.x,z:r.dz*force+(1-inWeight)*r.tail.z};
}
function direction(u,from){
 const x=u.x-from?.x,z=u.z-from?.z,n=Math.hypot(x,z);
 return n>.0001?{dx:x/n,dz:z/n}:{dx:0,dz:1};
}
export function shieldContact(u,from,t){
 if(u.guardGlint?.life===u.born&&t>=u.guardGlint.at&&t-u.guardGlint.at<.1*HZ)return;
 u.guardGlint={...direction(u,from),life:u.born,at:t};
}
export function recordImpact(u,from,t,amount){
 if(!(amount>0))return;
 const {dx,dz}=direction(u,from);
 const prev=u.impact;
 const same=prev&&prev.life===u.born&&prev.start<=t;
 const response=same&&t-prev.start<.19*HZ?prev:{
  start:t,life:u.born,dx,dz,force:amount>=220?1.08:.86,tail:same?pulse(prev,t):zero
 };
 // The flash and the pose have separate clocks. A new pose can start
 // one tick after the last glint in a volley. Keep that glint's origin.
 if(!same||t-prev.flash>=.083*HZ){
  response.flash=t;response.sideX=dx;response.sideZ=dz;response.heavy=amount>=220;
 }else if(response!==prev){
  response.flash=prev.flash;response.sideX=prev.sideX;response.sideZ=prev.sideZ;response.heavy=prev.heavy;
 }
 response.at=t;
 u.impact=response;
}
function current(u){
 const r=u.impact;
 return r&&r.life===u.born&&r.at===u.hit&&u.hp>0?r:null;
}
export function localImpact(u,t,angle,id){
 const r=current(u);
 if(!r)return zero;
 const v=pulse(r,t);
 if(v===zero)return zero;
 const c=Math.cos(angle),s=Math.sin(angle),mass=brace[id]??(u.boss?.42:1);
 return {x:(c*v.x-s*v.z)*mass,z:(s*v.x+c*v.z)*mass};
}
export function bracePose(p,u,t,id){
 const v=localImpact(u,t,p.yaw,id);
 p.impactX=v.x;p.impactZ=v.z;
}
// Settle first and retire below the floor at full size. The roots used for
// pathing, focus, health bars and collision keep their authoritative pose.
export function settlePose(p,down){
 if(down<=0)return;
 const fall=smooth(down/.73);
 p.roll+=.96*fall;p.knee+=.42*fall;
 p.y+=.18*fall-2.87*smooth((down-.59)/.41);
}
// A small, directional contact. Larger fragments and restoration are already
// drawn in the garden's capped debris pass.
export function contact(d,u,t,y=1.32,radius=.55){
 // A fully absorbed blow never creates recoil or an orange fracture.
 const g=u.guardGlint;
 if(g&&g.life===u.born&&u.hp>0&&t>=g.at&&t-g.at<.19*HZ){
  const q=1-smooth((t-g.at)/(.19*HZ));
  d.halo(u.x-radius*g.dx,y,u.z-radius*g.dz,1.66,.94,0x86e9ff,.68*q);
 }
 const r=current(u);
 if(!r)return;
 const age=(t-r.flash)/HZ;
 if(age<0||age>=.17)return;
 const f=age/.17,q=1-smooth(f),x=u.x-radius*r.sideX,z=u.z-radius*r.sideZ;
 const w=(r.heavy?.21:.15)*(.6+.4*q);
 d.halo(x,y,z,w*5.2,w*4.3,r.heavy?0xffe3a3:0xffaf65,.71*q);
 for(const side of [-1,1]){
  const a=side*(.09+f*.26),b=.28*f;
  d.glow(x+a*r.sideZ-b*r.sideX,y+f*(.38+.17*side),z-a*r.sideX-b*r.sideZ,
   w*.64,w*.64,w*.64,side===1?0xffedbe:0xffb367,side*f*3.1,.92*q,side*f);
 }
}
