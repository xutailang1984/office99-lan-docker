// Recompute the timing reference from a local copy of one public file. No network, no match-data ingestion.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const src=fs.readFileSync(process.argv[2]);
const ref=JSON.parse(fs.readFileSync(new URL('../../docs/lineup/kpl.json',import.meta.url),'utf8'));
const sha=createHash('sha1').update('blob '+src.length+'\0').update(src).digest('hex');
assert.equal(sha,ref.blob,'Use the exact battles.csv blob cited in kpl.json.');
const [header,...lines]=src.toString('utf8').trim().split(/\r?\n/);
assert.equal(header.split(',')[16],'duration_sec');
const rows=lines.map(line=>{
  const t=line.split(',');
  assert.equal(t.length,26,'Unexpected CSV format');
  assert(+t[16]>0);
  return [t[0],t[4],t[5],t[6],t[7],t[16],t[20],t.length];
});
assert.equal(rows.length,ref.rows);
assert.equal(new Set(rows.map(r=>r[0])).size,ref.unique);
function crunch(x) {
  const times = x.map(r=>Number(r[5])).sort((a,b)=>a-b)
  const n=times.length
  function at(q) {
    const t=(n-1)*q, f=Math.floor(t)
    return +(times[f]+(times[Math.ceil(t)]-times[f])*(t-f)).toFixed(2)
  }
  const dates=x.map(r=>r[4]).sort()
  return {n,start:dates[0],end:dates[n-1],complete:x.filter(r=>r[6]==='1').length,
    min:times[0],p10:at(.1),p25:at(.25),p50:at(.5),p75:at(.75),p90:at(.9),max:times[n-1],
    mean:+(times.reduce((s,v)=>s+v,0)/n).toFixed(2),
    windows:[0,240,600,900,1200,1500,1800].map((t,i,edges)=>times.filter(v=>v>=t && v<(edges[i+1]??Infinity)).length),
    after20:times.filter(v=>v>=1200).length}
}
const both=rows.filter(r=>Object.hasOwn(ref.seasons,r[1]));
const current=both.filter(r=>r[2]==='2026');
for(const [n,value] of Object.entries(ref.seasons))assert.deepEqual(crunch(both.filter(r=>r[1]===n)),value);
assert.deepEqual(crunch(both),ref.combined);
assert.deepEqual(crunch(current),ref.benchmark);
assert.deepEqual(crunch(current.filter(r=>r[6]==='1')),ref.completeOnly);
console.log({rows:rows.length,benchmark:crunch(current)});
