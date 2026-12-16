/** A clean rebuild, isolated from saves, older candidates and the editor project. */
import {strict as assert} from 'node:assert';
import {spawnSync} from 'node:child_process';
import {mkdir,realpath} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..');
const name='watch-'+new Date().toISOString().replace(/\D/g,'');
const runtime=path.join(root,'.runtime');
const home=path.resolve(process.env.WATCH_ROOT||path.join(runtime,name));
assert(/^watch-[a-z0-9-]+$/.test(path.relative(runtime,home)));
await mkdir(runtime,{recursive:true});
assert.equal(await realpath(runtime),runtime);
await mkdir(home);
for(const dir of ['work','logs','evidence','deliverables'])await mkdir(path.join(home,dir));
const env={...process.env,WATCH_ROOT:home,OFFICE99_TIER_EVIDENCE:home,OFFICE99_TIER_STUDY:'0',WATCH_UPDATE_EDITOR:'0',PYTHONDONTWRITEBYTECODE:'1'};
console.log('WATCH_ROOT',home);
const stages=['tools/watch/models.mjs','tools/nightshift/build-web.mjs'];
if(!process.argv.includes('--web-only'))stages.push('tools/watch/package.mjs');
for(const [i,src] of stages.entries()){
 console.log(new Date().toISOString(),(i+1)+'/'+stages.length,src);
 const run=spawnSync(process.execPath,[src],{cwd:root,env,stdio:'inherit'});
 if(run.error)throw run.error;
 if(run.status!==0)throw Error(src+' failed '+(run.signal||run.status));
}
console.log(new Date().toISOString(),'Output',home);
