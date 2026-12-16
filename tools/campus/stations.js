// Direction landmarks live entirely on top of existing colliders.
// No invisible collision or new paths are introduced by these props.
import {walls,props} from './plan.js';
import {fixture} from './walls.js';
const white=0xfff6d7,navy=0x1a3657,gold=0xf8bc53,ink=0x313947,clay=0xf17c54;
export function stations(b){
 const tile=(x,z,w,h,c,y=.025)=>b(x,y,z,w,0,h,c);
 for(const p of props){
  const {x,z,kind:k}=p;
  if(k!=='relay'&&k!=='cart')continue;
  const col=k==='relay'?0xe1ad5c:0x709ea0;
  for(let s of [-1,1]){
   tile(x+.84*s,z,.13,1.64,col,.017);
   for(const j of [-1,1])tile(x+.68*s,z+.87*j,.46,.14,col,.018);
  }
 }
 // Two alignment mats on opposite sorting benches.
 for(let sign of [1,-1]){
  const x=-39.44*sign,z=-3*sign;
  tile(x,z,10.49,2.36,0x456885,.007);tile(x,z,10.34,2.14,0x539eac,.01);
  for(let j=0;j<4;j++){
   tile((j*2.45-43.3)*sign,z,2.06,1.97,0x46849a,.011);
   tile((j*2.45-43.3)*sign,z,1.85,1.75,0x639bac,.012);
  }
 }
 for(const o of walls){
  const {x,z,w,h,style}=o;
  const wide=w>=h,l=Math.max(w,h);
  const place=fixture(b,o,true);
  const box=(u,y,v,a,bh,d,...props)=>{
   const scale=style==='ruin'?.75:.68;
   place(u,1.56+(y-1.56)*scale,v*.76,a,bh*scale,d*.76,...props);
  };
  if(style==='ruin'){
   const crab=x+z<0,tone=crab?0xe24647:0x1f9a92;
   // Copper couplings, inspection coins and pressure locks.
   for(const p of [-1,1]){
    const a=p*(l/2-.47);
    box(a,1.65,0,.88,.27,2.31,navy);
    box(a,1.89,0,.69,.28,1.96,tone);
    box(a,2.09,0,.46,.22,1.73,gold);
    for(const t of [-1,1])box(a,2.26,.64*t,.21,.22,.23,white,1);
   }
   const d=.64;
   for(let s of [-1,1]){
    box(0,1.42,s*d,l-.37,.25,.23,clay);
    box(0,1.7,s*d,l-.57,.143,.12,0xffe29d,1);
   }
   if(!wide)continue;
   box(0,2.27,0,2.58,1.27,1.24,navy);
   box(0,2.98,0,2.84,.25,1.49,tone);
   if(crab){
    box(0,3.27,0,1.49,.36,.76,clay);
    for(const s of [-1,1]){
     box(s*.91,3.57,0,.62,.66,.46,tone);
     box(s*1.11,4,0,.19,.39,.43,clay);
     box(s*.69,3.93,0,.16,.31,.42,gold);
     box(s*.32,3.56,0,.22,.29,.36,ink);box(s*.32,3.61,.17,.11,.14,.08,white,1,1);
    }
   }else{
    for(const i of [0,1,2,3]){
     const k=[.74,1.15,1.42,1.66][i];
     box(0,3.25+.22*i,0,k,.22,.93,i===3?white:tone);
    }
    box(.81,3.68,0,.62,.58,.33,white);box(.83,3.68,0,.35,.22,.34,navy,1);
    box(0,4.05,0,1.38,.077,.75,0x824638);
   }
   continue;
  }
  if(l<7.4||style!=='shelf'||Math.abs(x+z)<11)continue;
  const high=x+z<0,skin=high?0xbf4e49:0x009687;
  // Stepped document tabs in the archive and striped mail canopies on the freight floor.
  for(let s of [-1,1]){
   const j=s*(l/2-.47);
   box(j,2.46,0,.2,1.71,.23,navy);
   box(j,3.4,0,.38,.27,.36,gold);
   box(j,3.61,0,.24,.2,.25,white,1,1);
  }
  if(high){
   box(0,2.17,-.44,l-.82,.6,.54,navy);
   for(let j=-3;j<=3;j++){
    const y=2.49+(j%2?.26:.45);
    box(j*.84,y,-.42,.76,.89,.44,j%2?skin:clay);
    box(j*.84,y+.477,-.42,.66,.068,.32,white);
    box(j*.84,y+.08,-.18,.42,.142,.062,white,1);
   }
  }else{
   for(let j=-4;j<=4;j++){
    const step=(l-1)/9,col=j%2?white:skin;
    box(j*step,3.26,-.35,step,.16,.72,col);
    box(j*step,3.06,.32,step,.21,.62,col);
    box(j*step,2.76,.62,step-.02,.41,.156,col);
   }
  }
 }
}
