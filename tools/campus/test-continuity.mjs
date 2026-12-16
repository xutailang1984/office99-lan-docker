// Geometry proof for a square-footprint actor on Office99's axis-aligned terrain.
// Partition the whole map by expanded wall edges. Within each open cell the
// collision set is constant. A positive-length face joins two clear cells.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {walls,grass,edge,safe,bases,props,turrets,sites} from './plan.js';
import {route,trace} from './navigation.js';
import {out} from './chrome.mjs';
const all=[];
for(const r of [.56,.61]){
 const boundaries=(axis,size)=>[...new Set([r-edge,edge-r,...walls.flatMap(p=>[p[axis]-p[size]*.5-r,p[axis]+p[size]*.5+r])].map(v=>+v.toFixed(7)))].filter(v=>Math.abs(v)<edge-r+1e-9).sort((a,b)=>a-b);
 const X=boundaries('x','w'),Z=boundaries('z','h'),nx=X.length-1,nz=Z.length-1,open=new Set(),areas=[],pts=[];
 let area=0,cells=0;
 for(let i=0;i<nz;i++)for(let j=0;j<nx;j++){
  const k=i*nx+j,q={x:(X[j]+X[j+1])/2,z:(Z[i]+Z[i+1])/2};
  if(!safe(q,r))continue;
  open.add(k);pts[k]=q;areas[k]=(X[j+1]-X[j])*(Z[i+1]-Z[i]);area+=areas[k];cells++;
 }
 const islands=[];
 while(open.size){
  const first=open.values().next().value,stack=[first];open.delete(first);
  let n=0,size=0;
  while(stack.length){
   const k=stack.pop();n++;size+=areas[k];
   for(const other of [k+nx,k-nx,k%nx!==0?k-1:-1,k%nx===nx-1?-1:k+1]){
    if(!open.has(other)||trace(pts[k],pts[other],r)!==Infinity)continue;
    open.delete(other);stack.push(other);
   }
  }
  islands.push({first:pts[first],n,size:+size.toFixed(5)});
 }
 let checks=0;const errors=[];
 if(r===.61)for(const [j,q] of [...grass,...turrets,...bases,...sites,...props].entries()){
   if(!safe(q,r))continue;
   for(const origin of bases){
    const steps=route(origin,q);
    const end=steps.at(-1);
    if(!end||Math.hypot(end.x-q.x,end.z-q.z)>.002)errors.push({j,origin,q,end});
    checks++;
   }
 }
 if(r===.61)assert.equal(checks,bases.length*(grass.length+turrets.length+bases.length+sites.length+props.length));
 const result={r,nx,nz,total:nx*nz,cells,area:+area.toFixed(4),islands,checks,errors};
 console.log(JSON.stringify(result).slice(0,750));all.push(result);
}
fs.writeFileSync(out+'/continuity.json',JSON.stringify(all,null,2)+'\n');
assert(all.every(r=>r.islands.length===1&&!r.errors.length));
