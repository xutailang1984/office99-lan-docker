// All coordinates use the combat simulator's X/Z plane. Maps and miniatures consume the same data.
import {at,clamp,dist,onSegment,towards,shift} from '../lineup/practice.js';
import {encamp,nests} from './habitats.js';
export const edge=65;
export const hub=at(-51,51);
const shape=(x,z,w,h,style)=>({x,z,w,h,style});
export const rotate=(p,s=-1)=>({...p,x:p.x*s,z:p.z*s});
export const mirror=p=>({...p,x:-p.z,z:-p.x,...(p.w?{w:p.h,h:p.w}:{})});
const upper=[hub,...[[-57,41],[-57,-42],[-54,-49],[-49,-54],[-42,-57],[41,-57]].map(([x,z])=>at(x,z)),rotate(hub)];
export const lanes=[upper,[hub,at(0,0),rotate(hub)],upper.map(mirror)];
export const claims=[['对抗路','档案长廊'],['中路','跨河连廊'],['发育路','快递大道']];
export const bases=[],turrets=[],walls=[],grass=[],sites=[],props=[],pads=[],heal=[];
export const isIn=(p,r,pad=0)=>Math.abs(r.x-p.x)<=r.w*.5+pad&&Math.abs(r.z-p.z)<=r.h*.5+pad;
export const hiding=p=>grass.find(v=>isIn(p,v));
export const laneDist=p=>Math.min(...lanes.map(path=>Math.min(...path.slice(1).map((q,j)=>onSegment(q,path[j],p)))));
// The shallow diagonal stays open from one end to the other. Both bays
// branch off the river. Never draw the river as going through a wall.
export const pools=[at(-20,-30),at(20,30)];
export const channelWidth=t=>8.8+1.12*Math.cos(t*.146)+.69*Math.cos(t*.41);
export const water=p=>Math.abs(p.x-p.z)<channelWidth(p.x+p.z)&&Math.abs(p.x+p.z)<122||
 pools.some(v=>dist(v,p)<6.4);
export const plateau=p=>Math.max(-p.x,p.z)>=27&&Math.min(-p.x,p.z)>=28&&p.z-p.x>=71?1:
 Math.min(p.x,-p.z)>=28&&p.x-p.z>=71?-1:0;
export const ramps=[[-57,29,0],[-36,36,1],[-29,57,2]];
export const deck=at(-37,7);
export const door=at(-40.6,7.5);
for(const sign of [1,-1]){
 const r=p=>rotate(p,sign),side=sign>0?'ally':'bot';
 bases.push({...r(hub),side});
 const cornerWalls=[
  [-63.5,29,3,3.6,'gate'],[-46,29,12,3.6,'gate'],[-40.5,32.7,4.6,3.8,'gate'],
  [-46,23,8.3,2.9,'cedar'],[-37.1,23,3.3,4.1,'shelf'],
  [-28.5,17,8,3.5,'shelf'],[-23,11.25,3,8,'cedar'],[-13,5.4,6,2,'desk'],
  [-47,8,3,12,'desk'],[-39,14,9,2,'cedar'],[-34,-.1,8,2.4,'shelf'],
  [-27,3,2.5,8,'cedar'],[-16,-6,6,3,'cedar'],[-20.8,-11.3,3,5.6,'desk'],
  [-43,-7,12,3,'cedar'],[-46,-13,3,9,'shelf'],[-38,-22,3.5,11,'cedar'],
  [-43,-27,6.5,3,'desk'],[-48,-35,7,3,'cedar'],[-36,-14,8,2.4,'shelf'],
  [-10.2,-2.15,2.2,3.3,'desk']
 ];
 const groundCover=[
  [-50.6,15.2,3.4,6,'lane'],[-39.5,19.45,4.4,2.2,'gate'],[-48.3,-2.3,3.8,5.2,'lane'],
  [-50.4,-28.7,3.2,6.2,'lane'],[-34.25,-19.7,3.64,5.1,'watch'],[-24.24,-14.4,3.55,2.68,'watch'],
  [-26.8,9.2,2.5,3,'entry'],[-15,1,5,3,'entry'],[-8.15,2.06,2.5,3.3,'mid'],
  [-61.7,-34,2.9,8.4,'lane'],[-61.7,-13,2.9,6.7,'lane']
 ];
 for(const [l,flip] of [[0,v=>v],[2,mirror]]){
  const f=p=>r(flip(p));
  for(const item of cornerWalls){
   const [x,z]=item;
   if(l===2&&(x===-38||x===-36&&z===-14))continue;
   walls.push(f(shape(...item)));
  }
  for(const [x,z,w,h,role] of groundCover){
   const p=l===2&&role==='watch'&&x>-30?shape(-23.28,-15.24,3.4,3.4,'leaf'):shape(x,z,w,h,'leaf');
   grass.push({...f(p),role});
  }
  // The archive has a deep flank. The delivery side trades it for a
  // shorter pocket and a wider approach to the neutral coin.
  for(const [x,z,w,h,role] of [
   [-51,-45.4,3.3,l===0?6.8:4.3,'flank'],[-62.1,-47.8,3.1,l===0?8.6:5.6,'flank'],
   [-40.2,-35.8,4.2,3.4,'river'],[-8.87,-5.79,3.52,2.42,'river']
  ])grass.push({...f(shape(x,z,w,h,'leaf')),role});
  for(const [j,z]of [29,0,-32].entries())turrets.push({...f(at(-57,z)),side,l:sign>0?l:2-l,j});
  const main=l===0?'frost':'ember';
  for(const [x,z,w,h] of l===0?[[-35.5,-9.65,3,6.3],[-30.05,-11.5,7.9,2.6]]:
    [[-35.4,-8,3.2,6.2]])
   walls.push({...f(shape(x,z,w,h,'dock')),main});
  for(const [x,z,kind]of [[-52,-22,'crate'],[-51,-20,'crate'],[-52.1,-18,'cart'],[-47,-32,'cup'],[-37,-30.48,'cart'],[-34.85,-30.5,'cup'],[-33.4,-4,'crate'],[-30.64,-3.75,'crate'],[-20.13,-15.68,'cup'],[-17.8,3.6,'cart'],[-19.5,6.2,'crate'],[-26,13,'cup'],[-39.5,19,'cart'],[-48,18.8,'crate'],[-60,9,'cup'],[-51.5,37.1,'cart']])props.push({...f(at(x,z)),kind});
  heal.push({...f(at(-53.4,-28.8)),side});
 }
 for(const [j,x]of [36,23,12.5].entries())turrets.push({...r(at(-x,x)),side,l:1,j});
 heal.push({...r(at(-16.8,13.6)),side});
 for(const [x,z,w,h,kind]of [
  [-62,49,2,9,'shelf'],[-49,62,9,2,'shelf'],
  [-19.8,-36.6,9.8,2.6,'ruin'],[-13.65,-31.375,2.5,7.85,'ruin'],[-15.05,-26.45,4.9,2,'ruin'],
  [-26.2,-34.95,3,3.4,'ruin'],[-30.85,-39.52,3.2,3.5,'cedar'],
  [-30.45,-21.3,3.6,4.2,'cedar'],[-34.75,-26.45,3,2.5,'shelf']
 ])walls.push(r(shape(x,z,w,h,kind)));
 for(const [x,z,w,h]of [[-30.55,-27.25,3.8,3.54],[-20.1,-24.75,3.9,2.3],[-9.15,-16.25,2.65,4.3],[-15.45,-11.2,3.72,2.62]])
  grass.push({...r(shape(x,z,w,h,'leaf')),role:'pit'});
 for(const [code,x,z,zone,parent]of nests)sites.push(encamp(code,sign*x,sign*z,side,zone,parent));
 for(const [x,z,k]of [[-36.5,5,'crate'],[-34.3,5,'crate'],[-32.1,5,'crate'],[-36.3,9.5,'cup'],[-33.5,9.5,'cart'],[-30.7,9.5,'cup'],[-5.1,-3.7,'cup'],[-3.4,-5.5,'cart'],[-54,54,'crate'],[-45,46,'cup']])props.push({...r(at(x,z)),kind:k,studio:Math.abs(x)>30&&Math.abs(z)<10});
 for(const [x,z,kind] of [[-43.3,-3,'crate'],[-40.85,-3,'relay'],[-38.36,-3,'relay'],[-35.95,-3,'cup'],[-51.32,-25,'relay'],[-48.22,-24.5,'cup']])
  props.push({...r(at(x,z)),kind,ring:true});
 pads.push({...r(deck),side});
}
sites.push(encamp('ferry',-48,-48,null,'side'),encamp('coin',48,48,null,'side'));
sites.push({...pools[0],kind:'crab',side:'neutral',boss:true},{...pools[1],kind:'boiler',side:'neutral',boss:true});
export const jumps=[
 ['试验花园',door,'纸箱、瓷杯、文件车与三位陪练'],
 ['河心桥',at(-5.2,4.8),'中路交锋与两侧河草'],
 ['审计蟹池',at(-24.2,-27.6),'拆卸巨蟹外壳'],
 ['沸腾水站',at(24.2,27.6),'击破热水炉侧罩'],
 ['档案长廊',at(-56.4,-42.2),'对抗路与近侧草丛'],
 ['快递大道',at(42.2,56.4),'发育路与运输兵'],
 ['蓝方高地',at(-47.2,51.2),'补给、出发与核心防守'],
 ['红方前哨',at(3.8,-50.3),'观察防御塔与推线'],
 ['咖啡园',at(-42.8,-15.6),'小型中立机械与可破坏物'],
 ['投递站',at(40.6,-7.5),'成组货箱与穿透试验'],
 ['分拣花园',at(-40.85,.52),'金色分拣机会依次带动附近的道具'],
 ['返件花园',at(40.85,-.52),'试试从另一端引发连锁反应']
];
export function region(p){
 let nearest='',limit=8.2;
 for(const [label,v] of jumps){const n=dist(v,p);if(n<limit){nearest=label;limit=n}}
 if(nearest)return nearest;
 if(dist(p,rotate(deck))<9)return '投递花园';
 if(plateau(p))return plateau(p)>0?'蓝方高地':'红方高地';
 const nearestCamp=sites.find(a=>a.code&&dist(a,p)<4.25&&!a.minor);
 if(nearestCamp)return nearestCamp.title+(nearestCamp.owner?'营地':'');
 if(water(p))return '天台水道';
 if(laneDist(p)<=5)return claims[Math.abs(p.x+p.z)<9?1:p.x+p.z<0?0:2][1];
 return (p.x<p.z?'我方':'敌方')+((p.x<p.z)===(p.x+p.z<0)?'蓝区':'红区');
}
export function safe(p,r=.61){
 return Math.max(Math.abs(p.x),Math.abs(p.z))<edge-r&&!walls.some(w=>isIn(p,w,r));
}
export function open(p){
 if(safe(p))return at(p.x,p.z);
 for(let i=.5;i<26;i+=.5)for(let j=0;j<24;j++){
  const a=at(clamp(p.x+i*Math.cos(j*Math.PI/12),1-edge,edge-1),clamp(p.z+i*Math.sin(j*Math.PI/12),1-edge,edge-1));
  if(safe(a))return a;
 }
 return at(0,0);
}
export function pathAt(path,progress,offset=0){
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],n=dist(a,b);
  if(n>=progress||i===path.length-1)return shift(a,towards(a,b),Math.min(n,progress),offset);
  progress-=n;
 }
}
export function lineAt(side,l,n,offset=0){
 return side==='ally'?pathAt(lanes[l],n,offset):rotate(pathAt(lanes[2-l],n,offset));
}
export const lengths=lanes.map(l=>l.slice(1).reduce((n,p,i)=>n+dist(p,l[i]),0));
