// The render graph is sampled in the same coordinate system as the browser.
import {ids,Campus} from './battle.js';
import {placeGarden} from './gardens.js';
import {playerModel,shell,provision,chassis} from './blocks.js';
import {initial} from '../lineup/rig.js';
import {walls,lanes,grass,jumps,heal,sites,pools,ramps} from './plan.js';
const light=false,round=x=>+x.toFixed(6);
globalThis.fabricate=async()=>{
 const blocks=[],actors={},units=[],catalog=[];
 placeGarden((x,y,z,w,h,d,col,r=0,detail=0,bright=0)=>blocks.push([x,y,z,w,h,d,col,r,detail,bright].map(round)));
 await provision();
 for(const id of ids()){
  const rag=await playerModel(id,2);
  rag.pose({...initial(),x:0,y:0,z:0,yaw:0,size:1,look:.12,left:.48,right:.61},0);
  rag.root.updateMatrixWorld(true);
  const skel=[];
  rag.root.traverse(m=>{if(m.isMesh)skel.push([m.name,m.matrixWorld.toArray().map(round)])});
  actors[id]=skel;
  catalog.push([id,O99_ROSTER.heroes[id].name]);
 }
 const s=new Campus('printer',{bots:false});
 for(const u of s.everyone){
  const unit={art:u.art,title:u.title,x:round(u.x),z:round(u.z),kind:u.kind,side:u.side,id:u.id,site:u.site,parts:[]};
  if(u.kind==='hero'){
   unit.face=Math.atan2(-u.d.x,-u.d.z);
   unit.size=u.art==='guardian'||u.art==='custodian'?.81:.92;
  }else{
   const a=shell(u);
   chassis({shadow(){},box(){},glow(){},floor(){},halo(){}},u,0,a,true);
   a.root.updateMatrixWorld(true);
   unit.face=a.face;unit.size=a.scale;
   unit.parts=a.joints.map(({code,m})=>[code,m.matrixWorld.toArray().map(round)]);
  }
  units.push(unit);
 }
 return {blocks,actors,units,walls,lanes,grass,jumps,heal,sites,pools,ramps,catalog};
};
