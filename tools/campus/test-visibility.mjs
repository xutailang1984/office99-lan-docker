// Verify the portable build, without reading implementation details of its
// materials. The reference images use the same camera and human model.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,uri,out,playable} from './chrome.mjs';
import {shortcuts} from './terrain.js';
const file=process.argv[2]||playable,baseline=!!process.argv[2];
const label=(baseline?'previous-':'')+'visibility';
const result={views:[],controls:[],passages:[],clicks:[],external:[]};
const record=()=>fs.writeFileSync(out+'/'+label+'.json',JSON.stringify(result,null,2)+'\n');
function measure({match,tier,kind}){
 const {view:v,sim:s}=office99,p=s.p;
 const fort=s.forts.find(u=>u.side==='ally'&&u.kind===kind&&(kind==='core'||u.l===1&&u.j===2));
 const rig=v.rigs.get(fort.id),hero=v.model.root,canvas=v.canvas;
 const sample=document.createElement('canvas');
 const W=sample.width=148,H=sample.height=162;
 const ctx=sample.getContext('2d',{willReadFrequently:true});
 const pixels=q=>{
  ctx.drawImage(canvas,Math.round(q.x-W/2),Math.round(q.y-H/2),W,H,0,0,W,H);
  return ctx.getImageData(0,0,W,H).data;
 };
 const distance=(a,b,i)=>Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
 const values=[];
 v.resize(1024,640,1);
 for(const dx of [-3.9,-1.1,0,.9,4.1]){
  s.jump({x:fort.x+dx,z:fort.z-.37},false);
  v.draw(s,null,null,true);
  const q=v.point(p,1.32);
  if(!hero.visible||!rig.root.visible)throw Error('Missing test mesh');
  const actual=pixels(q);
  const render=(a,b)=>{
   hero.visible=a;rig.root.visible=b;v.renderer.render(v.scene,v.cam);
   return pixels(q);
  };
  const model=render(true,false),ground=render(false,false),tower=render(false,true);
  hero.visible=rig.root.visible=true;
  let n=0,kept=0,revealed=0,vis=0;
  for(let i=0;i<actual.length;i+=4){
   const d=distance(model,ground,i);
   if(d<65)continue;
   n++;
   if(distance(model,actual,i)<42)kept++;
   if(distance(model,tower,i)<50)continue;
   vis++;
   if(distance(model,actual,i)<distance(tower,actual,i))revealed++;
  }
  values.push({dx,n,vis,kept:kept/n,revealed:revealed/vis});
 }
 return {match,tier,kind,values,gl:v.renderer.getContext().getError()};
}

await local(async(p,ctx)=>{
 ctx.on('request',r=>{if(/^https?:/.test(r.url()))result.external.push(r.url())});
 const load=async query=>{
  await p.goto(uri(file)+'?hero=printer&'+query);await p.waitForFunction(()=>window.office99?.sim.t>2);
  await p.evaluate(()=>office99.freeze());
 };
 const get=()=>p.evaluate(()=>{const s=office99.sim;return [s.p.x,s.p.z,!!s.p.hidden,s.t]});
 const step=n=>p.evaluate(n=>office99.step(n),n);
 const place=async(x,z)=>p.evaluate(([x,z])=>{
  const s=office99.sim;s.jump({x,z},false);s.p.exitBoost=false;office99.step(0);
 },[x,z]);
 const go=async(code,n)=>{await p.keyboard.down(code);try{await step(n)}finally{await p.keyboard.up(code)}return get()};
 for(const match of [false,true]){
  await p.setViewportSize({width:1024,height:640});await load(match?'mode=match':'zone=0');
  for(const tier of [0,1,2]){
   await p.evaluate(async t=>{const {sim:s,view:v}=office99;await v.prepare(s,t)},tier);
   for(const kind of ['tower','core']){
    const info=await p.evaluate(measure,{match,tier,kind});
    result.views.push(info);record();
    console.log(match,tier,kind,info.values.map(r=>r.kept.toFixed(2)).join(','));
   }
  }
  await load(match?'mode=match':'zone=0');
  // Aim at a visible stone near the north edge, then the opposite end.
  for(const [x,z] of [[-38.35,-16.43],[-34.8,-15.85]]){
   await place(-41,-15.85);
   const q=await p.evaluate(([x,z])=>office99.view.point({x,z}),[x,z]);
   await p.mouse.click(q.x,q.y);
   const {goal,pointer,pixel}=await p.evaluate(()=>{
    const {sim,view}=office99;
    return {goal:sim.paths.at(-1)||sim.goal,pointer:office99.snapshot().pointer,pixel:view.span/view.w};
   });
   await step(50);
   result.clicks.push({match,x,z,goal,pixel,pointer,q,end:await get()});record();
  }
  for(const {x,z,along,gap,length}of shortcuts){
   const l=length/2+.85;
   await place(x-(along?l:0),z-(along?0:l));
   const start=await get(),end=await go(along?'d':'s',Math.ceil(2*l*30/6.2));
   result.passages.push({match,x,z,along,gap,start,end});record();
  }
  for(const [label,x,z,key,steps] of [
   ['wall',-21,-6,'d',28],['river',-19,-15.4,'d',38],
   ['base',-55,57,'a',32],['grass',-19,1,'d',18],['tower',-16.7,12.5,'d',42]
  ]){
   await place(x,z);const start=await get(),end=await go(key,steps);
   const exit=label==='grass'?await go(key,24):null;
   result.controls.push({match,label,start,end,exit});record();
  }
 }
},label);

if(!baseline)for(const {x,goal,end,pixel,pointer,q}of result.clicks){
 // Pointer-lock deltas from Chromium are integer CSS pixels. Verify both
 // the virtual cursor and the world position at native pixel precision.
 if(pointer.locked){
  assert(Math.abs(pointer.x*1024-q.x)<1&&Math.abs(pointer.y*640-q.y)<1);
 }
 assert(goal&&Math.abs(x-goal.x)<(pointer.locked?pixel:.002)&&Math.abs(x-end[0])<.24);
 assert(Math.abs(end[1]+15.85)<.09);
}
for(const q of result.passages){
 const i=q.along?0:1,mid=q.along?q.x:q.z;
 assert(q.start[i]<mid-.65&&q.end[i]>mid+.65&&Math.abs(q.start[1-i]-q.end[1-i])<.01,JSON.stringify(q));
}
for(const {label:k,start:a,end:b,exit:e}of result.controls){
 if(k==='wall')assert(Math.abs(b[0]+19.56)<.01);
 if(k==='river'||k==='tower')assert(b[0]-a[0]>7.5);
 if(k==='base')assert(a[0]-b[0]>6);
 if(k==='grass')assert(!a[2]&&b[2]&&!e[2],JSON.stringify({a,b,e}));
}
for(const q of result.views){
 assert(!q.gl&&q.values.every(r=>r.n>500&&r.vis>100));
 if(!baseline)assert(q.values.every(r=>r.kept>.60&&r.revealed>.74),JSON.stringify(q));
}
assert.deepEqual(result.external,[]);
console.log('PASS',result.views.length,result.controls.length,result.passages.length);
