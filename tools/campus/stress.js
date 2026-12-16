import {League} from './match.js';
import {MotionFrames} from './motion.js';
import {CampusView} from './view.js';
import {bars,drawRadar} from './overlay.js';
const view=new CampusView(document.getElementById('world'));
const hud=document.getElementById('hud'),c=hud.getContext('2d'),mini=document.createElement('canvas');
mini.width=406;mini.height=406;
const raf=()=>new Promise(r=>requestAnimationFrame(r));
globalThis.runSiege=async(tier,dpr,frame,seed,hero)=>{
 const s=new League(hero,{seed,autoplay:true}),fort=s.forts.find(u=>u.side==='bot'&&u.kind==='tower'&&u.l===1&&u.j===0);
 const start=frame-141;
 while(s.t<start-12&&!s.result)s.advance();
 if(s.t!==start-12||!fort.hp)throw Error('Cannot seek');
 await view.prepare(s,tier);
 const width=innerWidth,height=innerHeight;
 const ratio=Math.min(dpr,[1,1.6,2][tier],Math.sqrt([680000,1430000,3050000][tier]/(width*height)));
 view.resize(width,height,ratio);hud.width=width;hud.height=height;
 const gl=view.renderer.getContext();
 const motion=new MotionFrames();
 const render=(frame=null)=>{
  view.draw(s,null,null,false,frame);c.clearRect(0,0,width,height);bars(c,view,s,{stats:false});drawRadar(mini,s);
  c.drawImage(mini,12,12,Math.min(162,width*.24),Math.min(162,width*.24));
 };
 while(s.t<start){s.advance();render();await raf()}
 let first=await raf(),prev=first,maxChips=0,maxActors=0,maxUnits=0,maxDraws=0,maxFaces=0,acc=0,n=0,steps=0;
 const sample=[],hp=[];
 while(steps<178&&n<900){
  const now=await raf();
  const dt=now-prev;
  sample.push(dt);acc+=Math.min(190,dt);prev=now;
  while(acc>=1000/30&&steps<178){
   motion.capture(s);s.advance();acc-=1000/30;steps++;
   if(steps%24===0||s.t===frame)hp.push([s.t,Math.ceil(fort.hp),Math.ceil(s.p.hp),s.hits.length]);
  }
  render(motion.sample(s,acc*30/1000,dt/1000));n++;
  maxChips=Math.max(maxChips,view.chips);
  maxActors=Math.max(maxActors,view.visible.filter(u=>u.kind==='hero').length);
  maxUnits=Math.max(maxUnits,view.visible.length);
  maxDraws=Math.max(maxDraws,view.renderer.info.render.calls);
  maxFaces=Math.max(maxFaces,view.renderer.info.render.triangles);
 }
 sample.sort((a,b)=>a-b);
 return {frames:n,steps,fps:+(n*1e3/(prev-first)).toFixed(2),p95:+sample[Math.floor(n*.95)].toFixed(2),p99:+sample[Math.floor(n*.99)].toFixed(2),
  over33:sample.filter(v=>v>33.5).length,over50:sample.filter(v=>v>50).length,down:fort.died,maxChips,maxActors,maxUnits,maxDraws,maxFaces,hp,
  error:gl.getError(),renderer:view.inspect().renderer,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]};
};
