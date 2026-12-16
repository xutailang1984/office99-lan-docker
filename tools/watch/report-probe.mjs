/** Summarize the frame trace including transient timings, not just medians. */
import path from 'node:path';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
for(const sample of process.argv.slice(2)){
 assert(/^[a-z0-9-]+$/.test(sample));
 const dir=path.join(process.env.WATCH_ROOT,'evidence',sample);
 const report={sample,profiles:{}};
 for(const profile of ['studio','light']){
  const trace=JSON.parse(await readFile(path.join(dir,profile+'-trace.json')));
  const start=trace.events.find(e=>e[1]==='NIGHT')[0];
  const active=trace.times.filter(q=>q[2]==='NIGHT');
  const sorted=active.map(d=>d[1]).sort((x,y)=>x-y);
  const relative=([at,...data])=>[Math.round(at-start),...data];
  const info={frames:sorted.length,p95:sorted[Math.floor(sorted.length*.95)],max:sorted.at(-1),
    worst:active.toSorted((a,b)=>b[1]-a[1]).slice(0,6).map(relative),
    delays:active.filter(q=>q[1]>=40).map(relative),
    programs:trace.draws.filter(q=>q[0]>=start).map(relative),
    tasks:trace.tasks.filter(q=>q[0]>=start).map(relative)};
  report.profiles[profile]=info;
  console.log(sample,profile,info.frames,info.p95,info.max,'delays',info.delays.length,info.worst[0],'shaders and stalls',info.programs.length,info.programs.slice(0,5),'tasks',info.tasks.length,info.tasks.slice(0,4));
 }
 await writeFile(path.join(dir,'summary.json'),JSON.stringify(report,null,2)+'\n');
}
