import * as T from 'three';
import {painter,clamp as k,mix as m,navy,ink,ice,white,pink,mint,gold} from './paint.js';
import {actor,initial} from './rig.js';
import {colleagues,spar} from './sparring.js';
import {garden,lightGarden} from './garden.js';
import {motifs} from './signature.js';
import {dist,at,angle,shift,towards,unit,turn,HZ,clamp,field} from './practice.js';
const {sin,cos,PI}=Math;
const frac=(a,b,c)=>k((a-b)/Math.max(.00001,c-b));
const mid=(a,b,t=.5)=>at(m(a.x,b.x,t),m(a.z,b.z,t));
function movePose(sim,model,theme,dt=1/60,heading){
 const {p,t,active:cast,recent:r,id,marks:g}=sim;
 const a=initial(),q=p.motion;
 const flight=q?frac(t,q.start,q.start+q.steps):0;
 const bounce=sin(PI*flight),run=p.stride;
 const slot=r?.slot??-1;
 const wind=cast?frac(t,cast.start,cast.until):0;
 const prep=cast?sin(wind*PI*.68):0;
 const impact=r&&!cast?k(1-(t-r.until)/11)**2:0;
 const hold=slot===3?prep:0,fire=slot===0?impact:0;
 const recoil=impact-.39*prep,follow=sin(frac(t,(r?.until??-38)+1,(r?.until??-38)+18)*PI);
 const time=t/HZ,hit=k(1-(t-p.hit)/7),aim=g.guard?.d||g.belt?.d||cast?.d||p.d;
 a.x=p.x;a.z=p.z;a.y=.025;a.size=theme;
 const facing=Math.atan2(-aim.x,-aim.z);
 // Offline takes keep the original weight. Interactive views may supply elapsed seconds.
 const weight=cast?.moves?.83:.49;
 const gain=dt===1/60?weight:1-Math.pow(1-weight,60*dt);
 model.angle=heading??(model.angle===undefined?facing:model.angle+turn(model.angle,facing)*gain);
 a.yaw=model.angle;a.lean=.24*run+.29*recoil;a.down=.32*impact+.32*prep+.29*hit;
 a.roll=.105*hit+.026*sin(time*3);a.look=-.23*impact-.18*hit;
 a.run=run;a.left=.51+.73*prep;a.right=.71+.64*prep;
 a.twist=.33*prep-.13*impact;a.knee=.1*run;
 const attack=prep+impact,big=slot===3?impact:0;
 switch(id){
  case 'printer':
   a.left=a.right=1.242;a.lift=.13+.27*prep+hold*1.21-.24*impact+.12*follow;
   a.reach=.66*impact;a.lean+=.61*impact-.34*hold;a.look+=hold*.92;
   a.down+=.44*impact;a.y+=hold*.29;a.twist+=(slot===2?.67:.11)*recoil;break;
  case 'lecturer':
   a.pan=.07*sin(time*2.1)+(slot===2?.91*prep:0);a.lift=.29+.72*prep;
   a.left=.68+attack*.91;a.right=.87+.49*hold;a.lean+=g.show?.59:0;
   a.spread=.22+.28*attack;a.prop=.17*impact;a.twist+=slot===2?.76*recoil:0;break;
  case 'stapler':
   a.fire=fire;a.right=1.11-.24*fire;a.left=.94+.21*fire;
   a.rTurn=.21;a.lTurn=-.19;a.lean+=.24-.53*fire;
   a.prop=.192*fire;a.down+=g.belt?.58:sim.atDesk()?.31:0;break;
  case 'archer':
   a.y+=.76*bounce;a.knee=.97*bounce;a.roll-=.42*bounce;
   a.twist+=bounce*.93-.47*prep;a.lift=.26+.51*bounce;
   a.left=.79+.58*prep;a.right=.86-.48*prep;a.spread+=.124*prep;
   a.toolRoll=follow*.4;break;
  case 'courier':
   a.lean+=.89*bounce;a.right=.98-.78*bounce+.57*prep;a.left=.37+1.19*bounce+impact;
   a.y+=.31*bounce;a.down+=.47*impact;a.twist+=(slot===0||slot===3?.83:-.39)*recoil;
   a.roll+=.19*bounce;a.knee+=.59*bounce;break;
  case 'mechanic':
   a.fill=sim.gauge;a.y+=.61*bounce;a.knee=.89*bounce;a.roll-=.22*bounce;
   a.left=.65+.68*hold;a.right=.65+.91*attack;a.twist+=.69*recoil;
   a.toolRoll=.88*hold;a.prop=.47*hold-.72*impact;a.down+=.48*hold;a.lean+=.183-.44*hold;break;
  case 'barista':
   a.prop=-.36*prep-.42*impact+.08*sin(time*5);a.left=.77+.63*attack;
   a.right=.82+.53*attack;a.rBend=.27;a.lBend=.12;a.spread=.094+.17*attack;
   a.twist+=.81*hold;a.roll+=.09*follow;break;
  case 'broadcaster':
   a.clean=slot===2?attack:0;a.boost=hold+big;
   a.left=.57+1.1*a.clean+.74*a.boost;a.right=.82+.82*prep+.91*a.clean;
   a.spread=.13+.91*a.clean+.64*a.boost;a.y+=.06+.05*sin(9.1*time);
   a.look=.35*attack;a.prop=.38*attack;break;
  case 'guardian':
   a.open=hold;a.spread+=.87*hold;a.pan=g.guard?-.89:0;
   a.left=.54+.81*hold+(g.guard?.61:0);a.right=.68+1.15*hold;
   a.down+=.44*bounce+(g.guard?.59:0)+.31*big;
   a.lean+=.42*bounce+(g.guard?.38:0);break;
  case 'custodian':
   a.run=0;a.lean=.18*attack-.14*run;a.plow=g.split?1:hold;a.pan=g.board?-.42:0;
   a.left=.62+(g.board?.91:0);a.right=.62+.88*attack;a.twist=.36*recoil;
   a.roll=.071*attack-.089*run*aim.x;break;
 }
 if(!p.hp){a.roll=.91;a.down=1.1}
 model.pose(a,time);return a;
}
function scenery(scene){
 const yard=garden(scene,{half:12.03,depth:7.12,wide:true});
 const base=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),2000);
 scene.add(base);base.count=0;base.frustumCulled=false;
 const matrix=new T.Object3D(),co=new T.Color();
 function cube(x,y,z,w,h,d,c,r=0){
  matrix.position.set(x,y,z);matrix.rotation.set(0,r,0);matrix.scale.set(w,h,d);matrix.updateMatrix();
  const i=base.count++;base.setMatrixAt(i,matrix.matrix);base.setColorAt(i,co.set(c));
 }
 // Quiet rail-side paving below the front of the play floor.
 for(const s of [-1,1]){
  cube(0,-.637,s*9.62,34,.73,4.37,0x2e486b);
  for(let i=-12;i<=12;i++){
   cube(i*1.12,-.26,s*8.774,1.09,.14,2.41,i%3?0x425472:0x364966);
   cube(i*1.12,-.17,s*9.72,.68,.046,.043,i%3?0x667b8c:0xe8c173);
  }
  for(let j=-3;j<=3;j++){
   const z=j*1.89,x=s*13.716;
   cube(x,.11,z,1.23,.54,1.76,navy);
   cube(x,.39,z,1.14,.083,1.65,0xa48a61);
   for(let i=0;i<8;i++){
    const px=x+.39*sin(i*2.9+z),pz=z+.66*cos(i*2.2),h=.24+(sin(i*8.5-z)+1)*.22;
    cube(px,.4+h*.5,pz,.417,h,.48,i%2?0x2c6663:0x39746d);
    cube(px,.412+h,pz,.37,.118,.376,i%2?0x459670:0x83a05c);
    if(i%4===0)cube(px,.534+h,pz,.12,.14,.1,0xeb8954);
   }
  }
 }
 base.instanceMatrix.needsUpdate=true;base.instanceColor.needsUpdate=true;
 return yard;
}
function obstacle(d,w){
 const {x,z,w:b,h:l}=w;
 d.shadow(x,z,b*1.25,l*1.28,.57);
 d.box(x,.68,z,b,1.36,l,0x263952);d.box(x,1.36,z,b+.034,.13,l+.03,0x8493a5);
 d.box(x,1.45,z,b*.92,.08,l*.92,navy);
 if(l>b){
  for(let j=0;j<7;j++){
   d.box(x,1.497,z+l*(j-3)*.128,.67*b,.06,l*.071,j%3===0?gold:0x6f87a1);
   d.glow(x-b*.514,.77,z+l*(j-3)*.128,.053,.37,l*.07,j%3===0?gold:navy);
  }
 }else for(let j=0;j<9;j++){
  d.box(x+b*(j-4)*.098,1.5,z,.065*b,.06,.66*l,j%4===0?gold:0x6f87a1);
  d.glow(x+b*(j-4)*.098,.87,z+l*.508,.068*b,.45,.04,j%4===0?gold:navy);
 }
}
// This is the only path that consumes a pointer preview. A cast never calls it.
// Dimensions are in the simulation's X/Z plane. No persistent reticles or path marks.
function holdLight(v,s){
 const {type,a,b,d:f,w,n,id,slot,target,reason,rec}=v;
 const col=reason?0xff9e88:type==='friend'?0x8fffdc:0x9ae6ff;
 if(rec==='收柜'||rec==='停印')return null;
 let center=b,width=2.98,depth=2.98,r=0,style=2;
 switch(type){
  case 'aa':case 'pick':case 'camp':case 'friend':
   if(!target)return null;
   center=target;width=depth=3.78;break;
  case 'place':width=depth=w*1.18;style=3;break;
  case 'triangle':if(!v.path)return null;break;
  case 'pin':width=depth=w;break;
  case 'blink':case 'dash':break;
  case 'screen':case 'block':width=type==='screen'?2.54:1.93;depth=w*1.13;style=3;r=angle(f);break;
  case 'project':center=shift(a,f,3);width=8.33;depth=9.11;style=3;r=angle(f);break;
  case 'reel':
   r=angle(f);style=s.marks.screen?3:4;
   if(style===3){center=a;width=2.58;depth=w*1.14}
   else{center=a;width=depth=9.31}
   break;
  case 'brace':center=a;style=4;width=depth=n*2.25;r=angle(f);break;
  default:{
   // For long narrow passes light only the landing footprint, so no strip runs
   // through other actors. Broad attacks show their actual affected area.
   if(n>w*2.31){center=shift(a,f,n-.44);width=depth=Math.max(2.85,w*1.16)}
   else {center=mid(a,b);width=dist(a,b)*1.14;depth=w*1.14;style=3;r=angle(f)}
  }
 }
 // For a long pass ending beyond the roof, show the last point on the
 // playable floor. Do not change the original aim, path or hit geometry.
 if(type==='dir'&&(Math.abs(center.x)>field.w||Math.abs(center.z)>field.h)){
  const reach=(o,t,edge)=>t>edge?(edge-o)/(t-o):t< -edge?(-edge-o)/(t-o):1;
  center=mid(a,center,k(Math.min(reach(a.x,center.x,field.w),reach(a.z,center.z,field.h))));
 }
 const opacity=reason?.26:style===2?.48:.297;
 return {slot,id,style,valid:!reason,x:center.x,z:center.z,width,depth,r,col,opacity};
}
function cases(d,s,fx,c,frame=null){
 const {p,t,marks:g,id}=s,now=t/HZ;
 const {box:B,glow:G,halo:H}=d;
 if(g.copy){
  const {a,target}=g.copy,u=frame?frame.get(target):target;
  fx.receipt(a.x,.083,a.z,.12,c,1.18);
  if(u.hp>0)fx.receipt(u.x-.64,1.056+.087*sin(5*now),u.z+.54,-.16,c,.52);
  H(a.x,.21,a.z,1.65,1.72,c,.39);
 }
 if(g.screen){
  const {a,d:f,start}=g.screen,h=1.03+.59*frac(t,start,start+9);
  fx.scroll(a.x,a.z,-f.z,f.x,8,h,c,.93);
 }
 if(g.desk){
  const {a,start}=g.desk;
  fx.desk(a.x,a.z-1.52,.28+.72*frac(t,start,start+7),now,s.gauge);
  if(s.atDesk())H(p.x+.42,1.23,p.z+.3,1.56,1.53,gold,.27);
 }
 if(g.belt){
  const {d:f}=g.belt,q=shift(p,f,1.13);
  H(q.x,1.05,q.z,1.66,1.58,0xffbc5f,.39+.09*sin(11*now));
 }
 if(g.road){
  const {a,d:f,end}=g.road;
  for(let j=0;j<5;j++){
   const q=shift(a,f,.63+j*.74+sin(77*j)*.33,sin(42*j)*.57);
   fx.receipt(q.x,.046+j*.014,q.z,angle(f)+sin(j)*.57,c,.772,k((end-t)/8));
  }
 }
 if(g.pin){
  const {a,high,hp}=g.pin;
  fx.clasp(a.x,.49,a.z,now*.44,c,hp>1?1.23:.91);
  if(high)H(a.x,.66,a.z,2.29,2.36,0xe5ff99,.6);
 }
 if(g.heel){
  const {a}=g.heel;
  for(let i of [-1,1])B(a.x+i*.158,.101,a.z+.111*i,.186,.085,.351,0x8acd6b,.32);
 }
 if(g.ticket){
  const {a,end,ready}=g.ticket;
  fx.receipt(a.x,.101+.04*sin(4*now),a.z,-.29,t<ready?navy:c,1.1);
  H(a.x,.41,a.z,1.88,1.61,t<ready?ice:mint,.5*k((end-t)/8));
 }
 if(g.corner){
  const a=g.corner.a;
  fx.jet(a.x,a.z,now,.59);
  B(a.x,.24,a.z,.61,.37,.68,0xa44626);
  B(a.x,.514,a.z,.34,.31,.32,gold);
 }
 if(g.link||g.call){
  const target=(g.link||g.call).target,u=frame?frame.get(target):target,active=u.enhanced>t;
  if(u.hp>0){
   fx.riff(u.x,u.z,(now*1.22)%1,active?mint:c);
   if(active)fx.riff(p.x,p.z,(now*1.22+.11)%1,c);
  }
 }
 if(g.guard){
  const f=g.guard.d;
  for(const j of [-1,0,1]){
   const dir=unit(angle(f)+j*.616),x=shift(p,dir,1.47);
   fx.cab(x.x,x.z,1.22,angle(dir)+PI/2,.92,c,.28);
  }
 }
 if(g.board){
  const {a,d:f}=g.board;
  fx.barrier(a.x,a.z,angle(f),5,1);
 }
 if(g.dry)for(const {a,d:f,n,w,end}of g.dry){
  const where=shift(a,f,n*.51);
  d.floor(where.x,.04,where.z,n*1.42,w*1.3,0x77cebd,.168*k((end-t)/9),0,angle(f));
  if(!d.cheap)for(let j=0;j<4;j++){
   const q=shift(a,f,(.15+j*.22)*n,Math.sin(j*4.71)*w*.31);
   const u=(now+j*.348)%1;
   H(q.x,.25+u*.34,q.z,.49,.48,0xb3f8ee,.517*sin(u*PI)*k((end-t)/8));
  }
 }
 for(const u of s.everyone){
  if(u.hp<=0)continue;
  if(u.signed>t)fx.box(u.x-.51,1.53+sin(now*5)*.074,u.z+.48,-.297,.81);
  if(u.expose>t)H(u.x,1.29,u.z+.36,2.61,2.54,0xc4a4ff,.42+.087*cos(now*6));
  if(u.hot>t)fx.cup(u.x-.67,1.83+.067*sin(now*8),u.z+.26,.94);
  if(u.coffeeEnd>t)for(let j=0;j<u.coffee;j++)B(u.x-.33+j*.41,2.38,u.z,.23,.289,.19,0xbd6b41,.41);
  if(u.stun>t&&s.id==='broadcaster'&&u.side==='ally')fx.lock(u.x,1.34,u.z+.65);
 }
}
// Keep the resource pips above the complete projected silhouette, including
// high helmets and moving equipment. Empty charge is already shown in the HUD.
// One cached local AABB per part, no vertex iteration or extra draw calls.
const axisUp=new T.Vector3(),eyeDir=new T.Vector3();
function resources(view,{id,gauge,p}){
 if(!gauge||!p.hp||!['stapler','guardian','mechanic'].includes(id))return null;
 const {model,cam,d,span,w,h}=view;
 const scale=span/w;
 axisUp.setFromMatrixColumn(cam.matrixWorld,1);
 eyeDir.setFromMatrixColumn(cam.matrixWorld,2);
 model.root.updateMatrixWorld(true);
 let top=-Infinity;
 for(const m of view.parts){
  if(!m.visible)continue;
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
  const {min,max}=m.geometry.boundingBox,e=m.matrixWorld.elements;
  const dot=i=>axisUp.x*e[i]+axisUp.y*e[i+1]+axisUp.z*e[i+2];
  const a=dot(0),b=dot(4),c=dot(8);
  const high=dot(12)+a*(a>0?max.x:min.x)+b*(b>0?max.y:min.y)+c*(c>0?max.z:min.z);
  top=Math.max(top,high);
 }
 const px=view.pixel(p,0);
 const head=px.y-(top-axisUp.x*p.x-axisUp.z*p.z)/scale;
 const r=Math.max(2.6,.097/scale),gap=Math.max(3,.083/scale),step=2.65*r;
 const half=(gauge-1)*step*.5;
 const y=head-gap-1.5*r;
 // At a map edge the fixed integer in the status bar remains available.
 if(y<1.5*r+1||y>=h||px.x<half+r||px.x>w-half-r)return null;
 const depth=view.pixel(p,1.8),pos=view.toWorld;
 // Move forward along the view ray. Projection stays independent of hero yaw.
 pos.set(p.x,1.8,p.z).addScaledVector(axisUp,(depth.y-y)*scale).addScaledVector(eyeDir,1.55);
 const radius=r*scale;
 for(let i=0;i<gauge;i++){
   const x=pos.x+(i*step-half)*scale;
   d.glow(x,pos.y,pos.z,2*radius,1.58*radius,1.6*radius,ink);
   d.glow(x,pos.y+eyeDir.y*radius*.54,pos.z+eyeDir.z*radius*.54,
     1.51*radius,1.27*radius,1.27*radius,gauge===3?0xffe893:gold);
 }
 return {count:gauge,x:px.x,y,head,r,step};
}
function showEffect(d,fx,v,t,c,cheap){
 const {a,b,d:f,type}=v;
 if(type==='text')return;
 const u=frac(t,v.from,v.to),left=1-u,crest=sin(u*PI),time=t/HZ,p=b?mid(a,b,u):a;
 const {box:B,glow:G,halo:H,sparks:S}=d;
 const stars=(color=c,scale=.94,count=9)=>S(a.x,.76,a.z,u,color,cheap?Math.min(count,5):count,scale);
 switch(type){
  case 'strike':case 'snap':case 'foe':case 'bind':case 'paper':{
   const col=type==='foe'||type==='bind'?pink:type==='snap'?gold:c;
   const motion=f||towards(a,b);
   if(type==='paper'||['stapler','printer'].includes(v.style))fx.bill(p.x,1.136,p.z,angle(motion),u,v.boost?1.38:1);
   else if(type==='snap'||v.style==='archer')fx.clasp(p.x,1.18,p.z,angle(motion),col,.62);
   else if(type==='bind')fx.lock(p.x,1.16+.42*crest,p.z);
   else if(v.style==='barista')fx.cup(p.x,1.24+.79*crest,p.z,.74);
   else if(v.style==='courier')fx.box(p.x,1.23+.35*crest,p.z,u,.69);
   else if(v.style==='broadcaster')fx.riff(p.x,p.z,u,c);
   else if(v.style==='custodian')fx.wave(p.x,p.z,angle(motion),1.51,time,crest*.86,c);
   else if(['guardian','mechanic'].includes(v.style)){
    fx.burst(b.x,.66,b.z,k((u-.28)*1.47),gold,.79);
   }else G(p.x,1.25+.12*crest,p.z,.32,.263,.33,col,u*3.81,1,u*2.71);
   H(p.x,1.21,p.z,1.77,1.5,col,.41*crest);break;
  }
  case 'carbon':
   fx.press(b.x,b.z,.444+.72*left**4,.498*(1-u**3),c);
   fx.paper(b.x,b.z,u,c,.57);break;
  case 'flash':fx.burst(a.x,.32,a.z,u,ice);fx.burst(b.x,.22,b.z,u,c);break;
  case 'stamp':
   fx.seal(a.x,a.z,.131,u,c,v.small?.71:1.16);
   if(!v.small&&u<.63)fx.press(a.x,a.z,.42+.31*sin(u*4.72),1.05*(1-(u/.63)**4),c);
   break;
  case 'push':
   for(const j of [-1,0,1]){
    const q=shift(p,f,j?.02:.27,j*.584);
    fx.bill(q.x,.72+.32*crest+.17*j,q.z,angle(f)+j*.367,u,1.29-.62*u*u);
   }
   fx.accent(p.x,p.z,f.x,f.z,1.1*crest,c,1.86,time);break;
  case 'tear':case 'fold':case 'unfold':case 'boxopen':
   fx.paper(a.x,a.z,u,c,type==='fold'?1.11:.68);break;
  case 'slice':fx.slice(a.x,a.z,f.x,f.z,8,c,.5*left+.67*crest,time);break;
  case 'freeze':fx.burst(a.x,.78,a.z,u,ice,1.02);break;
  case 'screen':H(a.x,1.16,a.z,3.09,2.98,ice,.42*left);break;
  case 'binder':fx.accent(a.x,a.z,0,1,crest,gold,1.17,time);break;
  case 'coffee':fx.cup(a.x,1.44+.79*crest,a.z,1.19);fx.drum(a.x,.36,a.z,u,gold);break;
  case 'radio':case 'haste':fx.riff(a.x,a.z,u,mint);break;
  case 'solo':fx.burst(a.x,.56,a.z,u,0xffb362,.87);break;
  case 'slide':
   for(const j of [-1,1]){
    const q=shift(a,unit(angle(f)-v.delta*left),0,j*3.7);
    fx.burst(q.x,.42,q.z,u,ice,.66,5);
   }break;
  case 'fan':fx.burst(a.x,.15,a.z,u,0xc3e779,.64);break;
  case 'triangle':{
   const anchor=v.path[0];
   if(u<.56)fx.clasp(anchor.x,.46+.71*sin(PI*u/.56),anchor.z,u*8,c,1.09);
   break;
  }
  case 'rebound':
   fx.clasp(p.x,.93+.43*crest,p.z,angle(f),c,1.22);
   H(p.x,.93,p.z,2.27,2.29,c,.47);fx.burst(a.x,.42,a.z,u,gold,.53,5);break;
  case 'syllables':fx.riff(p.x,p.z,u,c);break;
  case 'echo':fx.riff(b.x,b.z,u,c);H(b.x,1.24,b.z,2.74,2.74,mint,.46*left);break;
  case 'parcel':fx.box(p.x,1.13+.86*crest,p.z,u*2);break;
  case 'twist':{
   const r=angle(f)+(u-.5)*(v.j?-1.06:1.06);
   const q=shift(a,unit(r),v.n*(.48+.38*crest));
   B(q.x,.921,q.z,.56,.563,.581,0xf2a846,r,1,3.56*u);
   fx.jet(q.x,q.z,time,.74*crest,cos(r),sin(r));break;
  }
  case 'jet':{
   const q=shift(a,f,5.5*frac(u,0,.77));
   for(const j of [-1,1]){
    const side=shift(q,f,0,j*.621);
    fx.jet(side.x,side.z,time,.96*left+.36*crest,f.x,f.z);
   }
   break;
  }
  case 'heal':fx.drum(a.x,.38,a.z,u);break;
  case 'cup':fx.cup(p.x,1.43+1.61*crest,p.z,.92);break;
  case 'pass':{
   const q=mid(a,b,k(u*1.55));
   fx.cup(q.x,1.76+crest*1.14,q.z,1+v.round*.131,false,1.43*u);
   fx.drum(b.x,.79,b.z,u);break;
  }
  case 'unlock':fx.lock(a.x,1.33,a.z+.583,u);fx.riff(a.x,a.z,u,mint);break;
  case 'shield':case 'stop':case 'break':case 'burst':
   stars(type==='shield'?ice:gold,1.16,13);
   if(type==='burst')fx.paper(a.x,a.z,u,c,.56);break;
  case 'crush':
   for(let j of [-1,1]){
    const h=1.15*(j>0?.76:1)*(1-u*u);
    for(let i=0;i<5;i++){
     const q=shift(a,f,.5+i,j*(.71+1.2*left**4));
     fx.cab(q.x,q.z,h,angle(f)+(j===1?0:PI),1,c,crest);
    }
   }
   fx.paper(a.x+2.5*f.x,a.z+2.5*f.z,u,c);break;
  case 'sweep':{
   const q=v.j?mid(b,a,u):p;
   fx.wave(q.x,q.z,angle(f)+(v.j?PI:0),3.38,time,.47+.3*crest,c);break;
  }
  case 'incoming':
   H(a.x,.98,a.z,2.32,2.14,0xff7752,.25+.41*u);
   fx.accent(a.x,a.z,f.x,f.z,u,pink,1.12,time);break;
  case 'split':{
   const q=shift(a,f,Math.min(8,u*8.6));
   fx.wave(q.x,q.z,angle(f),6.84,time,.74+.65*crest,c);break;
  }
  case 'win':stars(gold,1.62,13);break;
  case 'deny':stars(pink,.53);break;
  case 'out':stars(0xffa45b,1.49,16);break;
 }
}
function windup(d,s,act,fx,c){
 const {a,b,d:f,slot,id}=act;
 const u=frac(s.t,act.start,act.until),time=s.t/HZ;
 if(slot===0||slot===4)return;
 const hand=shift(s.p,f,.86);
 d.halo(hand.x,1.13,hand.z,1.54,1.51,c,.37*u);
 if(id==='printer'&&slot===3)fx.press(b.x,b.z,.56+(1-u*u)*2.21,.41+.65*k(u*3),c);
 if(id==='guardian'&&slot===3)for(const j of [-1,1])for(let i=0;i<5;i++){
  const q=shift(a,f,i+.5,j*(4-2.09*u**5));
  fx.cab(q.x,q.z,.18+u*(j>0?.69:.97),angle(f)+(j===1?0:PI),1,c,.27*u);
 }
 if(id==='mechanic'&&slot===3)fx.jet(a.x,a.z,time,.7*u,f.x,f.z);
 if(id==='lecturer'&&slot===1)fx.scroll(b.x,b.z,-f.z,f.x,8*u,1.4*u,c,u);
}
export class Rooftop {
 constructor(canvas){
  this.canvas=canvas;
  const renderer=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'low-power'});
  renderer.setClearColor(0x213955);renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.shadowMap.type=T.PCFShadowMap;
  const scene=this.scene=new T.Scene();
  const s=this.sun=lightGarden(scene);
  s.castShadow=true;s.shadow.mapSize.set(1024,1024);
  Object.assign(s.shadow.camera,{left:-14,right:14,top:11,bottom:-11,near:.17,far:43});
  s.shadow.normalBias=.023;s.shadow.bias=-.00034;s.shadow.radius=1.99;s.shadow.intensity=.58;
  s.shadow.camera.updateProjectionMatrix();
  this.cam=new T.OrthographicCamera(-11,11,6,-6,.1,95);
  this.yard=scenery(scene);
  this.d=painter(scene);this.toWorld=new T.Vector3();this.seq=0;
 }
 async load(id,reduced,scale=1){
  const seq=++this.seq;
  const [main,crew]=await Promise.all([actor(id,reduced),colleagues(id)]);
  if(seq!==this.seq){for(const r of crew)r?.free();return false}
  for(const r of this.crew||[])r?.free();
  this.crew=crew;
  for(const r of crew)if(r)this.scene.add(r.root);
  this.fx=motifs(this.d,reduced);this.d.cheap=reduced;this.reduced=reduced;
  this.tint=Number.parseInt(globalThis.O99_ROSTER.heroes[id].color.slice(1),16);
  if(this.model)this.scene.remove(this.model.root);
  this.parts=[];
  main.root.traverse(m=>{if(m.isMesh)this.parts.push(m)});
  this.model=main;this.scene.add(main.root);this.renderer.shadowMap.enabled=!reduced;
  this.yard.update(id,reduced);this.scale=scale;
  this.resize();return true;
 }
 resize(){
  const {canvas,renderer,reduced}=this;
  const w=this.w=canvas.clientWidth||820,h=this.h=canvas.clientHeight||486;
  this.aspect=w/h;
  const fit=(reduced?1080:2080)/Math.max(w,h);
  const dpr=Math.min(fit,window.devicePixelRatio||1,reduced?1:1.8)*(this.scale||1);
  renderer.setPixelRatio(Math.max(.5,dpr));renderer.setSize(w,h,false);
 }
 lens(s,snap=false,follow=null){
  const {p}=s;
  const ar=this.aspect,camera=this.cam;
  const baseSpan=this.zoom==='far'?Math.max(25.5,ar*12.5):this.zoom==='near'?Math.max(12.6,Math.min(18.6,ar*12.2),ar*7.19):
     Math.max(ar<1&&s.id==='barista'?17.7:15.2,Math.min(24,ar*15.36),ar*8.56);
  const height=ar<1.38?18.1:ar>2.7?15.87:17.3,off=ar<1.38?11.52:13.4;
  const projection=height/Math.hypot(height,off);
  const maxX=Math.max(0,12.9-baseSpan*.5);
  const forward=ar<1.29?Math.min(s.id==='barista'?5.32:3.12,Math.max(-3.12,-p.x*(s.id==='barista'?.92:.73))):0;
  let to=clamp(p.x+forward,-maxX,maxX);
  const zRange=Math.max(0,7.69-baseSpan/(2*ar*.829));
  let aim=clamp(p.z*.76,-zRange,zRange),width=baseSpan;
  if(follow){
   const pad=Math.min(1.7,Math.max(follow.width,follow.depth)*.39);
   // Reserve a little extra room for the head above the player's feet.
   const l=Math.min(p.x-1.39,follow.x-pad),r=Math.max(p.x+1.39,follow.x+pad);
   const b=Math.min(p.z-2.18,follow.z-.79*pad),e=Math.max(p.z+1.29,follow.z+pad+.42);
   width=Math.max(baseSpan,r-l,(e-b)*projection*ar);
   const w=width*.5,h=w/(ar*projection);
   to=clamp(to,r-w,l+w);aim=clamp(aim,e-h,b+h);
  }
  // An absolute finger position must stay over the same world point.
  if(this.lockCamera&&!snap&&this.span){to=this.cx;aim=this.cz;width=this.span}
  if(snap||this.cx===undefined){this.cx=to;this.cz=aim;this.span=width}
  const factor=follow?.39:.22;
  this.cx=m(this.cx,to,factor);this.cz=m(this.cz,aim,follow?factor:.24);
  const span=Math.abs(width-this.span)<.003?width:m(this.span,width,factor);
  camera.left=-span/2;camera.right=span/2;camera.top=span/2/ar;camera.bottom=-camera.top;
  camera.position.set(this.cx,.83+height,this.cz+off);
  camera.lookAt(this.cx,.83,this.cz);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  this.span=span;this.height=span/ar;this.cos=height/Math.hypot(height,off);
 }
 ground(clientX,clientY){
  const b=this.canvas.getBoundingClientRect();
  const x=(clientX-b.left)/b.width*2-1,y=1-2*(clientY-b.top)/b.height;
  const a=this.toWorld.set(x,y,0).unproject(this.cam),d=this.cam.getWorldDirection(new T.Vector3());
  return at(a.x-d.x*a.y/d.y,a.z-d.z*a.y/d.y);
 }
 pixel(p,y){
  const v=this.toWorld.set(p.x,y,p.z).project(this.cam);
  return {x:(v.x+1)*this.w/2,y:(1-v.y)*this.h/2};
 }
 draw(s,preview=null,reset=false){
  if(!this.model||this.model.id!==s.id)return;
  const {d,cam,renderer,scene,model,fx,tint:c,reduced:low}=this;
  const {p,t}=s;
  this.held=preview?holdLight(preview,s):null;
  if(reset||!this.trackAim)this.focus=null;
  const fresh=s.recent;
  if(this.trackAim&&this.held){
   this.focus={light:this.held,t:s.t};
  }else if(this.focus){
   const {light,t:heldAt}=this.focus;
   if(!fresh||fresh.slot!==light.slot||fresh.start<heldAt||s.t>fresh.until+9)this.focus=null;
  }
  this.lens(s,reset,this.focus?.light);d.starts();
  const fTime=t/HZ,hit=k(1-(t-p.hit)/9);
  for(const w of s.walls)obstacle(d,w);
  if(!low)for(const i of [-1,1]){
   for(const j of [-1,1]){
    d.shadow(11.1*i,6.31*j,4.24,2.93,.18);
    d.halo(12.19*i,2.12,4.43*j,1.72,1.76,gold,.49);
   }
   d.halo(3.741*i,2.12,-7.61,1.61,1.61,gold,.44);
  }
  const a=movePose(s,model,s.id==='guardian'?.855:s.id==='custodian'?.91:.944);
  d.shadow(p.x,p.z,2.11,1.38,.51-a.y*.2);
  if(s.goal)d.floor(s.goal.x,.051,s.goal.z,1.76,1.66,ice,.32);
  if(hit>.02)d.halo(p.x,1.31,p.z,4,3.31,pink,.31*hit);
  if(p.motion){
   const r=p.motion;
   fx.accent(p.x,p.z,r.d.x,r.d.z,2.69,c,1.4,fTime);
   if(r.kind==='slide'||r.kind==='recoil')fx.jet(p.x,p.z,fTime,.72,r.d.x,r.d.z);
  }
  for(const u of s.everyone.slice(1)){
   const actor=this.crew[u.id-1];
   if(actor)actor.root.visible=u.hp>0||t-u.died<=14;
   if(!u.hp&&t-u.died>14)continue;
   const dead=u.hp>0?0:k((t-u.died)/14),hit=k(1-(t-u.hit)/8);
   if(u.kind==='camp'){
    const size=1-dead*.74,col=hit>.48?white:0xffde92;
    d.shadow(u.x,u.z,1.76,1.24,.58);
    for(let j=0;j<7;j++){
     const x=u.x+sin(27*j)*.084,h=(.12+j*.19)*size;
     d.box(x,h,u.z,1.334,.186*size,1.01,j%2?0xa46237:col,.071*sin(j*4));
     d.glow(x,h,u.z+.52,.944,.065*size,.043,j%2?gold:0xeea565);
    }
    d.box(u.x,1.236*size,u.z,.22,.46*size,1.125,0x815239);
    d.glow(u.x,1.61*size,u.z,1.66,.19,.14,ink);
    d.glow(u.x-.73*(1-u.hp/u.max),1.623*size,u.z+.067,1.46*(u.hp/u.max),.12,.12,gold);
   }else spar(d,s,u,actor,low);
   if(u.root>t)for(let j=0;j<7;j++){
    const q=shift(u,unit(j*PI/3.5),.78);
    d.glow(q.x,.38,q.z,.189,.77,.243,j%2?gold:ice,j*.41,.71);
   }
   if(u.motion&&!u.motion.forced)fx.accent(u.x,u.z,u.motion.d.x,u.motion.d.z,1.36,pink,1.1,fTime);
  }
  cases(d,s,fx,c);
  if(s.active)windup(d,s,s.active,fx,c);
  if(this.held){
   const {x,z,width,depth,col,opacity,style,r}=this.held;
   d.floor(x,.061,z,width,depth,col,opacity,style,r);
  }
  for(const v of s.aura)showEffect(d,fx,v,t,c,low);
  this.resource=resources(this,s);
  d.finish();renderer.render(scene,cam);
 }
 info(){
  const i=this.renderer.info;
  const frame=this.held?{light:this.pixel(this.held,.061),width:this.w,height:this.h}:null;
  return {id:this.model?.id,resource:this.resource??null,held:this.held??null,frame,cast:this.crew?.map(r=>r?.id||'camp'),mode:this.reduced?'light':'studio',width:this.canvas.width,height:this.canvas.height,triangles:i.render.triangles,calls:i.render.calls,memory:i.memory.geometries};
 }
}
