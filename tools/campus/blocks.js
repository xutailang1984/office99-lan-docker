import * as T from 'three';
import {crewFacing,response} from './motion.js';
import {actor,decodeParts,initial} from '../lineup/rig.js';
import {rigidMesh} from '../lineup/sparring.js';
import {clamp,turn,HZ} from '../lineup/practice.js';
import {hpStage,solid,teamInk} from './battle.js';
const {min,max,cos,sin,PI,atan2}=Math;
const unit=t=>clamp(t,0,1),seed=i=>Math.abs(Math.sin(i*12.934+71.831)*7463.571)%1;
const stock=new T.MeshLambertMaterial({vertexColors:true});
const parts=new Map();
let shared,forms={},tiny={};
export async function provision(){
 shared??=Promise.all([decodeParts(globalThis.O99_FORMS),globalThis.O99_MINI?decodeParts(globalThis.O99_MINI):{}]).then(([items,reduced])=>{
  for(const g of [...Object.values(items),...Object.values(reduced)]){
   const p=g.attributes.position;
   for(let j=0;j<p.array.length;j++)p.array[j]*=2;
   g.computeBoundingSphere();g.computeBoundingBox();
  }
  forms=items;tiny=reduced;
 });
 return shared;
}
const memo=new Map();
function palette(geometry,key,red){
 if(memo.has(key))return memo.get(key);
 const g=geometry.clone(),a=g.attributes.color,c=new T.Color();
 for(let i=0;i<a.count;i++){
  c.fromBufferAttribute(a,i);
  const col=c.getHex(),r=col>>16,b=col&255,f=col>>8&255;
  if(f>r*1.32&&f>=50&&b>r*1.21){
   const t=red?(f>197?0xffb095:f>95?0xf14044:0xa2253c):(f>197?0x78e4ff:f>95?0x168afa:0x184585);
   const scale=clamp(.67+max(b,f)*.0016,.75,1.09);
   c.setHex(t).multiplyScalar(scale);a.setXYZ(i,c.r,c.g,c.b);
  }
 }
 memo.set(key,g);return g;
}
export function equip(a,id,light){
 const slot=O99_FORMS.detachable[id],part=a.root.getObjectByName(slot);
 if(!part)throw Error(id+' has no '+slot);
 const code=(light?'light':'studio')+'__'+id+'__'+slot;
 const stock=(mesh,stem)=>({part:mesh,code:stem,pieces:[mesh.geometry,...[1,2,3,4].map(s=>forms[stem+'@'+s])]});
 a.kit=stock(part,code);
 a.pauldron=stock(a.root.getObjectByName('ArmL'),(light?'light':'studio')+'__'+id+'__ArmL');
 a.wear=k=>{
  a.kit.part.geometry=a.kit.pieces[k];a.pauldron.part.geometry=a.pauldron.pieces[k];
 };
 return a;
}
const sizePrecise=/^(Face|Head|ArmL|Lens|Reel|Roll|Fletch|Horn|Prop|Press|FileR|Index|Tail|Headset|Horn|Baffle|Glove|SteamPot|Ribbon|Signal|Orrery)/;
export async function playerModel(id,tier){
 const light=tier===0;
 const a=await actor(id,light);
 if(tier===1){
  const partner=await actor(id,true);
  a.root.traverse(q=>{
   if(!q.isMesh||sizePrecise.test(q.name))return;
   const r=partner.root.getObjectByName(q.name);
   if(r)q.geometry=r.geometry;
  });
 }
 return equip(a,id,light);
}
// Every vertex in this rigid assembly is bound to exactly one pivot.
// Skip three unused bone texture lookups and their weight blends.
let rigid;
function rigidInk(ink){
 if(rigid)return rigid;
 rigid=ink.clone();
 rigid.customProgramCacheKey=()=>'campus-rigid-v1';
 rigid.onBeforeCompile=shader=>{
  ink.onBeforeCompile(shader);
  shader.vertexShader=shader.vertexShader
   .replace('#include <skinbase_vertex>','mat4 rigidPose = bindMatrixInverse * getBoneMatrix(skinIndex.x) * bindMatrix;')
   .replace('#include <skinnormal_vertex>','objectNormal = mat3(rigidPose) * objectNormal;')
   .replace('#include <skinning_vertex>','transformed = (rigidPose * vec4(transformed, 1.)).xyz;');
 };
 return rigid;
}
export async function supporting(id){
 const a=await playerModel(id,0),nodes=[];
 a.root.traverse(q=>{if(q.isMesh){nodes.push(q);q.visible=false}});
 const wear=a.wear;const geo=[];
 const surface=k=>{
  const key=k+(a.compact?5:0);
  if(!geo[key]){
   wear(k);
   const joints=a.compact?nodes.map(m=>({geometry:tiny[id+'__'+m.name]||m.geometry})):nodes;
   geo[key]=rigidMesh('camp'+key+id,joints);
  }
  return geo[key];
 };
 const body=new T.SkinnedMesh(surface(0),globalThis.O99_MINI?rigidInk(nodes[0].material):nodes[0].material);
 const skeleton=new T.Skeleton(nodes,nodes.map(()=>new T.Matrix4()));
 body.bind(skeleton,new T.Matrix4());body.frustumCulled=false;a.root.add(body);a.wear=k=>{body.geometry=surface(k);wear(k)};
 a.free=()=>{body.removeFromParent();skeleton.dispose();a.root.removeFromParent()};
 return a;
}
function machineParts(crab){
 const joints=crab?{Torso:[0,.43,0],AuditStamp:[0,1.02,-.05],PaperStack:[0,.77,.08],PowerCoils:[0,.78,.06]}:
 {Torso:[0,.92,0],WorkArm:[0,1.72,-.4],ValveCover:[0,.92,-.797]};
 for(const sign of [-1,1]){
  const t=sign<0?'L':'R';
  if(crab){
   joints['Claw'+t]=[sign*.42,.43,-.32];joints['Pincer'+t]=[sign*.69,.47,-.78];
   for(let i=0;i<3;i++)joints['Leg'+t+i]=[sign*.4,.33,-.22+i*.23];
  }else for(let i=0;i<2;i++)joints['Wheel'+t+i]=[sign*.832,.2,-.4+i*.8];
 }
 return joints;
}
export function shell(u){
 const {art,side,boss,kind}=u,root=new T.Group(),joints=[],crab=art==='crab';
 const prefix=boss?(crab?'boss_crab__':'boss_coffee_boiler__'):u.site||kind==='scout'||kind==='camp'||kind==='prop'?'workshop__'+art+'__':'league__';
 const points=boss?machineParts(crab):{[u.site||kind==='scout'||kind==='camp'||kind==='prop'?'Frame':art]:[0,0,0]};
 let maxY=0;
 for(const [k,xyz]of Object.entries(points)){
  const code=prefix+k;
  const options=[0,1,2].map(stage=>{
   const name=code+'@'+stage;
   const g=forms[name]||forms[code+'@0'];
   if(!g)throw Error('Missing '+name);
   return !boss&&(kind==='minion'||solid(u))?palette(g,name+side,side==='bot'):g;
  });
  const m=new T.Mesh(options[0],stock);root.add(m);m.position.set(...xyz);m.castShadow=m.receiveShadow=true;
  maxY=max(maxY,xyz[1]+m.geometry.boundingBox.max.y);
  joints.push({k,m,xyz,options,code});
 }
 const scale=u.site?.minor?.76:kind==='scout'?.74:({chiller:1.41,roaster:1.38,vault:1.25,post:1.16,clamp:1.16,gull:1.09,clock:1.3,boiler:1.45,crab:2,runner:1.04,glider:1.03,carrier:1.14,fan:1.13,roller:1.17,cart:.94,core:1.26,tower:1.05})[art]||1;
 return {root,joints,scale,top:maxY*scale,kit:joints.find(r=>r.k===(crab?'ClawR':'Torso'))||joints[0]};
}
function jitter(u,t){
 const hit=unit(1-(t-u.hit)/8);
 return sin((1-hit)*PI*1.64)*hit;
}
export function chassis(d,u,t,rig,cheap,dt=1/60){
 const {joints,scale,root}=rig,stage=hpStage(u);
 const id=u.id,now=t/HZ,phase=.79*id+now,impact=jitter(u,t),crab=u.art==='crab';
 const down=!u.hp?unit((t-u.died)/(solid(u)?22:13)):0;
 const kick=sin(unit((t-u.fire)/11)*PI);
 const pop=unit((t-u.born)/10);
 const rise=1-(1-pop)**2;
 const growth=u.siege?1.24:u.final?1.16:1;
 const base=growth*scale*(1-.982*down**1.7)*max(.02,rise);
 const fort=solid(u),prop=u.kind==='prop',minion=u.kind==='minion';
 const spin=atan2(-u.d.x,-u.d.z);
 const target=fort?PI-.42:prop?PI+sin(id*41)*.42:spin;
 rig.face=rig.face===undefined?target:rig.face+turn(rig.face,target)*response(.36,dt);
 const stride=u.stride;
 const hover=u.kind==='scout'?2.6+sin(phase*4)*.17:u.art==='gull'?.28+sin(phase*4)*.137:u.art==='glider'?.09+sin(phase*3)*.073:0;
 if(fort){
  const lean=1-.23*down-.7*down**6;
  root.scale.set(scale*lean,scale*max(.012,1-down**1.25),scale*lean).multiplyScalar(max(.02,rise));
 }else root.scale.setScalar(base);
 root.position.set(u.x,.022+hover+max(0,sin(phase*15))*.046*stride+.13*impact+.21*sin(down*PI),u.z);
 root.rotation.set((fort?.022:.156)*impact-kick*(fort?.041:.18),rig.face,(fort?.029:.147)*impact+(fort?.16:.96)*down+.05*stride*sin(phase*14),'YXZ');
 for(const {k,m,xyz,options}of joints){
  m.geometry=options[min(2,stage)];
  if(!u.boss)continue;
  const r=k.endsWith('R')?1:-1;
  m.position.set(...xyz);
  if(crab){
   if(/^Leg/.test(k)){
    const n=Number(k.at(-1))+(k.includes('L')?0:1);
    m.rotation.x=(.06+stride*.21)*sin(phase*9+PI*n);m.position.y+=stride*max(0,sin(phase*11+n*PI))*.12;
   }
   if(/Claw|Pincer/.test(k)){
    m.rotation.x=.12+.083*sin(phase*3.5+r)+.61*kick+.18*impact;
    m.rotation.y=r*(.18*sin(phase*2.5)-.35*kick);
    m.position.y+=.064*sin(phase*3+r)-.14*kick+.17*impact;
    if(/Pincer/.test(k))m.position.z-=.31*kick;
    if(k==='PincerR'&&stage===2)m.rotation.z=.45;
   }
   if(k==='AuditStamp'||k==='PaperStack')m.position.y+=.035*sin(phase*4)+kick*.18+.21*impact;
  }else if(k==='WorkArm'){m.rotation.x=.1*sin(phase*4)+.37*kick-.47*impact;m.rotation.z=stage===2?.8:.035*sin(phase*2)}
  else if(k==='ValveCover')m.rotation.z=.08*sin(phase*6)+.41*kick+stage*.34;
 }
 const size=fort?4:u.boss?4:prop?1.8:minion?1.66:1.92;
 d.shadow(u.x,u.z,size*.93,size*.76,(fort?.51:.48)*(1-down));
 if(prop&&u.art==='relay'&&u.hp){
  const bob=sin(phase*4)*.065;
  d.glow(u.x,1.81+bob,u.z,.22,.22,.22,0xffc74d,phase,.91,.65);
  d.halo(u.x,1.7+bob,u.z,1.36,1.28,0xffbb60,.57);
 }
 if(prop&&u.art==='cup'&&!cheap&&u.hp&&stage===0){
  for(let i=0;i<2;i++){
   const q=(now*.72+.5*i+.1*id)%1;
   d.box(u.x+.068*sin(q*7+i),1.14+q*.38,u.z,.073,.082,.052,0xfff2eb,0,(1-q)*.65,i+.2);
  }
 }
 if(u.kind==='scout'&&u.hp)d.glow(u.x,2.69,u.z,.31,.29,.3,teamInk[u.side],now,.93,.72);
 if(u.site?.grant&&u.hp){
  const c=u.site.grant==='blue'?0x62e3ff:0xff8538;
  for(let i=0;i<(cheap?1:4);i++){
   const a=phase*1.72+i*PI/2;
   d.glow(u.x+1.21*sin(a),.48+.27*sin(a*3),u.z+1.21*cos(a),.143,.23,.143,c,a,.86,.92);
  }
 }
 if(fort&&down){
  const u0=1-down,side=teamInk[u.side],z=rig.top*(1-down**1.25);
  d.halo(u.x,z*.5,u.z,3.9+4.6*down,2.2+1.7*down,side,.69*u0);
  d.floor(u.x,.063,u.z,5.8+down*2,5.7+down*2,0xffda85,u0*.37);
  d.glow(u.x,z+.18,u.z,.76*u0,.83*u0,.65*u0,0xffe29f,now*4,.94,down*4);
 }
 if(u.art==='cart'&&u.motion?.forced)root.rotation.z+=.22*sin(PI*unit((t-u.motion.start)/u.motion.steps));
 const color=u.boss?0xffb850:teamInk[u.side];
 if((fort||u.boss)&&u.hp){
  const k=rig.top+.19;
  d.halo(u.x,k-.15,u.z,2.96,2.74,color,.36+.1*sin(now*3));
  if(fort){
   const spinning=now*1.58+id;
   d.glow(u.x,k+.12*sin(phase*2),u.z,.43,.43,.43,color,spinning,1,PI/4);
   for(let i=0;i<3;i++)d.box(u.x+.69*cos(spinning+i*2.094),k-.13,u.z+.69*sin(spinning+i*2.094),.16,.25,.16,0xffd575,spinning);
  }
 }
 if(u.hit>t-8&&u.hp)d.halo(u.x,rig.top*.64,u.z+.35,size*1.16,size*.88,0xffc77e,.49*unit(1-(t-u.hit)/8));
 if(u.born+14>t)d.halo(u.x,.14,u.z,size*1.37,size*.84,0x93f8de,.74*unit(1-(t-u.born)/14));
}
export function crewPose(d,u,s,rig,cheap,dt=1/60){
 const {t}=s,now=t/HZ,phase=now+u.id*.73,stage=hpStage(u);
 const down=u.hp?0:unit((t-u.died)/14),hit=unit(1-(t-u.hit)/8),strike=sin(unit((t-u.fire)/9)*PI);
 const a=initial(),run=u.stride,stun=u.stun>t||u.root>t;
 rig.face=crewFacing(rig,u,s,dt);
 a.x=u.x;a.z=u.z;
 a.y=.037+.34*down+.125*max(0,jitter(u,t));a.size=(rig.id==='guardian'?.765:rig.id==='custodian'?.785:.854)*(1-.932*down*down);
 a.yaw=rig.face;a.look=.16-.37*hit+.16*strike;a.run=run;
 a.roll=.035*sin(phase*3.2)+.18*hit+.28*stun+.32*down;a.lean=.13*run+.37*strike-.22*hit;
 a.left=.36+.36*strike;a.right=.58+strike;a.down=.47*hit+.51*down+.23*stun;
 a.twist=.31*strike-.24*hit;
 if(rig.id==='custodian')a.plow=.36*strike;
 if(rig.id==='guardian')a.open=.31+.28*hit;
 if(rig.id==='printer'){a.left=a.right=1.2;a.reach=.3*strike;a.lift=.23*strike}
 rig.pose(a,phase);
 d.shadow(u.x,u.z,1.9,1.36,.51*(1-down));
 if(hit)d.halo(u.x,1.26,u.z+.32,2.31,2.24,0xffcf86,hit*.56);
 if(stun)for(let i=0;i<3;i++){
  const r=now*5+i*2.09;
  d.glow(u.x+.47*sin(r),2.67,u.z+.47*cos(r),.14,.14,.14,0xffc74f,r,1,.7);
 }
}
// A bounded, camera-local debris pass. The cells and colours come from the just
// detached surface. Store the launch transform once, so shards never follow a pivot.
const v3=new T.Vector3();
const inks={cup:[0xffd7cb,0xf34450,0xfdf4db],crate:[0xffb058,0xcc7650,0xffecb4],cart:[0x40d8cf,0x344d6c,0xffcd83],crab:[0xff6043,0xffb137,0xea3441],boiler:[0xcc9462,0xffca66,0x7d464a]};
function launch(h,u,rig){
 const a=rig.kit,part=a?.part||a?.m;
 const drops=piece=>{
  if(!piece)return;
  if(!h.layer||h.layer<=h.fromLayer)return O99_FORMS.cuts[piece.code+'@'+clamp(h.stage,1,2)];
  const rows=[];
  for(let j=0;j<4;j++)for(let k=h.fromLayer+1;k<=h.layer;k++){
   const group=O99_FORMS.restore[piece.code+'@'+k];
   if(group?.length)rows.push(...group.slice(j*3,j*3+3));
  }
  return rows;
 };
 const rows=drops(a);
 const height=rig.top||2.42;
 const useLocal=!!(h.crack&&part&&rows&&!h.down);
 const leftKit=rig.pauldron,other=drops(leftKit);
 if(useLocal&&leftKit)leftKit.part.updateWorldMatrix(true,false);
 if(useLocal)part.updateWorldMatrix(true,false);
 const list=[];
 const normal=inks[u.art]||[0xffdd8e,teamInk[u.side],0xfff4dd];
 for(let j=0;j<(h.down?28:h.crack?16:7);j++){
  const i=h.id*14+h.t*3+j*58,t=seed(i),f=seed(i+7);
  const split=useLocal&&j<rows.length;
  const arm=split&&other?.length&&j%2===1;
  const row=split?(arm?other[j%other.length]:rows[j]):null;
  const factor=rig.scale??.86;
  const y=height*(.34+.53*t);
  if(split)v3.set(...row.slice(0,3)).applyMatrix4((arm?leftKit.part:part).matrixWorld);
  else v3.set(h.x+h.d.x*.28+(t-.5)*.44,y,h.z+h.d.z*.28+(f-.5)*.48);
  let col=split?row[6]:normal[j%3];
  if(h.kind==='minion'||solid(u))col=j%3===2?0xffe4b2:teamInk[u.side];
  const n=(h.down?3.9:h.crack?3:2.18)*(.46+seed(i+3));
  const arc=atan2(h.d.z,h.d.x)+(seed(i+2)-.5)*(h.down?6.283:3.1);
  const size=(h.down?.109:h.crack?.083:.049)*(1+seed(i+4)*1.44)*clamp(height*.61,.79,1.64);
  const ext=j=>split&&h.layer?size*.62:split?clamp(row[3+j]*factor*.81,.055,.42):size;
  const q={x:v3.x,y:v3.y,z:v3.z,dx:n*cos(arc),dz:n*sin(arc),dy:1.4+seed(i+6)*(h.down?4:2.85),t,f,col,w:ext(0),h:ext(1),d:ext(2)};
  if(h.art==='crate'||h.art==='cart'||h.art==='roller'||h.art==='relay'){
   if(!(j%3)){
    q.sheet=true;q.col=j%2?0xffffef:0xffe2a7;
    q.w=.26+.23*t;q.h=.043;q.d=.27+.16*f;
    q.dy=2.5+2.21*f;q.dx*=.69;q.dz*=.69;
   }else if(h.art==='cart'&&j%4===1){
    q.axle=true;q.w=.18;q.h=.26;q.d=.25;q.col=0x2e4962;q.dy*=.58;
   }
  }else if(h.art==='cup'){
   q.ceramic=true;q.w=max(.067,q.w);q.h=clamp(q.h*.47,.032,.095);
   q.d=max(.089,q.d);q.col=[0xfffbeb,0xd74f3b,0xff9282,0xf3e3cd][j%4];
   q.dy*=.74;
  }else if(solid(u)&&h.down){
   q.masonry=true;
   q.w=.26+t*.39;q.h=.19+f*.24;q.d=.32+t*.21;q.dy*=.6;
   q.col=[teamInk[u.side],0xe3a74a,0x414f6b,0xc8e2db][j%4];
   q.dx*=1.34;q.dz*=1.34;
  }
  list.push(q);
 }
 return list;
}
export function debris(s,d,rigs,tier,cap=[42,92,178][tier],time=s.t){
 let n=0;
 const items=s.hits.slice().sort((a,b)=>(b.own-a.own)||(+b.down-+a.down)||b.t-a.t);
 for(const h of items){
  const u=s.everyone[h.id],rig=rigs.get(h.id);
  if(!rig||!rig.root.visible&&!h.cloud)continue;
  const age=Math.max(0,time-h.t)/HZ;
  if(age>1)continue;
  h.cloud??=launch(h,u,rig);
  const count=min(h.cloud.length,[h.down?9:5,h.down?17:9,30][tier]);
  for(let i=0;i<count&&n<cap;i++){
   const q=h.cloud[i],life=min(1,(h.down?.79:h.crack?.63:.46)+q.f*.18+(q.sheet?.17:0)),progress=age/life;
   if(progress>=1)continue;
   const dx=age*(1-.22*progress),k=1-unit((progress-.62)*2.632);
   const g=q.sheet?7.1:q.ceramic?13.2:12.7;
   let y=q.y+q.dy*age-g*age*age,roll=q.f*6+age*7,swim=0;
   const floor=(q.h*.5+.027)*k;
   if(q.sheet){swim=.32*sin(age*12+q.f*PI)*progress;roll=sin(q.f*4+age*9)*1.41+progress*PI}
   if(y<floor){
    const a=(q.dy+Math.sqrt(q.dy*q.dy+4*g*max(0,q.y-floor)))/(2*g),delta=max(0,age-a);
    const bounce=(q.ceramic?.48:q.sheet?.04:q.masonry?.19:.31)*max(.1,2*g*a-q.dy);
    y=floor+max(0,delta*(bounce-g*delta));
    if(y<=floor+.03)roll=q.axle?roll:0;
   }
   d.box(q.x+q.dx*dx+swim,y,q.z+q.dz*dx-swim*.6,q.w*k,q.h*k,q.d*k,q.col,q.t*8+age*4,1,roll);
   n++;
  }
  if(n>=cap)break;
 }
 return n;
}
