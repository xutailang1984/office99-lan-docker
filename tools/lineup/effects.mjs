// Physical actions are drawn here and compiled into the shared Godot batch.
// Each helper uses a right-handed local frame (forward, up, lateral).
import {clamp as k,mix as m,navy,ink,ice,white,pink,mint,gold} from './palette.mjs';
import {dist,at,angle,shift,towards,unit,HZ} from '../../server/moba/combat.mjs';
const {sin,cos,PI,abs}=Math;
const mid=(a,b,t=.5)=>at(m(a.x,b.x,t),m(a.z,b.z,t));
const steel=0x263857,brass=0xf49a3e,volt=0x38fee1,plum=0x7143c3,paper=0xfff0bd;
const lime=0xaff45b,rose=0xff5184,lagoon=0x17b6c3;
const hues=[0x58f6ff,0x96aaff,0xfafaff,0xc8a3ff,0xff86d0];
const plus=[-1,1];
function mount(d,a,f,y=0,s=1){
 const w=angle(f);
 return (x,h,z,l,b,r,color,tilt=0,shine=false,roll=0,alpha=1)=>{
  const q=shift(a,f,s*x,s*z);
  (shine?d.glow:d.box)(q.x,y+s*h,q.z,l*s,b*s,r*s,color,-w-tilt,alpha,roll);
 };
}
function flare(d,a,y,s,c,opacity=.62){d.halo(a.x,y,a.z,s*1.64,s*1.53,c,opacity)}
function floor(d,a,s,c,o){d.floor(a.x,.064,a.z,s,s,c,o)}
function embers(d,a,u,s,c,count=9,h=.58){
 const l=1-u;
 for(let i=0;i<(d.cheap?Math.ceil(count*.55):count);i++){
  const t=i*2.399+(i%3)*.134,r=(.23+(1-l*l)*(.35+.098*(i%6)))*s,q=shift(a,unit(t),r);
  const w=(.065+.029*(i%4))*s*(1-u*u);
  d.glow(q.x,h+.92*s*sin(PI*u)*(.21+.23*(i%5)),q.z,w,w*(.55+i%2),w,i%4?c:white,t,1,5*u+i);
 }
}
function hydraulic(d,a,f,h,s,tilt=0){
 const b=mount(d,a,f,h,s);
 b(0,0,0,1,.63,.72,steel,0,false,tilt);
 b(.18,.05,0,.84,.74,.79,0xe85b35,0,false,tilt);
 b(.62,.02,0,.26,.69,.73,brass,0,false,tilt);
 for(const sign of plus){
  b(-.22,.07,sign*.434,.55,.29,.18,navy,0,false,tilt);
  b(.18,.07,sign*.44,.32,.18,.155,gold,0,true,tilt);
  b(.27,.48,sign*.27,.43,.14,.22,0x864045,0,false,tilt);
 }
}
// The cannon has two independently planted feet, a pivoting receiver,
// an extending pair of feed rails and a hot recoil chamber.
function battery(d,a,f,open,t,ammo){
 const b=mount(d,a,f,0,open),pulse=.5+.5*cos(t*7);
 b(-.06,.16,0,1.72,.32,1.85,steel);
 b(.27,.37,0,1.44,.17,2.15,brass);
 b(.91,.55,0,.59,.69,1.13,0xa34b2a);
 for(const j of plus){
  b(-.24,.31,j*1.06,1.62,.42,.38,0x394b66,j*.16);
  for(const i of plus){
   b(.06+i*.89,.24,1.27*j,.53,.4,.48,ink);
   b(.05+i*.89,.45,1.27*j,.43,.16,.49,gold);
  }
  b(.55,.77,j*.78,.86,1.08,.37,0xd8672b);
  b(.83,1.12,j*.79,1.14,.44,.49,gold);
  b(1.44,1.26,j*.44,1.19,.44,.32,0x4c5768);
  b(1.95,1.28,j*.44,.36,.49,.37,brass);
  b(1.48,1.52,j*.42,.62,.086,.17,paper,0,true);
  b(.74,.63,j*1.02,.37,.25,.18,0xffb446,0,true);
 }
 b(1.47,1.24,0,1.38,.58,.67,navy);
 b(2.14,1.24,0,.41,.78,.89,0xa94d22);
 b(2.36,1.24,0,.15,.56,.66,ink);
 b(2.45,1.24,0,.06,.23+.06*pulse,.38,paper,0,true);
 const slots=ammo||6;
 for(let i=0;i<slots;i++)b(-.95,.56,(i-(slots-1)*.5)*.225,.23,.42,.175,i%2?gold:paper);
 flare(d,shift(a,f,2.23),1.31,1.11,gold,.30+.14*pulse);
}
function sail(d,a,f,u,s=1){
 const b=mount(d,a,f,1.36,s);
 b(0,0,0,1.86,.38,.46,0x167664);
 b(.63,.11,0,1.16,.38,.34,lime);
 b(1.24,.1,0,.52,.23,.26,paper,0,true);
 b(-.23,.25,0,.65,.24,.326,brass);
 for(const j of plus){
  for(let i=0;i<4;i++){
   const flap=.24*cos(5*u+i*.62);
   b(.17-i*.27,.04+flap*(i+.4),j*(.39+.266*i),1.17-i*.124,.16,.319,i===0?gold:i===3?0x158874:lime,j*.26);
   b(-.39-i*.27,.045+flap*(i+.4),j*(.39+.266*i),.34,.17,.32,i===3?lime:white,j*.26,true);
  }
  b(-1.08,.11,j*.39,.78,.158,.328,lime,j*-.52);
 }
 flare(d,a,1.4,2.16,lime,.46);
}
function flake(d,a,f,h,s,c,u){
 const b=mount(d,a,f,h,s);
 b(0,0,0,.78,.74,.79,plum,.72,false,u*4);
 b(.11,.12,.04,.69,.74,.68,c,.72,true,u*4+.43);
 for(const i of plus)b(-.34,.25*i,i*.18,.24,.28,.38,white,.56,true,u*3);
 flare(d,a,h,1.64*s,c,.72);
}
function petal(d,a,f,t,h,s,c){
 const b=mount(d,a,f,h,s);
 for(const j of plus){
  const bend=.43*sin(t*8.2);
  b(.08,.14,j*.26,.61,.36,.39,c,j*.58);
  b(-.16,.24+bend,j*.49,.69,.21,.36,white,j*.76);
  b(-.33,.37+bend*1.6,j*.68,.52,.17,.26,mint,j*.89,true);
  b(-.46,-.03,j*.24,.43,.22,.25,0x9769ed,j*.4);
 }
 b(.13,.045,0,.82,.34,.21,0x532a7d);b(.51,.16,0,.28,.23,.24,gold,0,true);
 flare(d,a,h,.95*s,mint,.48);
}
function porcelain(d,a,f,h,sign,s){
 const b=mount(d,a,f,h,s);
 b(-.23,0,0,1.39,.59,.52,0x822f45);
 b(.07,.03,0,1.21,.65,.64,0xfe846b);
 b(.47,.16,.03,.84,.78,.75,paper);
 b(.73,.32,0,.63,.86,.79,white);
 b(.78,.56,.07*sign,.81,.14,.77,gold);
 for(let i=0;i<3;i++){
  b(.61+i*.25,.14,-sign*.46,.21,.69,.32,0xd3434b);
  b(.59+i*.25,.47,-sign*.53,.207,.17,.37,white);
 }
 b(-.64,.18,sign*.31,.58,.22,.21,brass);
 for(let i=0;i<2;i++)b(.18+i*.36,.02,sign*.35,.21,.27,.12,0x763747);
}
function scrubber(d,a,f,s,h=.28){
 const b=mount(d,a,f,h,s);
 b(0,.24,0,1.64,.58,1.37,0x166170);
 b(.14,.63,0,1.15,.34,1.24,lagoon);
 b(-.29,.99,0,.69,.52,.95,paper);
 b(-.045,.98,0,.33,.39,.91,steel);
 b(-.27,1.32,0,.25,.24,.42,brass,0,true);
 for(const j of plus){
  b(.37,.27,j*.72,.84,.43,.22,ink);
  b(.57,.37,j*.81,.39,.21,.14,gold);
  b(.81,.52,j*.38,.24,.21,.45,white,0,true);
 }
 b(.95,.07,0,.49,.43,1.76,mint);
 for(let i=0;i<5;i++)b(1.13,-.13,(i-2)*.337,.34,.25,.23,i%2?lagoon:ice);
}
// Persistent props follow the authoritative owner or stationary anchor.
// No ring, tether, direction stripe or crossing line is drawn here.
export function cases(d,s,fx,c,frame=null){
 const {marks:g,p}=s,now=s.t/HZ,t=s.t;
 if(!g||!p.hp)return;
 const f=p.d||at(1,0),low=d.cheap;
 const wave=x=>sin(2*PI*x);
 if(g.belt)battery(d,p,f,.71+.29*k((t-g.belt.start)/7),now,g.belt.ammo);
 if(g.traps)for(const x of g.traps){
  if(s.npc&&s.world&&s.world.p.side!==p.side&&dist(s.world.p,x.a)>2.15)continue;
  // A deployed clip sits on a dark foot with splayed brass jaws.
  // Only the pilot light pulses. Its flying shell is a separate motif.
  const b=mount(d,x.a,x.d,.042),pulse=.5+.5*wave(now*4/3);
  floor(d,x.a,1.61,navy,.36);
  b(0,.08,0,1.28,.14,.87,steel);
  b(0,.18,0,.81,.12,.62,brass);
  for(const sign of plus){
   b(0,.16,sign*.53,1.32,.18,.21,navy);
   b(0,.30,sign*.59,1.13,.16,.19,brass);
   for(const i of plus)b(.43*i,.425,sign*.59,.21,.15,.18,gold);
  }
  b(0,.26,0,.51,.11,.42,ink);
  b(0,.351,0,.32,.064,.26,volt,0,true);
  flare(d,x.a,.41,.55+.24*pulse,mint,.18+.28*pulse);
 }
 if(g.fan){
  for(const j of plus){
   const q=shift(p,f,-.46,j*.76);
   fx.clasp(q.x,1.12+.13*wave(now+j),q.z,angle(f)+j*.35,lime,.62);
  }
 }
 if(g.show){
  const dir=g.show.d,w=angle(dir);
  // A broad flecked volume with a frosted white center. Direction changes
  // move the entire light at once instead of painting old steering lines.
  const u=k((t-g.show.start+2)/7)*k((g.show.end-t+3)/8),n=low?10:15;
  for(let i=0;i<n;i++){
   const q=(i+.4)/n,a=shift(p,dir,1.1+q*11.93);
   const size=(.68+.51*q+.11*sin(now*15-i*.84))*u;
   const b=mount(d,a,dir,1.32+.054*sin(i*.8-now*9));
   const pulse=.5+.5*sin(now*16-i*1.3);
   const h=[0x6336d8,0x4a88f0,0x9f65ff,0x4bcaee,0x9964ee][(i*3+1)%5];
   b(0,0,0,(12.2/n)*1.04,size*.99,size*1.69,h,0,true,.04,.41);
   b(0,0,0,(12.1/n)*1.06,size*(.48+.19*pulse),size*(.83+.14*pulse),0xbceeff,0,true,.02*sin(i*8),.68);
   if(!low||i%2===0)flare(d,a,1.31,size*1.82,h,.21);
   if(i%2===0)floor(d,a,size*3.14,h,.16);
   for(const j of plus){
    const off=.62+(.44+.12*j)*sin(i*4.11+j*now*6);
    b(.14*sin(i*2+now*12),off*.6*j,j*(.65+.35*off)*size,.23+.2*off,.24*size,.25*size,j>0?0x9e85ff:0x62d8fc,0,true,now*5+i,.85);
   }
  }
  if(p.perks?.lampHp>0||s.offline){
   for(let i=0;i<5;i++){
    const q=shift(p,unit(now*1.4+i*PI*.4),1.13);
    d.glow(q.x,.9+.35*sin(i*7+now*3),q.z,.29,.67,.41,ice,now+i,.43,i*.53);
   }
  }
 }
 if(g.vortex){
  const q=g.vortex.a;
  for(let i=0;i<(low?8:16);i++){
   const u=(i*.3125+now*1.1)%1,phi=now*4.2+i*2.4,r=1.12+u*1.06,x=shift(q,unit(phi),r);
   d.glow(x.x,.16+u*.91,x.z,.43+.23*u,.27+.32*u,.43,i%2?hues[i%5]:plum,-phi,.83,u*3.1);
  }
  floor(d,q,5.4,0x8b70fb,.48);
 }
 if(g.orbit){
  const u=(t-g.orbit.start)/HZ;
  for(let j=0;j<3;j++){
   const phi=u*3.98+j*2.0944,q=shift(p,unit(phi),2.43+.22*cos(u*6.28));
   fx.cab(q.x,q.z,1.36+.37*wave(u+j*.33),phi+.04,.85,0x327efb,.41+.33*sin(u*5));
   flare(d,q,.76,1.26,ice,.42);
  }
 }
 if(g.seal){
  const q=g.seal.a;
  floor(d,q,6.22,gold,.39+.13*wave(now));
  for(let i=0;i<6;i++){
   const v=shift(q,unit(i*1.05),1.22+(i%2)*.57);
   fx.receipt(v.x,.1+.034*sin(i+now*4),v.z,i*1.034,0x63b5ff,.72);
  }
 }
 if(g.spin){
  const phi=(t-g.spin.start)*PI/15;
  for(const sign of plus){
   const dir=unit(phi+(sign<0?PI:0)),q=shift(p,dir,1.87);
   porcelain(d,q,dir,1.04+.14*wave(now+.18*sign),sign,1.11);
   const trail=shift(p,unit(angle(dir)-.43),2.5);
   fx.cup(trail.x,1.12,trail.z,.72,false,phi);
   flare(d,q,1.13,1.51,0xff9773,.48);
  }
 }
 if(g.dream){
  for(const j of plus){
   const phi=now*3.4+j*PI*.5,q=shift(p,unit(phi),1.22);
   petal(d,q,unit(phi+1.6),now+j,.84+.31*wave(now+j*.35),.59,0xd090ff);
  }
 }
 if(g.fleet||s.charged)for(const j of plus){
  const v=shift(p,f,-.84,j*.76);
  fx.jet(v.x,v.z,now,.37+.13*cos(now*13),-f.x,-f.z);
 }
 if(g.knock||g.redline){
  const q=shift(p,f,.48,.64);
  if(g.redline){
   const hot=mount(d,q,f,1.21,.9+.09*wave(now*2));
   hot(.18,0,0,.42,.61,.57,0xe94d2a,.48,true,.37,.67);
   hot(.27,.18,.07,.33,.28,.46,gold,.39,true,.68,.83);
  }
  flare(d,q,1.24,1.13+.12*wave(now*2),g.redline?brass:gold,.43);
  for(let i=0;i<3;i++){
   const x=shift(q,unit(i*2.1+now*3.8),.28);
   d.glow(x.x,1.34+.088*wave(now+i*.3),x.z,.14,.17,.14,white,i+now);
  }
 }
}

// Compact volumes, never a screen-space streak or a targeting boundary.
// Stagger the debris by travel time so contact reads before the material.
function chips(d,a,f,u,base,hot,size=1,pieces=8,flat=false){
 const count=d.cheap?Math.ceil(pieces*.48):pieces;
 const heading=angle(f);
 for(let i=0;i<count;i++){
  const t=k((u-.065-(i%3)*.046)*1.21);
  if(t<=0||t>=1)continue;
  const dir=unit(heading+(i%2?-1:1)*(.38+(i*1.61)%2.62));
  const flight=1-(1-t)**2;
  const q=shift(a,dir,(.12+flight*(.72+.42*(i%4)))*size);
  const bounce=sin(PI*k(t/.74))+(t>.74?.15*sin(PI*k((t-.74)/.26)):0);
  const y=.15+.52*(1-t)**3+size*(.61+.19*(i%5))*bounce;
  const width=size*(.18+.046*(i%4))*k((1-t)*4);
  const rot=heading+2.51*i+t*(i%2?-3.7:4.3);
  const material=i%3?base:hot;
  d.box(q.x,y,q.z,width*(flat?1.23:1),width*(flat?.24:.84),width*(flat?.81:1),
    material,rot,1,(flat?1.31:.86)*sin(t*6+i*3));
  if(!d.cheap&&i<4)floor(d,q,width*2.2,base,.21*(1-t));
 }
}
function receiptFold(d,a,f,u,height,scale,col){
 const b=mount(d,a,f,height,scale);
 // Two hinged leaves and a stamped corner, opening in opposite directions.
 for(const sign of plus){
  b(0,0,sign*.24,.82,.11,.53,white,sign*.22,false,sign*.76*(1-u));
  b(.11,.085,sign*.23,.39,.076,.21,col,sign*.16,true,sign*.7*(1-u));
 }
 b(-.38,.1,.05,.21,.23,.23,gold,.23);
}
function contact(d,fx,a,f,art,u,heavy){
 const col=({courier:volt,guardian:gold,mechanic:0xff9044,custodian:mint,barista:0xffcb88,
   archer:lime,printer:rose,broadcaster:0xe8b6ff,lecturer:0xb2dfff})[art]||0xffd561;
 const s=heavy?1.24:.89,t=k(u*3.3),e=1-(1-u)**3,sink=1-u*u;
 const q=shift(a,f,-.39+.46*t);
 const b=mount(d,q,f,.96,s);
 // Squash into the target first. Debris then rolls off along the incoming axis.
 b(0,0,0,.51-.28*t,(.45+1.01*t)*(1-t),(.48+.63*t)*(1-t),white,0,true,.36,.86);
 flare(d,q,1.03,1.87*s,col,.64*(1-u)**3);
 switch(art){
  case 'stapler':
   for(const i of plus)b(.16,-.49*e,i*(.17+.33*e),.28*sink,.39*sink,.23*sink,brass,i*u,true,i*1.43*e);
   chips(d,q,f,u,steel,gold,s*.87,heavy?9:5);break;
  case 'archer':
   for(const j of plus){
    const v=shift(q,f,.75*e,j*e);
    fx.clasp(v.x,.87+.58*sin(PI*u),v.z,angle(f)+j*(.69+u),lime,.69*s*sink);
   }
   if(heavy)chips(d,q,f,u,lime,white,s*.72,5);break;
  case 'printer':
   receiptFold(d,q,f,e,.88-.71*e,.9*s*sink,rose);
   chips(d,q,f,u,paper,rose,s*.79,6,true);break;
  case 'lecturer':
   for(const i of plus){
    const v=shift(q,f,e*.51,i*.78*e);
    flake(d,v,f,1.07+i*.43*sin(PI*u),.61*s*sink,i<0?plum:ice,u+i);
   }break;
  case 'courier':{
   const v=shift(q,f,.52*e,.81*e);
   fx.bill(v.x,1.06+.37*sin(PI*u),v.z,angle(f)+1.47*e,u,.72*sink);
   chips(d,q,f,u,volt,white,s,5,true);break;
  }
  case 'guardian':
   receiptFold(d,q,f,u,1.41-1.1*u,.86*s*sink,0x4281de);
   chips(d,q,f,u,0x3d71c4,paper,s,8,true);break;
  case 'mechanic':
   b(.03,.09,0,.44*sink,.46*sink,.61*sink,brass,e,true,e*2);
   chips(d,q,f,u,0x85432b,0xffaf44,s,heavy?12:7);break;
  case 'custodian':
   fx.spill(q.x,q.z,u,1.1*s,mint);
   chips(d,q,f,u,0x4fcbd9,ice,s*.88,6);break;
  case 'barista':
   for(const i of plus){
    const v=shift(q,f,.37*e,i*.67*e);
    d.glow(v.x,1.37+.42*sin(u*PI),v.z,.42*sink,.44*e*sink,.49*sink,paper,i,.47,1.6*u);
   }
   chips(d,q,f,u,paper,0xd7674a,s*.83,6,true);break;
  default:
   fx.riff(q.x,q.z,u,col);
   petal(d,q,f,u,.91+.67*e,.64*s*sink,mint);
 }
}
function prime(d,fx,p,f,id,u){
 const side=shift(p,f,.78,.42);
 const a=angle(f),h=sin(u*PI);
 switch(id){
  case 'stapler':{
   const b=mount(d,side,f,1.37,.96*u);
   b(.63*u,.18,0,.42,.26,.28,brass,0,false,-1.2+1.2*u);
   b(.73*u,.18,0,.29,.21,.32,paper,0,true);
   flare(d,shift(side,f,.68*u),1.53,.91,gold,.59*u*u);break;
  }
  case 'archer':
   for(const j of plus){
    const v=shift(p,f,1.51-.76*u,j*(.71-.53*u));
    fx.clasp(v.x,1.14+.24*u,v.z,a+j*.38,lime,(.34+.25*h)*u);
   }
   break;
  case 'printer':receiptFold(d,shift(p,f,.74-.27*h),f,u,1.37+.65*h,u,rose);break;
  case 'lecturer':flake(d,side,f,1.39+.17*h,.63*u,ice,u);break;
  case 'guardian':{
   const v=shift(p,f,.53,-.85+.38*u);
   fx.receipt(v.x,1.08+.45*h,v.z,a+u,paper,.93*u);break;
  }
  case 'mechanic':hydraulic(d,shift(p,f,-.43+.84*u,.66),f,1.51+.86*h,.65*u,1.43-u);break;
  case 'courier':fx.bill(side.x,1.3-.27*h,side.z,a-.6+1.3*u,u*.64,.83*u);break;
  case 'barista':porcelain(d,side,f,1.17+.32*h,1,.67*u);break;
  case 'custodian':{
   const v=shift(p,f,.75+.28*u,-.84*h);
   fx.spill(v.x,v.z,.68*u,.82*u,ice);break;
  }
  case 'broadcaster':petal(d,side,f,u,.98+.38*h,.57*u,plum);break;
 }
}

// The time axis runs from anticipation through release and landing. All
// airborne props use the same flight time as the collision sweep.
export function showEffect(d,fx,v,t,c,cheap=false){
 const {a,b,type,j=0}=v;
 if(!a||type==='text')return;
 const u=k((t-v.from)/Math.max(.0001,v.to-v.from)),left=1-u,e=1-left**3,h=sin(PI*u);
 const f=v.d||(b?towards(a,b):at(1,0)),r=angle(f),p=b?mid(a,b,u):a;
 const now=t/HZ,{box:B,glow:G}=d;
 const burst=(col=c,s=1,n=10,q=a,y=.6)=>{fx.burst(q.x,y,q.z,u,col,s,n);flare(d,q,y,1.93*s,col,.53*left*left)};
 const dust=(col=c,s=1,n=12,q=a,y=.42)=>embers(d,q,u,s,col,n,y);
 switch(type){
  case 'step':
   if(v.style==='rush')fx.paper(a.x,a.z,u,volt,.69);
   else if(v.style==='hammer')fx.jet(a.x,a.z,u,.87*left,-f.x,-f.z);
   else dust(['hurdle','plunge'].includes(v.style)?mint:paper,.85,8,a,.16);
   break;
  case 'melee':{
   const side=j===2?-1:1,heavy=j===3||v.heavy;
   const impact=shift(a,f,1.14+.62*e);
   switch(v.style){
    case 'custodian':
     fx.wave(impact.x,impact.z,r+.35*side*(u-.3),1.87,now,.84*(1-u*u),c);break;
    case 'guardian':{
     const q=shift(impact,f,-.28*u,side*.27);
     fx.cab(q.x,q.z,(heavy?1.59:1.24)*(1-u*u),r+PI/2,.83,0x3982fc,.45*left);
     fx.paper(impact.x,impact.z,u,c,.48);break;
    }
    case 'mechanic':{
     const q=shift(impact,f,-.21*left,.35*side*cos(u*2.9));
     fx.jet(q.x,q.z,now,(heavy?1.2:.82)*left,-f.x,-f.z);
     burst(gold,heavy?1.34:.91,7,impact);break;
    }
    case 'barista':porcelain(d,impact,f,.84+.36*h,side,.625*(1-u*u));dust(0xff8669,.64,6,impact);break;
    case 'broadcaster':petal(d,impact,f,u,.95+.28*h,.72*(1-u*u),0xcf81ff);burst(mint,.84,5,impact);break;
    default:
     for(const z of (heavy?plus:[side])){
      const q=shift(impact,f,-.48*u,z*(.78-1.52*sin(u*1.66)));
      fx.bill(q.x,.86+.78*left,q.z,r+z*.63,u,.71*(1-u*u));flare(d,q,1.2,.88,c,.58*left);
     }
   }
   break;
  }
  case 'contact':contact(d,fx,a,f,v.style,u,j===3||v.heavy);break;
  case 'strike':case 'foe':case 'bind':{
   if(type==='bind')fx.lock(p.x,1.16+.42*h,p.z);
   else if(v.style==='stapler')fx.bill(p.x,1.27+.18*h,p.z,r,u,1.02);
   else if(v.style==='printer')fx.receipt(p.x,1.23+.21*h,p.z,r+.38*u,rose,.72);
   else if(v.style==='lecturer')flake(d,p,f,1.28,.51,0xafa1ff,u);
   else if(v.style==='archer'){
    const q=shift(p,f,0,h*(j===1?.32:j===2?-.32:0));
    fx.clasp(q.x,1.08+.11*j,q.z,r,lime,.59);
   }else G(p.x,1.25+.12*h,p.z,.32,.263,.33,pink,u*3.81,1,u*2.71);
   flare(d,p,1.21,1.05,type==='foe'?pink:c,.4*h);break;
  }
  case 'unwind':case 'foldout':
   for(const j of plus){
    const q=shift(a,f,-.22-1.13*u,j*(.85+.14*h));
    fx.bill(q.x,1.28+.31*h,q.z,r+j*u*3,u,.79*left);
    fx.jet(q.x,q.z,now,.48*left,-f.x,-f.z);
   }
   break;
  case 'clipMine':
   fx.clasp(p.x,1.04+1.44*h-.83*u,p.z,r+u*PI*1.75,gold,1.13);
   flare(d,p,1.24+1.22*h-.79*u,1.04,brass);break;
  case 'minePop':
   chips(d,a,f,u,brass,ice,1.11,8);
   for(const j of plus){
    const q=shift(a,f,.15,j*(.51*e+.63*h));
    fx.clasp(q.x,.18+1.56*h,q.z,r+j*(PI*u+.24),brass,1.05*left);
   }
   burst(gold,1.41);fx.paper(a.x,a.z,u,brass,.66);break;
  case 'deploy':
   chips(d,a,f,u,steel,gold,1.19,7);
   for(const i of plus)for(const j of plus){
    const q=shift(a,f,i*.94,j*1.18);
    dust(0xffc469,.61,6,q,.13);floor(d,q,1.56,gold,.64*left);
   }break;
  case 'breech':{
   const q=shift(a,f,2.1+.47*e);
   burst(0xffbd58,1.18,9,q,1.32);
   for(const i of plus){
    const vent=shift(a,f,.84-.75*e,i*(.76+e*.54));
    const puff=mount(d,vent,f,.91+u,.35+.58*h);
    puff(.07,0,0,.58,.48,.41,paper,0,true,i*u,.69*left);
    puff(-.37,.22,.04,.59,.37,.52,gold,.33,true,i*u,.47*left);
   }
   const x=shift(a,f,.34,-1.18-.49*u);
   B(x.x,1.24+1.16*h-.86*u,x.z,.27,.46,.24,brass,-r,1,u*8);break;
  }
  case 'shell':{
   const b=mount(d,p,f,1.25+1.62*h);
   b(0,0,0,.99,.62,.64,0xe97427,0,false,.8-u*1.6);
   b(.36,0,0,.49,.57,.59,gold,0,true,.8-u*1.6);
   for(const i of plus)b(-.29,.12,i*.33,.58,.22,.14,paper,0,true);
   flare(d,p,1.24+1.62*h,1.66,gold,.74);break;
  }
  case 'burstBox':
   chips(d,a,f,u,steel,brass,1.58,12);
   floor(d,a,6.6,brass,.62*left);burst(gold,1.85,13);fx.paper(a.x,a.z,u,0xff8852,1.16);
   for(let i=0;i<7;i++){
    const phi=i*2.4,q=shift(a,unit(phi),e*(1.15+i%4*.47));
    B(q.x,.22+1.37*h,q.z,.54*left,.62*left,.47*left,i%2?brass:paper,phi,1,4*u);
   }
   break;
  case 'splitBow':
   for(const j of plus){
    const q=shift(a,f,.58+.76*h,j*(.49+.88*h));
    fx.clasp(q.x,1.26+.31*h,q.z,r+j*.65,lime,.94*(1-u*u));
   }
   dust(lime,1);break;
  case 'skylight':
   floor(d,a,5.88,lime,.23+.27*u);
   for(let i=0;i<(cheap?4:8);i++){
    const q=shift(a,unit(i*2.4),.53+(i%4)*.61),x=k(u*1.38-i%4*.11);
    G(q.x,.25+3.46*(1-x*x),q.z,.31*x,.57*x,.31*x,i%3?lime:gold,i,1,x*.47);
   }
   break;
  case 'rain':{
   const stomp=k(u*3.4);
   const core=mount(d,a,f,.27+.41*(1-stomp),1-u*u);
   core(0,0,0,.81+.76*stomp,.93-.76*stomp,.83+.83*stomp,0x469753,.42);
   core(.04,.23,0,.76+.57*stomp,.77-.62*stomp,.76+.56*stomp,lime,.42,true);
   floor(d,a,5.8,lime,.6*left);burst(lime,1.39);
   for(let i=0;i<(cheap?5:11);i++){
    const phi=i*2.4,q=shift(a,unit(phi),(.56+i%4*.52)*(1+.38*u));
    fx.clasp(q.x,.21+.86*h,q.z,phi,i%2?lime:gold,.5*left);
   }
   break;
  }
  case 'skiff':sail(d,p,f,u,.86);break;
  case 'sail':
   for(const i of plus){
    const q=shift(a,f,-.17-u,i*1.24);
    fx.jet(q.x,q.z,u,.7*left,-f.x,-f.z);
   }
   burst(lime,1.21);break;
  case 'unfurl':
   for(let i=0;i<5;i++){
    const q=shift(a,unit(i*2.4),2.1*e);
    const b=mount(d,q,unit(i*2.4),.58+2.03*h,1-u*u);
    b(0,0,0,.95,.17,.44,0x248353,0,false,-u*3.4);
    b(.28,.17,.1,.74,.15,.36,lime,.46,true,-u*3.4);
   }
   burst(lime,1.82);dust(gold,1.96);break;
  case 'writ':{
   const q=shift(p,f,0,.67*h);
   fx.receipt(q.x,1.08+.43*h,q.z,r+.68*u,pink,1.13);
   G(q.x,1.31+.44*h,q.z,.39,.26,.39,rose,r,1,2.86*u);flare(d,q,1.36,1.4,rose);
   break;
  }
  case 'inkWave':
   for(let i=-2;i<=2;i++){
    const q=shift(p,f,.31-.14*abs(i),i*.61);
    fx.receipt(q.x,.7+.44*sin(u*PI+i*.21),q.z,r+i*.25,i%2?0xfa4278:rose,.81);
    const b=mount(d,q,f,.43+.22*h,.88);
    b(.11,.09,0,.59,.68,.54,i%2?0xbf2853:0xff507b,0,false,u*5);
    b(.28,.21,0,.26,.62,.31,gold,0,true,u*5);
    flare(d,q,.61,1.07,rose,.54);
   }break;
  case 'inkHit':fx.paper(a.x,a.z,u,rose,.71);burst(pink,.83);break;
  case 'wax':fx.lock(a.x,1.4+.49*h,a.z+.43,u);fx.seal(a.x,a.z,.12,u,rose,.82);break;
  case 'stack':
   for(let i=-2;i<=2;i++){
    const q=shift(a,unit(r+i*.85+u*.68),1.27*e);
    fx.receipt(q.x,1.18+.71*h,q.z,r+i*1.12,rose,.91*(1-u*u));
   }
   flare(d,a,1.6,2.2,rose,.38*left);break;
  case 'seal':{
   const q=shift(p,f,.24*h,(j-2)*.84*h);
   fx.press(q.x,q.z,1.08+(1.34-.13*abs(j-2))*h,.29,rose);
   flare(d,q,1.3+1.24*h,1.32,rose,.57);break;
  }
  case 'imprint':{
   const q=shift(a,unit(2.4*j),.72);
   receiptFold(d,q,f,u,.13+.41*left**3,1.06*(1-u**3),rose);
   fx.press(q.x,q.z,.43+1.38*left**6,.41*(1-u**3),rose);fx.paper(q.x,q.z,u,rose,.47);
   floor(d,q,2.24,rose,.51*left);break;
  }
  case 'lens':flake(d,p,f,1.08+.29*h,.87,hues[j],u);break;
  case 'shard':dust(hues[j],.94,8,a,.81);flare(d,a,.87,1.69,hues[j],.51*left);break;
  case 'film':{
   const q=mount(d,p,f,1.19,.88);
   for(let i=0;i<6;i++){
    const phi=i*PI/3+u*8;
    q(.48*cos(phi),.48*sin(phi),0,.38,.34,.73,i%2?plum:hues[i%5],0,i%2===1,phi);
   }
   q(0,0,0,.73,.71,.75,0x403280,.23,false,u*9);
   flare(d,p,1.15,1.6,0xb7a4ff);break;
  }
  case 'develop':burst(0x71e1fc,1.14);dust(plum,1.38);break;
  case 'eddy':
   for(const i of plus){
    const q=shift(a,unit(i*PI*.5+e*2),.82+.94*u);
    flake(d,q,f,.23+u,.56*left,0xc494ff,u);
   }break;
  case 'lampBreak':{
   // The guard is gone. Only a later control effect can still the lamp.
   for(let i=0;i<(cheap?4:7);i++){
    const phi=i*2.4,dir=unit(phi),q=shift(a,dir,1.08+e*(.68+.22*(i%3)));
    const b=mount(d,q,dir,.21+(.8+i%3*.29)*(1-u*u)+.41*h,1-u*u);
    b(0,0,0,.28,.79,.43,ice,0,true,.31+u*3.8,.81);
    b(.16,.13,.1,.18,.41,.31,0x5d77d3,0,false,.65+u*3.6);
   }
   flare(d,a,1.52,2.4,white,.48*left**4);
   floor(d,a,3.4,plum,.38*left);break;
  }
  case 'iris':
   for(let i=0;i<5;i++){
    const q=shift(a,f,1.01+.83*e,(i-2)*.27);
    flake(d,q,f,1.17+.41*cos(i),.71*left,hues[i],u);
   }break;
  case 'radiance':{
   const q=shift(a,f,1.26);flare(d,q,1.44,1.42,white,.73*left);dust(ice,.92,6,q,1.29);break;
  }
  case 'glint':{
   const tone=j%2?0x48dbff:0xb870ff;
   dust(tone,1.17,7,a,1.16);
   flare(d,a,1.3,1.36,tone,.27*left**3);break;
  }
  case 'thrust':{
   const l=(v.n||4.6)*(.49+.41*k(u*5.4)-.48*k((u-.34)/.66)),q=shift(a,f,l,(j%2?-.48:.48)*left);
   const b=mount(d,q,f,.79+.15*(j%3),1-u*u);
   b(-.48,0,0,.96,.32,.36,0x137685,.13);
   const tag=shift(q,f,-.24,(j%2?1:-1)*h*.61);
   receiptFold(d,tag,f,u,.94+.32*h,.67*left,volt);
   b(.16,0,0,.78,.29,.27,volt,.08,true);
   b(.58,0,0,.41,.13,.18,white,0,true);
   flare(d,q,1,1.28,volt,.51*left);break;
  }
  case 'cut':case 'rush':
   for(const i of plus){
    const q=shift(p,f,-.45,i*(.39+.45*h));
    fx.bill(q.x,.68+.37*h,q.z,r+i*.62,u,.87*left);
    flare(d,q,.7,1.18,volt,.57*left);
   }break;
  case 'voltaic':
   chips(d,a,f,u,0x277e95,paper,1.39,9,true);
   floor(d,a,6.85,0x58f2ea,.64*left);
   for(let i=0;i<(cheap?5:9);i++){
    const phi=i*2.4,q=shift(a,unit(phi),(.84+i%4*.61)*e),up=sin(PI*k(u*1.2+i%3*.047)),b=mount(d,q,unit(phi),0,up);
    b(0,.44,0,.51,.91,.41,0x178992,0,false,-.45);
    b(.24,1.06,0,.36,.61,.38,volt,0,true,-.34);
    b(.46,1.59,0,.21,.33,.22,white,0,true,-.42);
   }
   burst(volt,1.56);dust(white,1.8,14);break;
  case 'shift':
   for(let i=0;i<j;i++){
    const q=shift(a,f,-.47,(i-1)*.47);
    G(q.x,1.74+1.3*e,q.z,.29,.59*left,.26,i===2?gold:volt,r,.97);
   }
   dust(volt,1.23);break;
  case 'ratchet':case 'wrench':{
   const side=type==='ratchet'?1:-1;
   const phi=r+side*(u-.52)*3.6,q=shift(a,unit(phi),1.12+1.58*h);
   hydraulic(d,q,unit(phi),.78+.46*h,.94*(1-u*u),side*(u-.6));
   fx.jet(q.x,q.z,now,.55*left,cos(phi),sin(phi));break;
  }
  case 'stomp':case 'piston':{
   const hard=type==='piston',w=hard?2.38:3.38;
   chips(d,a,f,u,0x74383a,brass,hard?1.43:1.11,hard?11:8);
   floor(d,a,w*2,brass,.43*left);
   for(let i=0;i<(cheap?5:9);i++){
    const phi=i*2.4,dir=unit(phi),q=shift(a,dir,w*(.33+.49*e)*(i%3?.95:.67));
    const z=mount(d,q,dir,.13+h*(.42+i%4*.14),1-u*u);
    z(0,0,0,.75,.63,.78,i%3?navy:0x943931,0,false,-.94*h);
    z(.14,.38,0,.58,.15,.68,brass,0,true,-.91*h);
   }
   if(hard)for(const j of plus)hydraulic(d,shift(a,f,.22,j*1.14),f,.63+2.14*left**5,1.36*left,-1.41);
   dust(0xff7137,2,16);burst(gold,1.3);break;
  }
  case 'steam':
   for(const j of plus){
    const q=shift(a,f,-.42,j*.71);
    fx.jet(q.x,q.z,now,.94*left,-f.x,-f.z);
   }
   break;
  case 'file':
   fx.receipt(a.x,1.54+.86*h,a.z,r+u*1.2,gold,1.45*(1-u*u));dust(ice,.98);break;
  case 'gag':
   fx.lock(a.x,1.46+.18*h,a.z+.39,u);fx.paper(a.x,a.z,u,gold,.65);break;
  case 'unlockCab':
   for(const j of plus){
    const q=shift(a,f,.48,j*(.75+e));
    fx.cab(q.x,q.z,1.63*left,r+j*.81*u,.91,0x327aee,e);
   }break;
  case 'orbit':
   for(const j of plus){
    const q=shift(a,unit(now*3.98+j*1.58),1.81+.78*u);
    fx.bill(q.x,.88+.81*h,q.z,r+u*3.1,u,left*.77);
   }
   break;
  case 'verdict':{
   const x=shift(a,f,.55);
   fx.cab(x.x,x.z,2.42*(1-u*u*u),r,1.52,0x2472ef,e);
   for(const i of plus)for(const j of plus){
    const q=shift(a,f,i*(.74+.89*e),j*(.73+.58*e));
    fx.cab(q.x,q.z,1.61*h,r+.34*i*j,.89,0x5499ff,left);
    flare(d,q,1.12,1.68,gold,.57*left);
   }
   fx.paper(a.x,a.z,u,gold,1.42);floor(d,a,6.3,gold,.45*left);break;
  }
  case 'sealFloor':
   for(const i of plus){
    const q=shift(a,f,.24,i*(1.16+e*.53));receiptFold(d,q,f,u,.17+.49*h,.87*(1-u**4),gold);
   }
   dust(gold,2.13,7);break;
  case 'sweep':{
   const phi=r+PI*2*e,q=shift(a,unit(phi),2.39);
   fx.wave(q.x,q.z,phi,2.41,now,.67*(1-u*u),lagoon);
   const y=shift(a,unit(phi-.37),1.7);flare(d,y,.5,1.33,ice,.62*left);break;
  }
  case 'rev':case 'ignition':
   for(const j of plus){
    const q=shift(a,f,-.62-u,j*(.41+.54*e));
    fx.jet(q.x,q.z,now,.89*left,-f.x,-f.z);
   }
   if(type==='ignition')fx.spill(a.x,a.z,u,2.21);break;
  case 'flotilla':
   for(let i=-2;i<=2;i++){
    const fan=k(5*u-abs(i)*.33);
    if(!fan)continue;
    const q=shift(p,f,.52-.39*abs(i),i*(.97+.65*fan));
    scrubber(d,q,f,.92*fan,.26+.13*abs(sin(i+u*8)));
    const x=shift(q,f,-.89);
    flare(d,x,.47,1.46,mint,.47);
   }
   break;
  case 'landing':case 'wash':
   fx.spill(a.x,a.z,u,type==='landing'?3.08:1.28);burst(mint,1.28);
   if(type==='landing')for(const j of plus){
    const q=shift(a,f,.36,j*e*1.85);
    fx.wave(q.x,q.z,r+j*PI*.48,2.36,now,.91*left,c);
   }
   break;
  case 'broom':case 'buffet':{
   const q=shift(a,f,1.03+e*1.57);
   fx.wave(q.x,q.z,r,3.83,now,(.39+.74*h)*(1-u*u),mint);dust(ice,1.42,15,q);break;
  }
  case 'kettle':case 'tray':
   for(const j of plus){
    const q=shift(a,unit(r+j*(.68+.93*e)),1.18+.44*h);
    porcelain(d,q,f,1.07+.38*h,j,.87*left);flare(d,q,1,1.47,0xff9d83,.52*left);
   }
   break;
  case 'vice':
   for(const j of plus){
    const q=shift(a,f,1.91+.79*h,j*(.37+1.41*left**9+.46*k((u-.45)/.51)));
    porcelain(d,q,unit(r-j*.81*e),1.16-.33*u,j,1.09*(1-u**3));
   }
   burst(0xff866f,1.14,10,shift(a,f,2.67),1.14);break;
  case 'cupSlam':
   chips(d,a,f,u,paper,0xe27254,1.21,9,true);
   for(const j of plus){
    const q=shift(a,f,.11,j*.87);
    porcelain(d,q,f,.49+1.76*left**5,j,1.12*(1-u*u));
   }
   fx.spill(a.x,a.z,u,2.63,0xffb378);burst(gold,1.33);break;
  case 'rotate':{
   const phi=u*PI*1.16+j*PI;
   for(const i of plus){
    const q=shift(a,unit(phi+i*PI*.5),1.8+e*1.36);
    fx.cup(q.x,.64+h,q.z,.69*left,false,2*phi);
    flare(d,q,.78,.88,0xff967a,.46*left);
   }
   break;
  }
  case 'jam':
   for(const j of plus){
    const q=shift(a,unit(j*1.46),1.21);
    fx.lock(q.x,1.8+.64*h,q.z,.2*u);flare(d,q,1.83,1.67,brass,.51*left);
   }
   break;
  case 'quiet':case 'dome':
   if(type==='dome'){
    const gain=k(6*u)*k(5*left);
    for(const j of plus){
     const q=shift(a,f,-.07,j*(.84+.32*gain));
     petal(d,q,f,u+j,1.61+.13*sin(7*u),.79*gain,j<0?ice:mint);
     flare(d,q,1.17,.99,mint,.41*gain);
    }
   }
   for(let i=0;i<5;i++){
    const phi=2.4*i+u*PI,q=shift(a,unit(phi),1.12+.29*h);
    const b=mount(d,q,unit(phi),1.14+.46*sin(phi*2),1-u**3);
    b(0,0,0,.18,.97,.64,i%2?mint:ice,0,true,u,.58);
    b(.05,.59,0,.15,.27,.4,white,0,true,u,.64);
   }
   flare(d,a,1.23,1.95,mint,.32*left);break;
  case 'petal':petal(d,p,f,u,.95+.29*h,.89,0xc483ff);break;
  case 'hush':case 'chime':{
   const ultimate=type==='hush',radius=ultimate?5.27:3.6;
   if(!ultimate&&j)fx.riff(a.x,a.z,u,gold);
   floor(d,a,radius*2,mint,.42*left);
   for(let i=0;i<(cheap?4:ultimate?8:6);i++){
    const phi=i*2.4+u*(ultimate?.78:-1.17),dir=unit(phi);
    const q=shift(a,dir,(.44+.53*e)*radius*(i%2?1:.82));
    if(ultimate)petal(d,q,dir,u+i,.46+1.52*h,.74*(1-u*u),i%2?0xb881fb:ice);
    else{
     const b=mount(d,q,dir,.67+.64*h,.77*left);
     b(0,0,0,.57,.57,.46,mint);b(.07,.39,0,.29,.32,.31,plum);
     b(.27,.61,0,.45,.24,.24,j?gold:white,0,true);
    }
    flare(d,q,.89,1.22,i%2?mint:ice,.51*left);
   }
   break;
  }
  case 'flash':burst(ice,1);burst(c,1,8,b);break;
  case 'heal':fx.drum(a.x,.38,a.z,u);break;
  case 'unlock':fx.lock(a.x,1.33,a.z+.583,u);fx.riff(a.x,a.z,u,mint);break;
  case 'updraft':dust(paper,.91,7,a,.24+h);break;
  case 'shield':burst(ice,1.06);break;
  case 'break':case 'win':dust(gold,1.37,11);break;
  case 'out':dust(0xffa45b,1.68,14);break;
  case 'deny':burst(pink,.51);break;
 }
}
export function windup(d,s,act,fx,c){
 const {d:f,slot,id}=act,p=s.p;
 const u=k((s.t-act.start)/(act.until-act.start||1)),time=s.t/HZ;
 if(slot===4)return;
 const pt=shift(p,f,.88,slot===0?.21:0);
 if(slot===0){
  prime(d,fx,p,f,id,u);
  return;
 }
 if(slot===3){
  if(id==='stapler')for(const j of plus){
   const w=shift(p,f,-.12,j*.96*u);
   d.box(w.x,.51,w.z,.92*u,.38,.38,brass,-angle(f),1,1-u);
  }
  if(id==='archer')sail(d,pt,f,u,.57*u);
  if(id==='lecturer')flake(d,pt,f,1.31,.87*u,ice,u);
  if(id==='printer')for(let j=-2;j<=2;j++){
   const q=shift(p,f,.12,(j*.64)*u);
   fx.receipt(q.x,1.52+.86*u-.17*abs(j),q.z,angle(f)+j*.16,rose,.72*u);
  }
  if(id==='mechanic')hydraulic(d,pt,f,1.57+u*.94,.91*u,1.04);
  if(id==='courier')dustWake(d,p,f,u,volt);
  if(id==='custodian')dustWake(d,p,f,u,mint);
  if(id==='guardian')fx.cab(pt.x,pt.z,1.66*u,angle(f),.87,0x4189fe,.24*u);
  if(id==='barista')for(const j of plus)porcelain(d,shift(p,f,0,j*.83),f,1.18,j,u*.73);
  if(id==='broadcaster')petal(d,pt,f,u,1.28,.92*u,mint);
 }else{
  // Prop-specific preparation. Only the player's held aim gets a floor cue.
  const q=shift(p,f,.5*u);
  switch(id){
   case 'lecturer':
    if(slot===1)for(let i=-2;i<=2;i++)flake(d,shift(p,f,.14,i*u*1.12),f,1.12,.45*u,hues[i+2],u);
    else for(let j=0;j<4;j++){
     const phi=j*PI/2+u*2,v=shift(q,f,.42*cos(phi),.44*sin(phi));
     flake(d,v,f,1.29+.44*cos(phi),.43*u,hues[j],u+j);
    }
    break;
   case 'printer':
    if(slot===1)receiptFold(d,pt,f,u,.96+.72*u,1.23*u,rose);
    else fx.receipt(pt.x,1.32+.68*u,pt.z,angle(f)+.87*u,rose,u);break;
   case 'barista':
    for(const j of plus)porcelain(d,shift(p,f,.67,j*(slot===2?.61+.72*u:.56)),f,slot===2?1.22:.93+u*.49,j,.83*u);
    break;
   case 'archer':
    if(slot===2)fx.clasp(pt.x,1.38+.74*u,pt.z,angle(f),lime,u);
    else for(const j of plus){
     const v=shift(p,f,.79,j*.77*u);fx.clasp(v.x,1.23,v.z,angle(f)+j*u*.64,lime,.81*u);
    }
    break;
   case 'mechanic':
    if(slot===2){
     const foot=shift(p,f,.51,-.32);hydraulic(d,foot,f,.29+.43*sin(PI*u),.64*u,-1.31);
    }else fx.jet(p.x,p.z,time,.75*u,f.x,f.z);
    break;
   case 'broadcaster':
    if(slot===1)petal(d,pt,f,u,1.13,u*.7,mint);
    else fx.drum(pt.x,.42+.74*u,pt.z,1-u*.91,plum);
    break;
   case 'stapler':
    if(slot===1)fx.bill(pt.x,1.4,pt.z,angle(f)+u,u*.6,.88*u);
    else fx.clasp(q.x,1.22+.61*u,q.z,angle(f)-u,gold,.91*u);
    break;
   case 'guardian':
    if(slot===1)fx.receipt(pt.x,1.15+.26*u,pt.z,angle(f),gold,.8*u);
    else for(const j of plus){
     const v=shift(p,f,-.22,j*(.72+.52*u));fx.cab(v.x,v.z,1.11*u,angle(f)+j*.77,u*.69,0x427ffe,u);
    }
    break;
   case 'custodian':
    if(slot===2)dustWake(d,p,f,u,ice);
    else scrubber(d,pt,f,.72*u,.33);break;
   case 'courier':
    if(slot===1)dustWake(d,p,f,u,volt);
    else for(const j of plus){
     const v=shift(p,f,.73,j*(.94-.57*u));receiptFold(d,v,f,u,1.16+.13*j,.63*u,volt);
    }
  }
 }
 flare(d,pt,1.18,1.16+.15*slot,c,.41*u);
}
function dustWake(d,p,f,u,c){
 for(const j of plus)for(let i=0;i<4;i++){
  const q=shift(p,f,-.31-i*.18,j*(.49+.17*sin(i+u*3)));
  d.glow(q.x,.44+.46*u,q.z,.26*u,.34*u,.26*u,i%2?white:c,-angle(f),1,u*4+i);
 }
}
