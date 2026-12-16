import * as T from 'three';
import {Rooftop} from './field.js';
import {Drill,drills,ticks,HZ} from './practice.js';
import {actor} from './rig.js';
import {painter} from './paint.js';
import {storyboard,cuts,length} from './story.js';
import {study} from './portrait.js';
import {gallery} from './gallery.js';
import {castFilm,stageCompany} from './sparring.js';
import {garden,lightGarden} from './garden.js';
class Theatre {
 constructor(canvas,hooks={}){
  this.canvas=canvas;this.hooks=hooks;
  const renderer=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false});
  renderer.setClearColor(0x17253b);
  renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=this.scene=new T.Scene(),cam=this.camera=new T.OrthographicCamera(-7,7,4,-4,.1,100);
  const sun=lightGarden(scene);
  this.sun=sun;
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-8.8,right:8.8,top:7.8,bottom:-7.8,near:.14,far:34});
  sun.shadow.normalBias=.018;sun.shadow.bias=-.00032;sun.shadow.radius=2.05;sun.shadow.intensity=.59;
  sun.shadow.camera.updateProjectionMatrix();renderer.shadowMap.type=T.PCFShadowMap;
  this.garden=garden(scene);this.gallery=gallery(scene);
  this.paint=painter(scene);
  this.time=0;this.length=length;this.gen=0;
  this.bad=false;this.mode='play';this.paused=true;this.reduced=false;this.last=0;
  this.onResize=new ResizeObserver(()=>{this.resize();this.render()});
  this.onResize.observe(canvas);
  this.loop=this.loop.bind(this);
  this.visibility=new IntersectionObserver(v=>{this.inView=v[0].isIntersecting;if(!this.inView)hooks.onAway?.();this.plan()},{threshold:0});
  this.inView=true;this.visibility.observe(canvas);
  document.addEventListener('visibilitychange',()=>this.plan());
 }
 resize(){
  const w=this.canvas.clientWidth||800,h=this.canvas.clientHeight||450;
  const ratio=this.reduced?1:Math.min(1.75,window.devicePixelRatio||1,1600/w);
  this.renderer.setPixelRatio(ratio);
  this.renderer.setSize(w,h,false);
  this.aspect=w/h;
 }
 plan(){
  if(this.raf)cancelAnimationFrame(this.raf);this.raf=null;this.last=0;
  if(!this.paused&&!document.hidden&&this.inView&&this.main)this.raf=requestAnimationFrame(this.loop);
 }
 async choose(id,bad=false,play=true,time=0){
  const serial=++this.gen;
  this.paused=true;this.plan();this.loaded=false;
  const [main,cast]=await Promise.all([actor(id,this.reduced),castFilm(id,bad)]);
  if(serial!==this.gen){for(const r of cast)r.free();return false}
  for(const r of this.cast||[])r.free();
  this.cast=cast;
  for(const r of cast)this.scene.add(r.root);
  if(this.main)this.scene.remove(this.main.root);
  this.main=main;this.scene.add(main.root);
  this.renderer.shadowMap.enabled=!this.reduced;this.id=id;this.bad=bad;this.time=time;this.paused=!play;
  this.loaded=true;this.resize();this.render();this.plan();return true;
 }
 seek(v,play=false){this.time=Math.max(0,Math.min(length,v));this.paused=!play;this.render();this.plan()}
 loop(now){
  const interval=this.reduced?1000/24:1000/36;
  if(!this.last||now-this.last>=interval-.7){
   if(this.last)this.time+=Math.min(.12,(now-this.last)/1000)*(this.slow?.5:1);
   this.last=now;
   if(this.time>=length+.47)this.time=0;
   this.render();
  }
  this.raf=requestAnimationFrame(this.loop);
 }
 render(){
  if(!this.main)return;
  const d=this.paint,t=Math.min(this.time,length),close=this.mode==='close',top=this.mode==='top';
  this.garden.update(this.id,this.reduced,close);
  d.cheap=this.reduced;d.starts();
  if(!close){
   for(const s of [-1,1]){
    for(const sign of [-1,1]){
     d.shadow(s*6.31,sign*4.47,3.62,2.36,.17);
     if(!this.reduced)d.floor(s*6.71,.038,sign*3.4,1.84,2.63,0xffb952,.135);
    }
    d.halo(s*2.129,2.109,-5.85,1.574,1.47,0xffb754,.59);
    if(!this.reduced)for(let i=0;i<8;i++){
     const u=(t*.167+i*.216)%1,dx=6.35-2.72*u-.26*Math.cos(6*u+i);
     d.glow(s*dx,.06+(.51+.12*(i%4))*(1-u),i%2===0?-4.33-.21*Math.cos(t+i):4.64+.26*Math.cos(t+i),.139,.051,.071,i%3===0?0xffac5c:0x94c46b,1.45*u+i,.73*Math.sin(Math.PI*u),1.32*t+i);
    }
   }
  }
  stageCompany(this.cast,d,this.id,t,this.bad,close);
  const p=storyboard(this.id,d,t,this.bad,close);
  this.garden.group.visible=!close;this.gallery.stage.visible=close;
  if(close){d.starts();this.gallery.position(this.id,p,d,t)}
  d.finish();
  if(close)p.yaw+=this.spin??-.43;
  this.main.pose(p,t);
  const cam=this.camera,focus=close?{x:p.x,y:p.y+1.53,z:p.z}:{x:0,y:.962,z:0};
  const w=close?Math.max(5.6,this.aspect*4.44):Math.max(14.75,this.aspect*(top?10.1:8.43));
  cam.left=-w/2;cam.right=w/2;cam.top=w/2/this.aspect;cam.bottom=-cam.top;
  cam.position.set(focus.x,focus.y+(close?7.02:top?23:12.31),focus.z+(close?19:top?8:16.4));
  cam.lookAt(focus.x,focus.y,focus.z);
  cam.updateProjectionMatrix();this.renderer.render(this.scene,cam);
  this.hooks.onFrame?.(t,this.paused);
 }
 inspect(){
  const m=this.renderer.info;
  return {id:this.id,bad:this.bad,ready:this.loaded,seconds:this.time,paused:this.paused,view:this.mode,tier:this.main?.light?"light":"studio",geometries:m.memory.geometries,triangles:m.render.triangles,calls:m.render.calls};
 }
}
globalThis.O99={Theatre,cuts,length,Rooftop,Drill,drills,ticks,HZ,study};
