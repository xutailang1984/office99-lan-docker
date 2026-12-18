// All complementary ten-hero drafts, played on both sides of the garden.
// Alternate first seat and jungle route across blocks, not across mirrors.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/pace.js';
import '../../docs/lineup/tests.js';
import {League} from '../campus/match.js';
const dir=process.env.CAMPUS_DIR||'.runtime/paired';
const file=path.join(dir,'evidence','paired.json');
fs.mkdirSync(path.dirname(file),{recursive:true});
const pairs=O99_ROSTER.roles.map(r=>r.pair);
assert.equal(pairs.length,5);
const order=draft=>pairs.map((p,i)=>p[draft>>i&1]);
const seeds=[8,19,42,65],rows=[],byHero=Object.fromEntries(pairs.flat().map(id=>[id,{
 wins:0,ally:0,bot:0,both:0,either:0,neither:0,kills:0,deaths:0,level:0,acts:[0,0,0,0]
}]));
const duration=()=>rows.map(r=>r.seconds).sort((a,b)=>a-b);
const start=performance.now();
for(const seed of seeds){
 for(let d=0;d<16;d++){
  const idx=(d+seeds.indexOf(seed))%5;
  const round=[];
  for(const draft of [d,31-d]){
   const id=order(draft)[idx],s=new League(id,{seed,draft,autoplay:true});
   const actors=[...s.teams.ally,...s.teams.bot];
   assert.deepEqual(actors.map(u=>u.art),[...order(draft),...order(31-draft)]);
   assert.equal(new Set(actors.map(u=>u.art)).size,10);
   let first;
   while(!s.result&&s.t<30*2400){
    s.advance();
    if(s.t===240*30)first=actors.map(p=>p.level);
   }
   assert(s.result&&first,'incomplete match '+seed+'/'+draft);
   for(const p of s.everyone)assert(Number.isFinite(p.hp+p.x+p.z)&&Math.abs(p.x)<=65&&Math.abs(p.z)<=65);
   const heroes=actors.map(p=>{
    const h=byHero[p.art],won=p.side===s.result;
    if(won){h.wins++;h[p.side]++}
    h.kills+=p.kills;h.deaths+=p.deaths;h.level+=p.level;
    const acts=s.roles[p.art].stats.acts.slice(0,4);
    acts.forEach((v,i)=>h.acts[i]+=v);
    return {id:p.art,side:p.side,won,level:p.level,k:p.kills,d:p.deaths,acts};
   });
   const row={seed,draft,id,seconds:Math.round(s.seconds),winner:s.result,tally:s.tally,first,heroes};
   rows.push(row);round.push(new Set(heroes.filter(v=>v.won).map(v=>v.id)));
   const seconds=(performance.now()-start)*.001;
   console.log('match',rows.length,'/',seeds.length*32,'seed',seed,'draft',draft,s.result,row.seconds,'s',new Date().toISOString(),'ETA',Math.round(seconds*(seeds.length*32/rows.length-1)));
  }
  for(const id of pairs.flat()){
   const total=round.filter(r=>r.has(id)).length;
   byHero[id][['neither','either','both'][total]]++;
  }
  fs.writeFileSync(file,JSON.stringify({seeds,byHero,rows},null,1));
 }
}
for(const p of Object.values(byHero)){
 assert.equal(p.both*2+p.either,p.wins);
 assert.equal(p.either+p.neither+p.both,rows.length/2);
 assert(p.acts.every(v=>Number.isInteger(v)&&v>0));
}
assert.equal(rows.length,128);
const t=duration();
console.log('complete',rows.length,'duration',t[0],(t[63]+t[64])/2,t.at(-1),'lv4',rows.flatMap(r=>r.first).filter(v=>v>=4).length,
 'blue',rows.filter(v=>v.winner==='ally').length,JSON.stringify(byHero));
