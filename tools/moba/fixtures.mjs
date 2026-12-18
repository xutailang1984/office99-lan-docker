// Use the same rooftop furniture generator at the scale of the network map.
// Bake one model per silhouette. Only the placements refer to collision data.
import assert from 'node:assert/strict';
import {gardenWalls} from '../campus/walls.js';

const mm=x=>Math.round(x*1000);
const styles=['cedar','shelf','desk','cedar','shelf','cedar'];
function model(style,w,d){
 const boxes=[];
 const pitch=1.68,height=1.39;
 let seed=3701714011;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 gardenWalls((x,y,z,a,b,c,ink,_yaw,detail)=>{
  const row=[x*pitch,y*height,z*pitch,a*pitch,b*height,c*pitch].map(mm);
  assert(row.every(Number.isFinite)&&row.slice(3).every(n=>n>0));
  assert(Math.abs(row[0])*2+row[3]<=mm(w)+1&&Math.abs(row[2])*2+row[5]<=mm(d)+1);
  boxes.push([...row,ink,detail??0]);
 },rand,[{x:0,z:0,w:w/pitch,h:d/pitch,style}]);
 assert.equal(boxes[0][3],mm(w));
 assert.equal(boxes[0][5],mm(d));
 return boxes;
}
export function fixtures(map){
 const models={},layout=[];
 for(const [i,{w,d,x,z}] of map.walls.entries()){
  const style=Math.min(w,d)<=4?'ruin':styles[i%styles.length];
  const key=[style,Math.max(w,d),Math.min(w,d)].join('-');
  models[key]??=model(style,Math.max(w,d),Math.min(w,d));
  const turn=Number(w<d)+Number(x>z)*2;
  layout.push([key,turn]);
 }
 return JSON.stringify({layout,models});
}
