// Rebuild exposed surfaces off-line. No grid allocations or mesh surgery in the play loop.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync as run} from 'node:child_process';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {scan,courses,detachable,axes,vec,rankedCells,surface} from './voxel-shells.mjs';
import {lattice} from '../lineup/lattice.mjs';
import {base,work as out,out as here} from './chrome.mjs';
const file=process.env.O99_BODIES||'art/campus/hero-inputs.zip';
const unzip=k=>run('unzip',['-p',file,k],{maxBuffer:8e6});
const sha=s=>createHash('sha256').update(s).digest('hex');
const inventory={},assets={},reserved={};
function store(k,n,src,rel={}){
 const {cells,lo,size,pitch,ink}=n;
 const total=cells.reduce((t,e)=>t+!!e,0);
 inventory[k]={source:src,gridMm:Math.round(1000*pitch),size,occupied:total,colors:ink.length-1,...rel};
 assets[k]=n;
}
for(const tier of ['studio','light','workshop']){
 const k='Blender/'+tier+'/studs.json';
 const value=tier==='workshop'?fs.readFileSync(out+'/workshop/studs.json'):unzip(k);
 if(tier!=='workshop')assert.equal(sha(value),unzip('SHA256SUMS').toString().split('\n').find(w=>w.endsWith(k)).split(' ')[0]);
 const plans=JSON.parse(value);
 for(const [name,p]of Object.entries(plans)){
  const [id,part]=name.split('__');
  if(tier!=='workshop'&&detachable[id]!==part&&part!=='ArmL')continue;
  const grid=lattice(p);
  store(tier+'__'+name,{...grid,ink:p.ink.map(([s])=>parseInt(s,16)),shine:p.ink.map(([_,f])=>f)},k);
 }
}
for(const name of ['campus','machines']){
 const b=fs.readFileSync('client/nightshift/assets/'+name+'.glb');
 scan(b,k=>{
  if(/^league__(runner|glider|carrier|tower|core)$|^boss_crab__|^boss_coffee_boiler__/.test(k))
   return k.startsWith('boss_crab')?.027:k.startsWith('boss_coffee')?.036:.073;
 },(k,grid,meta)=>store(k,grid,'client/nightshift/assets/'+name+'.glb',meta));
}
const pack={parts:[],data:null,cuts:{},restore:{},detachable};
const bytes=[];
const dark={cup:0xab4d4b,crate:0x964c32,cart:0x234754,roller:0x4a3739,fan:0x204557,crab:0x8f1833,boiler:0x6d3a2d};
for(const [key,g]of Object.entries(assets)){
 const [k,m,slot]=key.split('__'),actor=k==='light'||k==='studio',shop=k==='workshop';
 const art=k==='boss_crab'?'crab':k==='boss_coffee_boiler'?'boiler':m;
 const machine=art==='crab'||art==='boiler';
 const hand=machine&&['WorkArm','ClawR','PincerR','ValveCover'].includes(m);
 const breakable=!machine||m==='Torso'||hand||m==='AuditStamp';
 const {cells,lo:p,size:[w,h,d],pitch}=g,inner=g.ink.length;
 g.ink.push(dark[art]??(actor?0x3e354a:0x1c2d49));
 const scores=rankedCells(g);
 const results=inventory[key].states=[];
 let last=0;
 const cutMass=shop&&['crate','cup','cart','relay'].includes(art)?[.13,.32]:hand?[.08,.17]:courses(actor?slot:art,actor);
 const copy=cells.slice();
 for(let state=0;state<=(breakable?2:0);state++){
  if(actor&&!state)continue;
  const max=state?Math.floor(scores.length*cutMass[state-1]):0;
  const sample=new Map();
  for(let j=last;j<max;j++){
   const [i,rank,x,y,z]=scores[j];
   copy[i]=0;
   const ix=[x,y,z].map((a,t)=>Math.floor(a/g.size[t]*4)).join(',');
   let b=sample.get(ix);
   if(!b)sample.set(ix,b={pos:vec(0),min:vec(1e9),max:vec(-1e9),inks:{},n:0});
   const color=g.ink[cells[i]];
   b.inks[color]=(b.inks[color]||0)+1;b.n++;
   for(const t of axes){
    const a=[x,y,z][t]+p[t];b.pos[t]+=(a+.5)*pitch;
    b.min[t]=Math.min(b.min[t],a*pitch);b.max[t]=Math.max(b.max[t],(a+1)*pitch);
   }
  }
  const name=key+'@'+state;
  if(actor){
   const sub=cells.slice(),amount=Math.round((last+max)/2);
   for(let j=0;j<amount;j++)sub[scores[j][0]]=0;
   const phase=state+2;
   // Each anchor is the centre of a cell actually present in this course.
   for(const [idx,start,end] of [[state*2-1,last,amount],[state*2,amount,max]]){
    const n=Math.min(end-start,12);
    const rows=[];
    for(let t=0;t<n;t++){
     const [cell,,x,y,z]=scores[start+Math.floor((t+.5)*(end-start)/n)];
     rows.push([...[x,y,z].map((q,j)=>+((p[j]+q+.5)*pitch).toFixed(5)),pitch,pitch,pitch,g.ink[cells[cell]]]);
    }
    pack.restore[key+'@'+idx]=rows;
   }
   results.push({state:phase,removed:amount,remaining:scores.length-amount,triangles:surface(key+'@'+phase,g,sub,inner,pack,bytes)});
  }
  if(max)pack.cuts[name]=[...sample.values()].sort((a,b)=>b.n-a.n).slice(0,10).map(b=>[
   ...b.pos.map(a=>+(a/b.n).toFixed(4)), ...b.min.map((a,i)=>+(b.max[i]-a).toFixed(4)),
   +Object.keys(b.inks).sort((a,c)=>b.inks[c]-b.inks[a])[0]
  ]);
  results.push({state,removed:max,remaining:scores.length-max,triangles:surface(name,g,copy,inner,pack,bytes)});
  last=max;
 }
}
const raw=Buffer.concat(bytes);
pack.data=gzipSync(raw,{level:8}).toString('base64');
fs.writeFileSync(out+'/campus-forms.js','globalThis.O99_FORMS='+JSON.stringify(pack)+';');
fs.writeFileSync(here+'/surfaces.json',JSON.stringify({inventory,meshes:pack.parts.length,bytes:raw.length,hash:sha(raw)},null,2)+'\n');
console.log('Packed',Object.keys(assets).length,pack.parts.length,raw.length,pack.data.length);

// Only background characters in the lowest gameplay tier use these meshes.
// Bin on joint-local integer cell boundaries. Preserve masks' fine face plates,
// shoulders and destructible signature props at the original resolution.
function coarse(plan) {
 const src=lattice(plan),factor=2;
 const lo=src.lo.map(a=>Math.floor((a+2)/factor)-1);
 const size=src.size.map((n,i)=>Math.ceil((src.lo[i]+n-2)/factor)-lo[i]+1);
 const cells=new Uint16Array(size[0]*size[1]*size[2]),freq=new Uint8Array(plan.ink.length);
 const [w,h,d]=size,[,ny,nz]=src.size;
 for(let i=1;i<w-1;i++)for(let j=1;j<h-1;j++)for(let k=1;k<d-1;k++){
  const [x,y,z]=[i,j,k].map((t,a)=>(t+lo[a])*factor-src.lo[a]);
  let filled=0,tone=0;
  freq.fill(0);
  for(let a=x;a<x+factor;a++)for(let b=y;b<y+factor;b++)for(let c=z;c<z+factor;c++){
   const v=src.cells[(a*ny+b)*nz+c];
   if(!v)continue;
   if(++freq[v]>freq[tone])tone=v;
   filled++;
  }
  if(filled>=4)cells[(i*h+j)*d+k]=tone;
 }
 if(!cells.some(v=>v))return null;
 return {lo,size,cells,pitch:src.pitch*factor,ink:plan.ink.map(([s])=>parseInt(s,16)),shine:plan.ink.map(([_,f])=>f)};
}
const thin=JSON.parse(unzip('Blender/light/studs.json'));
const mini={parts:[],data:''},small=[];
for(const [name,plan] of Object.entries(thin)){
 const [id,part]=name.split('__');
 if(detachable[id]===part||part==='ArmL'||part==='Face'||plan.blocks.length<6)continue;
 const g=coarse(plan);
 if(!g)continue;
 surface(name,g,g.cells,0,mini,small);
}
assert(Object.keys(detachable).every(id=>mini.parts.some(([key])=>key===id+'__Torso')));
mini.data=gzipSync(Buffer.concat(small),{level:8}).toString('base64');
fs.writeFileSync(out+'/mini.js','globalThis.O99_MINI='+JSON.stringify(mini)+';');
console.log('Background LOD',mini.parts.length,mini.data.length);
