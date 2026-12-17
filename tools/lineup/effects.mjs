// Recorded directly into the Godot batch clips and drawn live in the garden.
import {clamp as k,mix as m,navy,ink,ice,white,pink,mint,gold} from './palette.mjs';
import {dist,at,angle,shift,towards,unit,turn,HZ} from '../../server/moba/combat.mjs';
const {sin,cos,PI}=Math;
const frac=(a,b,c)=>k((a-b)/Math.max(.00001,c-b));
const mid=(a,b,t=.5)=>at(m(a.x,b.x,t),m(a.z,b.z,t));
export {cases,showEffect,windup};
// Three free-standing filing stacks per side. They unfold from the middle,
// close over the same 0.25 s as the pull and settle back in reverse order.
function cabinets(d,fx,a,f,c,u,closing){
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const edge=i-1,delay=edge===0?0:edge<0?.09:.18;
  const t=closing?1:k((u-delay)/(1-delay));
  if(t<.025)continue;
  const reach=1-(1-k(t*1.55))**3;
  const push=closing?k(u*3.96):0;
  const fall=closing?k((u-.38-delay)/(.62-delay)):0;
  const snap=1-(1-push)**2;
  const pop=.14*sin(PI*k(t*1.63))+.15*sin(PI*push);
  const rise=reach*(1-fall*fall);
  const height=(edge===0?1.51:edge<0?.95:1.13)*(side>0?.88:1)*(rise+pop);
  const width=(edge===0?1.46:1.19)*Math.sqrt(rise);
  const q=shift(a,f,2.5+edge*(1.68-.22*push),side*(3.56-.46*t**4-2.44*snap+.16*Math.abs(edge)));
  const rot=angle(f)+(side>0?0:PI)+side*edge*(.56-.37*reach-.13*snap);
  fx.cab(q.x,q.z,height,rot,width,c,.36*reach+.58*sin(push*PI));
  d.halo(q.x,height*.5,q.z,1.96*rise,1.48*rise,gold,.17*reach+.37*sin(push*PI));
 }
}
function cases(d,s,fx,c,frame=null){
 const {p,t,marks:g,id}=s,now=t/HZ;
 const {box:B,glow:G,halo:H}=d;
 if(g.copy){
  const {a}=g.copy,u=s.everyone[g.copy.target];
  fx.receipt(a.x,.083,a.z,.12,c,1.18);
  if(u?.hp>0)fx.receipt(u.x-.64,1.056+.087*sin(5*now),u.z+.54,-.16,c,.52);
  H(a.x,.21,a.z,1.65,1.72,c,.39);
 }
 if(g.screen){
  const {a,d:f,start}=g.screen,h=1.03+.59*frac(t,start,start+9);
  fx.scroll(a.x,a.z,-f.z,f.x,8,h,c,.93);
 }
 if(g.desk){
  const {a,start}=g.desk;
  fx.desk(a.x,a.z-1.52,.28+.72*frac(t,start,start+7),now,s.gauge);
  if(s.atDesk())H(p.x+.42,1.23,p.z+.3,1.56,1.53,gold,.27);
 }
 if(g.belt){
  const {d:f}=g.belt,q=shift(p,f,1.13);
  H(q.x,1.05,q.z,1.66,1.58,0xffbc5f,.39+.09*sin(11*now));
 }
 if(g.road){
  const {a,d:f,end}=g.road;
  for(let j=0;j<5;j++){
   const q=shift(a,f,.63+j*.74+sin(77*j)*.33,sin(42*j)*.57);
   fx.receipt(q.x,.046+j*.014,q.z,angle(f)+sin(j)*.57,c,.772,k((end-t)/8));
  }
 }
 if(g.pin){
  const {a,high,hp}=g.pin;
  fx.clasp(a.x,.49,a.z,now*.44,c,hp>1?1.23:.91);
  if(high)H(a.x,.66,a.z,2.29,2.36,0xe5ff99,.6);
 }
 if(g.heel){
  const {a}=g.heel;
  for(let i of [-1,1])B(a.x+i*.158,.101,a.z+.111*i,.186,.085,.351,0x8acd6b,.32);
 }
 if(g.ticket){
  const {a,end,ready}=g.ticket;
  fx.receipt(a.x,.101+.04*sin(4*now),a.z,-.29,t<ready?navy:c,1.1);
  H(a.x,.41,a.z,1.88,1.61,t<ready?ice:mint,.5*k((end-t)/8));
 }
 if(g.corner){
  const a=g.corner.a;
  fx.jet(a.x,a.z,now,.59);
  B(a.x,.24,a.z,.61,.37,.68,0xa44626);
  B(a.x,.514,a.z,.34,.31,.32,gold);
 }
 if(g.link||g.call){
  const u=s.everyone[(g.link||g.call).target],active=u?.enhanced>t;
  if(u?.hp>0){
   fx.riff(u.x,u.z,(now*1.22)%1,active?mint:c);
   if(active)fx.riff(p.x,p.z,(now*1.22+.11)%1,c);
  }
 }
 if(g.guard){
  const f=g.guard.d;
  for(const j of [-1,0,1]){
   const dir=unit(angle(f)+j*.616),x=shift(p,dir,1.47);
   fx.cab(x.x,x.z,1.22,angle(dir)+PI/2,.92,c,.28);
  }
 }
 if(g.board){
  const {a,d:f}=g.board;
  fx.barrier(a.x,a.z,angle(f),5,1);
 }
 if(g.dry)for(const {a,d:f,n,w,end}of g.dry){
  const where=shift(a,f,n*.51);
  d.floor(where.x,.04,where.z,n*1.42,w*1.3,0x77cebd,.168*k((end-t)/9),0,angle(f));
  if(!d.cheap)for(let j=0;j<4;j++){
   const q=shift(a,f,(.15+j*.22)*n,Math.sin(j*4.71)*w*.31);
   const u=(now+j*.348)%1;
   H(q.x,.25+u*.34,q.z,.49,.48,0xb3f8ee,.517*sin(u*PI)*k((end-t)/8));
  }
 }
 for(const u of s.everyone){
  if(u.hp<=0)continue;
  if(u.signed>t)fx.box(u.x-.51,1.53+sin(now*5)*.074,u.z+.48,-.297,.81);
  if(u.expose>t)H(u.x,1.29,u.z+.36,2.61,2.54,0xc4a4ff,.42+.087*cos(now*6));
  if(u.hot>t)fx.cup(u.x-.67,1.83+.067*sin(now*8),u.z+.26,.94);
  if(u.coffeeEnd>t)for(let j=0;j<u.coffee;j++)B(u.x-.33+j*.41,2.38,u.z,.23,.289,.19,0xbd6b41,.41);
  if(u.stun>t&&s.id==='broadcaster'&&u.side==='ally')fx.lock(u.x,1.34,u.z+.65);
 }
}
function showEffect(d,fx,v,t,c,cheap){
 const {a,b,d:f,type}=v;
 if(type==='text')return;
 const u=frac(t,v.from,v.to),left=1-u,crest=sin(u*PI),time=t/HZ,p=b?mid(a,b,u):a;
 const {box:B,glow:G,halo:H,sparks:S}=d;
 const stars=(color=c,scale=.94,count=9)=>S(a.x,.76,a.z,u,color,cheap?Math.min(count,5):count,scale);
 switch(type){
  case 'step':{
   const steel=['slide','recoil'].includes(v.style);
   const speedy=['rush','back','urgent'].includes(v.style);
   const color=steel?0xffab45:speedy?0x78f5e3:v.style==='leap'?0xe5ff62:ice;
   if(steel)fx.jet(a.x,a.z,time,.72*left,f.x,f.z);
   else if(speedy)fx.paper(a.x,a.z,u,color,.58);
   else fx.burst(a.x,.18,a.z,u,color,v.style==='ram'?1.28:.73);
   fx.accent(a.x,a.z,f.x,f.z,.94*left,color,1.93,time);
   break;
  }
  case 'brace':
   for(const i of [-1,1]){
    const q=shift(a,f,1.11,i*.94);
    fx.burst(q.x,.33,q.z,u,0xace1ff,.78,6);
   }break;
  case 'block':
   fx.burst(a.x,.57,a.z,u,0xffc645,1.12);break;
  case 'melee':{
   // A single advancing mass at the weapon, never a line between actors.
   const back=v.j===2?-1:1,heavy=v.j===3;
   const impact=shift(a,f,1.12+.57*(1-left**3));
   if(v.style==='custodian'){
    fx.wave(impact.x,impact.z,angle(f)+.35*back*(u-.3),1.87,time,.84*(1-u*u),c);
   }else if(v.style==='guardian'){
    const q=shift(impact,f,-.28*u,back*.27);
    fx.cab(q.x,q.z,(heavy?1.59:1.24)*(1-u*u),angle(f)+PI/2,.93,c,.45*left);
    fx.paper(impact.x,impact.z,u,c,.5);
   }else if(v.style==='mechanic'){
    const q=shift(impact,f,-.21*left,.35*back*cos(u*2.9));
    fx.jet(q.x,q.z,time,(heavy?1.2:.82)*left,-f.x,-f.z);
    fx.burst(impact.x,.45,impact.z,u,gold,heavy?1.34:.91,7);
   }else{
    for(const j of (heavy?[-1,1]:[back])){
     const q=shift(impact,f,-.48*u,j*(.78-1.52*sin(u*1.66)));
     fx.bill(q.x,.86+.78*left,q.z,angle(f)+j*.63,u,.71*(1-u*u));
     H(q.x,1.2,q.z,1.22,1.15,c,.58*left);
    }
   }
   break;
  }
  case 'contact':{
   const hard=v.j===3||v.heavy;
   const col=({courier:0x7affdf,guardian:0xffd773,mechanic:0xff9044,custodian:0x83ffdd,
    barista:0xffcb88,archer:0xcbff76,printer:0xff6586,broadcaster:0xe8b6ff,lecturer:0xb2dfff})[v.style]||0xffd561;
   const weight=hard?1.19:.81;
   H(a.x,1.02,a.z,2.78*weight,2.62*weight,col,.7*left**3,1);
   if(['stapler','printer','courier'].includes(v.style))fx.paper(a.x,a.z,u,col,weight*.49);
   else if(v.style==='broadcaster')fx.riff(a.x,a.z,u,col);
   else fx.burst(a.x,.76,a.z,u,col,weight,hard?10:6);
   break;
  }
  case 'fletch':case 'arrow':{
   // The tip follows the authoritative sweep. Earlier tips turn into
   // detached leaves, not a chain of full projectiles.
   const lead=type==='arrow'||u<.201,tip=type==='arrow'?p:b;
   if(lead)fx.clasp(tip.x,1.32,tip.z,angle(f),0xc7ff57,1.22);
   if(type==='arrow'||u<.34)H(tip.x,1.32,tip.z,2.71,2.28,0xeaff99,.58);
   if(!lead)B(b.x,.91+.29*crest,b.z,.24*left,.18*left,.32*left,gold,u*4.2,1,u*4);
   break;
  }
  case 'claspHit':
   fx.burst(a.x,1.07,a.z,u,0xcaff79,1.45,14);
   for(const i of [-1,1]){
    const v=shift(a,f,.3*u,1.16*i*crest);
    fx.clasp(v.x,1+crest,v.z,angle(f)+i*(u*3.3),gold,.82*left);
   }break;
  case 'pressrun':{
   const q=shift(a,f,1.33);
   fx.paper(q.x,q.z,u,gold,.92);
   for(let j=0;j<3;j++){
    const m=k(u*1.74-j*.3),l=shift(q,f,m*2,(j-1)*.38);
    if(m>0&&m<1)fx.bill(l.x,1.13+sin(m*PI)*.36,l.z,angle(f),m,1.21*(1-m*m));
   }
   break;
  }
  case 'strike':case 'snap':case 'foe':case 'bind':case 'paper':{
   const col=type==='foe'||type==='bind'?pink:type==='snap'?gold:c;
   const motion=f||towards(a,b);
   if(type==='paper'||v.style==='stapler')fx.bill(p.x,1.136,p.z,angle(motion),u,v.boost?1.38:1);
   else if(v.style==='printer')fx.receipt(p.x,1.23+.21*crest,p.z,angle(motion)+.38*u,pink,.72);
   else if(v.style==='lecturer'){
    G(p.x,1.23,p.z,.52,.55,.49,0xc4c2ff,u*4.41,1,u*2.26);
    H(p.x,1.24,p.z,2.12,2.18,ice,.58);
   }
   else if(type==='snap'||v.style==='archer')fx.clasp(p.x,1.18,p.z,angle(motion),col,.62);
   else if(type==='bind')fx.lock(p.x,1.16+.42*crest,p.z);
   else if(v.style==='barista')fx.cup(p.x,1.24+.79*crest,p.z,.74);
   else if(v.style==='courier')fx.box(p.x,1.23+.35*crest,p.z,u,.69);
   else if(v.style==='broadcaster')fx.riff(p.x,p.z,u,c);
   else if(v.style==='custodian')fx.wave(p.x,p.z,angle(motion),1.51,time,crest*.86,c);
   else if(['guardian','mechanic'].includes(v.style)){
    fx.burst(b.x,.66,b.z,k((u-.28)*1.47),gold,.79);
   }else G(p.x,1.25+.12*crest,p.z,.32,.263,.33,col,u*3.81,1,u*2.71);
   H(p.x,1.21,p.z,1.77,1.5,col,.41*crest);break;
  }
  case 'carbon':
   fx.press(b.x,b.z,.444+.72*left**4,.498*(1-u**3),c);
   fx.paper(b.x,b.z,u,c,.57);break;
  case 'flash':fx.burst(a.x,.32,a.z,u,ice);fx.burst(b.x,.22,b.z,u,c);break;
  case 'stamp':
   fx.seal(a.x,a.z,.131,u,c,v.small?.71:1.16);
   if(!v.small&&u<.63)fx.press(a.x,a.z,.42+.31*sin(u*4.72),1.05*(1-(u/.63)**4),c);
   break;
  case 'push':
   for(const j of [-1,0,1]){
    const q=shift(p,f,j?.02:.27,j*.584);
    fx.bill(q.x,.72+.32*crest+.17*j,q.z,angle(f)+j*.367,u,1.29-.62*u*u);
   }
   fx.accent(p.x,p.z,f.x,f.z,1.1*crest,c,1.86,time);break;
  case 'tear':case 'fold':case 'unfold':case 'boxopen':
   fx.paper(a.x,a.z,u,c,type==='fold'?1.11:.68);break;
  case 'slice':fx.slice(a.x,a.z,f.x,f.z,8,c,.5*left+.67*crest,time);break;
  case 'freeze':fx.burst(a.x,.78,a.z,u,ice,1.02);break;
  case 'screen':H(a.x,1.16,a.z,3.09,2.98,ice,.42*left);break;
  case 'binder':
   fx.burst(b.x,.25,b.z,u,0xe8ff71,1,7);
   fx.clasp(b.x,.62+1.22*left**3,b.z,1.47*u,gold,1.06*left);
   break;
  case 'coffee':fx.cup(a.x,1.44+.79*crest,a.z,1.19);fx.drum(a.x,.36,a.z,u,gold);break;
  case 'radio':{
   const color=v.j?0xffda85:0x78ffed;
   d.floor(a.x,.081,a.z,8,8,color,.32*left,2);
   for(const j of [-1,0,1]){
    const phi=2.11*j+u*1.37,r=.27+2.29*(1-left**3);
    fx.riff(a.x+cos(phi)*r,a.z+sin(phi)*r,u,color);
   }
   break;
  }
  case 'haste':fx.riff(a.x,a.z,u,mint);break;
  case 'solo':fx.burst(a.x,.56,a.z,u,0xffb362,.87);break;
  case 'slide':
   for(const j of [-1,1]){
    const q=shift(a,unit(angle(f)-v.delta*left),0,j*3.7);
    fx.burst(q.x,.42,q.z,u,ice,.66,5);
   }break;
  case 'fan':
   fx.burst(a.x,.15,a.z,u,0xc3e779,.64);
   for(const j of [-1,1]){
    const q=shift(p,f,-.37,j*.62*crest);
    fx.clasp(q.x,.89+.37*crest,q.z,angle(f)+j*u,c,.69*left);
   }
   break;
  case 'rebound':
   fx.clasp(p.x,.93+.43*crest,p.z,angle(f),c,1.22);
   H(p.x,.93,p.z,2.27,2.29,c,.47);fx.burst(a.x,.42,a.z,u,gold,.53,5);break;
  case 'syllables':fx.riff(p.x,p.z,u,c);break;
  case 'echo':fx.riff(b.x,b.z,u,c);H(b.x,1.24,b.z,2.74,2.74,mint,.46*left);break;
  case 'parcel':fx.box(p.x,1.13+.86*crest,p.z,u*2);break;
  case 'twist':{
   const r=angle(f)+(u-.5)*(v.j?-1.06:1.06);
   const q=shift(a,unit(r),v.n*(.48+.38*crest));
   B(q.x,.921,q.z,.56,.563,.581,0xf2a846,r,1,3.56*u);
   fx.jet(q.x,q.z,time,.74*crest,cos(r),sin(r));break;
  }
  case 'jet':{
   const q=shift(a,f,(v.n||5.5)*frac(u,0,.77));
   for(const j of [-1,1]){
    const side=shift(q,f,0,j*.621);
    fx.jet(side.x,side.z,time,.96*left+.36*crest,f.x,f.z);
   }
   break;
  }
  case 'heal':fx.drum(a.x,.38,a.z,u);break;
  case 'cup':fx.cup(p.x,1.43+1.61*crest,p.z,.92);break;
  case 'pass':{
   const q=mid(a,b,k(u*1.55));
   fx.cup(q.x,1.76+crest*1.14,q.z,1+v.round*.131,false,1.43*u);
   fx.drum(b.x,.79,b.z,u);break;
  }
  case 'unlock':fx.lock(a.x,1.33,a.z+.583,u);fx.riff(a.x,a.z,u,mint);break;
  case 'shield':case 'stop':case 'break':case 'burst':
   stars(type==='shield'?ice:gold,1.16,13);
   if(type==='burst')fx.paper(a.x,a.z,u,c,.56);break;
  case 'crush':
   cabinets(d,fx,a,f,c,u,true);
   fx.paper(a.x+2.5*f.x,a.z+2.5*f.z,u,c);break;
  case 'sweep':{
   const q=v.j?mid(b,a,u):p;
   fx.wave(q.x,q.z,angle(f)+(v.j?PI:0),3.38,time,.47+.3*crest,c);break;
  }
  case 'incoming':
   H(a.x,.98,a.z,2.32,2.14,0xff7752,.25+.41*u);
   fx.accent(a.x,a.z,f.x,f.z,u,pink,1.12,time);break;
  case 'split':{
   const q=shift(a,f,Math.min(8,u*11.3));
   for(const j of [-1,1]){
    const focus=shift(q,f,0,j*(1.11+1.07*k(u*1.55)));
    fx.wave(focus.x,focus.z,angle(f)+j*.31,3.27,time,(.78+.78*crest)*(1-u**4),c);
   }
   break;
  }
  case 'win':stars(gold,1.62,13);break;
  case 'deny':stars(pink,.53);break;
  case 'out':stars(0xffa45b,1.49,16);break;
 }
}
function windup(d,s,act,fx,c){
 const {a,b,d:f,slot,id}=act;
 const u=frac(s.t,act.start,act.until),time=s.t/HZ;
 if(slot===4)return;
 if(slot===0){
  const pt=shift(s.p,f,.91,.24);
  if(['stapler','archer','lecturer','printer','broadcaster','barista'].includes(id)){
   d.halo(pt.x,1.43,pt.z,1.4,1.33,c,.49*u*u,1);
   for(let i=-1;i<=1;i++){
    const l=shift(pt,f,i*.24*(1-u),sin(i*2.1+u)*.33*(1-u));
    d.glow(l.x,1.39+i*.17*(1-u),l.z,.16*u,.18*u,.15*u,i?c:gold,.37*i+u);
   }
  }else fx.accent(s.p.x,s.p.z,f.x,f.z,.92*u,c,1.6,time);
  return;
 }
 const hand=shift(s.p,f,.86);
 d.halo(hand.x,1.13,hand.z,1.54,1.51,c,.37*u);
 if(id==='printer'&&slot===3)fx.press(b.x,b.z,.56+(1-u*u)*2.21,.41+.65*k(u*3),c);
 if(id==='guardian'&&slot===3)cabinets(d,fx,a,f,c,u,false);
 if(id==='mechanic'&&slot===3)fx.jet(a.x,a.z,time,.7*u,f.x,f.z);
 if(id==='lecturer'&&slot===1)fx.scroll(b.x,b.z,-f.z,f.x,8*u,1.4*u,c,u);
}
