/** Offline replay of the shipping combat rules. No socket, player data or manual rewards. */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
import {performance} from 'node:perf_hooks';
import {MobaWorld} from '../../server/moba/world.mjs';
import {VERSION,ROLE_IDS,ROLE_HEROES,HEROES,RULES,MINION_REWARDS} from '../../server/moba/catalog.mjs';
import {MAP} from '../../server/moba/map.mjs';
const root=path.resolve(import.meta.dirname,'../..');
const target=path.join(root,'docs/lineup/baseline.json');
const digest=file=>createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
const files=['server/moba/catalog.mjs','server/moba/map.mjs','server/moba/world.mjs','client/moba/hero_rig.gd','client/nightshift/showcase.gd','client/nightshift/look.gd'];
const hashes=Object.fromEntries(files.map(f=>[f,digest(f)]));
const s=fs.readFileSync(path.join(root,files[4]),'utf8');
const labels=Object.assign({},...[...s.matchAll(/const (SOLO_[A-Z]+)=(\{[^}]*\})/g)].map(m=>JSON.parse(m[2])));
const grouped={};
for(const [id,h] of Object.entries(HEROES))for(const k in h.skills){
 const label=labels[id+k];assert(label);(grouped[label]??=[]).push(id+'.'+k);
}
const counts={slots:Object.keys(labels).length,labels:Object.keys(grouped).length,duplicateSlots:Object.values(grouped).flatMap(g=>g.length===1?[]:g).length};
assert.deepEqual(counts,{slots:40,labels:24,duplicateSlots:24});
assert.deepEqual(HEROES.lecturer.skills.w,HEROES.broadcaster.skills.w.name===HEROES.lecturer.skills.w.name?HEROES.broadcaster.skills.w:{...HEROES.broadcaster.skills.w,name:HEROES.lecturer.skills.w.name});
const sec=MAP.camps.find(c=>c.kind==='crab').spawnAt;
const levelCost=l=>l*(l-1)/2*135;
const first3=3*(3*MINION_REWARDS.melee.xp+3*MINION_REWARDS.ranged.xp)+MINION_REWARDS.siege.xp;
const roles=ROLE_IDS; const team=(mask)=>roles.map((r,i)=>ROLE_HEROES[r][(mask>>i)&1]);
const report={version:VERSION,hashes,counts,grouped,roles,grid:{hz:RULES.hz,waveStart:RULES.firstWave,wavePeriod:RULES.waveSeconds,crab:sec,first3,duo:first3/Math.sqrt(2),level3:levelCost(3),level4:levelCost(4),level6:levelCost(6),sixCamps:110*MAP.camps.filter(c=>c.team===0).length},runs:[]};
const t=performance.now();
for(let mask=0;mask<32;mask++){
 const heroes=[...team(mask),...team(31-mask)];
 const roster=heroes.map((heroId,i)=>({id:'h'+i,heroId,team:i<5?0:1,connected:true,bot:true}));
 assert.equal(new Set(heroes).size,10);
 const w=new MobaWorld({roster});
 const metrics=w.heroes.map(h=>({id:h.heroId,side:h.team,first:{}}));
 for(let k=0;k<sec*RULES.hz;k++){
  w.step(1/RULES.hz);
  for(let i=0;i<w.heroes.length;i++){
   const h=w.heroes[i],r=metrics[i];if(h.level>=2&&r.first[h.level]===undefined)r.first[h.level]=+(w.time.toFixed(2));
  }
 }
 assert.equal(w.phase,'running');
 assert(Math.abs(w.time-sec)<.00001);
 for(let i=0;i<10;i++){
  const h=w.heroes[i];Object.assign(metrics[i],{level:h.level,remXP:+h.xp.toFixed(1),earned:Math.round(h.totalGold-RULES.startingGold),supportGold:h.supportGold,kills:h.kills,deaths:h.deaths,cs:h.cs});
 }
 report.runs.push({mask,at:sec,samples:metrics});
 console.log(JSON.stringify({at:new Date().toISOString(),completed:mask+1,total:32,seconds:+((performance.now()-t)/1000).toFixed(2),level:metrics.map(h=>h.level)}));
}
const all=report.runs.flatMap(r=>r.samples);
function stats(rows){
 const values=rows.map(m=>m.level).sort((a,b)=>a-b);
 const minimum=values[0],maximum=values.at(-1);
 return {n:values.length,minimum,maximum,median:(values[values.length/2-1]+values[values.length/2])/2,
  levels:Object.fromEntries([2,3,4,5,6].map(l=>[l,values.filter(v=>v>=l).length]))};
}
report.perRole=Object.fromEntries(roles.map(role=>[role,stats(all.filter(s=>HEROES[s.id].roleId===role))]));
report.perHero=Object.fromEntries(Object.keys(HEROES).map(id=>[id,stats(all.filter(s=>s.id===id))]));
for(const f of files)assert.equal(digest(f),hashes[f]);
fs.writeFileSync(target,JSON.stringify(report)+'\n');
console.log('BASELINE',report.perRole);
