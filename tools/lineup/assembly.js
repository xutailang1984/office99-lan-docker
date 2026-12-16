// Interactive reading of the original Blender block plans. Full height always
// displays the identical merged battle model. The intermediate steps are local
// to this optional inspector and are never allocated by the game or films.
import * as T from 'three';
import {lightGarden} from './garden.js';
import {actor} from './rig.js';
import {storyboard} from './story.js';
import {painter} from './paint.js';
import {lattice,heights} from './lattice.mjs';

const faces=[[0,1,1,0],[0,0,1,1]];
const shade=[1,.81,.68,.61,.56];
function surface(capacity,dynamic){
 const geo=new T.BufferGeometry();
 const pos=new Float32Array(12*capacity),normal=new Int8Array(12*capacity);
 const color=new Uint8Array(12*capacity),response=new Uint8Array(4*capacity);
 const index=capacity>=16384?new Uint32Array(6*capacity):new Uint16Array(6*capacity);
 for(let j=0;j<capacity;j++){
   const ii=j*6,k=j*4;
   index[ii]=k;index[ii+1]=k+1;index[ii+2]=k+2;
   index[ii+3]=k;index[ii+4]=k+2;index[ii+5]=k+3;
 }
 geo.setIndex(new T.BufferAttribute(index,1));
 for(const [key,a,n]of [['position',pos,3],['normal',normal,3],['color',color,3],['response',response,1]]){
   const attr=new T.BufferAttribute(a,n,key!=='position');
   if(dynamic)attr.setUsage(T.DynamicDrawUsage);
   geo.setAttribute(key,attr);
 }
 function quad(num,ax,dir,x,y,z,pitch,c){
   const k=num*4,u=(ax+1)%3,v=(ax+2)%3;
   for(let b=0;b<4;b++){
     const j=3*(k+b),s=dir>0?b:3-b;
     pos[j]=x;pos[j+1]=y;pos[j+2]=z;
     pos[j+ax]+=(dir>0?1:0);pos[j+u]+=faces[0][s];pos[j+v]+=faces[1][s];
     for(let t=0;t<3;t++){
       pos[j+t]*=pitch;normal[j+t]=t===ax?dir*127:0;color[j+t]=c[t];
     }
     response[k+b]=c[3];
   }
 }
 function show(n){
   if(n>capacity)throw Error('Cross section exceeded capacity');
   geo.setDrawRange(0,n*6);
   if(dynamic&&n)for(const a of Object.values(geo.attributes)){
     a.clearUpdateRanges();a.addUpdateRange(0,n*4*a.itemSize);a.needsUpdate=true;
   }
 }
 return {geo,quad,show};
}
function component(mesh,plan,unit){
 const volume=lattice(plan);
 const {pitch,cells,size:[,h,d],lo:[x0,y0,z0],steps}=volume;
 const {lower,upper,y,jump,order,start,faces:count,total,exposed,capacity}=heights(volume,mesh.matrixWorld.elements,unit);
 const paint=plan.ink.map(([hex,f])=>{
   const c=new T.Color('#'+hex);
   return shade.map(s=>[c.r,c.g,c.b].map(x=>Math.round(255*x*(f>.81?1:s))).concat(Math.round(f*255)));
 });
 const source=mesh.geometry;
 let shell,cap,cover,shown=Infinity;
 function build(){
   shell=surface(exposed,false);
   let j=0;
   for(let a=1;a<start.length;a++){
     for(let q=start[a-1];q<start[a];q++){
       const i=order[q],k=Math.floor(i/d);
       const x=Math.floor(k/h)+x0,v=k%h+y0,z=i%d+z0;
       for(let ax=0;ax<3;ax++)for(let dir=-1;dir<=1;dir+=2){
         const n=i+steps[ax]*dir;
         if(cells[n])continue;
         const u=steps[(ax+1)%3],w=steps[(ax+2)%3];
         const near=!!cells[n+u]+!!cells[n-u]+!!cells[n+w]+!!cells[n-w];
         shell.quad(j++,ax,dir,x,v,z,pitch,paint[cells[i]][near]);
       }
     }
     count[a]=j;
   }
   if(j!==exposed)throw Error('Inconsistent exterior '+mesh.name);
   shell.geo.boundingSphere=source.boundingSphere;
   cap=surface(capacity,true);cap.show(0);
   cover=new T.Mesh(cap.geo,mesh.material);
   cap.geo.boundingSphere=source.boundingSphere;
   cover.receiveShadow=mesh.receiveShadow;cover.castShadow=mesh.castShadow;
   mesh.add(cover);
 }
 function show(level){
   const at=Math.min(Math.max(0,level-lower+1),start.length-1);
   if(at===shown)return start[at];
   shown=at;mesh.visible=at>0;
   if(!at||level>=upper){
     mesh.geometry=source;
     if(cover)cover.visible=false;
     return start[at];
   }
   if(!shell)build();
   mesh.geometry=shell.geo;shell.show(count[at]);
   // Only the top few layers can touch a hidden cell on this pivot.
   let j=0;
   for(let q=start[Math.max(0,at-jump)];q<start[at];q++){
     const i=order[q],k=Math.floor(i/d);
     for(let ax=0;ax<3;ax++)for(let dir=-1;dir<=1;dir+=2){
       const n=i+steps[ax]*dir;
       if(!cells[n]||y[n]<=level)continue;
       cap.quad(j++,ax,dir,Math.floor(k/h)+x0,k%h+y0,i%d+z0,pitch,paint[cells[i]][0]);
     }
   }
   cap.show(j);cover.visible=j>0;
   return start[at];
 }
 function free(){
   if(cover)mesh.remove(cover);
   mesh.geometry=source;mesh.visible=true;
   cap?.geo.dispose();shell?.geo.dispose();
 }
 return {show,free,lower,upper,total,exposed,name:mesh.name};
}

export class Workbench{
 constructor(el,book,stats,listener){
   this.el=el;this.book=book;this.stats=stats;this.listener=listener;
   const renderer=this.renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true,powerPreference:'low-power'});
   renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;
   const scene=this.scene=new T.Scene();
   this.camera=new T.OrthographicCamera(-3,3,3,-3,.1,64);
   const key=lightGarden(scene);
   key.castShadow=true;key.shadow.mapSize.set(1024,1024);
   Object.assign(key.shadow.camera,{left:-3,right:3,top:5,bottom:-2,near:.14,far:30});
   key.shadow.camera.updateProjectionMatrix();
   key.shadow.bias=-.00031;key.shadow.normalBias=.011;key.shadow.intensity=.48;
   renderer.shadowMap.type=T.PCFShadowMap;
   this.base=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.32}));
   this.base.rotation.x=-Math.PI*.5;this.base.receiveShadow=true;scene.add(this.base);
   this.cast=painter(new T.Scene());
   this.parts=[];this.serial=0;this.ready=false;
   this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(el);
   this.reset();
   let finger;
   el.addEventListener('pointerdown',e=>{
     if(e.button!==0||finger!=null)return;
     finger=e.pointerId;el.setPointerCapture(finger);this.prev=[e.clientX,e.clientY];
   });
   el.addEventListener('pointermove',e=>{
     if(e.pointerId!==finger)return;
     const dx=e.clientX-this.prev[0],dy=e.clientY-this.prev[1];
     this.prev=[e.clientX,e.clientY];
     this.move(5.6*dx/el.clientWidth,3.7*dy/el.clientHeight);
   });
   for(const k of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(k,e=>{
     if(e.pointerId===finger)finger=null;
   });
   el.addEventListener('keydown',e=>{
     if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home'].includes(e.key))return;
     e.preventDefault();
     if(e.key==='Home')this.reset();
     else this.move(e.key==='ArrowLeft'?-.16:e.key==='ArrowRight'?.16:0,e.key==='ArrowUp'?.16:e.key==='ArrowDown'?-.16:0);
   });
   el.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;listener(this.info())});
   el.addEventListener('webglcontextrestored',()=>{this.lost=false;this.resize()});
 }
 async choose(id,tier,fraction=1){
   const seq=++this.serial;
   this.ready=false;
   const light=tier==='light',a=await actor(id,light);
   if(seq!==this.serial)return;
   for(const p of this.parts)p.free();
   if(this.main)this.scene.remove(this.main.root);
   this.main=a;this.scene.add(a.root);this.renderer.shadowMap.enabled=!light;
   const t=.185,d=this.cast;
   d.cheap=light;d.starts();
   const pose=storyboard(id,d,t,false,true);
   d.finish();this.yaw0=pose.yaw-.399;
   pose.x=pose.y=pose.z=pose.yaw=0;
   a.pose(pose,t);
   a.root.updateMatrixWorld(true);
   this.id=id;this.tier=tier;this.ready=true;
   const unit=(a.root.getObjectByName('Face')?this.stats[tier].faceMM:this.stats[tier].gridMM)/1000*pose.size;
   this.parts=[];
   a.root.traverse(m=>{
     if(m.isMesh)this.parts.push(component(m,this.book[tier][id+'__'+m.name],unit));
   });
   this.low=Math.min(...this.parts.map(p=>p.lower))-1;
   this.high=Math.max(...this.parts.map(p=>p.upper));
   this.total=this.parts.reduce((s,p)=>s+p.total,0);
   if(this.total!==this.stats[tier].byId[id].cells)throw Error('Volume differs from Blender '+id);
   this.base.position.y=(this.low+.5)*unit;
   this.center=(this.high+this.low+2)*.5*unit;
   this.viewH=Math.max(4.16,(this.high-this.low+14)*unit);
   this.unit=unit;
   this.current=undefined;
   this.set(fraction,false);
   this.resize();
   return this.info();
 }
 resize(){
   if(!this.ready||!this.el.clientWidth||!this.el.clientHeight)return;
   const w=this.el.clientWidth,h=this.el.clientHeight;
   this.renderer.setPixelRatio(Math.min(1.8,devicePixelRatio||1,1600/w,1250/h));
   this.renderer.setSize(w,h,false);this.aspect=w/h;
   this.render();
 }
 reset(){
   this.angle=0;this.tilt=.302;this.zoom=1;
   this.render();
 }
 move(dx,dy){
   this.angle+=dx;this.tilt=Math.max(.015,Math.min(1.52,this.tilt+dy));
   this.render();
 }
 set(r,draw=true){
   if(!this.ready)return;
   const cut=Math.round(this.low+Math.max(0,Math.min(1,r))*(this.high-this.low));
   if(this.current===cut)return;
   this.current=cut;
   this.count=this.parts.reduce((s,p)=>s+p.show(cut),0);
   if(draw)this.render();
 }
 render(){
   if(!this.ready||!this.aspect||this.lost||!this.el.clientWidth)return;
   const c=this.camera;
   const h=Math.max(this.viewH,4.56/this.aspect)/this.zoom;
   c.left=-h*this.aspect/2;c.right=-c.left;c.top=h/2;c.bottom=-c.top;
   // As the user zooms, keep the working layer (or the face) in view.
   const focus=this.center+(1-1/this.zoom)*Math.max(-this.center,Math.min(this.center*.75,this.unit*this.current-this.center));
   this.main.root.rotation.y=this.yaw0+this.angle;
   c.position.set(0,focus+Math.sin(this.tilt)*18,Math.cos(this.tilt)*18);
   c.lookAt(0,focus,0);c.updateProjectionMatrix();
   this.renderer.render(this.scene,c);this.listener(this.info());
 }
 info(){
   const frame=this.renderer.info;
   return {id:this.id,ready:this.ready,lost:!!this.lost,tier:this.tier,step:this.current-this.low,layers:this.high-this.low,
     total:this.total,count:this.count,angle:this.angle,tilt:this.tilt,zoom:this.zoom,objects:frame.memory.geometries,
     triangles:frame.render.triangles,calls:frame.render.calls,parts:this.parts.length};
 }
}
globalThis.O99_Workbench=Workbench;
