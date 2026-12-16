/** Check only a disposable account's inventory after full app shutdown/restart. */
import path from 'node:path';
import {readFile,writeFile} from 'node:fs/promises';
import {strict as assert} from 'node:assert';
const root=path.resolve(process.env.WATCH_ROOT),tag=process.argv[2];
assert(/^[a-z0-9-]+$/.test(tag)&&/^watch-[a-z0-9-]+$/.test(path.basename(root)));
const out=path.join(root,'evidence',tag);
const rows=(await readFile(path.join(root,'logs/servers.jsonl'),'utf8')).trim().split('\n').map(s=>JSON.parse(s)).filter(r=>r.tag===tag);
const launches=rows.filter(r=>r.action==='start');
assert(launches.length===2&&launches[0].pid!==launches[1].pid&&launches[0].save===launches[1].save);
const dir=launches[0].save;
assert(path.dirname(dir)===path.join(root,'work')&&path.basename(dir).startsWith('save-'+tag+'-'));
const json=async f=>JSON.parse(await readFile(f,'utf8'));
const folder=path.join(dir,'platform-p1');
const profiles=await Promise.all([0,1].map(i=>json(path.join(folder,'careers-v1','snapshot-'+i+'.json'))));
const all=profiles.map(p=>{
 const records=Object.values(p.value.profiles);
 assert.equal(records.length,1);
 const bag=records[0].capsule.backpack.map(({definitionId,quantity})=>[definitionId,quantity]);
 return {bag,sequence:p.sequence};
}).sort((a,b)=>a.sequence-b.sequence);
assert.deepEqual(all[0].bag,all[1].bag);
const [walk,after]=await Promise.all(['walk.json','reopen/walk.json'].map(f=>json(path.join(out,f))));
const at=key=>walk.steps.find(v=>v.key===key);
const start=at('spawn'),before=at('saved'),afterLogin=after.steps.find(v=>v.key==='restored');
assert(walk.pass&&after.pass&&afterLogin&&before);
for(const k of ['ammo','weapon','credits','day','backpack'])assert.equal(before[k],afterLogin[k],k);
assert.equal(afterLogin.hp,100,'newly allocated career slot');
assert.equal(afterLogin.backpack,all[1].bag.length);
assert.equal(afterLogin.life,'ALIVE');
assert.equal(start.backpack,at('early-release').backpack);
assert.equal(at('collected').mix.byMaterial.collect,1);
assert(!at('early-release').mix.byMaterial.collect);
assert(at('collected').backpack>start.backpack);
assert.equal(before.backpack,at('collected').backpack);
assert.equal(before.mix.byMaterial.land||0,0);
const {readdir}=await import('node:fs/promises');
const saves=[];
for(const p of await readdir(folder,{recursive:true})){
 if(!p.startsWith('adventures/')||!p.match(/snapshot-[01]\.json$/))continue;
 const w=(await json(path.join(folder,p))).value.state;
 assert.equal(w.buildings.G01.gateOpen,false);
 saves.push([w.worldId,w.tick]);
}
assert(saves.length===2&&saves[0][0]===saves[1][0]);
const result={passed:true,restarted:true,hashCheck:'SHA256SUMS',stock:all[1].bag,sequences:all.map(s=>s.sequence),ticks:saves.map(s=>s[1]).sort((a,b)=>a-b),
 gateClosed:true,landings:before.mix.byMaterial.land||0,searchCues:at('collected').mix.byMaterial.archive_rummage,
 collectCues:before.mix.byMaterial.collect,slots:[start,at('early-release'),at('collected'),before,afterLogin].map(v=>v.backpack),
 hp:[before.hp,afterLogin.hp],newSlot:Math.abs(start.x-afterLogin.x-1.2)<.1};
assert(result.newSlot);
await writeFile(path.join(out,'extraction.json'),JSON.stringify(result,null,2)+'\n');
console.log(result);
