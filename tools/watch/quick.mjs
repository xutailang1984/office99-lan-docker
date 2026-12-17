/** An isolated incremental Godot workspace. No credentials, real saves or LAN binds. */
import path from 'node:path';
import {cp,readFile,writeFile,mkdir,stat,copyFile,access} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'../..');
const home=path.resolve(process.env.WATCH_ROOT);
assert(/^watch-[a-z0-9-]+$/.test(path.relative(path.join(root,'.runtime'),home)));
const project=path.join(root,'client'), copy=path.join(home,'work/quick/client');
const web=path.join(home,'work/preview');
const godot=process.env.GODOT||(process.platform==='darwin'?'/Applications/Godot.app/Contents/MacOS/Godot':'godot');
const exists=async f=>access(f).then(()=>true,()=>false);
async function run(label,args){
 const r=spawnSync(godot,['--headless','--path',copy,...args],{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});
 const log=r.stdout+'\n'+r.stderr;
 await writeFile(path.join(home,'logs','quick-'+label+'.log'),log);
 if(r.status!==0||/(^|\s)(SCRIPT |SHADER )?ERROR:|^FAIL /m.test(log)) throw Error(log.split('\n').filter(l=>/Error|ERROR|FAIL|^ +at:/.test(l)).slice(0,16).join('\n')||log.slice(-900));
 console.log(new Date().toISOString(),label,log.match(/^WATCH_QA .*$/m)?.[0]||'ok');
}
await mkdir(copy,{recursive:true});
await cp(project,copy,{recursive:true,preserveTimestamps:true,filter:async src=>{
 if(['.godot','export_credentials.cfg','.env'].includes(path.basename(src)))return false;
 const dst=path.join(copy,path.relative(project,src));
 const a=await stat(src);
 if(a.isDirectory()||!await exists(dst))return true;
 const b=await stat(dst);
 return a.size!==b.size||Math.abs(a.mtimeMs-b.mtimeMs)>1;
}});
const preset=path.join(copy,'export_presets.cfg');
await writeFile(preset,(await readFile(path.join(project,'export_presets.cfg'),'utf8')).replace('exclude_filter=""','exclude_filter="nightshift/assets/crew.glb,nightshift/assets/squad.glb,nightshift/assets/arcade.glb"'));
await run('import',['--import']);
if(process.argv.includes('--import')) process.exit(0);
await run('check',['--script',path.join(import.meta.dirname,'verify.gd'),'--','--nightshift','--watch']);
if(!process.argv.includes('--web')) process.exit(0);
const ref=await exists(path.join(home,'web/candidate.json'))?path.join(home,'web'):path.join(root,'release/web');
await cp(ref,web,{recursive:true});
await copyFile(path.join(root,'server/survival/world.mjs'),path.join(web,'platform/sim/world.mjs'));
const pack=path.join(web,'pve.pck');
await run('export',['--export-pack','Web',pack]);
const old=JSON.parse(await readFile(path.join(ref,'candidate.json')));
const bytes=(await stat(pack)).size;
const hash=createHash('sha256').update(await readFile(pack)).digest('hex');
const read=async name=>readFile(path.join(ref,name),'utf8');
for(const name of ['play.html','index.html','moba-play.html']){
 const html=(await read(name)).replaceAll(String(old.bytes['pve.pck']),String(bytes));
 await writeFile(path.join(web,name),html);
 old.files[name]=createHash('sha256').update(html).digest('hex');
}
old.catalog.studio.pve.bytes=old.bytes['pve.pck']=old.gamePacks.pve.bytes=bytes;
old.catalog.studio.pve.sha256=old.files['pve.pck']=old.gamePacks.pve.sha256=hash;
await writeFile(path.join(web,'candidate.json'),JSON.stringify(old));
console.log('PVE',hash,bytes);
