import {walls} from './plan.js';
import {shortcuts} from './terrain.js';

const {abs,min,max,round,ceil,floor}=Math;
const navy=0x203653,graphite=0x324e68,limestone=0xf2dca7,gold=0xf9b75a,milk=0xfff4d2;
const boughs=[0x12716b,0x167e71,0x188974,0x288d72,0x3c9d76];
const sunlit=[0x55b987,0x78c78c,0x428d77,0x4caa7d];
const flowers=[0xffac66,0xff9565,0xffc890,0xff8a74];

// Only the northern lip can hide a path from the fixed gameplay camera.
// Shorten the foreground course at close crossings, including rotated twins.
const profile=new Map(shortcuts.filter(p=>p.along).map(p=>[walls[p.front],p.gap<1.5?.59:.73]));
export function fixture(add,o,upper=false){
 const {x,z,w,h}=o,wide=w>=h;
 const scale=profile.get(o)??1,f=wide?1:0,g=1-f;
 // All elevations stay inside the true support. The small depth bias avoids
 // coplanar faces where two furniture sections share a corner.
 const y0=walls.indexOf(o)*.000083;
 // Pull the entire sign assembly away from the north end of slim cabinets.
 const shorten=upper&&profile.has(o)&&!wide?1-.76/h:1;
 return (u,y,v,a,b,d,c,detail=0,light=0)=>{
  const X=x+f*u+g*v,Z=z+f*v+g*u*shorten,W=f*a+g*d,D=g*a*shorten+f*d;
  const l=max(X-W*.5,x-w*.5),r=min(X+W*.5,x+w*.5);
  const near=z-h*.5,far=z+h*.5;
  const t=max(Z-D*.5,near),bottom=min(Z+D*.5,far);
  if(l>=r||t>=bottom)return;
  add((l+r)*.5,y*scale+y0,(t+bottom)*.5,r-l,b*scale,bottom-t,c,0,detail,light);
 };
}

export function gardenWalls(add,rand,layout=walls){
 const pick=v=>v[floor(rand()*v.length)];
 for(const o of layout){
  const {x,z,w,h,style}=o,wide=w>=h;
  const l=max(w,h),d=min(w,h),garden=style==='cedar',shelf=style==='shelf',ruin=style==='ruin';
  const box=fixture(add,o);
  const depth=garden?1.09:shelf?1.45:ruin?1.43:1.31;
  const face=garden?0x3c6268:shelf?0x3d5575:ruin?0x626474:0x675459;
  const top=garden?0x21535a:shelf?0x587689:ruin?0x526079:0xba7f50;
  // The first course follows the collision rectangle exactly. Recessed
  // fronts and the contrasting coping remain visible with shadows disabled.
  add(x,.189,z,w,.4,h,navy);
  if(style==='gate'||style==='dock'){
   const gate=style==='gate',blue=gate?x<z:o.main==='frost';
   const ink=blue?0x2b6398:0x9c4343,trim=blue?0x47bde0:0xf17b51;
   const roof=gate?1.65:1.19;
   box(0,roof/2+.18,0,l-.09,roof-.29,d-.10,gate?0x415372:0x325568);
   box(0,.48,0,l-.035,.116,d-.03,ink);
   const count=ceil(l/(gate?2.35:1.35)),dx=(l-.14)/count;
   for(let i=0;i<count;i++){
    const u=(i+.5-count/2)*dx,y=(i%2&&(gate||i===1))?.22:0;
    for(const s of [-1,1]){
     box(u,roof*.59+.16,s*(d*.5-.08),dx-.109,roof*.52,.144,gate?0x7c8896:ink);
     box(u,roof*.6+.15,s*(d*.5-.047),dx*.65,.14,.086,trim);
    }
    box(u,roof+.047,0,dx-.018,.21,d-.013,0xe7c98a);
    box(u,roof+.215+y*.5,0,dx-.077,.19+y,d-.22,ink);
    box(u,roof+.354+y,0,dx-.21,.125,d-.37,gate?0xb7bec1:trim);
    if(gate){
     box(u,roof+.447+y,0,dx-.34,.092,d-.64,0x50637e);
     box(u,roof+.525+y,0,dx-.56,.088,.47,trim);
    }else if(i%2===0){
     box(u,roof+.46+y,0,.49,.13,.53,0xfff0b3);
     box(u,roof+.594+y,0,.28,.19,.31,blue?0xb7fffc:0xffbb60,1,1);
    }
   }
   continue;
  }
  box(0,.424,0,l-.04,.102,d-.04,0x52718a);
  box(0,(depth+.34)/2,0,l-.18,depth-.33,d-.18,face);
  const cap=(y,a,k,c)=>box(0,y,0,l-a,k,d-a,c);
  cap(depth-.036,.061,.14,navy);
  cap(depth+.062,.174,.103,limestone);
  cap(depth+.123,.377,.067,top);
  const count=max(1,round((l-.81)/1.7)),step=(l-.88)/count;
  for(const s of [-1,1]){
   const u=s*(l/2-.249);
   box(u,depth*.5+.136,0,.386,depth-.26,d-.094,graphite);
   box(u,depth+.14,0,.404,.104,d-.31,graphite);
   for(const sign of [-1,1])box(u,depth+.204,sign*(d*.5-.372),.178,.049,.208,gold,1);
  }
  if(garden){
   box(0,depth+.182,0,l-.78,.136,d-.51,0x194f53);
   const n=ceil((l-.96)/.929),m=ceil((d-.67)/.93),dx=(l-1.04)/n,dz=(d-.76)/m;
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=(i+.5-n/2)*dx,v=(j+.5-m/2)*dz;
    const height=.28+.265*rand()+.145*(abs(j+.5-m/2)<.6);
    const y=depth+.22+height;
    box(u,y-height*.5,v,dx*.998,height,dz*.998,pick(boughs));
    const sun=.116+rand()*.19;
    box(u+(rand()-.5)*dx*.33,y+sun*.44,v+dz*(rand()-.5)*.25,dx*(.45+.33*rand()),sun,dz*.69,pick(sunlit),1);
    if(rand()<.24){
     const stem=y+sun+.063;
     box(u+.104,stem,v,.274,.17,.267,pick(flowers));
     box(u-.05,stem-.041,v+.11,.188,.142,.194,milk,1);
    }
   }
   if(l>5.9)for(const side of [-1,1]){
    const u=side*(l/2-1.29),y=depth+.795+rand()*.19;
    box(u,y,0,.34,.62,.331,0x26625a);
    box(u,y+.312,-.01,1.29,.384,min(1.27,d-.82),0x156b64);
    box(u+.03,y+.592,.01,.94,.326,.91,0x289779);
    box(u-.105,y+.831,-.04,.62,.19,.55,0x63b583,1);
    box(u+.49,y+.575,.31,.35,.23,.36,0x40ab77,1);
    box(u-.425,y+.55,-.31,.37,.275,.32,0x27926d,1);
    box(u-.294,y+.888,.15,.17,.156,.19,0x87be81,1);
   }
  }else if(ruin){
   for(let i=0;i<count;i++){
    const q=(i+.5-count/2)*step;
    box(q,.897,d/2-.094,step-.112,.68,.096,0xaf714f);
    for(let n=-1;n<=1;n++)box(q+.22*n,.898,d/2-.037,.085,.37,.048,0x573f4c,1);
    if(i%2===0){
     box(q,depth+.368,0,step*.61,.615,d*.49,0x356674);
     box(q,depth+.695,0,step*.66,.14,d*.54,0xf4b359);
     box(q,depth+.889,0,.36,.277,.36,milk,0,1);
    }
   }
  }else{
   for(let i=0;i<count;i++){
    const u=(i+.5-count/2)*step;
    const drawer=shelf?pick([0x416383,0x466a82,0x457088,0x407788]):pick([0x91604d,0xa16b4c,0xa67557]);
    for(const sign of [-1,1]){
     box(u,.891,sign*(d/2-.102),step-.087,shelf?.806:.674,.109,drawer);
     box(u,.91,sign*(d/2-.031),step*.34,.118,.044,navy);
     box(u,.923,sign*(d/2-.009),.34,.056,.014,gold,1);
     if(shelf)box(u,1.135,sign*(d/2-.042),.537,.134,.022,milk,1);
    }
    if(shelf){
     box(u,depth+.176,0,step-.063,.063,d-.53,0x51728b,1);
     if(rand()<.72){
      const v=d*.132;
      box(u,depth+.271,v,.74,.16,.71,0x1d3850,1);
      box(u+.02,depth+.384,v,.77,.101,.67,milk,1);
      box(u+.03,depth+.455,v+.04,.49,.047,.123,0x95b4ad,1);
     }
    }else if(i===0||i===count-1){
     box(u,depth+.316,0,.69,.38,.675,0xffcb86);
     box(u,depth+.622,.04,.48,.28,.44,0x148576);
     for(const sign of [-1,1]){
      box(u+.235*sign,depth+.72+.142*sign,.04,.34,.245,.413,sign===1?0x339976:0x69be87);
     }
     box(u,depth+1.012,0,.315,.38,.324,0x55b388,1);
    }else if(i%2){
     box(u,depth+.21,-.12,.78,.114,.42,navy);
     box(u,depth+.453,-.12,.175,.44,.17,navy);
     box(u,depth+.928,-.17,1.31,.761,.19,navy);
     box(u,depth+.938,-.065,1.105,.59,.044,0x24747c);
     for(let j=-1;j<=1;j++)box(u+.246*j,depth+.872+.053*j,-.028,.143,.248+.12*j,.041,j===1?gold:0x77d5c0,1,1);
     box(u,depth+.243,.41,1.09,.094,.313,graphite);
     box(u,depth+.304,.41,.88,.036,.19,0x96b7b6,1);
    }else{
     box(u,depth+.22,0,.818,.115,.91,milk);
     box(u,depth+.29,.12,.427,.037,.128,0x93a49c,1);
    }
   }
  }
 }
}
