// Distinct paving under each jungle circuit. Rasterise navigable branches once.
// An entry spans several tiles; it is not an aiming line or a path overlay.
import {sites,ramps,open,rotate} from './plan.js';
import {route} from './navigation.js';
import {onSegment,dist} from '../lineup/practice.js';

const {floor,ceil,max,min,abs}=Math;
const field=new Uint8Array(132*132);
function paint(a,b,r,tint){
 const l=max(-66,floor(min(a.x,b.x)-r)),R=min(66,ceil(max(a.x,b.x)+r));
 const t=max(-66,floor(min(a.z,b.z)-r)),B=min(66,ceil(max(a.z,b.z)+r));
 for(let z=t;z<B;z++)for(let x=l;x<R;x++){
  const p={x:x+.5,z:z+.5};
  const n=onSegment(a,b,p);
  if(n>r)continue;
  field[(z+66)*132+x+66]=tint;
 }
}
export const walks=[];
const point=k=>typeof k==='string'?sites.find(v=>v.code===k&&v.owner==='ally'):open({x:k[0],z:k[1]});
for(const [zone,branches]of [
 [1,[
  [[-57,21],[-51.4,13],[-51,-3],[-51.6,-17.7],'spool','vault',[-53,-44.5]],
  [[-34.7,33],[-31.6,21.8],[-35,10.6],[-28.9,7.5],'frost','file',[-13.8,-2.1],[-9.8,4]],
  ['frost',[-32,-17.8],[-32,-21.3],'spool',[-53.5,-22]],
  ['file',[-22.5,-15],[-23,-24.3],[-30,-31],'vault'],
  [[-40.4,-17.7],[-41,0],[-42.5,10],[-51,13]]
 ]],
 [2,[
  [[-21,57],[-13,51.4],[3,51],[17.7,51.6],'breeze','parcel',[44.5,53]],
  [[-33,35],[-21.8,31.6],[-10.6,35],[-7.5,28.9],'ember','mail',[2.1,13.8],[-4,9.8]],
  ['ember',[17.8,32],[23,32],'breeze',[22,53.5]],
  ['mail',[15,22.5],[24.3,23],[31,30],'parcel'],
  [[17.7,40.4],[0,41],[-10,42.5],[-13,51]]
 ]]
]){
 for(const branch of branches){
  const nodes=branch.map(point);
  let a=nodes[0];
  for(const b of nodes.slice(1))for(const c of route(a,b)){
   for(const sign of [1,-1]){
    const from=rotate(a,sign),to=rotate(c,sign);
    paint(from,to,1.83,zone);walks.push([from,to,zone]);
   }
   a=c;
  }
 }
}
export function trail(x,z){return field[(floor(z)+66)*132+floor(x)+66]||0}

const icons={
 frost:['0010100','0101010','1011101','0111110','1011101','0101010','0010100'],
 ember:['0001000','0001100','0101110','0111010','1110111','1101011','0111110'],
 ferry:['0011100','0100010','1001001','1001101','1000001','0100010','0011100'],
 coin:['0011100','0111110','1100011','1101011','1100011','0111110','0011100'],
 crab:['1100011','1000001','0101010','0111110','1101011','1111111','0100010'],
 boiler:['0010100','0101000','1111110','1000011','1000011','0111100','1111110'],
 guard:['1001001','1111111','1101011','1101011','0111110','0011100','0001000'],
 ink:['0001000','0011100','0110110','1101011','0110110','0011100','0001000'],
 cargo:['0010100','0111110','1100011','1111111','1101011','1101011','0111110']
};
export function plazas(floor){
 const emblem=(x,z,k,unit,c,y)=>{
  for(const [i,row]of icons[k].entries())for(let j=0;j<row.length;j++)if(row[j]==='1')
   floor(x+(j-3)*unit,z+(i-3)*unit,unit,unit,c,y);
 };
 const oct=(x,z,d,col,y)=>{
  const dx=d/8;
  floor(x,z,d,d-4*dx,col,y);
  for(const s of [-1,1]){
   floor(x,z+s*dx*2.5,d-2*dx,dx,col,y);
   floor(x,z+s*dx*3.5,d-4*dx,dx,col,y);
  }
 };
 for(const a of sites){
  if(a.minor)continue;
  const {x,z,code,grant,kind}=a,boss=a.boss;
  const key=boss?kind:code,side=a.zone==='side',blue=a.zone==='blue';
  const tone=boss?kind==='crab'?0xc36558:0x227b83:side?code==='coin'?0xd08d41:0x886eb7:blue?0x397fa7:0xd6704f;
  const rim=boss||side?0xffd88d:blue?0xafe8f2:0xffcd98;
  const main=grant||boss||side,d=boss?8.9:side?5.84:grant?5.32:3.31;
  const fill=boss?0x418b9a:side?0x729c9f:blue?0x83bbba:0xc4b180;
  oct(x,z,d,main?0x385670:0x567f76,.0082);
  oct(x,z,d-.39,main?rim:fill,.0101);
  oct(x,z,d-.74,main?tone:blue?0xaad0bb:0xd6c899,.012);
  if(!main){
   for(const s of [-1,1])floor(x+s*1.38,z,.38,.6,rim,.0182);
   continue;
  }
  oct(x,z,d-1.37,fill,.0146);
  emblem(x,z,key,boss?.61:side?.44:.369,rim,.0168);
  for(const s of [-1,1])for(const j of [-1,1]){
   const off=d*.323;
   floor(x+s*off,z+j*off,d*.083,d*.085,0xffe7b8,.0177);
   floor(x+s*off,z+j*off,d*.046,d*.048,tone,.0189);
  }
 }
 for(const sign of [1,-1])for(const [cx,cz,l] of ramps){
  const x=cx*sign,z=cz*sign,c=sign>0?0x397da9:0xc3695b;
  const dx=[0,Math.SQRT1_2,1][l]*sign,dz=[-1,-Math.SQRT1_2,0][l]*sign;
  for(let j=0;j<5;j++){
   if(l!==1)floor(x+dx*(2.55+j*.65),z+dz*(2.55+j*.65),l===0?8.2:.615,l===0?.615:8.2,j%2?0xb7c7bf:0xe1e2c6,.0086);
   else for(let i=-5;i<=5;i++)floor(x+sign*(4+j+i)*.58,z-sign*(4+j-i)*.58,1.16,1.16,j%2?0xb7c7bf:0xe1e2c6,.014+j*.001);
  }
  const px=x-5.4*dx,pz=z-5.4*dz;
  oct(px,pz,4.4,0xffedc6,.0098);
  oct(px,pz,4,c,.011);
  emblem(px,pz,[sign===1?'guard':'cargo','ink',sign===1?'cargo':'guard'][l],.41,0xffedc6,.015);
 }
}
