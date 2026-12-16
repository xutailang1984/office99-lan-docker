// Geometry, simulation and camera-space checks complement the actual walking
// tests. Sampling only the ground risks missing a sign over an open alley.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {at,dist,HZ} from '../lineup/practice.js';
import {walls,grass,isIn,hiding,safe,open} from './plan.js';
import {trace,limit,route} from './navigation.js';
import {Campus} from './battle.js';
import {League} from './match.js';
import {coverBeds,drains,glades,shortcuts,stones,pavingTarget} from './terrain.js';
import {stations} from './stations.js';
import {gardenWalls} from './walls.js';
import {out} from './chrome.mjs';

const {min,max,abs}=Math;
const rng=n=>()=>((n=(1664525*n+1013904223)>>>0)/4294967296);
const inside=(a,b)=>abs(a.x-b.x)+a.w*.5<=b.w*.5+.00001&&abs(a.z-b.z)+a.h*.5<=b.h*.5+.00001;
const overlaps=(a,b)=>abs(a.x-b.x)<(a.w+b.w)*.5-.00001&&abs(a.z-b.z)<(a.h+b.h)*.5-.00001;
const masonry=[],plants=[],floor=[];
const add=to=>(x,y,z,w,height,h,color,r,detail=0)=>{
 assert(w>0&&h>0&&height>=0&&Number.isFinite(x+y+z+w+h+height));
 assert(!r);
 (height?to:floor).push({x,z,w,h,y,height,top:y+height/2,color,detail});
};
gardenWalls(add(masonry),rng(3701714011));
stations(add(masonry));glades(add(plants),rng(1876776530));
assert.equal(walls.length,104);assert.equal(grass.length,68);
const support=masonry.filter(a=>a.y-a.height/2<=0);
assert.equal(support.length,walls.length);
for(const a of masonry)assert(walls.some(b=>inside(a,b)),JSON.stringify(a));
for(const a of support){
 assert.equal(a.detail,0);assert.equal(a.color,0x203653);
 assert(walls.some(w=>inside(a,w)&&inside(w,a)));
}
assert.equal(new Set(support.map(a=>[a.x,a.z].join())).size,walls.length);
let probes=0;
for(const w of walls){
 let count=0;
 for(const side of [1,-1])for(const horizontal of [true,false]){
  const span=horizontal?w.w:w.h,reach=horizontal?w.h:w.w;
  for(let n=0;n<15;n++){
   const t=span*((n+.5)/15-.5);
   const q=d=>horizontal?at(w.x+t,w.z+d*side):at(w.x+d*side,w.z+t);
   const a=q(reach/2+.63),b=q(0);
   if(!safe(a,.56))continue; // Shared corners are checked on the exposed face.
   assert(dist(limit(a,b),q(reach/2+.56))<.002);
   assert(trace(a,b,0)<1);count++;
  }
 }
 assert(count>0);probes+=count;
}
for(const [i,a]of coverBeds.entries()){
 assert(grass.some(g=>inside(a,g)));
 assert(!walls.some(w=>overlaps(a,w)));
 assert(!coverBeds.slice(i+1).some(b=>overlaps(a,b)));
 assert(floor.some(b=>inside(a,b)&&inside(b,a)));
}
for(const a of plants){
 assert(a.top<.9&&coverBeds.some(g=>inside(a,g)));
 assert(!walls.some(g=>overlaps(a,g)));
}
// Compare the whole union, including mirrored fragments and cropped corners.
const lines=axis=>{
 const k=axis==='x'?'w':'h';
 return Array.from(new Set([...walls,...grass,...coverBeds].flatMap(a=>[a[axis]-a[k]/2,a[axis]+a[k]/2]))).sort((a,b)=>a-b);
};
const mid=values=>values.slice(1).map((v,i)=>(v+values[i])/2).filter((v,i)=>v-values[i]>1e-6);
const xs=mid(lines('x')),zs=mid(lines('z'));
for(const x of xs)for(const z of zs){
 const p=at(x,z);
 assert.equal(coverBeds.some(a=>isIn(p,a)),!!hiding(p)&&!walls.some(w=>isIn(p,w)));
}
assert.equal(drains.length,2);assert.equal(shortcuts.length,16);
for(const a of drains){
 assert(!safe(a,.56));assert.equal(trace(a,a,0),Infinity);
 assert(floor.some(b=>inside(a,b)&&inside(b,a)));
}
const visible=[];
for(const {x,z,along,gap,length}of shortcuts){
 const offset=t=>along?at(x+t,z):at(x,z+t);
 const a=offset(-length*.5-1),b=offset(length*.5+1);
 assert.equal(trace(a,b,.56),Infinity);
 assert(floor.some(tile=>isIn({x,z},tile,.02)));
 // The camera projects northwards. Even at the shallower gameplay pitch
 // the whole width of each crossing must have a continuous strip of floor.
 let clear=gap;
 for(const q of masonry){
  if(!along||abs(x-q.x)>=(length+q.w)*.5||q.z<=z)continue;
  clear=min(clear,q.z-q.h*.5-q.top/Math.tan(.918)-(z-gap*.5));
 }
 assert(clear>.60,JSON.stringify({x,z,clear}));
 visible.push({x,z,gap,clear});
}

// A tap near a lip may need lateral clearance. It may never skip to the
// opposite end or override an already valid destination.
const taps={stones:stones.length,samples:0,valid:0,adjusted:0,previousLarge:0,previousMax:0,max:0,viaCorner:0};
for(const tile of stones){
 const {along,length,x,z}=tile.path;
 assert(floor.some(b=>inside(tile,b)&&inside(b,tile)));
 assert(!walls.some(w=>overlaps(tile,w))&&!coverBeds.some(g=>overlaps(tile,g)));
 for(let i=0;i<9;i++)for(let j=0;j<17;j++){
  const p=at(tile.x+tile.w*(i/8-.5)*.999,tile.z+tile.h*(j/16-.5)*.999);
  const b=pavingTarget(p),k=along?'x':'z';
  if(safe(p)){assert.equal(b,p);taps.valid++}else taps.adjusted++;
  assert(safe(b)&&open(b)[k]===p[k]&&isIn(b,tile));
  const error=abs(open(p)[k]-p[k]);
  taps.previousMax=max(taps.previousMax,error);
  if(error>.6)taps.previousLarge++;
  taps.max=max(taps.max,abs(open(b)[k]-p[k]));
  taps.samples++;
  for(const sign of [-1,1]){
   const offset=sign*(length/2+1);
   const source=along?at(x+offset,z):at(x,z+offset);
   // A valid tap on the flared end can be around the opposite corner.
   const path=route(source,b);
   assert.deepEqual(path.at(-1),b);
   if(path.length>1){
    assert(tile.end&&safe(p)&&path.length===2);
    taps.viaCorner++;
   }
   let from=source;
   for(const q of path){assert.equal(trace(from,q,.56),Infinity);from=q}
  }
 }
}
assert(taps.adjusted>0&&taps.valid>0&&taps.max===0);
for(const w of [...walls,...grass,...drains])assert.equal(pavingTarget(w),w);
const plays=[];
for(const Mode of [Campus,League]){
 const s=new Mode('printer',{bots:false,seed:9});
 const cross=(a,b,hide)=>{
  // Exercise the normal movement implementation, including the 5v5 wrapper.
  Object.assign(s.p,a);s.p.exitBoost=false;
  const steps=Math.ceil(dist(a,b)/.16);
  for(let i=0;i<steps;i++){
   s.walk(s.p,at(b.x-a.x,b.z-a.z),dist(a,b)*HZ/steps);
   assert(safe(s.p,.5599));
   if(i===Math.floor(steps/2)&&hide)assert(hiding(s.p));
  }
  assert(dist(s.p,b)<.001);
 };
 let beds=0,count=0;
 for(const g of grass){
  let path;
  for(const along of [true,false])for(const offset of [0,.32,-.32,.18,-.18]){
   const l=(along?g.w:g.h)*.5+.22;
   const q=t=>at(g.x+(along?t:g.w*offset),g.z+(along?g.h*offset:t));
   if(!hiding(q(-l))&&!hiding(q(l))&&safe(q(-l),.56)&&safe(q(l),.56)&&trace(q(-l),q(l),.56)===Infinity)path=[q(-l),q(l)];
  }
  assert(path);cross(...path,true);beds++;
 }
 for(const {x,z,length,along}of shortcuts){
  const to=t=>along?at(x+t,z):at(x,z+t);
  const l=length/2+1;
  cross(to(-l),to(l));cross(to(l),to(-l));count+=2;
 }
 plays.push({mode:s.match?'5v5':'practice',beds,passages:count});
}
const data={probes,taps,walls:support.length,hard:masonry.length,blades:plants.length,beds:coverBeds.length,coverSamples:xs.length*zs.length,drains:drains.length,visible,plays};
console.log(JSON.stringify({...data,visible:visible.length}));
fs.writeFileSync(out+'/passages.json',JSON.stringify(data,null,2)+'\n');
