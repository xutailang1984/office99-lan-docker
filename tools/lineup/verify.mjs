// Independent invariant checks for the design surface. Does not boot game servers.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {verifyGlyphs} from '../nightshift/verify-png.mjs';
import {symbols} from '../nightshift/emblems.mjs';
import {HEROES,ITEMS,VERSION,KEYS} from '../../server/moba/catalog.mjs';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/pace.js';
import '../../docs/lineup/sources.js';
import '../../docs/lineup/matchups.js';
import '../../docs/lineup/decisions.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/glyphs.js';
import '../../docs/lineup/balance.js';
const dir=new URL('../../docs/lineup/',import.meta.url),json=f=>JSON.parse(read(new URL(f+'.json',dir)));
const old=json('baseline'),K=json('kpl'),mesh=json('geometry');
const {roles,heroes:H}=O99_ROSTER,ids=Object.keys(H),dt=O99_DESIGN,Q=O99_TRIALS.trials;
const {reading,cases}=O99_RESEARCH,P=O99_PACE,A=O99_BALANCE;
const unique=a=>assert.equal(new Set(a).size,a.length);
// A historical reference must not drift with the live simulation.
assert.equal(old.version,'moba-0.5.0');
assert.equal(createHash('sha256').update(read(new URL('baseline.json',dir))).digest('hex'),'9d7b2e3b0fb9a11b02cef81e1f1b42e579ac6000416a1eddd1fa992522761a78');
assert.equal(VERSION,'moba-0.10.0');
assert.deepEqual(KEYS,['q','e','r']);
assert.deepEqual(old.counts,{slots:40,labels:24,duplicateSlots:24});
assert.equal(old.grouped.guard.length,6);
assert.equal(old.grouped.haste.length,5);
assert.equal(old.runs.length,32);
unique(old.runs.map(x=>x.mask));
const samples=old.runs.flatMap(x=>x.samples);
assert.deepEqual([1,2,3,4,5,6].map(l=>samples.filter(x=>x.level>=l).length),[320,284,189,7,0,0]);
assert.equal(K.benchmark.n,1135);assert.equal(K.benchmark.windows.reduce((a,b)=>a+b),1135);
assert.equal(K.benchmark.after20,K.benchmark.windows.slice(4).reduce((a,b)=>a+b));
assert.equal(K.benchmark.p50,910);assert.equal(K.completeOnly.p50,910);assert.equal(K.benchmark.p25,790);assert.equal(K.benchmark.p75,1075);
assert.deepEqual(Object.keys(HEROES).sort(),ids.slice().sort());
assert.equal(roles.length,5);assert.equal(ids.length,10);
unique(roles.map(r=>r.id));unique(roles.flatMap(r=>r.pair));
assert.deepEqual(roles.flatMap(r=>r.pair),ids);
for(const r of roles){
 assert.equal(r.pair.length,2);
 for(const id of r.pair)assert.equal(HEROES[id].roleId,({mid:'mage',farm:'marksman',jungle:'jungle',roam:'support',clash:'tank'})[r.id]);
}
for(const key of ['name','verb','resource','pattern','shape','combo','credit','counter','read','low','body'])unique(ids.map(id=>H[id][key]));
for(const k of ['name','summary','art','tell','sound','rule'])unique(ids.flatMap(id=>H[id].skills.map(s=>s[k])));
assert.equal(Object.keys(cases).length,10);
assert.deepEqual(Object.keys(O99_GUIDE),ids);
unique(Object.values(O99_GUIDE).map(g=>g.primary));
for(const [id,g]of Object.entries(O99_GUIDE)){
 assert.equal(g.primary,H[id].ref[0]);
 assert.equal(new URL(g.url).protocol,'https:');
 assert(g.decision&&g.job&&g.test);
 assert.equal(g.slots.length,4);
 for(const [which,origin,choice]of g.slots){
  assert(H[id].ref.includes(which));
  assert(origin.length>=6&&choice.length>=8);
 }
}
unique(Object.values(O99_GUIDE).flatMap(g=>g.slots.map(a=>a[2])));
assert.deepEqual([...new Set(Object.values(H).flatMap(h=>h.ref))].sort(),Object.keys(cases).sort());
for(const [name,url] of [...reading.flatMap(r=>r[1]),...Object.values(cases)])assert.equal(new URL(url).protocol,'https:',name);
for(const [name,buffs]of Object.entries(A.items)){
 const ref=Object.values(ITEMS).find(i=>i.name===name);
 assert(ref);for(const [field,value] of Object.entries(buffs))assert.equal(value,ref[field]);
}
assert.deepEqual(Object.keys(O99_GLYPHS.shapes),ids);
assert.equal(Object.values(O99_GLYPHS.shapes).flat().length,40);
unique(Object.values(O99_GLYPHS.shapes).flat());
verifyGlyphs(O99_GLYPHS.shapes,symbols(ids));
const probes={},names=['name','gesture','reach','summary','rule','tell','counter','art','sound'];
for(const id of ids){
 const h=H[id];
 assert.equal(h.name,HEROES[id].name);assert.equal(h.stats.length,8);assert.equal(h.skills.length,4);
 assert.equal(samples.filter(x=>x.id===id).length,32);
 assert.equal(h.build.length,3);h.build.forEach(i=>assert(A.items[i],i));
 assert.equal(h.demo.length,3);assert.equal(h.result.length,2);
 assert.equal(dt.beats[id].length,4);assert.equal(dt.fail[id].length,3);assert.deepEqual(h.ref,[O99_GUIDE[id].primary]);
 assert(O99_GUIDE[id].slots.every(([key])=>key===h.ref[0]));
 h.skills.forEach((s,k)=>{
  const actual=k?HEROES[id].skills[KEYS[k-1]]:{name:HEROES[id].passiveName,summary:HEROES[id].passive};
  for(const key of k?['name','summary','wind','recovery','cd','cost']:['name','summary'])assert.equal(s[key],actual[key],id+' '+key);
  for(const key of names)assert(typeof s[key]==='string'&&s[key].trim(),[id,key]);
  for(const key of ['cd','cost','wind'])assert(k&&!(key==='cost'&&h.stats[1]===0)?s[key]>0:s[key]===0,[id,key]);
 });
 assert(h.skills.reduce((sum,s)=>s.cost+sum,0)<=h.stats[1]);
 assert(mesh.studio.byId[id].triangles>mesh.light.byId[id].triangles);
 assert.equal(mesh.studio.byId[id].parts,mesh.light.byId[id].parts);
 const q=Q[id],[p,c]=q.inputs;
 let tested=0,success=0;
 assert(q.solve(p.value,c.value).ok,id);
 for(let i=0;i<=Math.round((p.max-p.min)/p.step);i++)for(let j=0;j<c.options.length;j++){
  const value=q.solve(+(p.min+p.step*i).toFixed(5),j);
  assert(value.note&&value.title&&value.unit&&Number.isFinite(+value.n)&&+value.n>=0,id);
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(value)),id);
  assert(value.marks.length===3&&value.marks.every(([label,v])=>label&&typeof v==='boolean'),id);
  if(value.ok)success++;tested++;
 }
 assert(success&&success<tested);probes[id]={tested,success};
}
assert.equal(mesh.studio.parts,154);
assert.deepEqual([mesh.studio.gridMM,mesh.studio.faceMM,mesh.light.gridMM,mesh.light.faceMM],[16,8,32,16]);assert.equal(mesh.light.parts,mesh.studio.parts);
const solutions=new Set();
for(let m=0;m<32;m++){
 const team=Object.fromEntries(roles.map((r,i)=>[r.id,r.pair[m>>i&1]]));
 const entries=dt.plan(team);assert.equal(entries.length,3);
 for(const {pair,lines} of entries){
  solutions.add(pair.join(' '));assert(pair.every(x=>Object.values(team).includes(x)));
  assert.equal(lines.length,3);assert(lines.every(s=>s.length>0));
 }
}
assert.deepEqual([...solutions].sort(),Object.keys(dt.links).sort());
assert.equal(solutions.size,12);assert.equal(P.gates.at(-1),7630);assert.equal(P.gates.length,15);
assert.deepEqual(P.ranks.flatMap((x,i)=>x===3?[i+1]:[]),[4,8,12]);
for(const r of Object.values(P.lanes))assert.equal(r.first4+33,r.minusOne);
assert.deepEqual(Object.values(P.lanes).map(x=>x.first4),[103,103,103,136]);
assert.equal(P.trials.length,8);
assert(P.trials.every(r=>r.steps.every(m=>m.aa>0&&m.hp>0&&m.mana>=0)));assert(P.trials.every(r=>r.seconds>=80&&r.seconds<=100&&r.minHP>0&&r.xp===810&&r.steps[4].level===3));
assert(P.trials.every((r,i)=>r.seconds<P.slower[i]&&r.seconds<P.withoutRoad[i]));
assert.deepEqual(P.kpl,K.benchmark);
assert.equal(P.chart.paths.mid.crab.d,86.27);assert.equal(P.chart.paths.farm.crab.d,92.35);
assert.equal(P.chart.paths.farm.archive.d,247.17);
for(const [key,r] of Object.entries(P.endgame)){
 assert(r.gates.every((t,i)=>i===0||r.gates[i-1]<t),key);
 assert.deepEqual([r.phases[0]>=4,r.phases[3]===15],[true,true]);
}
for(const [key,r] of Object.entries(P.chart.paths))for(const obj of ['archive','crab']){
 assert.deepEqual(r[obj].line.at(-1),P.chart.objective[obj],key);
}
// Values at the last hit, first miss and alternative input of each probe.
const ok=(id,a,b)=>Q[id].solve(a,b).ok,n=(id,a,b)=>+Q[id].solve(a,b).n;
assert.equal(n('printer',8.5,0),5);assert.equal(n('printer',8.75,0),0);
assert(n('printer',4,1)<n('printer',4,0));
assert.equal(n('lecturer',840,0),12);assert(n('lecturer',850,0)<12);assert.equal(n('lecturer',1200,1),12);
assert(ok('stapler',15,0)&&!ok('stapler',15.5,0)&&!ok('stapler',10,1));
assert.deepEqual([0,1,2,3].map(i=>n('archer',i,0)),[3,3,3,9]);assert.equal(n('archer',3,1),3);
assert(ok('courier',1.7,0)&&!ok('courier',1.8,0)&&!ok('courier',1,1));
assert(n('courier',3.3,0)>0);assert.equal(n('courier',3.4,0),0);
assert(ok('mechanic',3.7,0)&&!ok('mechanic',3.8,0)&&!ok('mechanic',3.7,1));
assert(n('mechanic',3.7,0)<n('mechanic',3.8,0));
assert(ok('guardian',6,0)&&!ok('guardian',6.25,0)&&!ok('guardian',6,1));
assert(ok('custodian',24.25,0)&&!ok('custodian',24,0)&&ok('custodian',6.25,1)&&!ok('custodian',6,1));
assert.equal(n('barista',4,0),1.2);assert.equal(n('barista',4,1),1);assert.equal(n('barista',4.1,0),0);
assert(ok('broadcaster',6,0)&&!ok('broadcaster',6.25,0)&&!ok('broadcaster',2,1));
const comparison=[4,8,12,15].flatMap(v=>[false,true].map(b=>A.compare(v,b)));
for(const x of comparison){
 assert.equal(Object.keys(x.metrics).length,5);
 for(const {id} of roles){
  const [title,rows,why]=x.metrics[id];
  assert(title&&why&&rows.length>=4);
  for(const [label,value] of rows)assert(label&&parseFloat(value)>0&&!/undefined|NaN/.test(value));
 }
 const sample=(k,i)=>parseFloat(x.metrics[k][1][i][1]);
 assert(sample('mid',0)>sample('mid',1)&&sample('mid',2)<sample('mid',3));
 assert(sample('farm',1)>sample('farm',0)&&sample('jungle',1)===sample('jungle',0));
 const reach=i=>+x.metrics.jungle[1][i][1].match(/([\d.]+) 格/)[1];
 assert(reach(1)===reach(0));
 assert(sample('jungle',2)>sample('jungle',3)&&sample('clash',3)>sample('clash',2));
}
assert.equal(parseFloat(comparison[0].metrics.roam[1][3][1]),n('broadcaster',5,0));
const summary={roleStudies:10,mappedSkills:40,slots:40,heroes:10,roles:5,teams:32,synergies:solutions.size,variants:comparison.length,probes: Object.values(probes).reduce((s,x)=>s+x.tested,0),cases:Object.keys(cases).length,references:reading.flatMap(r=>r[1]).length};
const output=JSON.stringify({summary,probes,comparison},null,2)+'\n',dest=new URL('checks.json',dir);
if(process.argv.includes('--check'))assert.equal(read(dest,'utf8'),output);else write(dest,output);
console.log('verified',JSON.stringify(summary));
