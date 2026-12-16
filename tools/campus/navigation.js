import {at,clamp,dist,pos} from '../lineup/practice.js';
import {edge,walls,isIn,open,safe} from './plan.js';
// A compact broad phase for frequent line of sight, forced displacement and walking.
// Index membership is independent of destructible state, render tier and framerate.
const step=10,N=14,cols=Array.from({length:N*N},()=>[]);
const ix=x=>clamp(Math.floor((x+70)/step),0,N-1);
for(const w of walls){
 w.x0=w.x-w.w/2;w.x1=w.x+w.w/2;w.z0=w.z-w.h/2;w.z1=w.z+w.h/2;
 for(let z=ix(w.z0);z<=ix(w.z1);z++)for(let x=ix(w.x0);x<=ix(w.x1);x++)cols[z*N+x].push(w);
}
export function trace(a,b,r=0){
 let best=Infinity;
 const x0=ix(Math.min(a.x,b.x)-r),x1=ix(Math.max(a.x,b.x)+r);
 const z0=ix(Math.min(a.z,b.z)-r),z1=ix(Math.max(a.z,b.z)+r);
 const dx=b.x-a.x,dz=b.z-a.z;
 for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)for(const w of cols[z*N+x]){
  let l=0,h=1;
  if(Math.abs(dx)<1e-8){if(a.x<w.x0-r||a.x>w.x1+r)continue}
  else{
   const f=(w.x0-r-a.x)/dx,g=(w.x1+r-a.x)/dx;
   l=Math.max(l,Math.min(f,g));h=Math.min(h,Math.max(f,g));if(l>h)continue;
  }
  if(Math.abs(dz)<1e-8){if(a.z<w.z0-r||a.z>w.z1+r)continue}
  else{
   const f=(w.z0-r-a.z)/dz,g=(w.z1+r-a.z)/dz;
   l=Math.max(l,Math.min(f,g));h=Math.min(h,Math.max(f,g));if(l>h)continue;
  }
  best=Math.min(l,best);
 }
 return best;
}
export function limit(a,b,r=.56,blink=false){
 const c=at(clamp(b.x,r-edge,edge-r),clamp(b.z,r-edge,edge-r));
 if(blink)return safe(c,r-1e-5)&&trace(c,c,r)===Infinity?c:null;
 const f=clamp(trace(a,c,r)-.00011,0,1);
 return f===1?c:at(a.x+(c.x-a.x)*f,a.z+(c.z-a.z)*f);
}
// Navigation nodes are visible corners; lazy linking keeps the first frame cheap.
const corners=[];
for(const w of walls)for(const x of [w.x0-.68,w.x1+.68])for(const z of [w.z0-.68,w.z1+.68])
 if(safe({x,z},.60))corners.push({x,z});
const clear=(a,b)=>trace(a,b,.56)===Infinity;
const connected=v=>v.links??=(corners.filter(u=>v!==u&&dist(v,u)<28&&clear(v,u)));
export function route(a,goal,allowed=null){
 const b=open(goal);
 if(clear(a,b)&&(!allowed||allowed(a,b)))return [b];
 const origin=pos(a),front=[origin],prev=new Map(),length=new Map([[origin,0]]);
 let best=origin;
 while(front.length){
  let at=0,f=1e9;
  for(let i=0;i<front.length;i++){
   const u=front[i],g=length.get(u)+dist(u,b);
   if(g<f){at=i;f=g}
  }
  const v=front.splice(at,1)[0];
  if(clear(v,b)&&(!allowed||allowed(v,b))){best=b;prev.set(b,v);break}
  if(dist(v,b)<dist(best,b))best=v;
  for(const n of connected(v)){
   const value=length.get(v)+dist(v,n);
   if(value>=(length.get(n)??Infinity)||allowed&&!allowed(v,n))continue;
   prev.set(n,v);length.set(n,value);
   if(!front.includes(n))front.push(n);
  }
 }
 const result=[];
 for(let q=best;q&&q!==origin;q=prev.get(q))result.unshift(pos(q));
 return result;
}
