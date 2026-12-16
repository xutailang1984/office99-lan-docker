// The supporting cast shares the lightweight Blender meshes. Each rigid segment is
// bound to one joint and submitted in the same draw as the rest of the body.
import * as T from 'three';
import {actor,initial} from './rig.js';
import {clamp as sat,white,pink,mint,gold} from './paint.js';
import {HZ,turn,dist,towards} from './practice.js';

const lineup={
 printer:['lecturer','archer'],
 lecturer:['mechanic','courier','stapler'],
 stapler:['guardian','mechanic','lecturer'],
 archer:['custodian','courier','printer'],
 courier:['archer','guardian',null],
 mechanic:[null,'stapler','courier'],
 barista:['stapler','guardian','lecturer','courier'],
 broadcaster:['archer','lecturer','mechanic'],
 guardian:['stapler','courier','archer'],
 custodian:['stapler','courier','mechanic']
};

const geometries=new Map();
function rigidMesh(id,parts){
 if(geometries.has(id))return geometries.get(id);
 const count=parts.reduce((n,m)=>n+m.geometry.attributes.position.count,0);
 const nIndex=parts.reduce((n,m)=>n+m.geometry.index.count,0);
 const dst=new T.BufferGeometry();
 for(const [key,attr]of Object.entries(parts[0].geometry.attributes)){
  const val=new attr.array.constructor(count*attr.itemSize);
  dst.setAttribute(key,new T.BufferAttribute(val,attr.itemSize,attr.normalized));
 }
 const index=count>65535?new Uint32Array(nIndex):new Uint16Array(nIndex);
 const joints=new Uint8Array(count*4),weights=new Uint8Array(count*4);
 let z=0,offset=0;
 for(const [i,m] of parts.entries()){
  const g=m.geometry;
  for(const [key,a]of Object.entries(g.attributes))dst.attributes[key].array.set(a.array,offset*a.itemSize);
  for(let j=0;j<g.index.count;j++)index[z++]=offset+g.index.array[j];
  const end=offset+g.attributes.position.count;
  for(let v=offset;v<end;v++){joints[4*v]=i;weights[4*v]=255}
  offset=end;
 }
 dst.setIndex(new T.BufferAttribute(index,1));
 dst.setAttribute('skinIndex',new T.Uint8BufferAttribute(joints,4));
 dst.setAttribute('skinWeight',new T.Uint8BufferAttribute(weights,4,true));
 geometries.set(id,dst);
 return dst;
}
async function colleague(id){
 if(!id)return null;
 const rig=await actor(id,true),nodes=[];
 rig.root.traverse(m=>{if(m.isMesh)nodes.push(m)});
 const model=new T.SkinnedMesh(rigidMesh(id,nodes),nodes[0].material);
 // Rig geometry is stored in each joint's local frame. No inverse bind correction
 // is required. The hidden nodes still update their world matrices every frame.
 for(const n of nodes)n.visible=false;
 const skeleton=new T.Skeleton(nodes,nodes.map(()=>new T.Matrix4()));
 model.bind(skeleton,new T.Matrix4());model.frustumCulled=false;
 rig.root.add(model);
 rig.free=()=>{rig.root.removeFromParent();skeleton.dispose()};
 return rig;
}
export async function colleagues(id){return Promise.all(lineup[id].map(colleague))}
const {sin,cos,atan2,PI}=Math;
export function spar(d,s,u,rig,reduced){
 const {t}=s,phase=.35*u.id,now=t/HZ,ally=u.side==='ally';
 const dead=u.hp?0:sat((t-u.died)/14),impact=sat(1-(t-u.hit)/8);
 const stunned=u.stun>t,run=stunned||u.root>t?0:u.stride;
 const rival=ally?s.foes.find(a=>a.hp&&a.kind==='hero')||s.p:s.p;
 const event=s.aura.find(e=>e.a&&e.b&&dist(e.a,u)<.45&&(ally?e.type==='strike'&&e.style==='friend':['foe','bind','incoming'].includes(e.type)));
 const n=event?sat((t-event.from)/(event.to-event.from)):0;
 const punch=event?.type==='incoming'?n:event?sin(n*PI):0;
 const fly=u.motion?sin(PI*sat((t-u.motion.start)/u.motion.steps)):0;
 const glance=u.motion&&!u.motion.forced?u.motion.d:towards(u,event?.b||rival,u.d);
 const a=initial(),yaw=atan2(-glance.x,-glance.z);
 if(!stunned)rig.face=rig.face===undefined?yaw:rig.face+.45*turn(rig.face,yaw);
 a.x=u.x;a.z=u.z;
 a.size=(rig.id==='guardian'?.69:rig.id==='custodian'?.711:.792)*(1-.805*dead*dead);
 a.y=.031+.22*fly+.39*dead;
 a.yaw=rig.face??yaw;a.look=.15-.42*impact+.14*punch;
 a.run=run;a.down=.32*impact+.52*dead+.15*stunned;
 a.roll=.036*sin(now*3.1+phase)+.09*impact+.31*stunned+.22*fly+1.28*dead;
 a.lean=.13+.34*run-.78*impact+.39*punch+.46*fly;
 a.knee=.41*fly+.45*dead;a.twist=.23*punch+.18*impact;
 a.left=.49+.48*punch;a.right=.55+.76*punch;
 if(rig.id==='guardian'){a.left=a.right=.82;a.open=.38*punch;a.pan=.11}
 if(rig.id==='stapler'){a.left=.94;a.right=1.11-.23*punch;a.fire=punch;a.prop=.17*punch}
 if(rig.id==='printer'){a.left=a.right=1.24;a.lift=.22+.41*punch}
 if(rig.id==='courier'){a.lean+=.33*fly;a.twist+=.6*punch;a.left=.74+.81*run}
 if(rig.id==='archer'){a.left=.68+.35*punch;a.lift=.28+.3*punch;a.rBend=.31*punch}
 if(rig.id==='lecturer'){a.lift=.33+.58*punch;a.pan=-.19+.18*sin(2*now+phase)}
 if(rig.id==='mechanic'){a.toolRoll=.62*punch;a.fill=2}
 if(rig.id==='custodian'){a.plow=.38*punch;a.pan=sin(now*3.12+phase)*.071}
 rig.pose(a,now+phase);
 const c=ally?mint:pink,focus=s.selected===u||s.preferred===u;
 d.shadow(u.x,u.z,1.88,1.28,.54*(1-dead));
 if(focus)d.halo(u.x,.87,u.z+.06,3.11,2.6,c,.28*(1-dead));
 if(impact>0){
  d.halo(u.x,1.14,u.z+.21,2.06,2.51,0xffaf73,impact*.55);
  d.halo(u.x+.17,1.44,u.z+.39,1.88,1.12,white,.54*impact,1,.3);
 }
 if(stunned)for(let i=0;i<3;i++){
  const r=now*5+i*2*PI/3;
  d.glow(u.x+.5*sin(r),2.47,u.z+.48*cos(r),.157,.157,.157,gold,r,1,r);
 }
 if(!reduced&&punch>.01)d.halo(u.x+.65*glance.x,1.26,u.z+.65*glance.z,1.4,1.3,c,.36*punch);
}
// The short films keep the same blocking and cue times as the original storyboards.
// Choose the cast once per clip. Calls from the storyboard index it in shot order.
const playbill={
 printer:['lecturer'],
 lecturer:['courier','stapler','mechanic'],
 stapler:['guardian','lecturer','courier'],
 archer:['custodian'],
 courier:['archer'],
 mechanic:['stapler'],
 barista:['stapler','guardian','lecturer','courier'],
 broadcaster:['archer','lecturer'],
 guardian:['archer','stapler'],
 custodian:['courier','mechanic','stapler']
};
export function castFilm(id,bad){
 const names=id==='courier'&&bad?['guardian','archer']:playbill[id];
 return Promise.all(names.map(colleague));
}
function stack(d,x,z,dead,hit,hp){
 const r=1-.92*dead;
 if(r<.1)return;
 d.shadow(x,z,1.56,1.09,.44);
 for(let i=0;i<6;i++){
  const dx=.073*sin(i*7)+hit*(i%2?.116:-.125);
  d.box(x+dx,r*(.126+i*.189),z,1.13,.183*r,.83,i%2?0x8c5842:0xffdc89,i*.043);
  d.glow(x+dx,r*(.139+i*.189),z+.407,.91,.074*r,.066,i%2?0xffbd76:white);
 }
 d.box(x,r*.839,z,.19,.73*r,.958,0x775343);
 d.glow(x,r*1.38,z,1.27,.133,.154,0x12273b);
 d.glow(x-.57*(1-hp),r*1.43,z+.077,1.14*hp,.09,.114,gold);
}
const impulse=(t,q,w=.35)=>Math.max(0,1-Math.abs(t-q)/w);
export function stageCompany(crew,d,id,t,bad,hidden){
 let slot=0;
 for(const rig of crew)rig.root.visible=false;
 d.dummy=(x,z,{ally=false,hp=1,hit=0,jump=0,dead=0,stun=0,run=0,size=1,focus=false}={})=>{
  if(hidden)return;
  if(id==='mechanic'&&x===-2.58){stack(d,x,z,dead,hit,hp);return}
  const i=slot++,rig=crew[i];
  if(!rig)throw Error('Missing scene actor '+id+' #'+i);
  if(dead>=1)return;
  rig.root.visible=true;
  const facing=ally?-1:1,a=initial(),h=sat(hit),u=sat(run),c=ally?mint:pink;
  const scale=(rig.id==='guardian'||rig.id==='custodian'?.64:.724)*size;
  Object.assign(a,{x,z,y:.021+jump+.28*dead,size:scale*(1-.8*dead*dead),
   yaw:facing*(2.064+.12*sin(1.15*t+i)+.15*u),down:.47*h+.44*stun+.48*dead,
   roll:.155*h+.19*stun+.028*sin(4*t+i)+1.28*dead,lean:.187+.56*u-.66*h,
   run:u,left:.62,right:.68,knee:.82*jump,twist:.12*sin(2*t+i)+.17*h,look:-.28*h-.31*stun});
  let attack=0;
  if(id==='broadcaster'&&ally){
   attack=impulse(t,1.07)+(!bad?impulse(t,3.82):0);
   if(t>=(bad?2.29:1.53)&&t<(bad?4.62:2.38)){a.down=.78;a.look=-.82;a.roll=.12}
  }
  if(id==='barista'&&i===0)attack=impulse(t,2.13)+impulse(t,2.66);
  if(id==='guardian'&&i===1)attack=[.29,.66,1.06].reduce((n,q)=>n+impulse(t,q,.216),0);
  if(id==='custodian'&&ally)a.yaw=-2.04-u*2.74;
  if(id==='barista'&&i===1&&bad)a.yaw+=u*1.31;
  if(id==='printer')a.yaw-=u*4.14;
  if(rig.id==='guardian'){a.left=a.right=.82;a.pan=.11}
  if(rig.id==='stapler'){a.left=.94;a.right=1.11-.26*attack;a.fire=attack;a.prop=.19*attack}
  if(rig.id==='courier'){a.left=.72+.98*u;a.lean+=.22*u}
  if(rig.id==='lecturer'){a.lift=.41+.22*h;a.pan=.12*sin(t*2)}
  if(rig.id==='archer'){a.lift=.36+.37*attack;a.left=.91+.23*attack;a.rBend=.46*attack}
  rig.pose(a,t+.227*i);
  d.shadow(x,z,1.91*size,1.21*size,.49*(1-dead));
  if(focus)d.halo(x,.97,z,3.13*size,2.61*size,c,.23*(1-dead));
  if(hit>0){
   d.halo(x,1.05,z+.29,2.21,2.29,0xffb46b,.61*h);
   d.halo(x+.23,1.18,z+.36,1.41,.84,white,.76*h,1,-.26);
  }
  if(stun>.08)for(let n=0;n<3;n++){
   const r=t*5+n*2*PI/3;
   d.glow(x+.47*sin(r),2.35*size,z+.356*cos(r),.141,.141,.141,gold,r,stun,r);
  }
  if(dead>.43)return;
  const health=sat(hp),y=(rig.id==='lecturer'?2.62:2.52)*size+jump;
  const w=1.38*size;
  d.glow(x,y,z,w+.151,.174,.16,0x112238);
  d.glow(x-w*.5*(1-health),y+.044,z+.071,w*health,.11,.083,h>.5?white:c);

  const sx=x-w*.5-.22;
  if(ally){
   d.glow(sx,y+.014,z,.198,.076,.084,c);
   d.glow(sx,y+.014,z,.073,.209,.096,c);
  }else d.glow(sx,y+.014,z,.139,.139,.102,c,0,1,.785);
 };
}
