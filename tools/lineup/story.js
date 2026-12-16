// Storyboards use normalized staging units and time stretches to make anticipation legible.
// For combat distances, windups, recast windows and cooldowns use the roster, not this timeline.
import {mix as m,ease as e,arc,windowed as win,clamp as k,ink,white,navy,mint,pink,gold,ice} from './paint.js';
import {motifs} from './signature.js';
import {initial} from './rig.js';
const sin=Math.sin,cos=Math.cos,pi=Math.PI;
const cue=(t,a,b=.35)=>win(t,a-.08,a,a+.025,a+b);
const fly=(t,a,b)=>k((t-a)/(b-a));
const track=(points,t)=>{
 for(let i=1;i<points.length;i++)if(t<points[i][0])return m(points[i-1][1],points[i][1],e(t,points[i-1][0],points[i][0]));
 return points.at(-1)[1];
};
// P, 1, 2, ultimate; chapters; favorite still; counter still. Clicks seek to the relevant beat.
export const cuts={
 printer:[[1.46,.13,1.72,3.46],[1.71,3.35],4.32,3.99],
 lecturer:[[3.91,.14,1.67,3.14],[1.68,3.1],4.06,4.23],
 stapler:[[1.62,.05,4.69,3.01],[1.37,2.99],4.1,4.83],
 archer:[[1.22,.14,1.66,3.1],[1.49,3.08],3.65,3.72],
 courier:[[1.65,.27,2.03,2.85],[1.68,3.97],3.04,4.55],
 mechanic:[[1.37,.16,1.8,3.04],[1.75,2.98],3.74,4.24],
 barista:[[2.24,.09,1.68,2.96],[1.63,2.9],4.34,4.26],
 broadcaster:[[2.64,.15,1.86,3.04],[1.48,3.03],4.42,3.75],
 guardian:[[1.29,1.71,.1,3.08],[1.67,3.05],4.07,4.32],
 custodian:[[1.49,.08,1.72,3.19],[1.65,3.14],4.23,4.18]
};
export const length=5.6;
export function storyboard(id,d,t,bad,solo=false){
 const {box:B,glow:G,shadow,sparks:S,halo:H}=d;
 const D=d.dummy??(()=>{}),fxs=motifs(d,!!d.cheap);
 const a=initial(),c=Number.parseInt(globalThis.O99_ROSTER.heroes[id].color.slice(1),16);
 const s=t=>sin(t*pi);
 function pose(v){Object.assign(a,v)}
 function wall(x,z,w,deep){
   shadow(x,z,w*1.38,deep*1.13,.31);
   B(x,.74,z,w,1.45,deep,0x354c67);
   B(x,1.49,z,w+.07,.11,deep+.04,0x7994a9);
   for(let i=0;i<4;i++){
    G(x,.38+i*.24,z+deep*.5+.012,w*.64,.09,.03,i===2?gold:0x516a81);
   }
   for(let i of [-1,1]){
    B(x+i*w*.48,.83,z,.067,1.24,deep*.83,0x547595);
    B(x+i*w*.393,1.573,z,w*.058,.061,deep*.932,0x395675);
    B(x,1.576,z+i*deep*.412,w*.742,.067,.124,0xffc05e);
   }
   B(x,1.56,z,w*.721,.051,deep*.681,0x365174);
   for(let j=0;j<4;j++){
    B(x,1.613,z+(j-1.5)*.159*deep,w*.62,.044,.093*deep,0x89a1b6);
    G(x-w*.53,.71,z+(j-1.5)*.159*deep,.035,.274,.08*deep,j%2===0?gold:ink);
   }
 }
 function printer(){
   const push=e(t,2.11,2.54),leave=e(t,2.52,3.58);
   const hx=-3.84,px=.22,pz=.35,x=px+push*2.03+leave*(bad?2.3:1.2),z=pz-leave*(bad?1.76:.1);
   const slam=cue(t,4.26,.53),up=win(t,3.15,4.04,4.05,4.29),pushArm=win(t,1.76,2.04,2.29,2.65);
   const prep=win(t,.17,.53,.55,.91);
   pose({x:hx+.58*pushArm+.31*slam,z:.51,left:1.22,right:1.22,lift:up*1.26+.42*prep-.26*slam,reach:.44*pushArm+.27*slam,twist:.43*pushArm,
    look:up*.66-slam*.48,lean:.57*slam-.2*up,down:prep*.47+.85*slam+.43*pushArm,y:.025+.29*up,yaw:-2.17+.2*up});
   wall(3.14,-1.66,.64,2.76);
   const broken=bad&&t>3.29,hit=t>4.245&&!bad;
   D(x,z,{hp:Math.max(.01,.53-.12*e(t,.79,.89)-.07*push-.34*(hit?1:0)),hit:cue(t,.85)+cue(t,2.21)+(!bad?slam:0),jump:.24*arc(t,2.12,2.55),dead:!bad?e(t,4.45,5.08):0,run:arc(t,2.4,3.53),t});
   const paper=win(t,.24,.74,4.48,4.91);
   const intact=bad?1-e(t,3.27,3.61):1;
   if(paper>.01){
    const f=fly(t,.37,.82);
    if(f>0&&f<1)fxs.bill(m(hx+.7,px,f),1.37*(1-f)+.81*s(f),pz,.33*f,f,1.14);
    if(f===1)fxs.receipt(px,.116,pz,.11,c,1.22,paper*intact);
    if(f===1&&t<4.51)fxs.receipt(x-.51,1.08+.08*sin(t*6),z+.46,-.13,c,.62,intact);
    if(broken)fxs.paper(px,pz,fly(t,3.26,3.85),white,.58);
   }
   if(t<1.47)S(px,.19,pz,fly(t,.84,1.36),gold,8,.7);
   const force=fly(t,1.87,2.51);
   if(force>0&&force<1){
    for(const j of [-1,0,1]){
     const v=k(force*1.17-.103*Math.abs(j));
     fxs.bill(m(-2.61,1.15,v),.51+j*.109+.62*s(v),.38+j*.56*v,j*.47,v,(1-v**4)*1.24);
    }
   }
   const fall=e(t,4.03,4.26),out=1-e(t,4.52,5);
   if(t>3.04&&out>0){
    const sz=e(t,3.15,3.69)*out;
    const h=2.56*(1-fall)+.316+.221*arc(t,4.26,4.51);
    fxs.press(px,pz,h,sz,c);
    fxs.seal(px,pz,.147,fly(t,4.251,4.98),c,bad?.61:1);
    if(!bad&&fall>.64){
     const thump=fly(t,4.26,4.82);
     fxs.seal(x,z,.1,thump,c,.54);
     if(thump<.51)fxs.press(x,z+.37,.267+2.09*(1-fall)+.19*s(thump),.28*(1-(thump/.51)**2),c);
     fxs.burst(x,1,z,thump,gold,1.07);
    }
   }
 }
 function lecturer(){
   const build=e(t,.26,1),rotate=e(t,1.84,2.62),open=win(t,2.95,3.3,4.89,5.32);
   const ang=-.29-.49*(1-rotate),u=cos(ang),v=sin(ang),off=-1.08,zs=.06;
   const where=(dist,lateral,y)=>[off+u*dist-v*lateral,y,zs+v*dist+u*lateral];
   const away=e(t,2.23,3.85);
   const exit=e(t,3.49,4.06);
   const x=m(-.07,.96,away)-(bad?.69*exit:0),z=bad?-.89-2.53*exit:-.64+.08*away;
   const frame=cue(t,3.53)+cue(t,4.1)+cue(t,4.72);
   pose({x:-4.14,z:.68,look:.26*frame,twist:.7*arc(t,1.73,2.67),left:.33+build*.83+arc(t,1.41,2.73),right:.44+.67*open,
    lift:arc(t,.13,1.49)+.62*open,prop:.08*frame,pan:-.29+.34*rotate,lean:open*.56,down:open*.45,spread:.27+.3*arc(t,.15,1.18),yaw:-2.17+.22*rotate});
   if(build>.01){
    const w=build*(1-e(t,4.93,5.38));
    fxs.scroll(off,zs,-v,u,4.94*w,2.14*w,c,w);
    H(-2.695,1.71,1.26,2.38,2.26,ice,.19*open+.32*frame);
    fxs.burst(off,.38,zs,fly(t,.61,1.3),c,.83);
   }
   // Let the viewer see why this lane brings a controller. A second target can be
   // caught in the overlap. The farthest target takes a different pair of strips.
   const second=bad?0:e(t,4.035,4.16);
   const [nearX,,nearZ]=where(2.11,1.76+(bad?1.67*exit:0),0);
   const [farX,,farZ]=where(3.73,-.69-(bad?2.38*e(t,2.97,3.92):0),0);
   D(nearX+1.41*(1-away),nearZ,{t,size:.82,hp:.85-.14*e(t,3.53,3.69)-second*.24,hit:cue(t,3.55)+(bad?0:cue(t,4.11)),stun:second*(1-e(t,4.75,5.02)),run:bad?arc(t,3.43,4.07):0});
   D(farX,farZ,{t,size:.83,hp:.92-(bad?0:.14*e(t,4.06,4.25)+.24*e(t,4.66,4.91)),hit:bad?0:cue(t,4.1)+cue(t,4.71),stun:bad?0:win(t,4.66,4.73,5.22,5.58),run:bad?arc(t,2.93,3.95):0});
   D(x,z,{t,hp:.93-.14*e(t,3.52,3.63)-second*.24,hit:cue(t,3.56)+(bad?0:cue(t,4.12)),stun:second*(1-e(t,4.74,5)),run:bad?arc(t,3.35,4.12):0});
   for(let i=0;i<3;i++){
    const start=3.49+i*.58,beat=cue(t,start,.45);
    if(beat<.008)continue;
    const [sx,,sz]=where(1.01+i*1.71,0,.18);
    fxs.slice(sx,sz,u,v,5.36,c,beat,t);
    const snap=fly(t,start,start+.57);
    if(!bad||i===0)fxs.burst(i===2?farX:x,1.17,i===2?farZ:z,snap,ice,.84,9);
    if(i===1&&!bad)fxs.burst(nearX,1.15,nearZ,snap,0xffcf61,.76);
   }
 }
function stapler(){
  const hx=-3.63,z=.35,open=e(t,.16,.73);
  const retreat=bad?3.87:4.83,leave=e(t,retreat,retreat+.57),run=arc(t,retreat,retreat+.63);
  const x=hx-1.35*leave,f=1-e(t,retreat,retreat+.35),belt=win(t,2.98,3.33,retreat,retreat+.18);
  const teeth=[1,1.87,2.65].filter(v=>t>v).length;
  const fires=[.92,1.75,2.54,3.39,3.91,4.43].filter(h=>h<retreat);
  const kick=fires.reduce((v,u)=>Math.max(v,cue(t,u,.21)),0);
  pose({x,fire:kick,z:z+leave*.45,lean:.33*open+.27*belt-.5*kick,run,down:arc(t,.19,.91)*.73+.6*belt+.46*run,right:1.06-.15*kick-.32*leave,left:.92+.15*kick,twist:.17*kick,prop:.09*kick,rTurn:.26,lTurn:-.27,spread:.035,yaw:-1.96-.35*leave});
  fxs.desk(hx+.18,z-1.46,open*f,t,teeth);
  if(kick>0)H(x+1.32,1.13,z,2.22,1.74,gold,.45*kick);
  if(belt>.01)H(hx+.31,.59,z-.51,2.29,2.03,0xffac43,.31*belt);
  const fronts=fires.map(q=>q+.26),backs=fires.filter(v=>v>3.1).map(v=>v+.45);
  D(1.14,z,{hp:.95-.109*fronts.filter(h=>t>h).length,hit:fronts.reduce((a,f)=>Math.max(a,cue(t,f,.21)),0)});
  D(4.23,z-.27,{hp:.73-.116*backs.filter(h=>t>h).length,hit:backs.reduce((a,f)=>Math.max(a,cue(t,f,.23)),0),size:.9});
  for(const b of fires){
   const fast=b>3.1,r=fly(t,b,b+(fast?.49:.27)),xp=m(hx+1.18,fast?4.68:1.18,r);
   if(r>0&&r<1){
    fxs.bill(xp,1.14+.31*s(r),z,0,r,fast?1.31:1.02);
    if(fast)fxs.bill(xp-.18,1.29+.27*s(r),z+.12,.16,r,1.04);
   }
   const u=fly(t,b+.256,b+.57);
   if(u>0&&u<1)fxs.paper(1.13,z,u,gold,.52);
   if(fast)fxs.paper(4.29,z-.289,fly(t,b+.461,b+.87),c,.44);
  }
  if(bad)D(m(-.38,-2.66,e(t,2.96,4.15)),m(-2.63,-.5,e(t,2.96,4.15)),{size:.93,run:arc(t,3.01,4.15),t});
  if(t>retreat){
   const u=e(t,retreat,retreat+.4);
   fxs.paper(hx,z,fly(t,retreat,retreat+.68),c,.97);
   for(let i=0;i<5;i++)fxs.receipt(hx+.12+i*.66*u,.084*i+.1-.048*i*u,z+.44*sin(i*8.21),i*1.41,c,.74,u);
  }
 }
 function archer(){
  const run=e(t,.98,1.84),jump=e(t,1.91,2.61),air=arc(t,1.88,2.65),draw=win(t,2.71,3.36,4.42,5);
  const x=m(-2.92,-1.14,run)-1.03*jump,z=-2.17+4.58*jump;
  const w=4.28,v=-1.67,start=[-1.14,-2.17],heel=[-2.17,2.41];
  const anchor=[w,v],hx=bad?.23:track([[0,1.98],[2.84,1.98],[3.53,1.35],[4.46,.73]],t);
  const hz=bad?-.45:track([[0,-.64],[2.87,-.64],[3.61,.22],[4.05,-.52],[4.57,-1.89],[5.18,-2.27]],t);
  pose({x:x-1.06,z:z+.19,y:.06+.99*air,run:arc(t,.97,1.85),knee:1.02*air,roll:-.45*air+.07*draw,left:.86+.46*draw,right:.87-.44*draw,lift:.24+air*.52,spread:.065+.11*draw,prop:-.27,twist:air-.57*draw,look:air*.48,down:arc(t,1.52,1.99)*.82+arc(t,2.55,2.98)*.74,yaw:-2.21+.59*jump-.29*draw});
  const pop=e(t,.41,1.05);
  const ax=m(-1.56,w,pop),az=m(-1.06,v,pop);
  const oh=(1-pop)*1.17+arc(t,.41,1.04)*1.48;
  if(t>.34&&t<3.35){
   fxs.clasp(ax,.53+oh,az,.45+.36*pop,c,1.23);
   H(ax,.57+oh,az,1.89,1.93,c,.18+.21*draw);
  }
  if(t>1.41&&t<1.81){
   const f=fly(t,1.42,1.72);
   fxs.clasp(m(w,hx,f),.83+.52*s(f),m(v,hz,f),-2.37,c,.81);
  }
  if(air)fxs.burst(start[0],.13,start[1],fly(t,1.94,2.67),0xc5f78e,.96);
  if(t>2.57&&t<3.86){
   for(const j of [-1,1])B(start[0]+.22*j,.068,start[1]+j*.075,.22,.101,.419,0x9ee568,.46);
  }
  if(t>3.21){
   const chain=[anchor,heel,start,anchor];
   for(let i=0;i<3;i++){
    const [x0,z0]=chain[i],[x1,z1]=chain[i+1];
    const b=3.34+i*.515,q=fly(t,b,b+.515);
    if(q>0&&q<1){
     const xx=m(x0,x1,q),zz=m(z0,z1,q);
     fxs.clasp(xx,.643+.649*s(q),zz,Math.atan2(z1-z0,x1-x0),c,1.33);
     H(xx,.79,zz,1.91,2.13,0xd5ff79,.51);
    }
    fxs.burst(x0,.412,z0,fly(t,b,b+.47),0xb4ef53,.763);
   }
   if(!bad)for(const at of [3.57,4.58])fxs.burst(hx,1.05,hz,fly(t,at,at+.49),gold,1.16);
  }
  D(hx,hz,{hp:.94-.081*e(t,1.68,1.84)-.098*jump-(bad?0:.24*e(t,3.48,3.67)+.12*e(t,4.53,4.68)),hit:cue(t,1.7)+cue(t,2.3)+(bad?0:cue(t,3.57)+cue(t,4.58)),run:bad?0:arc(t,3,4.88),t,focus:bad&&t>3.34});
  if(!bad)for(const st of [3.56,4.58])S(hx,.56,hz,fly(t,st,st+.44),c,9,.69);
 }
 function courier(){
  const out=e(t,.68,1.17),rush=e(t,2.92,3.37),back=bad?0:e(t,4.13,4.68),stuck=bad?win(t,3.41,3.66,4.89,5.21):0;
  const x=m(-4.27,.03,out)+.93*rush-5.11*back,z=m(.88,-.21,out)+1.11*back;
  const running=arc(t,.59,1.25)+arc(t,2.9,3.39)+(bad?0:arc(t,4.07,4.7)),pre=arc(t,.26,.69),boxer=win(t,2,2.41,2.81,3.17),clap=cue(t,3.43);
  const ex=1.46+.97*e(t,2.03,3.04),ez=-.26;
  pose({x,z,prop:.071*boxer,left:.32+1.33*running+boxer*.79+clap,right:1.04+boxer*.44-.68*running+.67*arc(t,2.85,3.44),run:running,knee:.47*running,lean:.93*running+.52*clap,twist:.66*arc(t,1.25,1.9),yaw:-2.04-2.64*(bad?.11*stuck:win(t,3.72,4.11,4.69,5.22)),down:.8*pre+.68*clap+.53*stuck,roll:.24*clap-.11*stuck,y:.02+.35*running});
  if(t>.38&&t<4.94){
   fxs.receipt(-4.26,.125+.043*sin(t*6),.86,-.27,c,1.31,1-e(t,4.61,4.94));
   H(-4.28,.38,.86,1.84,1.85,bad&&stuck?pink:mint,.43*(1-e(t,4.51,4.94)));
   if(running>.04)fxs.accent(x,z,t<4?.97:-.97,t<4?-.24:.24,running*2.4,c,1.41,t);
   fxs.paper(-4.17,.79,fly(t,.61,1.29),c,.66);
   if(!bad)fxs.paper(-4.1,.85,fly(t,4.47,5.14),0xffb562,.88);
  }
  if(t>1.14&&t<2.47&&!bad)fxs.burst(ex,.67,ez,fly(t,1.51,2.04),c,.71);
  if(bad){
   const help=e(t,.85,1.54);
   D(m(5.26,3.58,help),m(-2.32,-1.68,help),{run:arc(t,.85,1.53),size:.92,t});
   if(stuck>0)fxs.lock(x,1.62,z+.57,e(t,4.63,5.1));
  }
  const f=win(t,2.09,2.44,3.38,3.66),q=fly(t,2.06,2.46);
  if(f>.005)fxs.box(m(x+.64,ex,q),1.24+.69*s(q),m(z,ez+.45,q),.28+.68*q,f*1.21);
  fxs.burst(ex,1,ez,fly(t,3.41,3.98),gold,1.16);
  fxs.paper(ex,ez,fly(t,3.42,4.08),c,.71);
  D(ex,ez,{hp:.55-.08*out-(bad?.061:.159)*e(t,1.59,1.76)-.062*e(t,2.21,2.44)-(bad?.17:.25)*e(t,3.36,3.52),dead:bad?0:e(t,3.55,4.01),hit:cue(t,1.58)+clap,t});
 }
 function mechanic(){
  const first=cue(t,.6,.29),second=cue(t,1.11,.29),wrench=first+second,wallJump=e(t,2,2.46),kick=bad?0:e(t,4.11,4.66);
  const release=cue(t,3.61,.54),charge=win(t,2.7,3.33,3.51,3.85),x=-4.51+wallJump*(bad?2.32:3.07)+.57*kick,z=.79-wallJump*(bad?.03:2.01)+3.25*kick;
  wall(-1.37,-2.34,3.16,.76);wall(4.69,-1.26,.75,2.27);
  const fx=arc(t,1.94,2.55)+(bad?0:arc(t,4.05,4.79)),hx=1.44+2.29*e(t,3.55,3.96);
  pose({x,z,y:.02+fx*.52,lean:.32+.47*wrench-.4*charge,knee:fx*.87,run:fx,prop:.64*charge-.78*wrench,left:.6+.77*charge,right:.49+wrench*1.32+charge*.24,lBend:.49,rBend:.22,pan:.73*wallJump,down:release*.6+.61*charge+.51*cue(t,2.49),twist:.89*(second-first)+.36*charge,roll:-fx*.24,yaw:-2.17+.23*wallJump-1.1*fx,toolRoll:.92*charge});
  if(t<1.9){
   D(-2.58,.74,{hp:Math.max(.01,.66-.31*e(t,.52,.72)-.35*e(t,1.04,1.22)),dead:e(t,1.24,1.72),hit:wrench,size:.78});
   for(let b of [.61,1.1])S(-2.62,1.02,.77,fly(t,b,b+.49),c,8,.6);
  }
  const stacks=t<.42?2:t<.87?1:t<1.43?2:t<3.61?3:t<4.1||bad?1:0;
  a.fill=stacks;
  if(t>1.88&&t<4.72&&!bad){
   fxs.burst(-1.56,.49,-1.83,fly(t,2.39,2.96),gold,.89);
   if(t>2.31&&t<4.1)fxs.jet(-1.47,-1.71,t,.58,0,-1);
  }
  if(fx>.01)fxs.jet(x,z,t,fx,-.61,t<3?1:-1);
  const ex=bad?hx-.93:hx,ez=bad?.66:-1.05;
  D(ex,ez,{hp:.81-.39*e(t,3.57,3.91),stun:bad?0:win(t,3.91,4,4.52,4.68),hit:release});
  if(t>3.04&&t<4.37){
   const f=e(t,3.35,3.95),w=1-e(t,3.92,4.35),ox=bad?-1.68:-1.1;
   fxs.jet(ox+5.06*f,ez,t,w);
   if(f>.02){
    fxs.jet(ox+4.88*f,ez+.38,t+.22,w*.78);
    fxs.jet(ox+4.95*f,ez-.38,t+.11,w*.85);
    H(ox+5.06*f,1.08,ez,3.18,2.63,0xff9c52,.54*w);
   }
  }
  if(!bad)fxs.burst(4.11,.89,ez,fly(t,3.87,4.6),gold,1.08,12);
 }
function barista(){
  const who=[[-1.22,.16],[1.47,bad?m(-1.06,-3.47,e(t,3.19,3.98)):-1.06],[4.18,.71]];
  const wind=win(t,.13,.54,.58,1.15),press=cue(t,1.97,.52),spin=win(t,2.72,3.22,3.63,4.38);
  pose({x:-4.14,z:.66,yaw:-2.2+.61*spin,lean:.22+.26*press,twist:sin(spin*pi)*.66,down:.46*press+.42*arc(t,2.64,3.22),left:.66+spin*.52,right:.72+.56*wind+.46*press+.44*spin,rBend:.39,lBend:.13,prop:-.6*wind-.33*press-1.29*e(t,4.52,4.94),spread:.11+.16*spin});
  for(let i=0;i<3;i++){
   const [x,z]=who[i],b=3.49+i*.62,receive=i===0||!bad;
   const heal=receive?e(t,b,b+.16):0;
   D(x,z,{ally:true,hp:[.16,.34,.19][i]+(i===0?.16*e(t,1.11,1.21)+.13*e(t,2.44,2.58):0)+heal*(.23+.062*i),run:bad&&i===1?arc(t,3.12,4.1):0,t,size:i===0?1:.93});
   if(i===0){
    for(const j of [1.12,2.48])fxs.drum(x,.47,z,fly(t,j,j+.81));
    if(t>1.06&&t<3.09)fxs.cup(x-.56,2.17+.07*sin(t*6),z+.26,.95,t>2.49);
    const f=fly(t,.47,1.1);
    if(f>0&&f<1)fxs.cup(m(-3.6,x,f),1.41+.31*f+1.21*s(f),m(.44,z,f),1.2,false,.37*f);
    if(press>.01)H(x,1.29,z,2.37,2.12,0xffb561,press*.54);
   }
   if(receive&&heal>0&&t<5.45){
    fxs.drum(x,.71,z,fly(t,b,b+.98));
    fxs.cup(x+.576,2.12+.09*sin(t*7),z+.43,.89+.18*i,false,.28*i);
    fxs.burst(x,.81,z,fly(t,b,b+.68),mint,.77,6);
   }
   if(t>b-.58&&t<b&&(receive||i===1&&t<3.77)){
    const [xx,zz]=i===0?[-3.89,.42]:who[i-1];
    const u=fly(t,b-.58,b),sy=i===0?1.42:1.93;
    fxs.cup(m(xx,x,u),sy+(2.08-sy)*u+1.06*s(u),m(zz,z,u),1.19+.17*i,false,.82*u);
   }
  }
  if(t<3.35){
   D(2.62,1.84,{hp:.92-.16*e(t,2.41,2.58)-.16*e(t,2.91,3.06),hit:cue(t,2.51)+cue(t,2.99),size:.76,t});
   for(let i=0;i<2;i++){
    const f=fly(t,2.18+i*.48,2.54+i*.48);
    if(f>0&&f<1)B(m(-.73,2.59,f),1.24+.32*s(f),m(.21,1.84,f),.27,.23,.256,0x924426,.53,1,3.7*f);
   }
  }
  if(t>3.77&&bad)fxs.burst(.25,1.41,-.72,fly(t,3.76,4.45),0xffb754,.86);
 }
 function broadcaster(){
  const cleanse=bad?1.78:2.39,clear=win(t,cleanse-.24,cleanse,cleanse+.07,cleanse+.61);
  const target=1.06,ex=4.12,lockAt=bad?2.29:1.53,unpin=bad?4.62:2.38;
  const call=arc(t,.14,1.13),power=win(t,2.91,3.49,4.16,4.74),echo=bad?0:cue(t,4.39);
  pose({x:-3.79,clean:clear,boost:power,z:.42,left:.58+clear*1.42+power*.88,right:.81+call*.62+clear*1.45,spread:.17+.71*clear+.45*power,twist:.4*call+.26*echo,rBend:.11,lBend:.17,prop:.34*call+.21*echo,down:clear*.37+.44*echo,look:.22*clear,lean:.23*call-.21*power,y:.06+.063*sin(10*t)});
  fxs.riff(target,.47,fly(t,3.078,4.2),c);
  if(!bad){
   fxs.riff(target,.47,fly(t,2.38,3.03),mint);
   fxs.riff(ex,-.53,fly(t,4.39,5.17),gold);
  }
  D(target,.47,{ally:true,hp:.46,t,focus:power>.4});
  D(ex,-.53,{hp:.94-.083*e(t,1.17,1.34)-(bad?0:.21*e(t,4.08,4.2)+.11*e(t,4.35,4.52)),hit:cue(t,1.26)+(bad?0:cue(t,4.21)+echo),t});
  const shot=fly(t,.48,1.26);
  if(shot>0&&shot<1){
   const sx=m(-2.97,ex,shot),sz=m(.4,-.52,shot);
   fxs.riff(sx,sz,shot,0xf192fe);
   H(sx,1.28,sz,1.69,1.96,c,.46);
  }
  if(t>=lockAt-.15&&t<unpin+.48){
   const open=bad?0:e(t,unpin,unpin+.49);
   if(!bad||t<unpin)fxs.lock(target,1.41,1.11,open);
  }
  fxs.riff(-3.52,.33,fly(t,cleanse-.14,cleanse+.69),c);
  if(power>.03){
   H(-3.46,1.43,.53,2.63,2.54,c,power*.47);
   H(target,1.19,.64,2.27,2.51,bad?gold:mint,power*.41);
   fxs.riff(-3.16,.32,fly(t,3.19,4.51),gold);
   if(!bad)fxs.riff(target,.47,fly(t,3.41,4.73),mint);
  }
  if(!bad)for(const i of [0,1]){
   const u=fly(t,3.78+.22*i,4.15+.22*i);
   if(u>0&&u<1)fxs.bill(m(1.52,ex,u),1.09+.54*s(u),m(.47,-.53,u),-.39,u,1.16);
   fxs.burst(ex,1.14,-.53,fly(t,4.14+i*.239,4.66+i*.239),i?mint:gold,.68);
  }
 }
 function guardian(){
  const back=win(t,.19,.54,1.69,2.04),charge=e(t,1.94,2.52),roll=arc(t,1.93,2.56),spread=win(t,2.97,3.57,3.79,4.16);
  const close=e(t,3.77,4.17),sweep=e(t,3.89,4.28),brace=cue(t,2.55),bank=cue(t,4.18);
  const x=m(-3.91,-.79,charge);
  pose({x,open:spread,z:.37,right:.67+.32*back+spread*1.08,left:.52+.51*back+.77*spread,down:.48*back+.42*roll+.67*brace+.76*bank,spread:.05+.83*spread,pan:-.84*back,lean:.49*back+.44*roll+.28*bank,twist:.4*brace,run:roll,lTurn:-.12,look:-.37*bank,yaw:-2.13+.33*charge,size:1.1});
  if(t<2.18){
   for(let i=0;i<3;i++){
    const q=.66+.38*i;
    const f=fly(t,q-.34,q);
    if(f>0&&f<1)fxs.bill(m(1.84,-2.94,f),1.03+.21*i,.38,pi,f,.87);
    fxs.burst(-2.94,1+.22*i,.43,fly(t,q,q+.38),gold,.72,7);
   }
   for(const j of [-1,0,1])fxs.cab(x+1.09*back,.23+j*.86,1.57*back,pi*.5,.92,c,back*.34);
  }
  if(roll>.02)fxs.accent(x,.37,1,0,roll,c,2.12,t);
  for(const i of [-1,1]){
   const px=i===1?1.02:3.18,old=i===1?1.51:-1.42;
   const z=bad?old+i*1.47*e(t,3.13,3.74):m(old,.11+.22*i,sweep);
   D(px,z,{hp:.92-(i===1?.16*charge:0)-(bad?0:.16*close),run:bad?arc(t,3,3.92):0,hit:(i===1?brace:0)+(bad?0:bank),stun:bad?0:win(t,4,4.26,5.1,5.24),t});
  }
  const op=win(t,2.86,3.36,4.24,4.68);
  if(op>.008){
   const q=2.49-e(t,3.91,4.17)*1.81;
   for(const i of [-1,1]){
    const z=.14+i*q,h=(i===1?.79:1.21)*op*(1-.37*close);
    for(let j=0;j<4;j++){
     const xx=.48+1.03*j;
     fxs.cab(xx,z,h*(j===0||j===3?1.07:.84),i>0?0:pi,.956,c,.44*spread);
    }
   }
   if(!bad){
    fxs.paper(2.12,.13,fly(t,4.11,4.82),c,1.39);
    H(2.14,1.06,.21,3.82,2.95,0xffbf62,.659*bank);
   }
  }
 }
 function custodian(){
  const mop=win(t,.15,.76,.89,1.52),drive=win(t,.73,1.69,2.83,3.17),board=win(t,1.57,1.99,bad?4.39:2.62,bad?4.74:2.91),open=e(t,3.53,4.37),lean=arc(t,3.24,4.48);
  const x=-4.33+drive*1.22;
  pose({x,plow:lean,z:.57,y:.01,left:.54+board*.81,right:.36+mop*.78+.42*lean,prop:-.21*mop,pan:-.42*board,twist:mop*.38-.26*lean,lean:.27*mop-.18*board,spread:.06+.28*lean,down:.16*lean,roll:.07*mop,yaw:-1.97+.26*drive,size:1.04});
  if(t>.18&&t<1.59)fxs.wave(-3.42+mop*4.29,.21,t<.88?0:pi,2.62,t,mop*.83,c);
  if(board>.01)fxs.barrier(-1.17,.17,0,3.68,board*1.14);
  const tryDash=e(t,2.12,2.65),stopped=bad?0:cue(t,2.62);
  if(!bad)S(-1.07,.93,.33,fly(t,2.59,3.17),gold,10,.91);
  const pass=bad?e(t,2.46,3.69):0;
  const enX=bad?track([[0,2.11],[1.73,2.11],[2.64,-.91],[3.13,-2.35],[3.7,-2.45]],t):2.31-2.75*tryDash;
  const enZ=bad?track([[0,.64],[1.65,.64],[2.46,-2.31],[2.91,-2.37],[3.72,-.19]],t):.61+e(t,3.76,4.34)*2.29;
  D(enX,enZ,{hp:.93-(bad?0:.17*tryDash+.12*open),hit:stopped,stun:bad?0:win(t,2.58,2.65,3.11,3.34),run:arc(t,2.11,bad?3.62:2.68),t});
  D(2.61,-.66-open*2.17,{hp:.82-.14*open,hit:cue(t,4.17),t});
  const path=bad?0:e(t,3.74,5.28);
  D(m(.25,-3.16,path),-.42,{ally:true,hp:.29-.12*pass,size:.83,t,run:arc(t,3.65,5.24)});
  if(t>=3.17){
   const fade=1-e(t,4.49,5.21),edge=-2.68+open*6.87;
   fxs.wave(edge,.16,0,5.73,t,lean*1.19+.26*fade,c);
   if(open>.01){
    const xx=-2.68+open*3.43;
    fxs.spill(xx,.12,fade,open*6.93);
    for(let j of [-1,1])fxs.burst(2.58,.35,.26+j*1.68,fly(t,4.02,4.82),0x9af8ef,.96,6);
   }
  }
 }
 const run={printer,lecturer,archer,stapler,mechanic,courier,barista,broadcaster,guardian,custodian};
 run[id]();
 // The follow-through must be different even when the camera shows only the actor.
 const recover=arc(t,4.59,5.59),bounce=arc(t,4.71,5.05),delay=arc(t,4.96,5.4);
 if(bad){
  a.look-=recover*1.1;a.left-=.41*recover;a.right-=.34*recover;a.lean+=.47*recover;
  a.roll+=.145*delay;a.down+=.36*bounce;
 }else{
  switch(id){
   case 'printer':a.twist+=.42*recover;a.lift+=bounce*.57;a.look+=.24*delay;break;
   case 'lecturer':a.pan+=.42*recover;a.right+=.72*delay;a.lTurn-=.51*recover;break;
   case 'stapler':a.prop+=.61*bounce;a.lBend+=.73*recover;a.fire+=.53*delay;break;
   case 'archer':a.toolRoll+=.67*recover;a.right-=.21*recover;a.twist+=.52*delay;break;
   case 'courier':a.knee+=.22*delay;a.down+=.66*bounce;a.roll-=.15*delay;break;
   case 'mechanic':a.twist-=.63*recover;a.toolRoll-=.51*delay;a.lean-=.21*bounce;break;
   case 'barista':a.left+=1.33*recover;a.look-=.72*delay;a.roll+=.143*bounce;break;
   case 'broadcaster':a.clean+=.32*recover;a.spread+=.31*recover;a.y+=.199*bounce;break;
   case 'guardian':a.look-=.74*bounce;a.pan-=.43*delay;a.left+=.34*recover;break;
   case 'custodian':a.roll+=.184*bounce;a.right+=.49*recover;a.pan-=.63*delay;break;
  }
 }
 a.look+=.062*sin(t*3.1+.52);a.left+=.029*sin(4.87*t);a.right+=.034*cos(t*4.54);
 if(!solo)shadow(a.x,a.z,2.04*a.size,1.29*a.size,.48-a.y*.155);
 return a;
}
