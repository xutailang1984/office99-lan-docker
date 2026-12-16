// Positions are in the same X/Z plane as walking and targeting. Visual details
// can be dropped on light hardware, but the footprint must always survive.
import {walls,grass,edge,safe,isIn} from './plan.js';

const {abs,min,max,floor}=Math;
const rect=({x,z,w,h})=>[x-w*.5,z-h*.5,x+w*.5,z+h*.5];
const bounds=walls.map(rect);

export function clearance(x,z){
 let nearest=min(edge-abs(x),edge-abs(z));
 for(const [l,t,r,b] of bounds){
  const u=max(l-x,x-r,0),v=max(t-z,z-b,0);
  if(u<nearest&&v<nearest)nearest=min(nearest,Math.sqrt(u*u+v*v));
 }
 return max(0,nearest);
}

// Subtract a rectangle without changing the hiding or collision rules. A clump
// can occupy multiple pieces, but no two coloured tops share the same pixels.
function subtract([l,t,r,b],[x0,y0,x1,y1]){
 const x=max(l,x0),z=max(t,y0),X=min(r,x1),Z=min(b,y1);
 if(x>=X||z>=Z)return [[l,t,r,b]];
 const out=[];
 if(t<z)out.push([l,t,r,z]);
 if(b>Z)out.push([l,Z,r,b]);
 if(l<x)out.push([l,z,x,Z]);
 if(r>X)out.push([X,z,r,Z]);
 return out;
}
function beds(){
 const used=bounds.slice(),out=[];
 for(const patch of grass){
  const a=rect(patch);
  let parts=[a];
  for(const other of used){
   if(other[2]<=a[0]||other[0]>=a[2]||other[3]<=a[1]||other[1]>=a[3])continue;
   parts=parts.flatMap(p=>subtract(p,other));
  }
  for(const [l,t,r,b] of parts)out.push({x:(l+r)/2,z:(t+b)/2,w:r-l,h:b-t});
  used.push(a);
 }
 return out;
}
export const coverBeds=beds();

// Navigation pads both axes. Keep narrow but playable shortcuts legible,
// even when a foreground shelf projects across the next row of floor tiles.
const margin=.56;
export const drains=[],shortcuts=[];
for(let j=0;j<bounds.length;j++)for(let i=0;i<j;i++){
 const a=bounds[i],b=bounds[j],l=max(a[0],b[0]),r=min(a[2],b[2]),t=max(a[1],b[1]),d=min(a[3],b[3]);
 const u=l-r,v=t-d,gap=max(u,v);
 if(gap<1e-5||gap>2.85||min(u,v)>0)continue;
 const x=(l+r)*.5,z=(t+d)*.5;
 if(gap<2*margin)drains.push({x,z,w:abs(u)||margin,h:abs(v)||margin});
 else shortcuts.push({x,z,gap,along:v>0,length:-min(u,v),front:v>0?(a[1]>b[1]?i:j):null});
}

// Each flagstone has one footprint for both rendering and tap-to-walk.
// The end tiles taper. Keep normal input in the open space outside them.
export const stones=[];
for(const path of shortcuts){
 const {x,z,gap,length,along}=path;
 const n=Math.ceil((length+2.3)/1.03),step=(length+2.3)/n;
 for(let k=0;k<n;k++){
  const u=(k+.5-n/2)*step,end=k===0||k===n-1;
  const width=(gap-.09)*(end?.78:1),len=step-.02;
  stones.push({path,u,step,x:x+(along?u:0),z:z+(along?0:u),w:along?len:width,h:along?width:len,
   end,color:end?0x9dc9a6:k%2?0xc2d5ae:0xb9d1aa});
 }
}

// Constrain only the transverse coordinate. The radial fallback in open()
// can otherwise choose the far end of a narrow lane for a tap on the lip.
// Match safe()'s destination clearance, leaving a small numerical margin.
export function pavingTarget(p){
 const tile=stones.find(t=>isIn(p,t));
 if(!tile||safe(p))return p;
 const {x,z,along,gap}=tile.path,room=gap*.5-.611;
 if(room<0)return p;
 const bound=d=>min(room,max(-room,d));
 const q=along?{x:p.x,z:z+bound(p.z-z)}:{x:x+bound(p.x-x),z:p.z};
 return safe(q)?q:p;
}

// Flush flagstones show the walking surface continuing into and out of the
// opening. They never cover a blade, protrude above a hero's shadow or block
// a skill. The short drainage slots at other corners are dark and recessed.
function underfoot(b){
 for(const {x,z,w,h,color,path,end,u,step}of stones){
  b(x,.0098,z,w,0,h,color);
  if(end)continue;
  const {along}=path;
  b(path.x+(along?u+.11:-w*.34),.0116,path.z+(along?-h*.34:u+.11),along?step*.38:.107,0,along?.107:step*.38,0xd5deb7);
 }
 for(const {x,z,w,h}of drains){
  b(x,.021,z,w,0,h,0x243c53);
  const wide=w>h,count=Math.max(1,Math.round(max(w,h)/.48));
  for(let k=0;k<count;k++){
   const t=(k+.5)/count-.5;
   b(x+(wide?w*t:0),.024,z+(wide?0:h*t),wide?.112:w*.72,0,wide?h*.72:.112,0x759195,0,1);
  }
 }
}

export function glades(b,rand){
 // A ground-level bed and separate tapering blades. Keep gaps even at the
 // dense end of the range. Coarse tier still retains the colour and silhouette.
 underfoot(b);
 const tips=[0xbde26a,0xe2e978,0x9ddb66,0xc8e462];
 for(const {x,z,w,h}of coverBeds){
  b(x,.0135,z,w,0,h,0x66ac60);
  const n=max(1,Math.round(w/.555)),m=max(1,Math.round(h/.555)),dx=w/n,dz=h/m;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const rim=i===0||j===0||i===n-1||j===m-1;
   const side=rand()>.48?1:-1;
   const du=(rand()-.5)*(rim?.26:.63),dv=(rand()-.5)*(rim?.36:.67);
   const u=x+dx*(i+.5-n/2+du),v=z+dz*(j+.5-m/2+dv);
   const a=rand(),base=.23+.34*a+(rim?0:.066);
   const wide=min(.217+.1*rand(),dx*.51),deep=min(.13+.109*rand(),dz*.4);
   b(u,base*.5,v,wide,base,deep,a<.24?0x6bb33f:a<.71?0x93ca4c:0xacd957);
   const rise=.103+rand()*.14;
   b(u+side*wide*.23,base+rise*.46,v+min(.03,dz*.05),wide*.48,rise,deep*.67,tips[floor(rand()*tips.length)],0,1);
   if(a>.58){
    const sprig=base*(.39+.21*rand());
    b(u-side*wide*.48,sprig*.5,v+dz*.128,wide*.39,sprig,deep*.52,0xc0da50,0,1);
   }
  }
 }
}
