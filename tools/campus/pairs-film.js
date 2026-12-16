// Split view of independent inspection fixtures. A shared lens tracks each moving rig.
import {at,clamp} from '../lineup/practice.js';
import {Campus} from './battle.js';
import {CampusView} from './view.js';
import {choice,placeExhibit,sizeExhibit,dent} from './exhibits.js';
import {table} from './soundstage.js';
import {pairs} from './pairs.js';
import {W,H,ivory,lemon,ink,fog,lettering,ease,two} from './titles.js';
const {round,min,max,sin,cos,PI}=Math;
export async function filmPairs(){
 const gl=document.getElementById('gl'),c=document.getElementById('screen').getContext('2d',{alpha:false}),v=new CampusView(gl,true);
 const bench=table(v);
 const {rect,text,mark,gradient}=lettering(c);
 const cues=[],actions=[],titles=pairs.map(k=>k.title);
 let frame=-1,last=-1,g,idx,visible;
 const near=v.near.bind(v);
 v.near=o=>o?.kind?o===visible:near(o);
 const schedule=[27,73,122];
 const emit=(name,volume,pitch,pan,late=0)=>cues.push({at:+(frame/30+late).toFixed(5),name,volume,pitch,pan,chapter:idx});
 const build=async()=>{
  const pair=pairs[idx];
  g=[];
  for(const [j,k] of [pair.a,pair.b].entries()){
   const piece=choice(k),ink=j?.37:-.37;
   const point=at(11,10);
   const sim=new Campus('printer',{place:at(11+(j?-1:1)*9,11),settle:false,bots:false,emit:e=>emit(e.name,e.volume*1.18,e.pitch*(j?.933:1),ink)});
   const u=placeExhibit(sim,piece,point);
   if(!v.model){await v.prepare(sim,2);v.resize(W/2,H,1)}
   const rig=v.rigs.get(u.id);
   rig.face=undefined;
   g.push({sim,u,piece,j,rig,ink,size:sizeExhibit(rig,u),tag:(idx<5?piece.area+' · ':'')+u.title});
  }
 };
 const step=async()=>{
  ++frame;idx=Math.floor(frame/180);last=frame%180;
  if(!last){await build();emit(idx%2?'page':'cut',.32,.89,0)}
  for(const a of g){
   const {sim:s,u,j,ink}=a;
   s.t++;s.cleanup();s.hits=s.hits.filter(h=>s.t-h.t<32);
   const local=last-4*j;
   if(schedule.includes(local+4))emit('swing',.18,.75+.08*j,ink);
   if(schedule.includes(local)){
    const n=1+schedule.indexOf(local);dent(s,u,n);
    const small=u.kind==='minion',fort=u.kind==='tower'||u.kind==='core';
    if(n===3||fort||u.boss)emit(fort?'crush':u.boss?'shoulder':small?'drawer':'paperhit',n===3?.45:.28,n===3?.74:.87,ink,.043);
    if(n===3){
     const after=({cup:'porcelain',cart:'rollers',crate:'page',relay:'express',fan:'gear',roller:'tray',crab:'ratchet',boiler:'vent'})[u.art]||(fort?'cabinet':'socket');
     emit(after,.43,fort?.677:.88,ink,.195);
    }
    actions.push({frame,key:a.piece.key,n,hp:round(u.hp/u.max*100),kind:u.kind});
   }
   visible=u;
   const k=ease((last-9)/151),r=1-ease((last-130)/34);
   const hit=Math.max(...schedule.map(v=>Math.max(0,1-Math.abs(local-v-2)/7)));
   const yaw=(j?-1:1)*(.43+.52*k)+.14*(u.kind==='core'||u.kind==='tower'?1:0);
   const pitch=.39+.089*(1-k)+.027*sin(PI*k);
   bench.extent=max(a.size.wide*1.18,a.size.height*1.055);
   const span=bench.extent*(1.089-.14*r*k-.024*hit);
   a.span=span;
   const aim=a.size.top*(.5-.023*hit)-.038*span;
   v.draw(s,null,[u.x,u.z,span,aim,yaw,pitch,true]);
   if(s.hits.length&&s.hits.at(-1).t===s.t&&!v.chips)throw Error('Missing impact '+a.piece.key);
   c.drawImage(gl,j*W/2,0,W/2,H);
   a.chips=v.chips;
  }
 };
 const render=async n=>{
  while(frame<n)await step();
  const pair=pairs[idx];
  rect(0,0,W,236,gradient(0,0,0,236,[[0,'#08182af3'],[.45,'#092037af'],[1,'#08172c00']]));
  rect(0,771,W,309,gradient(0,771,0,H,[[0,'#10223800'],[.37,'#0a1c3296'],[1,'#07182af9']]));
  rect(958,0,4,H,'#081a2bda');
  mark(56,48,36);text('受击对照',351,67,33,fog,685);
  text('同等生命比例　/　分段重击',1851,69,32,ivory,680,'right');
  for(const {u,j,tag,piece}of g){
   const x=63+j*960;
   const col=idx<5?(j?'#ffab8d':'#82d6ff'):(j?'#ffd47a':'#88ffd4');
   c.save();c.shadowColor='#0b2434cc';c.shadowBlur=10;
   text(tag,x,149,48,ivory,808);
   const hp=round(u.hp/u.max*100),r=hp/100;
   text(hp+'%',x,915,57,col,825);
   text(hp>66?'完整':hp>32?'局部缺损':hp?'重度破损':'击破',x+184,919,36,ivory,733);
   c.restore();rect(x+385,911,434,18,'#14273cef',8);
   if(hp)rect(x+385,911,434*r,18,col,8);
   for(const k of [.35,.7])rect(x+385+434*k,911,4,18,'#152b3a');
  }
  rect(0,978,W,102,'#0b1e32');
  text(two(idx+1)+' / 09',62,1026,30,fog,660);
  text(pair.area,251,1026,36,lemon,765);
  text(pair.line,508,1025,36,ivory,620,'left',1337);
  for(let j=0;j<9;j++)rect(63+200*j,1065,191,5,j===idx?lemon:'#ffffff33',2);
  const f=ease((last-168)/12);
  if(f>0)rect(0,0,W,H,'rgba(5,17,32,'+f+')');
  return {n,idx,title:pair.title,states:g.map(({u,chips,span})=>[u.art,round(100*u.hp/u.max),chips,+span.toFixed(2)])};
 };
 return Object.assign(render,{cues,actions,titles});
}
