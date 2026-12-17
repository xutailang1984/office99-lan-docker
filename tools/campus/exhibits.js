// Inspection fixtures share the real shells and hit calls. Keep these out of match state.
import {at} from '../lineup/practice.js';
import {propNames,hpStage} from './battle.js';
import {wildlife} from './habitats.js';
const specimens=new Map(['spool','breeze','frost','ember','file','vault','mail','parcel','ferry'].map(code=>[wildlife[code][1],code]));
const range=(arts,side)=>arts.map(art=>({
 art,side,key:art+'-'+side,title:propNames[art]||wildlife[specimens.get(art)]?.[0],
 area:({ally:'蓝方',bot:'红方',neutral:'野区',test:'道具'})[side]
}));
const forces=['runner','glider','carrier','tower','core'];
export const exhibits=[...range(forces,'ally'),...range(forces,'bot'),...range([...specimens.keys(),'crab','boiler'],'neutral'),...range(['crate','cup','cart','relay'],'test')];
export const choice=id=>exhibits.find(v=>v.key===id);
export const fixtureHp=[100,66,32,0];
export function placeExhibit(s,piece,point,level=0){
 const u=s.everyone.find(x=>x.art===piece.art&&x.side===piece.side&&!x.station);
 if(!u)throw Error('No matching unit '+piece.key);
 Object.assign(u,point,{d:at(0,1),home:{...point},stride:0,hp:u.max*fixtureHp[level]/100,died:-500,hidden:null,combat:-30});
 u.stage=hpStage(u);
 return u;
}
export function sizeExhibit(rig,u){
 const top=rig.top,span=({core:7.25,tower:6.7,glider:2.54,carrier:3.14,runner:2.68,crab:7.3,boiler:6.6,fan:3.1,roller:3.44,cart:2.79,cup:2.55,crate:2.82,relay:2.85,chiller:4.5,roaster:4.6,clock:4.1,gull:4})[u.art]||3.85;
 return {top,wide:Math.max(top*1.11,span),height:Math.max(top*1.69,span*.9)};
}
export function dent(s,u,next){
 s.harm(u,next===3?u.hp:u.max*.34,'true','受击检视');
 u.resetAt=0;
}
export function groundFor(v){
 if(specimens.has(v.art))return {hero:'mechanic',camp:specimens.get(v.art)};
 switch(v.art){
  case 'crab':return {hero:'mechanic',zone:2,shot:'crab'};
  case 'boiler':return {hero:'courier',zone:3,shot:'boiler'};
  case 'relay':return {hero:'lecturer',zone:10};
  case 'crate':return {hero:'printer',zone:9,shot:'boxes'};
  case 'cup':case 'cart':return {hero:'stapler',zone:9,shot:'cart'};
  case 'tower':case 'core':return {hero:'printer',zone:v.side==='ally'?6:7};
  default:return {hero:'lecturer',zone:1};
 }
}
