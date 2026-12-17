// Film the same courses, meshes and damage events as the standalone play build.
// Playback is indexed by the simulation clock, independent of the encoder's speed.
import {at,dist,pos,clamp} from '../lineup/practice.js';
import {Campus,hpStage} from './battle.js';
import {League,clockLabel} from './match.js';
import {CampusView} from './view.js';
import {bars} from './overlay.js';
import {W,H,ivory,lemon,fog,ink,lettering,ease,two,mix} from './titles.js';
const {min,max,round,floor,sin,PI}=Math;
const cast=(time,slot,x,z)=>({time,slot,aim:x==null?null:at(x,z)});
const schedule=a=>Object.entries(a).map(([i,j])=>cast(+i,j));
const clips=[
 ['天台花园','三路贯通，两座办公楼隔河相望','天台全景','printer',1,[]],
 ['河心交锋','片盘先控，五色聚焦后转向放映','中路 · 投影讲师','lecturer',1,schedule({6:2,24:1,41:3,160:2,178:1})],
 ['打穿纸箱','整页推印沿途直击三件道具','投递站 · 印章术师','printer',at(38.67,-4.21),[cast(17,1,34.3,-5),cast(124,1,34.3,-5)]],
 ['弹簧夹雷','夹雷正面击退文件车，落点留下侦察夹','投递站 · 速印弩手','stapler',at(37.32,-9.5),[cast(22,2,33.5,-9.5),cast(75,0),cast(139,2,33.5,-9.5)]],
 ['一递四件','五色聚焦打碎分拣机，引发连锁反应','分拣花园 · 投影讲师','lecturer',10,[cast(24,1)]],
 ['正面接招','加速跳砸沉默，开柜追击后跃起裁决','试验花园 · 档案铁卫','guardian',0,schedule({10:1,21:0,45:2,78:3,118:0,156:0,193:0})],
 ['卸下钳甲','跃砸接跺地，连续普攻打落钳甲','审计蟹池 · 检修斗士','mechanic',2,schedule({4:1,14:3,38:2,50:0,62:0,74:0,86:0,98:0,110:0,128:4,142:2,156:0})],
 ['拆开锅炉','空投后接五刺，打开锅炉侧盖','沸腾水站 · 外勤影客','courier',3,schedule({4:3,29:2,61:0,92:0,124:0,137:2,167:4})],
 ['高地争夺','英雄轮流扛塔，攻破最后一道防守','5 对 5 · 人机实录','lecturer',0,[]],
 ['核心瓦解','打通中路，合力拆除红方核心','5 对 5 · 人机实录','lecturer',0,[]]
];
function camera(i,a,s){
 const t=ease(a/209);
 switch(i){
 case 0:{
  const f=ease((a-49)/156);
  return [mix(-14,0,f),0,244*(22/244)**f,mix(.2,1,f),.14*sin(f*PI),mix(1.497,.833,f),true];
 }
 case 1:return [-1.61,1.97,mix(23.4,20.69,t),1.06,mix(.49,.92,t),.758,true];
 case 2:return [mix(35.6,34.76,t),-4.23,mix(14.3,11.78,t),1.132,mix(PI-.315,PI+.031,t),mix(.89,.661,t),true];
 case 3:return [mix(34.4,33.1,t),-9.5,mix(12.03,11.26,t),.92,mix(.083,-.31,t),.718,true];
 case 4:return [-39.73,-2.09,mix(15.45,13.78,t),.92,mix(PI+.22,PI+.046,t),mix(.941,.814,t),true];
 case 5:return [mix(-36.9,-33.8,t),7.21,mix(16.7,15.12,t),1.26,-.179+.27*t,.721,true];
 case 6:return [-20.58,-29.95,mix(15.5,11.52,t),1.16,mix(.3,.64,t),mix(.756,.674,t),true];
 case 7:return [19.39,30.19,mix(12.67,14.08,t),1.39,mix(.265,.56,t),mix(.721,.818,t),true];
 case 8:return [32.81,-32.76,mix(24.78,22.68,t),1.59,mix(.4,.67,t),.855,true];
 case 9:return [48.57,-48.9,mix(22.13,19.15,t),1.6,mix(.48,.874,t),mix(.795,.64,t),true];
 }
}
const badge=['三路 · 双河湾','控制与命中','多件直击','推移距离','连锁反应','防守与反击','首领战损','击破补给','中路高地塔','红方核心'];
function lower(i,j,s,boss,fort){
 switch(i){
  case 0:return j<45?'天台花园':j<104?'三路与河湾':'进入河心桥';
  case 1:return s.marks.show?'转动放映方向':s.marks.vortex?'片盘展开':'桥头交锋';
  case 2:return s.batch?.direct?.size===3?'滚印一次直击三箱':s.batch?.damage?'纸箱破了角':'纸箱阵列';
  case 3:return s.log.some(q=>q.what==='位移')?'文件车被击退':'对准文件车';
  case 4:return s.batch?.objects>=4?'直击一件，连锁三件':s.batch?.objects?'相邻分拣机接力':'先打出缺口';
  case 5:return s.stats.badges.includes('沉默')?'跳砸沉默后展开柜门':'准备上门催办';
  case 6:return ['贴身追击','钳壳缺角','钳甲松脱','巨蟹解体'][hpStage(boss)];
  case 7:return ['接近锅炉','外壳开裂','侧盖脱落','锅炉解体'][hpStage(boss)];
  case 8:return fort.hp?'兵线进塔':'打开中路高地';
  case 9:return s.result?'蓝方胜利':'最后一座核心';
 }
}
export async function filmMap(){
 const gl=document.getElementById('gl'),c=document.getElementById('screen').getContext('2d',{alpha:false});
 const v=new CampusView(gl,true),{rect,text,mark,gradient}=lettering(c);
 const cues=[],actions=[],titles=clips.map(q=>q[0]);
 let i=-1,a=-1,s,boss,fort,now,focus,capturing=false;
 const emit=e=>{
  if(!capturing)return;
  const pan=clamp((e.x-focus.x)/11,-.69,.69);
  cues.push({at:+(now/30).toFixed(5),name:e.name,volume:e.volume,pitch:e.pitch,pan,chapter:i});
 };
 const begin=async n=>{
  i=n;a=-1;capturing=false;
  const [title,_,__,id,place]=clips[i];
  boss=fort=null;
  if(i<8){
   s=new Campus(id,{place,emit});
   if(i===6||i===7){
    boss=s.selected;
    s.jump(at(boss.x-2.01,boss.z+1.10),false);s.select(boss);
   }
   if(i===2)s.select(s.stuff.find(u=>u.x===34.3&&u.z===-5));
   if(i===3)s.select(s.stuff.find(u=>u.x===33.5&&u.z===-9.5));
  }else{
   const timing=globalThis.O99_MATCH_CUT;
   if(!timing?.hero||!Number.isInteger(timing.seed))throw Error('Missing siege replay');
   if(i===8||!s?.match)s=new League(timing.hero,{autoplay:true,emit,seed:timing.seed});
   const arrival=i===8?timing.tower:timing.core;
   fort=s.forts.find(u=>u.side==='bot'&&(i===8?u.kind==='tower'&&u.l===1&&u.j===0:u.kind==='core'));
   const from=arrival-(i===8?138:177);
   if(!fort||from<=s.t)throw Error('Missing siege footage '+title);
   while(s.t<from&&!s.result)s.advance();
   if(s.t!==from||!fort.hp)throw Error('Invalid seek '+s.t);
   actions.push({i,from,arrival,target:fort.id,hp:fort.hp,who:timing.times});
  }
  focus=fort||boss||pos(s.p);
  await v.prepare(s,2);v.resize(W,H,1);capturing=true;
 };
 const render=async n=>{
  const index=floor(n/210),j=n%210;
  if(i!==index)await begin(index);
  const [title,caption,area,,,seq]=clips[i];
  while(a<j){
   ++a;now=i*210+a;
   if(!a)cues.push({at:now/30,name:i===0?'page':'cut',volume:.273,pitch:.879,pan:-.156,chapter:i});
   if(i===2&&a===147)s.go(at(33.17,-5.21));
   if(i===4&&a===118)s.go(at(-40.18,-3.68));
   if(a===107&&i===0)cues.push({at:now/30,name:'swing',volume:.417,pitch:.77,pan:0,chapter:i});
   for(const e of seq)if(e.time===a){
    const ok=s.request(e.slot,e.aim);
    actions.push({i,frame:now,slot:e.slot,ok,why:ok?'':s.note});
   }
   if(i===1&&s.marks.show){
    const d=s.marks.show.goal||s.p.d,r=Math.atan2(d.z,d.x)+.017*Math.cos(a/18);
    s.steer(at(Math.cos(r),Math.sin(r)));
   }
   s.advance();
   for(const h of s.hits)if(h.t===s.t&&h.crack){
    actions.push({i,frame:now,t:s.t,subject:h.art,unit:h.id,side:h.side,stage:h.stage,actual:round(h.value)});
   }
  }
  if(i>7&&j===195&&fort.hp)throw Error('Missed destruction '+title);
  const shot=camera(i,j,s);v.draw(s,null,shot);
  c.drawImage(gl,0,0,W,H);
  if(i&&![2,3,4].includes(i))bars(c,v,s,{film:true,stats:i<8});
  const open=i===0&&j<111;
  if(open){
   c.save();c.globalAlpha=1-ease((j-46)/61);
   rect(0,0,1012,H,gradient(0,0,1012,0,[[0,'#092637f9'],[.46,'#11263de8'],[1,'#10213700']]));
   mark(83,86,46);text('天台花园',79,437,102,ivory,840);
   text('办公室里的三路战场',84,562,44,lemon,700);
   text('两座基地　十八座塔',86,703,34,fog,635);
   text('十二处营地　两位河道首领',86,766,34,fog,635);
   c.restore();
  }
  if(!open||j>46){
   c.save();if(open)c.globalAlpha=ease((j-46)/61);
   rect(0,0,W,191,gradient(0,0,0,191,[[0,'#071b32cf'],[.44,'#09203691'],[1,'#09203600']]));
   rect(0,742,W,338,gradient(0,742,0,H,[[0,'#071d3200'],[.54,'#071a32b5'],[1,'#07182df5']]));
   mark(66,47,39);
   text(area,354,69,35,ivory,710);
   text(two(i+1)+' / 10',1851,68,35,ivory,730,'right');
   if(i>=8)text(clockLabel(s.finishAt||s.t),1599,69,36,lemon,780,'right');
   c.shadowColor='#132637cd';c.shadowOffsetY=2;c.shadowBlur=12;
   text(lower(i,j,s,boss,fort),69,916,57,ivory,815,'left',1220);
   text(caption,71,1002,36,fog,660,'left',1220);
   let result=badge[i];
   if(i===2&&s.batch?.objects)result=s.batch.objects+' 件击碎';
   if(i===3&&s.log.find(q=>q.what==='位移'))result='推移 '+s.log.find(q=>q.what==='位移').value.toFixed(1)+' 格';
   if(i===4&&s.batch?.links)result='连锁 '+s.batch.links+' 件';
   if(i===5&&s.stats.blocked>0)result='格挡 '+round(s.stats.blocked);
   if(boss||i>=8){const u=i>=8?fort:boss;result=u.title+'　'+Math.ceil(100*u.hp/u.max)+'%'}
   text(result,1852,960,40,lemon,790,'right',532);
   c.restore();
  }
  for(let idx=0;idx<10;idx++){
   const px=70+179*idx;
   rect(px,1058,166,5,'#badbe466',2);
   if(idx<=i)rect(px,1058,166*(idx===i?(j+1)/210:1),5,idx===i?lemon:ivory,2);
  }
  const fade=i===9?ease((j-204)/6):0;
  if(fade>0){c.save();c.globalAlpha=fade;rect(0,0,W,H,ink);c.restore()}
  return {n,i,frame:j,t:s.t,id:s.id,label:lower(i,j,s,boss,fort),chips:v.chips,visible:v.visible.length,
   bars:s.hits.length,damaged:s.hits.map(h=>h.art),tower:fort?.hp,life:boss?.hp,objects:s.batch?.objects,badges:s.stats.badges.slice(),result:s.result,score:s.scores};
 };
 return Object.assign(render,{cues,actions,titles});
}
