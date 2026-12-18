import * as T from 'three';
import {gates,activeGate} from './connections.js';
import {courierStop} from './habitats.js';
import {response,botFacing} from './motion.js';
import {at,clamp,dist,HZ,pos,towards} from '../lineup/practice.js';
import {painter} from '../lineup/paint.js';
import {motifs} from '../lineup/signature.js';
import {movePose,holdLight,cases,showEffect,windup} from '../lineup/field.js';
import {hpStage,ids,teamInk,solid} from './battle.js';
import {wearActor} from './restore.js';
import {Gardens} from './gardens.js';
import {provision,playerModel,supporting,shell,chassis,crewPose,debris} from './blocks.js';
const {sin,cos,min,max,abs,PI}=Math,unit=t=>clamp(t,0,1),mix=(a,b,f)=>a+(b-a)*f;
function softwareRenderer(){
 // Pick multisampling before allocating the actual drawing buffer.
 const probe=document.createElement('canvas');probe.width=probe.height=1;
 const gl=probe.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});
 if(!gl)return false;
 const ext=gl.getExtension('WEBGL_debug_renderer_info');
 const renderer=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
 gl.getExtension('WEBGL_lose_context')?.loseContext();
 return /swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render driver/i.test(renderer);
}
// One material per camera. Only the part of a fort between the orthographic
// camera and the local hero fades. Depth writes preserve the outer shell.
function fortWindow(){
 const center=new T.Vector3(0,0,1000);
 const surface=new T.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:true});
 surface.onBeforeCompile=shader=>{
  shader.uniforms.heroInView={value:center};
  shader.fragmentShader='uniform vec3 heroInView;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 rel = -vViewPosition - heroInView;
   float r = length(rel.xy / vec2(1.53, 1.75));
   float front = smoothstep(-0.42, 0.08, rel.z);
   diffuseColor.a *= 1.0 - 0.92 * front * (1.0 - smoothstep(0.59, 1.09, r));
   #include <opaque_fragment>`);
 };
 return {surface,center};
}
export class CampusView{
 constructor(canvas,film=false){
  this.canvas=canvas;this.film=film;
  this.software=!film&&!!globalThis.O99_MINI&&softwareRenderer();
  this.clip=new T.Frustum();this.projection=new T.Matrix4();this.bound=new T.Sphere(new T.Vector3(),2.45);
  const renderer=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:film||!this.software&&!matchMedia('(pointer:coarse)').matches,preserveDrawingBuffer:film,powerPreference:'high-performance'});
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  this.aperture=fortWindow();
  this.scene=new T.Scene();this.cam=new T.OrthographicCamera(-10,10,6,-6,.1,240);
  this.yard=new Gardens(this.scene);this.d=painter(this.scene);this.vec=new T.Vector3();
  this.revision=0;this.rigs=new Map();this.visible=[];this.skins=new Map();this.zoom=1;this.tier=1;this.scale=1;
  this.fps=0;this.helped=0;this.ct=0;
 }
 async prepare(s,tier=this.tier){
  await provision();
  const rev=++this.revision;
  const key=s.id+tier;
  if(!this.skins.has(key))this.skins.set(key,playerModel(s.id,tier));
  const model=await this.skins.get(key);
  if(this.s!==s){
   const reuses=this.s&&this.s.everyone.length===s.everyone.length&&s.everyone.every((u,i)=>!i||u.art===this.s.everyone[i].art);
   if(!reuses){
    for(const r of this.rigs.values()){r.free?.();r.root.removeFromParent()}
    this.rigs.clear();
    const setup=await Promise.all(s.everyone.slice(1).map(u=>u.kind==='hero'?supporting(u.art):shell(u)));
    if(rev!==this.revision){for(const r of setup)r.free?.();return false}
    for(const [j,rig]of setup.entries()){
     this.rigs.set(j+1,rig);this.scene.add(rig.root);rig.root.visible=false;
     if(solid(s.everyone[j+1]))rig.opaque=rig.joints[0].m.material;
    }
   }
   this.s=s;
  }
  if(rev!==this.revision)return false;
  this.rigs.get(0)?.root.removeFromParent();this.rigs.set(0,model);
  this.scene.add(model.root);this.model=model;this.tint=parseInt(s.h.color.slice(1),16);
  this.tier=tier;this.fx=motifs(this.d,tier===0);this.d.cheap=tier===0;
  this.renderer.shadowMap.enabled=tier===2;this.cx=undefined;
  this.resize();return true;
 }
 resize(w,h,ratio){
  const box=this.canvas.getBoundingClientRect();
  this.w=w||box.width||1280;this.h=h||box.height||720;this.aspect=this.w/this.h;
  const lim=this.software&&this.tier===0?213000:[680000,1430000,3050000][this.tier];
  const scale=ratio??min(window.devicePixelRatio||1,Math.sqrt(lim/(this.w*this.h)),[1,1.6,2][this.tier])*this.scale;
  this.ratio=max(.34,scale);this.renderer.setPixelRatio(this.ratio);this.renderer.setSize(this.w,this.h,false);
 }
 point(p,y=0){
  if(this.frame&&p.id!=null&&this.s.everyone[p.id]===p)p=this.frame.get(p);
  const v=this.vec.set(p.x,y,p.z).project(this.cam);
  return {x:(v.x+1)*this.w/2,y:(1-v.y)*this.h/2};
 }
 ground(u,v){
  const a=this.vec.set(2*u/this.w-1,1-2*v/this.h,0).unproject(this.cam);
  const dir=this.cam.getWorldDirection(new T.Vector3());
  return at(a.x-dir.x*a.y/dir.y,a.z-dir.z*a.y/dir.y);
 }
 camera(x,z,span,y=.72,yaw=0,pitch=.931){
  const {cam,aspect}=this;
  this.cx=x;this.cz=z;this.span=span;this.height=span/aspect;
  cam.left=-span/2;cam.right=-cam.left;cam.top=this.height/2;cam.bottom=-cam.top;
  const r=span>79?127:45;
  cam.position.set(x+r*cos(pitch)*sin(yaw),y+r*sin(pitch),z+r*cos(pitch)*cos(yaw));
  cam.lookAt(x,y,z);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  const w=abs(cos(yaw))*span+abs(sin(yaw))*this.height/sin(pitch);
  const h=abs(sin(yaw))*span+abs(cos(yaw))*this.height/sin(pitch);
  this.rx=w*.5+3.4;this.rz=h*.5+4.8;
  this.clip.setFromProjectionMatrix(this.projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  this.yard.focus(x,z,w,h,this.tier,this.tier===2&&span<42,this.clip);
 }
 track(s,held,snap){
  const frame=this.frame,ar=this.aspect,p=frame?frame.get(s.p):s.p;
  let span=max(min(27.6,ar*16.4),ar*10.8,ar<1.1?16.8:21.3)*this.zoom;
  // Use the same near setting for detail. Ease the default out on larger
  // screens to show the opposing line while keeping touch and duels intact.
  const desk=s.duel||ar<1.1?0:unit((this.w-900)/200);
  span*=1+desk*unit((this.zoom-.79)/.21)*(s.match?.19:.11);
  const padX=ar<1.1?1.9:Math.min(3.54,ar*1.89)*(1-.42*desk);
  let x=p.x+padX,z=p.z+(ar<1.1?1.1:1.18-1.94*desk);
  if(s.duel&&!held&&s.partner.p.hp){
   const b=frame?frame.get(s.partner.p):s.partner.p;
   // Keep both visible on a portrait display even at the longest opening.
   x=mix(p.x,b.x,.42);z=mix(p.z,b.z,.4)+1;
   span=max(span,Math.min(32,abs(b.x-p.x)*1.32+5.5),Math.min(32,(abs(b.z-p.z)*1.27+6)*ar*.81));
  }else if(this.look&&!held&&!this.fixed){
   x+=this.look.x*span*.23;
   z+=this.look.z*span/ar*.26;
  }
  if(held){
   x=mix(p.x,held.x,.36);z=mix(p.z,held.z,.37);
   span=max(span,abs(held.x-p.x)*1.39+6,(abs(held.z-p.z)*1.35+6)*ar*.81);
  }
  const cut=snap||this.cx===undefined||this.voyage!==s.voyage||frame?.cut;
  this.voyage=s.voyage;
  if(this.fixed&&!cut){
   this.anchorX=p.x;this.anchorZ=p.z;return;
  }
  // Follow displacement exactly. Only deliberate changes in framing (aim,
  // zoom, returning from a locked pointer) have a time-based transition.
  const f=cut?1:response(.235,frame?.dt??1/60);
  const beforeX=this.cx??x,beforeZ=this.cz??z;
  const dx=!cut&&this.anchorX!=null?p.x-this.anchorX:0;
  const dz=!cut&&this.anchorZ!=null?p.z-this.anchorZ:0;
  this.anchorX=p.x;this.anchorZ=p.z;
  this.camera(mix(beforeX+dx,x,f),mix(beforeZ+dz,z,f),mix(this.span??span,span,f),.83,0,ar<1?.99:.918);
 }
 near(u){return abs(u.x-this.cx)<this.rx&&abs(u.z-this.cz)<this.rz}
 draw(s,preview=null,shot=null,snap=false,frame=null){
  if(!this.model||this.model.id!==s.id)return;
  this.frame=frame;
  const {d,scene,renderer,cam,fx,model,tint:c,tier}=this;
  const settled=s.phase==='settled';
  const low=tier===0,primary=frame?.controllers[0]||s.positionBots?.get(0)||s;
  const p=primary.p,t=frame?.time??s.t,now=t/HZ,dt=frame?.dt??1/60;
  const target=preview?.target;
  this.held=preview?holdLight(frame&&target?{...preview,target:frame.get(target)}:preview,s):null;
  if(shot)this.camera(...shot);else this.track(s,this.held,snap);
  d.starts();this.visible.length=0;
  const cap=[42,92,178][tier];
  const budget={remaining:[8,18,36][tier],visible:0,quality:tier};
  this.yard.animate(d,this.cx,this.cz,now,this.rx,this.rz);
  for(const g of gates)if(this.near(g.entry)){
   const a=g.entry,sign=g.sign,open=activeGate(s,s.p)===g;
   const c=open?0x5dffb7:0x6a4953;
   d.floor(a.x,.053,a.z,1.86,2.56,0x23475a,.87);
   for(let i=-2;i<=2;i++)d.box(a.x+sign*(open?.38-.32*abs(i):0),.087,a.z+i*.39,.34,.063,.37,open?c:0xffbb82);
   if(open){
    for(const offset of [-1,1]){
     d.box(35*sign,2.29,a.z+offset*.94,.41,1.15,.37,0x1a455f);
     d.glow(35*sign,2.94,a.z+offset*.94,.46,.23,.41,c,.12,.94,.78);
    }
    d.floor(g.exit.x,.052,g.exit.z,1.27,1.74,c,.65);
   }
  }
  if(s.shuttle?.end>t&&this.near(courierStop)){
   const {x,z}=courierStop,side=s.shuttle.side;
   for(let k=0;k<8;k++){
    const a=now*1.25+k*PI/4;
    d.glow(x+cos(a)*1.76,.25+sin(a*2)*.15,z+sin(a)*1.76,.32,.24,.32,teamInk[side],a,.92,.91);
   }
  }
  if(s.scouts)for(const q of s.scouts)if(!q.hp&&q.expires>t&&this.near(q)&&s.known(q))d.glow(q.x,.45,q.z,.69,.54,.7,teamInk[q.side],now,.77,.7);
  if(s.goal&&this.near(s.goal))d.floor(s.goal.x,.063,s.goal.z,.96,.92,0xebfff2,.42);
  for(const v of s.aids)if(v.until<=t&&this.near(v)){
   const col=teamInk[v.side],y=.7+sin(now*3.2)*.1;
   d.shadow(v.x,v.z,1.5,1.36,.32);d.box(v.x,.15,v.z,1.08,.31,1.08,col);
   d.glow(v.x,.33,v.z,.84,.092,.84,0xfff6cd);
   d.cross(v.x,y+.23,v.z,0x79ffbf,1.53);
   d.halo(v.x,y,v.z,1.9,1.97,0x86ffd7,.43);
  }
  for(const unitState of s.everyone){
   const u=frame?frame.get(unitState):unitState;
   const rig=this.rigs.get(u.id);
   if(!rig)continue;
   const fort=solid(u);
   rig.root.visible=this.near(u)&&(u.hp>0||t-u.died<(fort?22:14))&&(shot?.[6]||s.known(unitState));
   if(low&&u.kind==='hero'&&u!==p&&globalThis.O99_MINI){
    this.bound.center.set(u.x,1.32,u.z);
    rig.root.visible=rig.root.visible&&this.clip.intersectsSphere(this.bound);
   }
   if(!rig.root.visible)continue;
   rig.compact=low&&!!globalThis.O99_MINI;
   this.visible.push(unitState);
   if(u===p){
    const a=movePose(primary,model,s.id==='guardian'?.898:s.id==='custodian'?.927:1,dt,
     primary.npc?botFacing(model,primary,dt):undefined);
    if(!p.hp)model.root.scale.multiplyScalar(1-.963*unit((t-p.died)/14));
    d.shadow(u.x,u.z,2.42,1.56,.52-a.y*.2);
    if(p.hit>t-8)d.halo(p.x,1.35,p.z,3.45,3.32,0xff8870,.39*unit(1-(t-p.hit)/9));
    if(!settled&&p.motion){
     const r=p.motion;
     fx.accent(p.x,p.z,r.d.x,r.d.z,2.45,c,1.25,now);
     if(r.kind==='slide'||r.kind==='recoil')fx.jet(p.x,p.z,now,.72,r.d.x,r.d.z);
    }
   }else if(u.kind==='hero'&&s.positionBots){
    const ctrl=frame?.controllers[u.id]||s.positionBots.get(u.id),ink=teamInk[u.side];
    const size=u.art==='guardian'?.818:u.art==='custodian'?.848:.908;
    const a=movePose(ctrl,rig,size,dt,botFacing(rig,ctrl,dt));
    if(!u.hp)rig.root.scale.multiplyScalar(1-.963*unit((t-u.died)/14));
    d.shadow(u.x,u.z,2.16,1.52,.5-a.y*.2);
    if(u.hit>t-8)d.halo(u.x,1.26,u.z,2.47,2.18,0xffcf86,.44*unit(1-(t-u.hit)/8));
    if(!settled){
     cases(d,ctrl,fx,ink,frame);
     if(ctrl.active)windup(d,ctrl,ctrl.active,fx,ink);
    }
   }else if(u.kind==='hero')crewPose(d,u,primary,rig,low,dt);
   else{
    if(fort){
     // Use the regular opaque render pass outside the possible overlap.
     const near=!shot&&p.hp&&abs(p.x-u.x)<5&&abs(p.z-u.z)<rig.top+4;
     for(const {m}of rig.joints)m.material=near?this.aperture.surface:rig.opaque;
    }
    chassis(d,u,t,rig,low,dt);
   }
   if(u.kind==='hero'){
    wearActor(s,rig,unitState,d,budget,t);
    if(u.hp)for(const sign of [-1,1]){
     const blue=sign===-1;
     if((blue?u.blueUntil:u.redUntil)<=t)continue;
     const a=now*2.27+sign*1.57;
     d.glow(u.x+sin(a)*.9,.52+sin(2*a)*.15,u.z+cos(a)*.9,.24,.29,.24,blue?0x5ae3ff:0xff7441,a,.95,.88);
    }
   }
   if(u.root>t&&u.kind!=='hero')for(let j=0;j<5;j++){
    const a=j*2*PI/5;d.glow(u.x+.64*sin(a),.32,u.z+.64*cos(a),.145,.62,.172,0xffdb64,a,.75);
   }
   if(unitState===s.selected||unitState===s.preferred)d.floor(u.x,.063,u.z,2.93,2.76,unitState===s.preferred?0x7efaaa:0xffcd68,.27);
   if(!settled&&u.kind==='hero'&&u.motion&&!u.motion.forced&&u!==p)fx.accent(u.x,u.z,u.motion.d.x,u.motion.d.z,1.49,0xfe7c62,1,now);
  }
  if(!settled){
   cases(d,primary,fx,c,frame);
   if(primary.active)windup(d,primary,primary.active,fx,c);
  }
  if(!settled&&this.held){
   const {x,z,width,depth,col,opacity,style,r}=this.held;d.floor(x,.063,z,width,depth,col,opacity,style,r);
  }
  for(const v of s.aura){
   if(settled&&v.type!=='out'&&v.type!=='win')continue;
   if(s.match&&!shot?.[6]&&v.by!=null&&s.everyone[v.by]&&!s.known(s.everyone[v.by]))continue;
   if(v.type==='sort'){
    const f=unit((t-v.from)/(v.to-v.from)),x=mix(v.a.x,v.b.x,f),z=mix(v.a.z,v.b.z,f);
    const y=.48+sin(f*PI)*1.27;
    d.box(x,y,z,.43,.095,.32,0xfffcda,1+f*4,.99,1-f);
    d.glow(x+.055,y+.08,z,.135,.044,.095,0xeb7454,1+f*4,1,1-f);
    d.halo(v.a.x,.23,v.a.z,3.6,2.42,0xffcd52,1-f);
   }else if(v.type==='delivery'){
    const f=unit((t-v.from)/(v.to-v.from)),x=mix(v.a.x,v.b.x,f),z=mix(v.a.z,v.b.z,f),y=mix(v.solid?3.76:1.35,1,f)+.62*sin(f*PI);
    const color=teamInk[v.side];
    d.glow(x,y,z,.32,.24,.34,color,f*5,1,f*2);d.box(x+.092,y+.07,z,.217,.18,.18,0xffedbf,f*4,1,.74);
    d.halo(x,y,z,1.4,1.27,color,.49);
   }else showEffect(d,fx,v,t,v.ink??c,low);
  }
  const center=this.aperture.center;
  if(p.hp&&model.root.visible&&!shot){
   center.copy(model.root.position);center.y+=1.21;
   center.applyMatrix4(cam.matrixWorldInverse);
  }else center.set(0,0,1000);
  this.returns=budget.visible;
  this.chips=debris(s,d,this.rigs,tier,cap-budget.visible,t)+budget.visible;
  d.finish();renderer.render(scene,cam);
  this.ct++;
 }
 inspect(){
  const info=this.renderer.info,gl=this.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  return {frame:this.ct,tier:this.tier,ratio:this.ratio,span:this.span,hero:this.model?.id,shown:this.visible.length,particles:this.d.budget(),held:this.held,chips:this.chips,returns:this.returns,triangles:info.render.triangles,calls:info.render.calls,geometries:info.memory.geometries,renderer:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)};
 }
}
