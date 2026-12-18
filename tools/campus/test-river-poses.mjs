// Recorded cases of an idle ranged hero between a river boss and a passing
// opponent. Exercise the production interpolation at three display rates.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {League} from './match.js';
import {botFacing,MotionFrames} from './motion.js';
const dir=process.env.CAMPUS_DIR+'/evidence',set=JSON.parse(fs.readFileSync(dir+'/season.json')).results,rows=[];
// Release timings and passives shift these encounters. Pin both
// actual opponents so a generic turn elsewhere cannot satisfy the test.
for(const [seed,art,time,boss,opponent] of [
 [8,'stapler',25026,'crab','archer'],
 [22,'printer',22276,'crab','mechanic'],
 [14,'archer',18640,'crab','custodian']
]){
 const orig=set[seed-8],s=new League(orig.id,{autoplay:true,seed}),c=s.roles[art],p=c.p;
 assert.equal(c.p.art,art);
 const mo=new MotionFrames();
 while(!s.result&&s.t<time-160)s.advance();
 assert.equal(s.t,time-160,'match ended before the pose sample');
 const all=[30,60,120].map(hz=>({hz,rig:{},frames:[]}));
 for(let n=0;n<280;n++){
  assert(!s.result,'match ended during the pose sample');
  mo.capture(s);s.advance();
  for(const r of all){
   const dt=1/r.hz;
   for(let k=0;k<r.hz/30;k++){
    const f=mo.sample(s,k*30/r.hz,dt);
    // Match the renderer's fallback on a camera cut or a player respawn.
    const q=f?.controllers[p.id]||s.positionBots.get(p.id);
    r.rig.angle=botFacing(r.rig,q,dt);
    r.frames.push([q.t,r.rig.angle,q.target?.art,q.active?.slot,q.recent?.target?.art]);
   }
  }
 }
 for(const {hz,frames}of all){
  const peak=j=>{
   let roll=0,high=0;
   for(let i=1;i<frames.length;i++){
    const step=k=>Math.abs(frames[k][j]-frames[k-1][j])*180/Math.PI;
    roll+=step(i);
    if(i>3*hz)roll-=step(i-3*hz);
    high=Math.max(high,roll);
   }
   return +high.toFixed(2);
  };
  const item={seed,art,boss,opponent,hz,degrees:peak(1)};
  assert(frames.some(q=>q[2]===boss));
  assert(frames.some(q=>q[2]===opponent));
  assert(frames.some(q=>q[3]===0));
  assert(item.degrees<380,JSON.stringify(item));
  console.log(JSON.stringify(item));
  rows.push(item);
  if(hz===60)fs.writeFileSync(dir+'/aim-'+art+'.json',JSON.stringify(frames));
 }
}
fs.writeFileSync(dir+'/river-poses.json',JSON.stringify(rows,null,2)+'\n');
