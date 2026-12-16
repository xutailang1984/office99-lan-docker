// A controlled hit test and four real casts. The rig uses the player's studio LOD.
import {at,towards,clamp,pos} from '../lineup/practice.js';
import {Campus,unitHero,wound} from './battle.js';
import {CampusView} from './view.js';
import {playerModel} from './blocks.js';
import {W,H,ivory,lemon,fog,ink,lettering,ease,mix} from './titles.js';
const {round,min,max,sin,cos,PI}=Math;
export async function filmRepair(){
 const gl=document.getElementById('gl'),c=document.getElementById('screen').getContext('2d',{alpha:false});
 const v=new CampusView(gl,true),{rect,text,mark,gradient}=lettering(c);
 const cues=[],actions=[],titles=['四次受击','逐层复原'];
 let now=-1;
 const play=(name,volume,pitch,pan=.17)=>cues.push({at:+(now/30).toFixed(6),name,volume,pitch,pan,chapter:now<210?0:1});
 const emit=e=>{if(now>=0)play(e.name,e.volume,e.pitch,e.name==='porcelain'?-.38:.27)};
 const s=new Campus('barista',{bots:false,place:at(11,14.57),emit});
 const art=globalThis.O99_REPAIR_TEST||'printer';
 const u=s.add('hero',art,at(11,10),'ally',unitHero(art),{station:true,helper:true});
 const attacker=s.dummies[0];Object.assign(attacker,at(17.7,10.6));
 s.select(u);s.p.d=towards(s.p,u);
 await v.prepare(s,2);v.resize(W,H,1);
 const whole=await playerModel(art,2),base=v.rigs.get(u.id);
 base.root.removeFromParent();base.free();v.rigs.set(u.id,whole);v.scene.add(whole.root);
 const hitTimes=[30,68,106,146],heals=[[201,1],[251,3],[302,1],[353,3]];
 const update=()=>{
  const h=u.hp,prev=whole.damageRank??0;
  if(!now)play('film',.31,.86,-.09);
  if(hitTimes.includes(now+9)){
   s.fx('delivery',.3,{a:pos(attacker),b:pos(u),unit:attacker,enemy:u,side:'bot'});play('tray',.42,.79,.48);
  }
  if(hitTimes.includes(now)){
   s.harm(u,Math.round(u.max*.17),'true','陪练重击',attacker);
   play('hit',.78,.78+.025*prev);play('paperhit',.41,.754,-.13);
  }
  for(const [frame,slot] of heals)if(now===frame){
   if(!s.request(slot,null))throw Error('Missed heal '+now);
   actions.push({n:now,slot,cast:s.getCast(slot).name});
  }
  s.advance();
  if(h!==u.hp)actions.push({n:now,hp:u.hp,delta:u.hp-h,rank:wound(u)});
 };
 const camera=n=>{
  const f=ease(n/168),arc=ease((n-163)/50),pan=ease((n-232)/57),settle=ease((n-370)/42);
  const yaw=mix(.75,.94,f)+.48*arc-.68*pan+.085*settle;
  const span=6.58-1.62*f+8.62*arc-8.37*pan+1.36*settle;
  const shift=span*(.142+.106*(arc-pan));
  const pitch=.28+.045*f+.18*arc-.25*pan;
  return [u.x-shift*cos(yaw),u.z+shift*sin(yaw),span,1.23+.14*(arc-pan),yaw,pitch,true];
 };
 const render=async n=>{
  while(now<n){
   ++now;update();
   const old=whole.damageRank;
   v.draw(s,null,camera(now));
   if(whole.damageRank!==old){
    const restore=whole.damageRank<old;
    if(restore)play('latch',.45,.78+(4-whole.damageRank)*.071);
    actions.push({n:now,mesh:whole.damageRank,restored:restore,triangles:whole.kit.part.geometry.index.count/3});
   }
  }
  c.drawImage(gl,0,0,W,H);
  const repair=n>=190,life=u.hp/u.max,k=whole.damageRank;
  const accent=repair?'#78f3c2':lemon;
  rect(0,0,835,H,gradient(0,0,835,0,[[0,'#0a1a30fb'],[.45,'#10243df3'],[.67,'#122c43cd'],[1,'#10213700']]));
  mark(79,74,44);
  text(u.title+'   /   受击测试',79,326,34,fog,650);
  text(repair?'逐层复原':'四次受击',74,431,82,ivory,835);
  const sub=repair?(k>0?'续杯与茶水接龙交替治疗':'肩部与道具已复原'):(k>0?'肩部和道具逐层掉块':'观察肩部和随身道具');
  text(sub,80,522,36,accent,680);
  const l=round(life*100)+'%';
  text('生命值',80,713,32,fog,650);text(l,531,705,73,accent,800,'right');
  rect(80,774,452,19,'#87a1aa69',9.5);rect(80,774,452*life,19,accent,9.5);
  for(const q of [.35,.52,.7,.85])rect(80+452*q,774,4,19,ink);
  for(let i=0;i<4;i++)rect(80+i*39,838,28,28,i<4-k?ivory:'#305467',5);
  text(v.returns?'回填中':k?'缺损 '+k+' 层':'完整',252,856,30,ivory,650);
  const a=ease((n-406)/14);if(a>0){c.save();c.globalAlpha=a;rect(0,0,W,H,ink);c.restore()}
  return {n,life,k,title:u.title,hp:u.hp,returns:v.returns,chips:v.chips,slot:whole.kit.part.name};
 };
 return Object.assign(render,{actions,cues,titles});
}
