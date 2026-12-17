// Shared visual language for the slowed showreel and the live practice stage.
// Color accents are never the sole indication of a hit or an escape corridor.
import {clamp as k,mix as m,ink,navy,white,mint,gold,ice,pink} from './palette.mjs';
const {sin,cos,PI}=Math;
export function motifs(d,cheap=false){
 const {halo:H,floor:F,box:B,glow:G}=d;
 // Folded sheets turn around the long axis and drift after the stamp lands.
 function paper(x,z,t,c,force=1){
  if(t<=0||t>=1)return;
  for(let j=0;j<(cheap?6:15);j++){
   const a=j*2.403,u=k(t*(.92+.18*(j%3))),s=(1-u)*.219+.042;
   const r=force*(.74+(1-(1-u)**2)*(.71+.38*(j%4)));
   const xx=x+cos(a)*r,zz=z+sin(a)*r,h=.122+force*(3.14+.68*(j%5))*u*(1-u);
   if(u<1)B(xx,h,zz,s*1.32,s*.22,s*1.72,j%4===0?c:j%4===1?gold:white,a,1,u*6.24+j);
  }
 }
 function seal(x,z,y,f,c,boost=1){
  const p=1-f;
  if(f<=0||f>=1)return;
  F(x,y,z,boost*(3.27+1.88*f),boost*(3.27+1.72*f),c,.42*p);
  H(x,y+.47,z+.47,3.14*boost,2.61*boost,gold,.72*p*p);
  for(const j of [-1,1])for(const i of [-1,1]){
   const q=boost*(.94+.51*f);
   H(x+q*i,y+.27,z+q*j,1.28*p,1.28*p,0xff9165,.56*p,1);
  }
  paper(x,z,f,c,boost);
 }
 function press(x,z,h,s,c){
  if(s<=.03)return;
  const q=(x1,y1,z1,w,y2,l,t,a=0)=>B(x+x1*s,h+y1*s,z+z1*s,w*s,y2*s,l*s,t,a);
  q(0,0,0,2.682,.32,2.682,0x8e244b);
  q(0,-.123,0,2.751,.11,2.751,0xffbd46);
  q(0,-.208,0,2.711,.072,2.711,0xfa5483);
  q(0,.177,0,2.733,.103,2.733,gold);
  q(0,.272,0,2.57,.158,2.57,c);
  q(0,.351,0,2.371,.064,2.371,0x711f36);
  q(0,.393,0,2.245,.049,2.245,0xa3324b);
  q(0,.433,0,1.49,.082,1.39,0xbb2f4b);
  q(0,.444,0,1.74,.07,1.04,0xbc2f4b);
  for(const j of [-1,1])q(.43*j,.46,.441,.381,.098,.49,0xf0756e);
  for(const i of [-1,1]){
   q(.561*i,.65,0,.22,.61,.48,0xf7b443);
   q(.561*i,.563,0,.391,.124,.626,gold);
   q(0,-.01,i*1.35,1.32,.114,.041,0x661f44);
   for(let j of [-1,1]){
    q(i*1.184,.014,j*1.26,.251,.302,.184,gold);
    q(i*1.108,.351,j*1.11,.199,.136,.199,0xffe593,.785);
   }
   q(.78*i,.917,0,.128,.378,.452,gold);
   q(.753*i,.96,0,.173,.272,.516,gold);
  }
  q(0,.884,0,1.57,.198,.421,ink);
  q(0,1.018,0,1.407,.182,.442,0x5f2b51);
  q(0,1.083,0,1.18,.11,.366,c);
  for(let j=-2;j<=2;j++)q(.19*j,.318,1.293,.095,.092,.035,gold);
  q(0,.197,1.377,.291,.313,.074,gold,.78);
  G(x,h+.201*s,z+1.417*s,.129*s,.121*s,.051*s,white,.785);
  F(x,.024,z,4.91*s,4.91*s,c,.368);
  H(x+.729*s,h+1.1*s,z+.16*s,.96*s,.96*s,0xffc670,.67,1,.3);
 }
 // Local forward / height / side offsets keep the models consistent in a rotated drill.
 function place(x,y,z,yaw,s=1,opacity=1){
  const cx=cos(yaw)*s,cz=sin(yaw)*s;
  return (u,v,w,width,h,depth,c,glow=false,roll=0)=>{
    (glow?G:B)(x+u*cx-w*cz,y+v*s,z+w*cx+u*cz,width*s,h*s,depth*s,c,-yaw,opacity,roll);
  };
 }
 function receipt(x,y,z,r=0,col=0xc63851,s=1,o=1){
  if(o<.02||s<.01)return;
  const add=place(x,y,z,r,s,o);
  add(-.046,0,.047,1.026,.081,1.247,0xd29959);
  add(0,.064,0,1.12,.08,1.35,white);
  add(.35,.13,-.55,.382,.074,.264,gold);
  add(.025,.14,.09,.471,.071,.442,col);
  add(.027,.153,.09,.69,.043,.19,col);
  add(-.366,.129,-.37,.224,.056,.211,navy);
  add(.05,.146,-.37,.461,.063,.116,0x7e878d);
 }
 function bill(x,y,z,r,t,s=1){
  const q=sin(PI*t),tilt=.37*sin(t*PI*3.1);
  B(x,y,z,.77*s,.081*s,.67*s,white,-r,1,tilt);
  B(x,y+.05*s,z,.19*s,.081*s,.29*s,gold,-r,1,tilt);
  H(x,y+.06,z,1.53*s,1.27*s,0xffd882,.36*q);
 }
 function burst(x,y,z,t,col,r=1,n=8){
  if(t<=0||t>=1)return;
  const f=1-t;
  H(x,y,z,2.27*r,2.14*r,col,.49*f);
  for(let j=0;j<(cheap?Math.ceil(n*.6):n);j++){
   const a=j*2.423+1.14*t,ss=(.063+.049*(j%4))*r*(1-t*t);
   const u=r*(.17+(1-f*f)*(.38+.15*(j%5))),rise=sin(PI*t)*(.22+.17*(j%4))*r;
   const dx=x+cos(a)*u,dz=z+sin(a)*u;
   B(dx,y+rise+t*.3,dz,ss,ss*1.31,ss,j%4===0?white:col,a,1,t*4+j);
  }
 }
 function drum(x,y,z,u,col=mint){
  if(u<=0||u>=1)return;
  H(x,y+.47,z,2.45,2.6,col,.56*sin(u*PI));
  for(let i=0;i<(cheap?1:3);i++){
   const p=k(u*1.26-.126*i),theta=1.72+2.67*i+1.125*p;
   const dx=x+.675*cos(theta),dy=y+.16+p*1.46,dz=z+.621*sin(theta);
   const s=sin(PI*p)*(.128-.017*i);
   if(s<.002)continue;
   G(dx,dy,dz,s*2.24,s*2.24,s*1.34,col,0,1,.785);
   for(const side of [-1,1])G(dx+side*s*.75,dy+s*.92,dz,s*1.43,s*1.46,s*1.33,side<0?white:col);
   H(dx,dy,dz,s*6,s*7,col,.52);
  }
 }
 function cup(x,y,z,s=1,empty=false,r=0){
  if(s<.01)return;
  const add=place(x,y,z,r,s);
  add(0,-.237,0,.62,.078,.57,0xffcf76);
  add(0,-.185,0,.36,.079,.34,0xb67541);
  add(0,-.08,0,.412,.26,.366,0xfff1da);
  add(0,.077,0,.474,.142,.428,0xfba669);
  add(0,.18,0,.517,.079,.488,0xfff8da);
  add(0,.227,0,.388,.044,.351,empty?0xe4ad92:0x7e3926);
  if(!empty)add(-.023,.261,.029,.179,.033,.112,0xffdda1);
  for(const i of [0,.14])add(.283,i,0,.181,.069,.108,0xfff0ce);
  add(.366,.066,0,.067,.156,.111,white);
  H(x,y+.15*s,z,1.47*s,1.39*s,0xffbf82,.32);
 }
 function cab(x,z,h,r,s=1,col=0x3675d0,open=0){
  if(h<=.02||s<=.02)return;
  const add=place(x,0,z,r,s),height=h/s;
  if(height<.4){add(0,height/2,0,.92,height,.58,col);return}
  add(0,height*.5,0,.94,height,.578,navy);
  add(0,height-.057,0,.91,.121,.63,0xae6a3d);
  add(0,height+.023,0,.846,.098,.563,0xffc363);
  for(let j=0;j<(cheap?1:2);j++){
   const v=(j+.5)*height/(cheap?1:2);
   add(0,v,-open*.12,.826,height*(cheap?.71:.34),.654+.39*open,col);
   add(0,v+.03,0,.388,.108,.72+.64*open,0xffcc73);
   if(!cheap)add(-.191,v+.113,0,.185,.113,.688+.62*open,white);
  }
  d.shadow(x,z,s*1.28,s*.98,.41);
 }
 function box(x,y,z,r,s=1){
  const add=place(x,y,z,r,s);
  add(0,0,0,.706,.59,.626,0xc47643);
  add(0,.242,0,.726,.143,.652,0xedac5d);
  add(0,.016,0,.127,.629,.681,0xffdd9d);
  add(0,.019,0,.743,.628,.114,gold);
  add(-.194,.046,.326,.179,.171,.04,white);
  add(.223,.341,-.154,.116,.062,.105,pink);
 }
 function desk(x,z,f,t,gauge=3){
  if(f<=.01)return;
  const h=.873*f;
  const q=place(x,0,z,0,1);
  d.shadow(x,z,2.74,1.44,.47);
  q(0,.126,0,2.04,.198,.988,ink);
  q(0,h*.5,0,1.81,h,.784,0xbb5226);
  q(0,h,0,2.09,.191,.95,0xf4933d);
  q(-.625,h+.097,0,.576,.159,.837,white);
  q(.47,h+.179,0,.739,.341,.849,navy);
  q(.47,h+.396,0,.646,.112,.821,gold);
  q(.124,h+.22,0,.31,.161,.67,0x44354a);
  for(let i=0;i<3;i++){
   q(.151+i*.286,h-.016,.511,.183,.143,.098,i<gauge?gold:navy,true);
   if(i<gauge)q(-.638,h+.202+.077*i,-.039*i,.616,.07,.661,white);
  }
  if(!cheap&&gauge>0)H(x-.177,h+.47,z,1.84,1.73,0xffb969,.38+.075*sin(t*7));
 }

 // A pop-up filmstrip. Chunky projector feet carry three staggered,
 // slightly inclined tiles so the overhead camera sees the exposed faces.
 function scroll(x,z,dx,dz,width,h,c,strength=.95){
  if(strength<.02||width<.1||h<.1)return;
  const r=Math.atan2(dz,dx)-PI/2,span=width/8;
  const root=place(x,0,z,r,1,Math.min(1,strength*1.12));
  for(const side of [-1,1]){
   const end=3.67*span*side;
   root(0,.187,end,.94,.374,.63*span,ink);
   root(0,.437,end,.777,.179,.695*span,gold);
   root(-.08,.56*h,end,.31,h*.82,.39*span,0x7359a9);
   root(-.14,h,end,.617,.425,.544*span,0x3d3765);
   root(.16,h,end,.12,.28,.352*span,ice,true);
  }
  for(const i of [-1,0,1]){
   const cap=i===0,y=(cap?1.23:1.02)*h,z0=2.19*span*i;
   const add=place(x,0,z,r,1,strength*(cap?.88:.7));
   const sheet=place(x,0,z,r,1,strength*(cap?.63:.47));
   const p=cap?-.26:.06;
   // The film is translucent. Gaps between cells expose the floor.
   sheet(p,y*.555,z0,.22,y*.914,2.014*span,cap?0xb29aff:0x9382ee,true,.405);
   add(p-.34*y,.994*y,z0,.51,.246,1.994*span,0x544787);
   add(p-.34*y,y+.067,z0,.426,.203,1.43*span,cap?gold:0xb6afff);
   add(p+.08,y*.56,z0,.36,.41,.58*span,cap?white:ice,true,.405);
   if(!cheap)for(const j of [-1,1])
    add(p-.26*y,.984*y,z0+j*.78*span,.418,.269,.187*span,white,true);
   F(x-sin(r)*z0,.058,z+cos(r)*z0,2.89,2.56*span,c,.37*strength,0,r);
  }
  H(x,h*.64,z,.66*width,h*1.57,c,.37*strength);
 }
 function slice(x,z,vx,vz,size,c,strength,t=0){
  if(strength<=.008)return;
  const r=Math.atan2(vz,vx);
  F(x,.055,z,4.31,size,c,.37*strength,0,r);
  for(let j=-1;j<2;j++){
   const w=size*.273*j,xx=x-vz*w,zz=z+vx*w,p=.7+.27*sin(2.12*j+15*t);
   H(xx,1.14,zz,2.73,2.94,j===0?ice:c,strength*.5*p);
   if(cheap&&j!==0)continue;
   for(let q=0;q<3;q++){
    const u=(t*1.946+j*.21+q*.347+10)%1;
    const s=(.126+.173*u)*strength;
    const a=place(xx,0,zz,r,1,strength);
    const dx=sin(7*j+2*q+.63*t)*.74;
    a(dx,.3+1.55*u,q*.26-.29,s,.91*s,s, q%2?0xffcc63:ice,true,.37+u*1.37);
   }
  }
 }
 function clasp(x,y,z,r,c,s=1){
  const a=place(x,y,z,r,s);
  a(0,.01,0,.66,.46,.617,navy);
  a(.18,.046,0,.49,.41,.579,c);
  a(.429,.036,0,.093,.316,.419,gold);
  for(const j of [-1,1]){
   a(-.253,.307,j*.18,.149,.484,.137,0xffca52);
   a(-.371,.59,j*.18,.318,.139,.145,0xfad166);
  }
  a(-.508,.59,0,.135,.148,.47,white);
  a(.111,.263,0,.312,.114,.316,0xbaf554);
 }
 function riff(x,z,u,c){
  if(u<=0||u>=1)return;
  for(let j=0;j<(cheap?2:4);j++){
   const f=k(u*1.28-.086*j),a=6.72*j+3.2*u+j*1.33,r=.105*sin(PI*f);
   const xx=x+cos(a)*(.56+f*.47),zz=z+sin(a)*.69,h=1.15+u*.91+.21*sin(11*u+j*.71);
   G(xx,h,zz,2*r,2*r,2*r,c,a);
   G(xx+.76*r,h+1.37*r,zz,r,r*3.53,r,j%2?white:gold);
   G(xx+1.49*r,h+2.94*r,zz,1.81*r,r,r,c);
   H(xx,h,zz,1.38,1.37,c,3.48*r);
  }
 }
 function accent(x,z,dx,dz,gain,c,w,t){
  if(gain<.03)return;
  const power=k(gain);
  for(let j=0;j<(cheap?2:5);j++){
   const u=(j*.379+t*2.44)%1,offset=w*.36*sin(j*38+t*4);
   const ox=x-dz*offset-dx*(.33+.45*u),oz=z+dx*offset-dz*(.33+.45*u);
   const radius=power*(.188-.142*u);
   B(ox,.123+u*(.31+.09*(j%5)),oz,radius,radius*.82,radius*1.22,j%2?c:0xffda90,j+t,.84*(1-u),u*3);
  }
  H(x-.31*dx,.42,z-.31*dz,w*1.61,1.42,c,.28*power);
 }
 function jet(x,z,t,gain,dx=1,dz=0){
  if(gain<.03)return;
  for(let j=0;j<(cheap?7:16);j++){
   const wing=(j%2)*2-1,v=.29+(j%5)*.153,u=(j*.27+1.89*t)%1,n=gain*(1-u);
   const px=x+wing*dz*v-dx*u*1.13,pz=z-wing*dx*v-dz*u*1.13;
   const h=.53+u*(.74+.14*(j%3)),s=(.168+.417*u)*gain;
   H(px,h,pz,.81+.93*u,.77+.92*u,0xffbc79,.35*n);
   if(j%3===2)B(px,h,pz,.146*n,.182*n,.132*n,0xffb331,t+j);
   else G(px,h,pz,s,s*.96,.97*s,j%3?0xffeacc:0xff8d49,t+.13*j,.81*n,u);
  }
 }
 function wave(x,z,r,w,t,s,c){
  if(s<.012)return;
  const q=place(x,0,z,r,1),count=cheap?8:15;
  for(let j=0;j<count;j++){
   const f=(j+.5)/count-.5,phase=t*10.4+j*1.421,p=w*f;
   const dx=.33*cos(3.6*f)-1.71*f*f+.162*sin(phase),size=w/count;
   const h=s*(.381+.35*Math.abs(sin(phase))+.34*Math.abs(f));
   q(dx-.1,h*.4,p,.524,h*.77,size*1.09,0x168fa6);
   q(dx+.109,h*.681,p,.379,h*.797,size*1.16,j%2?c:0x39d5c5);
   q(dx+.187,h+.06,p,.221,.17+.057*sin(phase),size*.92,0xbbfff2,true);
   const u=(j*3.119+t*1.786)%1,sz=.153*(1-u)*s;
   if(cheap&&j%2)continue;
   q(dx-.22+u*.78,h+.26+.48*sin(u*PI),p+u*f,sz,sz*1.31,sz,j%2?white:ice,true,u*3.7);
   if(!cheap)q(dx-.41,.099,p,.442,.148,size,0x35a7ad);
  }
  F(x,.054,z,2.91,w*1.4,c,.31*s,0,r);
  H(x,.56,z,3.04,2.15,0x9affed,.25*s);
 }
 function spill(x,z,f,w,c=0x56ebde){
  if(f<.01)return;
  F(x,.049,z,w,2.71,c,.19*f);
  for(let j=0;j<(cheap?3:7);j++){
   const a=j*5.42,q=cos(a)*w*.34;
   const r=(.28+.068*(j%5))*f;
   G(x+q,.045,z+.675*sin(a),r,.028,r*1.1,j%3?c:ice,.08,.23*f);
  }
 }
 function lock(x,y,z,f=0){
  if(f>=1)return;
  for(const j of [-1,1]){
   const drift=f*j*.887,dy=y+sin(f*PI)*.51;
   B(x+.18*j+drift,dy,z,.356,.514,.26,0xffbc3f,0,1-f,-j*f);
   B(x+j*.229+drift,dy+.285,z,.13,.378,.145,white,0,1-f,-j*f);
   B(x+j*.111+drift,dy+.476,z,.25,.126,.128,white,0,1-f,-j*f);
  }
  G(x,y,z+.162,.12,.17,.063,ink,0,1-f);
  H(x,y,z,1.58,1.68,f?mint:gold,.48*(1-f));
 }
 function barrier(x,z,r,w,h){
  if(h<.03)return;
  const board=place(x,0,z,r,1);
  for(const side of [-1,0,1]){
   const offset=side*w*.318,span=w*.327;
   board(0,.131,offset,.62,.232,.79,ink);
   board(0,.64*h,offset,.238,1.08*h,span,0xf5a025);
   board(0,.67*h,offset,.268,.88*h,span*.914,0xffcc52);
   board(0,1.161*h,offset,.34,.132,span*.71,ink);
   board(0,.776*h,offset,.292,.451*h,.157,ink);
   board(0,.389*h,offset,.293,.139*h,.136,ink);
   if(!cheap)for(const s of [-1,1])board(0,1.163*h,offset+s*span*.314,.36,.119,.184,0xfff6c1);
  }
 }
 return {barrier,lock,seal,press,paper,receipt,bill,burst,drum,cup,cab,box,desk,scroll,slice,clasp,riff,accent,jet,wave,spill};
}
