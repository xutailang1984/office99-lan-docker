// Shared bake for the garden and the Godot packs. Only sealed voxel
// solids are admissible. Emit merged exterior faces, never in-battle CSG.
import assert from 'node:assert/strict';
export const vec=(a=0)=>[a,a,a];
const invert=x=>Math.min(255,Math.max(0,Math.round(255*(x<.00313081?12.92*x:1.055*x**(1/2.4)-.055))));
export const detachable={archer:'Fletch',barista:'SteamPot',broadcaster:'Horn',courier:'Roll',custodian:'Baffle',guardian:'FileR',lecturer:'Lens',mechanic:'Glove',printer:'Press',stapler:'Prop'};

// Keep the hand socket, firing end and face readable even at critical HP.
// The garden stores two main states and two intermediate repair states.
export function courses(slot,hero=false){
 if(hero)return slot==='ArmL'?[.048,.104]:slot==='Lens'?[.022,.054]:[.042,.092];
 return ['tower','core','inhibitor'].includes(slot)?[.049,.118]:[.063,.136];
}

export function scan(b,choose,store,finish=false){
 const g=JSON.parse(b.toString('utf8',20,b.readUInt32LE(12)+20)),offset=b.readUInt32LE(12)+28;
 function arr(id){
  const a=g.accessors[id],v=g.bufferViews[a.bufferView];
  const stride={VEC4:4,VEC3:3,VEC2:2,SCALAR:1}[a.type],P=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array})[a.componentType];
  assert(!v.byteStride&&P&&stride);
  return new P(b.buffer,b.byteOffset+offset+(v.byteOffset||0)+(a.byteOffset||0),stride*a.count);
 }
 for(const {name:k,mesh}of g.nodes){
  const pitch=choose(k);
  if(!pitch)continue;
  const p=g.meshes[mesh].primitives[0],a=p.attributes,positions=arr(a.POSITION),color=arr(a.COLOR_0),idx=arr(p.indices);
  const response=finish?arr(a.TEXCOORD_0):null,shine=[0];
  const quant=Array.from(positions,x=>Math.round(x/pitch));assert(quant.every((v,i)=>Math.abs(v*pitch-positions[i])<1e-4));
  const qs=quant.length/12;assert.equal(idx.length,qs*6);
  const box=g.accessors[a.POSITION],lo=box.min.map(e=>Math.round(e/pitch)-2),size=box.max.map((e,i)=>Math.round(e/pitch)-lo[i]+2);
  const steps=[size[1]*size[2],size[2],1],N=size[0]*steps[0],cells=new Uint16Array(N);
  const signs=new Int16Array(N),skin=new Uint32Array(N),areas=new Uint8Array(N),ink=[0],look=new Map();
  const faces=finish?Array.from({length:6},()=>new Uint16Array(N)):null;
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
   const gloss=finish?Math.round(255*response[pts[0]*2]):0;
   const code=hex*256+gloss;
   if(!look.has(code)){look.set(code,ink.length);ink.push(hex);shine.push(gloss/255)}
   const palette=look.get(code);
   for(let u=aMin[U];u<aMax[U];u++)for(let v=aMin[V];v<aMax[V];v++){
    const t=[...aMin];t[U]=u;t[V]=v;facets++;
    const face=id(t);
    if(axis===2)signs[face]-=sign;
    const pos=face-(sign>0?steps[axis]:0);
    if(faces)faces[axis*2+Number(sign>0)][pos]=palette;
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
  assert(!unstable&&!boundary&&facets===surface,k+' must be watertight');
  store(k,{cells,lo,size,pitch,ink,faces,shine:finish?shine:null},{surface,quads:qs,missing:boundary,openScans:unstable});
 }
}
export const axes=[0,1,2];
const ang=[[0,0],[1,0],[1,1],[0,1]];
export function surface(key,grid,cells,inner,dest,buffers){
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
    table[y*w+x]=grid.cells[i+step[ax]*sign]?inner:(grid.faces?.[ax*2+Number(sign>0)][i]||cells[i]);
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

export function rankedCells({size:[w,h,d],cells}){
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
 return scores;
}
