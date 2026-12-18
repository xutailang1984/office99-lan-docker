import assert from 'node:assert/strict';
import test from 'node:test';
import {project,unproject,localLane} from '../../client/moba-web/atlas.mjs';
import {MAP} from '../../server/moba/map.mjs';
test('both teams read spawn at lower left; lanes, camps and towers round trip for every minimap size',()=>{
 for(const team of [0,1]){
  const base=project(MAP,team,190,MAP.spawn[team]);
  assert(base.x<20&&base.y>170);
  for(const n of [88,98.5,138.2,166,188,380]){
   const rect={left:14.25,top:18.25,width:n,height:n};
   for(const p of [...MAP.spawn,...MAP.lanes.flat(),...MAP.brush,...MAP.walls,...MAP.camps,...MAP.structures]){
    const at=project(MAP,team,n,p),hit=unproject(MAP,team,rect,rect.left+at.x,rect.top+at.y);
    assert(Math.hypot(p.x-hit.x,p.z-hit.z)<1e-8);
   }
   const tip=unproject(MAP,team,rect,rect.left+n+20,rect.top-4);
   assert.equal(tip.x,MAP.boundary*(team===1?-1:1));assert.equal(tip.z,-tip.x);
  }
 }
 assert.equal(localLane('上路 · 发育',1),'下路 · 发育');
 assert.equal(localLane('中路 · 发育',1),'中路 · 发育');
 assert.equal(localLane('下路 · 发育',0),'下路 · 发育');
});
