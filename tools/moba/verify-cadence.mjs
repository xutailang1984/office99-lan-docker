// Check motion and material timing against the real 30 Hz simulation.
// Never derive a hit from a rendered flash or use motion to set damage.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {inflateSync} from 'node:zlib';
import {clips,showreel,verifyShowreel} from './showreel.mjs';
import {scores,sample} from '../lineup/choreography.mjs';
import {bakeMotifs,verifyMotifs} from './motifs.mjs';
import {trackScript} from './track-script.mjs';
import {HZ,KEYS,KITS,ticks,rankedCast,VOLLEYS} from '../../server/moba/kits.mjs';
import {plan,natural} from '../../server/moba/progression.mjs';

const raw=file=>readFileSync(new URL('../../client/moba/'+file,import.meta.url));
assert.equal(raw('combat_tracks.gd').toString(),trackScript);
verifyShowreel(raw('rehearsal.json').toString());
// Exercise the cross-architecture path even on the exporting machine.
const amended=edit=>{
 const modified=JSON.parse(showreel);
 edit(modified.stapler.attack);
 return JSON.stringify(modified);
};
verifyShowreel(amended(c=>{c.actions[0].dir.x=1-Number.EPSILON/2}));
for(const edit of [
 c=>{c.actions[0].dir.x-=1e-10},c=>{c.actions[0].wind++},
 c=>{c.hits[0].t++},c=>{c.hits[0].delta--},c=>{c.fx[0].duration+=Number.EPSILON},
 c=>{c.actions[0].to.x+=1e-12},c=>{c.sounds.pop()}
])assert.throws(()=>verifyShowreel(amended(edit)),/refresh showroom/);
const list=Object.keys(clips);
assert.equal(list.length,10);
const report={heroes:list.length,clips:0,gestures:0,contacts:0,tracks:0,poses:0,tiers:[]};
const motions=new Set();
const distinctPresses=(track,times)=>{
 const offsets=track.rows.filter(row=>row[0]>=0).map(([u])=>u*track.recovery*HZ);
 for(const t of times)assert(offsets.some(v=>Math.abs(v-t)<.0001),'Missing key at '+t);
};
for(const id of list){
 const h=KITS[id],score=scores[id];
 assert.equal(score.tracks.length,6);
 for(const [n,track] of score.tracks.concat(score.accents).entries()){
  if(!track)continue;
  const {active,rows,wind,recovery}=track;
  const label=id+' '+n;
  assert.equal(rows[0][0],-1,label);
  assert.equal(rows.at(-1)[0],1,label);
  assert(rows.some(([u])=>u===0)&&rows.some(([u])=>u>0&&u<1),label);
  assert(rows.every((row,i)=>row.length===active.length+1&&row.every(Number.isFinite)&&
   (!i||rows[i-1][0]<row[0])),label);
  for(const rate of [30,60,120]){
   for(let j=0;j<Math.ceil((wind+recovery)*rate);j++){
    const pose=sample(track,j/rate);
    assert(Object.values(pose).every(Number.isFinite),label);
    report.poses++;
   }
  }
  assert.deepEqual(sample(track,wind+recovery),{},label);
  assert(!motions.has(JSON.stringify(rows)),label+' duplicated pose sequence');
  motions.add(JSON.stringify(rows));
  report.tracks++;
 }
 for(const key of ['attack',...KEYS,'chain']){
  const c=clips[id][key],label=id+' '+key;
  report.clips++;
  assert(c.motion.length>0&&c.fx.length>0&&c.actions.length>0&&c.sounds.length>0,label);
  assert(c.fx.every(e=>e.t>=0&&e.t+ticks(e.duration)<=c.motion.length&&e.duration>=0),label+' replay cut off');
  assert(c.hits.every(e=>e.t>=0&&e.t+12<c.motion.length),label+' hit cut off');
  assert(c.targets.length>0,label);
  for(const a of c.actions){
   assert.equal(a.level,4,label);
   assert(a.t>=0&&a.t+a.wind<c.motion.length&&a.wind>=3&&a.recovery>0,label);
   assert(Number.isFinite(a.cd)&&Number.isFinite(a.reach)&&Number.isFinite(a.cost),label);
   if(a.key!=='attack'){
    const rank=plan(a.level)[a.key],def=rankedCast(id,a.key,rank);
    assert.deepEqual([a.rank,a.cd,a.cost,a.wind,a.recovery],[rank,def.cd,def.cost,ticks(def.wind),ticks(def.recovery)],label);
   }
   report.gestures++;
  }
  if(key==='chain'){
   assert(KEYS.every(k=>c.actions.some(a=>a.key===k)),label);
   continue;
  }
  assert.equal(c.actions[0].key,key,label);
  if(id==='broadcaster'&&key==='r'){
   assert(!c.hits.some(e=>!e.heal)&&['dome','unlock','shield'].every(tag=>c.fx.some(f=>f.shape===tag)),label);
  }else assert(c.hits.some(e=>!e.heal&&e.delta<0),label);
  if(key!=='attack')continue;
  assert.deepEqual(c.actions.map(a=>a.combo),[1,2,3],label);
  assert.equal(c.actions[0].reach,+natural(id,4).range.toFixed(2),label);
  const damage=c.hits.filter(e=>!e.heal);
  assert.equal(damage.length,3,label);
  for(const [i,a] of c.actions.entries()){
   const release=a.t+a.wind,hit=damage[i];
   const event=c.fx.find(e=>e.shape===(h.attack.speed?'strike':'melee')&&e.t===release);
   assert(event,label);
   assert(c.fx.some(e=>e.shape==='contact'&&e.t===hit.t),label);
   if(h.attack.speed){
    assert(hit.t>release,label);
    assert.deepEqual(event.to,hit.at,label);
    assert.equal(release+ticks(event.duration),hit.t,label);
   }else assert.equal(release,hit.t,label);
   report.contacts++;
  }
 }
}
const times=(c,shape)=>c.fx.filter(e=>e.shape===shape).map(e=>e.t);
for(const [id,key,tag] of [['courier','e','thrust'],['printer','r','seal']]){
 const c=clips[id][key];
 distinctPresses(scores[id].tracks[KEYS.indexOf(key)+3],VOLLEYS[tag]);
 const pulses=times(c,tag);
 assert.deepEqual(pulses,VOLLEYS[tag].map(t=>t+c.actions[0].wind));
 const dmg=c.hits.filter(h=>!h.heal);
 assert.equal(dmg.length,5);
 if(tag==='thrust')assert.deepEqual(dmg.map(h=>h.t),pulses);
 else{
  assert.deepEqual(dmg.map(h=>h.t),times(c,'imprint'));
  assert(dmg.every((h,i)=>h.t>pulses[i]));
 }
}
distinctPresses(scores.archer.accents[0],VOLLEYS.nock);
const fan=clips.archer.chain;
const shot=fan.actions.find(a=>a.key==='attack'&&a.accent);
assert.deepEqual(times(fan,'strike').slice(-9),VOLLEYS.nock.flatMap(t=>Array(3).fill(shot.t+shot.wind+t)));
assert.deepEqual(times(clips.lecturer.r,'radiance'),Array.from({length:12},(_,n)=>clips.lecturer.r.actions[0].wind+ticks(n*.25)));
assert.equal(times(clips.lecturer.q,'lens').length,5);
assert.equal(times(clips.barista.r,'rotate').length,6);
assert.equal(times(clips.guardian.e,'orbit').length,5);
assert(clips.mechanic.e.actions[1].cd<clips.mechanic.attack.actions[0].cd);
assert(clips.courier.q.actions[1].accent);
assert(clips.custodian.chain.actions.some(a=>a.charged)&&clips.custodian.chain.actions.some(a=>!a.charged));

for(const low of [false,true]){
 const {bytes,clips:bank,size}=bakeMotifs(low);
 if(!low)verifyMotifs(raw('motifs.bin'),bytes);
 const bits=inflateSync(bytes.subarray(8+bytes.readUInt32LE()));
 const fingerprints=new Set();
 assert.equal(bits.length,size);
 for(const id of list)for(const key of ['attack',...KEYS]){
  const {frames}=bank['wind_'+id+'_'+key];
  const sig=createHash('sha256');
  let count=0;
  for(const frame of frames)for(const [at,n] of frame){
   if(!n)continue;
   const end=at+n*64;
   assert(end<=size);count+=n;
   sig.update(bits.subarray(at,end));
  }
  assert(count>0,id+' '+key);
  fingerprints.add(sig.digest('hex'));
 }
 assert(bank.lampBreak&&bank.zone_show&&bank.zone_show1);
 assert.equal(Object.keys(bank).filter(k=>k.startsWith('zone_belt')).length,8);
 assert.equal(fingerprints.size,40);
 report.tiers.push({low,windups:fingerprints.size,clips:Object.keys(bank).length,size});
}
console.log(JSON.stringify(report));
