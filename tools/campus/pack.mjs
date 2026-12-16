// Rebuild exposed surfaces off-line. No grid allocations or mesh surgery in the play loop.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync as run} from 'node:child_process';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {lattice} from '../lineup/lattice.mjs';
import {base,work as out,out as here} from './chrome.mjs';
const file=process.env.O99_BODIES||'art/campus/hero-inputs.zip';
const unzip=k=>run('unzip',['-p',file,k],{maxBuffer:8e6});
const sha=s=>createHash('sha256').update(s).digest('hex');
const inventory={},assets={},reserved={};
const vec=(a=0)=>[a,a,a];
const invert=x=>Math.min(255,Math.max(0,Math.round(255*(x<.00313081?12.92*x:1.055*x**(1/2.4)-.055))));
function store(k,n,src,rel={}){
 const {cells,lo,size,pitch,ink}=n;
 const total=cells.reduce((t,e)=>t+!!e,0);
 inventory[k]={source:src,gridMm:Math.round(1000*pitch),size,occupied:total,colors:ink.length-1,...rel};
 assets[k]=n;
}
const detachable={archer:'Fletch',barista:'SteamPot',broadcaster:'Horn',courier:'Roll',custodian:'Baffle',guardian:'FileR',lecturer:'Lens',mechanic:'Glove',printer:'Press',stapler:'Prop'};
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
 const g=JSON.parse(b.toString('utf8',20,b.readUInt32LE(12)+20)),offset=b.readUInt32LE(12)+28;
 function arr(id){
  const a=g.accessors[id],v=g.bufferViews[a.bufferView];
  const stride={VEC4:4,VEC3:3,VEC2:2,SCALAR:1}[a.type],P=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array})[a.componentType];
  assert(!v.byteStride&&P&&stride);
  return new P(b.buffer,b.byteOffset+offset+(v.byteOffset||0)+(a.byteOffset||0),stride*a.count);
 }
 for(const {name:k,mesh}of g.nodes){
  if(!/^league__(runner|glider|carrier|tower|core)$|^boss_crab__|^boss_coffee_boiler__/.test(k))continue;
  const pitch=k.startsWith('boss_crab')?.027:k.startsWith('boss_coffee')?.036:k.startsWith('boulevard')?.142:k.endsWith('Turf')?.088:.073;
  const p=g.meshes[mesh].primitives[0],a=p.attributes,positions=arr(a.POSITION),color=arr(a.COLOR_0),idx=arr(p.indices);
  const quant=Array.from(positions,x=>Math.round(x/pitch));assert(quant.every((v,i)=>Math.abs(v*pitch-positions[i])<1e-4));
  const qs=quant.length/12;assert.equal(idx.length,qs*6);
  const box=g.accessors[a.POSITION],lo=box.min.map(e=>Math.round(e/pitch)-2),size=box.max.map((e,i)=>Math.round(e/pitch)-lo[i]+2);
  const steps=[size[1]*size[2],size[2],1],N=size[0]*steps[0],cells=new Uint16Array(N);
  const signs=new Int16Array(N),skin=new Uint32Array(N),areas=new Uint8Array(N),ink=[0],look=new Map();
  let facets=0,unstable=0;
  const id=v=>v[0]*steps[0]+v[1]*steps[1]+v[2];
  for(let i=0;i<qs;i++){
   const pts=[...new Set(Array.from(idx.subarray(i*6,i*6+6)))];
   assert.equal(pts.length,4);
   const xyz=pts.map(w=>vec().map((_,j)=>quant[w*3+j]-lo[j]));
   const aMin=vec().map((_,j)=>Math.min(...xyz.map(v=>v[j]))),aMax=vec().map((_,j)=>Math.max(...xyz.map(v=>v[j])));
   const axis=aMin.findIndex((u,j)=>u===aMax[j]);assert(axis>=0);
   const U=(axis+1)%3,V=(axis+2)%3;
   const d1=xyz[1].map((v,j)=>v-xyz[0][j]),d2=xyz[2].map((v,j)=>v-xyz[0][j]);
   const sign=Math.sign(d1[U]*d2[V]-d1[V]*d2[U]);assert(sign);
   const rgb=vec().map((_,j)=>invert(pts.reduce((v,h)=>v+color[h*4+j],0)/4/65535));
   const hex=rgb[0]*65536+rgb[1]*256+rgb[2];
   if(!look.has(hex)){look.set(hex,ink.length);ink.push(hex)}
   const palette=look.get(hex);
   for(let u=aMin[U];u<aMax[U];u++)for(let v=aMin[V];v<aMax[V];v++){
    const t=[...aMin];t[U]=u;t[V]=v;facets++;
    const face=id(t);
    if(axis===2)signs[face]-=sign;
    const pos=face-(sign>0?steps[axis]:0);
    const weight=axis===1&&sign===1?4:axis===2?3:axis===0?2:1;
    if(weight>=areas[pos]){areas[pos]=weight;skin[pos]=palette}
   }
  }
  for(let x=0;x<size[0];x++)for(let y=0;y<size[1];y++){
   const start=id([x,y,0]);let depth=0;
   for(let z=0;z<size[2];z++){
    const j=start+z;depth+=signs[j];
    if(depth>0)cells[j]=skin[j]||1;
   }
   if(depth!==0)unstable++;
  }
  const boundary=skin.reduce((a,t,j)=>a+!!(t&&!cells[j]),0);
  let surface=0;
  for(let j=0;j<cells.length;j++)if(cells[j]){
   for(const s of steps)surface+=!cells[j+s]+!cells[j-s];
  }
  console.log(k,qs,facets,surface,'missing',boundary,'bad rows',unstable);
  assert(!unstable&&!boundary&&facets===surface);
  store(k,{cells,lo,size,pitch,ink},'client/nightshift/assets/'+name+'.glb',{surface,quads:qs,missing:boundary,openScans:unstable});
 }
}
const pack={parts:[],data:null,cuts:{},restore:{},detachable};
const bytes=[];
const axes=[0,1,2],ang=[[0,0],[1,0],[1,1],[0,1]];
function surface(key,grid,cells,inner,dest=pack,buffers=bytes){
 const {size:n,lo,pitch:p,ink,shine}=grid;
 const step=[n[1]*n[2],n[2],1];
 const data=[];
 let count=0;
 for(let ax=0;ax<3;ax++){
  const a=(ax+1)%3,b=(ax+2)%3,h=n[b],w=n[a];
  const table=new Uint16Array(h*w),origin=[0,0,0],q=[0,0,0];
  for(const sign of [1,-1])for(let level=1;level<n[ax]-1;level++){
   table.fill(0);
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=level*step[ax]+x*step[a]+y*step[b];
    if(!cells[i]||cells[i+step[ax]*sign])continue;
    table[y*w+x]=grid.cells[i+step[ax]*sign]?inner:cells[i];
   }
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    let k=table[y*w+x];
    if(!k)continue;
    let width=1,height=1;
    while(x+width<w&&table[y*w+x+width]===k)width++;
    outer:while(y+height<h){
     for(let f=0;f<width;f++)if(table[(y+height)*w+x+f]!==k)break outer;
     height++;
    }
    for(let r=0;r<height;r++)table.fill(0,(r+y)*w+x,(r+y)*w+x+width);
    const rgb=ink[k],metal=Math.round(255*(shine?.[k]??.2));
    origin[ax]=level+(sign>0?1:0);
    for(let i=0;i<4;i++){
     const [u,v]=ang[sign>0?i:3-i];
     origin[a]=x+u*width;origin[b]=y+v*height;
     for(const j of axes){
      const val=Math.round((origin[j]+lo[j])*p*5e3);
      assert(Math.abs(val)<32767);
      data.push(val&255,val>>8&255);
     }
     for(const j of axes)data.push(j===ax?(sign*127)&255:0);
     data.push(rgb>>16,rgb>>8&255,rgb&255,metal);count++;
    }
   }
  }
 }
 assert(count>0&&count<=65532,key+' '+count);
 buffers.push(Buffer.from(data));dest.parts.push([key,count]);return count/2;
}
const dark={cup:0xab4d4b,crate:0x964c32,cart:0x234754,roller:0x4a3739,fan:0x204557,crab:0x8f1833,boiler:0x6d3a2d};
for(const [key,g]of Object.entries(assets)){
 const [k,m,slot]=key.split('__'),actor=k==='light'||k==='studio',shop=k==='workshop';
 const art=k==='boss_crab'?'crab':k==='boss_coffee_boiler'?'boiler':m;
 const fort=art==='core'||art==='tower',machine=art==='crab'||art==='boiler';
 const hand=machine&&['WorkArm','ClawR','PincerR','ValveCover'].includes(m);
 const breakable=!machine||m==='Torso'||hand||m==='AuditStamp';
 const {cells,lo:p,size:[w,h,d],pitch}=g,inner=g.ink.length;
 g.ink.push(dark[art]??(actor?0x3e354a:0x1c2d49));
 const scores=[];
 for(let i=0;i<cells.length;i++)if(cells[i]){
  const x=Math.floor(i/(h*d)),y=Math.floor(i/d)%h,z=i%d;
  const u=x/w,v=y/h,r=1-z/d;
  // Stagger the exposed cross section in blocks, keeping the feet and action pivot.
  const cut=(.45*Math.floor(u*9)/9+.78*Math.floor(v*9)/9+.36*Math.floor(r*10)/10);
  const noise=(Math.abs(Math.floor(x/4)*11+Math.floor(y/5)*21+Math.floor(z/5)*13)%7)*.012;
  scores.push([i,cut+noise+.028*(u+r+v),x,y,z]);
 }
 scores.sort((a,b)=>b[1]-a[1]);
 const results=inventory[key].states=[];
 let last=0;
 const cutMass=actor?(slot==='ArmL'?[.11,.235]:[.115,.267]):fort?[.126,.32]:shop?[.175,.40]:hand?[.29,.58]:[.16,.34];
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
   results.push({state:phase,removed:amount,remaining:scores.length-amount,triangles:surface(key+'@'+phase,g,sub,inner)});
  }
  if(max)pack.cuts[name]=[...sample.values()].sort((a,b)=>b.n-a.n).slice(0,10).map(b=>[
   ...b.pos.map(a=>+(a/b.n).toFixed(4)), ...b.min.map((a,i)=>+(b.max[i]-a).toFixed(4)),
   +Object.keys(b.inks).sort((a,c)=>b.inks[c]-b.inks[a])[0]
  ]);
  results.push({state,removed:max,remaining:scores.length-max,triangles:surface(name,g,copy,inner)});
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
