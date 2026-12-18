// One simulated tick per frame, no edits to health, targets or cooldowns.
// Use the same button events and drill as the playable web candidate.
import {courtCombos as combos,input,performDemo} from '../lineup/inputs.mjs';
import {drills,clamp,HZ} from '../lineup/practice.js';
import {Campus,ids} from './battle.js';
import {CampusView} from './view.js';
import {bars} from './overlay.js';
import {W,H,ivory,lemon,fog,ink,lettering,ease,two} from './titles.js';
export const leads=Array(10).fill(0);
const shots=[
 [-37.65,7.33,16.23,-.21,.816],[-36.74,7.2,17.33,.165,.873],[-36.23,7.34,18.14,-.037,.758],
 [-38.3,9.4,17.7,.614,.938],[-36.67,7.18,16.64,-.214,.83],[-34.32,7.78,17.9,.13,.982],
 [-39.32,9.4,16.13,-.28,.949],[-38.65,8.98,16.84,.16,.927],[-35.97,7.11,18.53,-.14,.785],[-36.71,6.94,18.74,.036,.91]
];
export const orders=id=>id==='custodian'?
 [...combos[id].slice(0,4),[3,16],[-1,25],[1,18],[2,12]]:combos[id];
export async function filmLive(){
 const gl=document.getElementById('gl'),c=document.getElementById('screen').getContext('2d',{alpha:false});
 const v=new CampusView(gl,true),{rect,text,mark,gradient}=lettering(c);
 // The three stationary helpers stand in front of the jump and bank shots.
 // Keep their simulation and the active targets intact, hide them only from
 // these two camera angles.
 const order=ids(),titles=order.map(k=>O99_ROSTER.heroes[k].name),actions=[],cues=[];
 const mint='#84f3ce';
 let now=0,i=-1,s,feed,goal,slots,landed=null;
 const near=v.near.bind(v);
 v.near=u=>!(u?.helper&&(i===3||i===5))&&near(u);
 const emit=e=>cues.push({at:+(now/HZ).toFixed(5),name:e.name,volume:e.volume,pitch:e.pitch,pan:clamp((e.x-shots[i][0])/10,-.68,.68),chapter:i});
 const reset=async k=>{
  i=k;now=i*180;
  const id=order[i];
  s=new Campus(id,{emit});goal=drills[id][3];landed=null;
  await v.prepare(s,2);v.resize(W,H,1);
  let t=leads[i];slots=orders(id).map(([slot,gap])=>{
   const input={t,slot};t+=gap;return input;
  });
  feed=0;cues.push({at:i*6,name:'cut',volume:.22,pitch:.93,pan:0,chapter:i});
 };
 const render=async n=>{
  const j=n%180,idx=Math.floor(n/180);
  if(i!==idx)await reset(idx);
  const {id}=s;
  while(s.t<=j){
   now=180*i+s.t;
   const q=slots[feed];
   if(q&&s.t===q.t){
    const ok=input(s,q.slot);
    if(!ok)throw Error(id+' '+s.t+' '+s.note);
    const label=q.slot<0?'助跑':q.slot?s.getCast(q.slot).name:'普攻';
    actions.push({i,id,t:s.t,slot:q.slot,label});q.label=label;feed++;
   }
   performDemo(s);s.advance();
   if(landed==null&&s.stats.badges.includes(goal))landed=s.t;
  }
  const [x,z,width,yaw,pitch]=shots[i],curve=ease(j/179);
  const move=i===8||i===5?1.35:0;
  const dz=i===5?1.38*ease((j-41)/75):i===9?-.82*ease((j-74)/62):0;
  v.draw(s,null,[x+move*(2*curve-1),z+dz,width*(1.06-.109*curve),1.02,yaw+(i%2?1:-1)*.087*(curve-.5),pitch,true]);
  c.drawImage(gl,0,0,W,H);
  bars(c,v,s,{film:true,stats:false});
  rect(0,0,W,282,gradient(0,0,0,282,[[0,'#061b32f5'],[.47,'#071f39a5'],[1,'#0c293400']]));
  rect(0,699,W,381,gradient(0,699,0,H,[[0,'#071a3200'],[.45,'#071e36cf'],[1,'#07182cfe']]));
  mark(62,40,36);
  text('试验花园　/　原速连招　·　练习冷却',336,59,31,ivory,660);
  text(two(i+1)+' / 10',1854,61,33,ivory,760,'right');
  text(titles[i],64,153,66,ivory,835);
  const result=s.batch,ok=landed!==null;
  text(O99_ROSTER.heroes[id].demo[Math.min(2,Math.floor(feed*2.8/slots.length))],65,881,50,ivory,800,'left',945);
  const keys=['普攻','Q','E','R'];
  let at=65;
  for(const [m,item]of slots.entries()){
   const active=m===feed-1,did=m<feed,wide=item.slot?92:114;
   rect(at,947,wide,66,active?lemon:did?'#458081':'#31495edb',14);
   text(keys[item.slot]||'助跑',at+wide/2,981,item.slot?38:31,active?ink:did?ivory:'#b6cdd8',805,'center');
   at+=wide+11;
  }
  if(feed)text(slots[feed-1].label,at+15,981,32,lemon,745,'left',300);
  rect(1246,842,608,180,'#0a2439dc',23);
  const heard=id==='broadcaster';
  const color=ok?mint:fog;
  rect(1278,867,12,24,ok?mint:lemon,2);
  text(ok?goal+'已触发':'等待联动',1304,880,28,color,735);
  text(heard?'试验花园':s.log.some(row=>row.kind==='prop'&&row.what==='伤害')?'含道具伤害':'实际结算',1820,880,26,'#b4ccda',615,'right');
  const counts=[['伤害',result?.damage],['命中',result?.count],
   heard?['解控',+s.stats.badges.includes('解控')]:id==='mechanic'?['治疗',result?.healing]:['控制',result?.cc]];
  for(const [col,[name,amount]]of counts.entries()){
   const px=1277+col*194;
   text(name,px,966,28,fog,670);
   text(String(amount||0),px+155,964,46,ivory,822,'right',105);
  }
  for(let k=0;k<10;k++){
   const px=65+180*k;rect(px,1055,163,5,'#bbdbe952',2);
   if(k<=i)rect(px,1055,163*(k===i?(j+1)/180:1),5,k===i?lemon:'#badadd',2);
  }
  if(i===9&&j>172)rect(0,0,W,H,'rgba(6,25,44,'+ease((j-172)/7)+')');
  const state={n,i,id,t:s.t,feed,goal,landed,damage:result?.damage||0,hits:result?.count||0,cc:result?.cc||0,healing:result?.healing||0,chips:v.chips};
  if(j===179){
   if(!ok||feed!==slots.length||s.stats.acts.slice(1,4).some(a=>!a))throw Error(id+' missing interaction');
   actions.push({...state,complete:true,badges:s.stats.badges,inputs:s.stats.acts,records:s.log});
  }
  return state;
 };
 return Object.assign(render,{cues,actions,titles});
}
