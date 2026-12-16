/** Run the unpacked Finder command from outside the source tree, with no developer PATH. */
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {once} from 'node:events';
import {spawn,execFileSync} from 'node:child_process';
import {createInterface} from 'node:readline';
import {mkdir,readdir,readFile,mkdtemp,appendFile,writeFile,lstat} from 'node:fs/promises';
import {connect} from 'node:net';
import {randomBytes} from 'node:crypto';
const root=path.resolve(process.env.WATCH_ROOT);
const [folder,tag,file,...args]=process.argv.slice(2);
assert(/^[a-z0-9-]{2,46}$/.test(tag)&&path.resolve(folder).startsWith(root+'/work/'));
const cwd=path.resolve(folder),launcher=path.join(cwd,'开始办公守夜.command');
const save=await mkdtemp(path.join(root,'work','save-'+tag+'-'));
const out=path.join(root,'evidence',tag);await mkdir(out,{recursive:true});
const trace=[];
if(args.includes('--from-release'))assert(args.includes('--adventure')&&!args.includes('--gather'));
let game,url,code;
const record=async (action,child)=>{
 const row={at:new Date().toISOString(),tag,pid:game.pid,url,save,action,child};
 console.log(row.at,action,url,row.pid,child||'');trace.push(row);
 await appendFile(path.join(root,'logs/servers.jsonl'),JSON.stringify(row)+'\n');
};
const start=async()=>{
 url=null;
 const previous=!trace.length&&args.includes('--from-release');
 game=spawn(previous?process.execPath:launcher,previous?[path.join(import.meta.dirname,'previous.mjs')]:['--isolated'],{cwd:'/',env:{WATCH_ROOT:root,OFFICE99_PREVIOUS_RELEASE:process.env.OFFICE99_PREVIOUS_RELEASE,PATH:'/usr/bin:/bin:/usr/sbin:/sbin',HOME:save,LANG:'en_US.UTF-8',WATCH_TEST_DATA:save},stdio:['ignore','pipe','inherit']});
 code=once(game,'exit');
 const stdout=createInterface({input:game.stdout});
 let timer;
 try{
   const obj=await Promise.race([once(stdout,'line').then(([v])=>JSON.parse(v)),
    code.then(([c])=>{throw Error('Exited before launch '+c)}),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Launch timeout')),18000)})]);
   assert(obj.watch&&obj.pid===game.pid&&new URL(obj.origin).hostname==='127.0.0.1');
   url=obj.origin;await record('start');
 }finally{clearTimeout(timer);stdout.close();game.stdout.resume()}
};
const stop=async()=>{
 if(game.exitCode==null&&game.signalCode==null)game.kill('SIGTERM');
 const [v]=await code;
 assert.equal(v,0);
 assert(!(await lstat(path.join(save,'instance.json')).catch(()=>null)));
 assert(await new Promise(resolve=>{const c=connect({host:'127.0.0.1',port:new URL(url).port});c.on('connect',()=>{c.destroy();resolve(false)});c.on('error',err=>resolve(err.code==='ECONNREFUSED'))}));
 await record('released');
};
const health=async()=>{const s=await(await fetch(url+'/health')).json();
 assert(s.ready&&s.moba.enabled&&s.platform.ready);
 return {adventures:s.platform.storage.adventures,online:s.platform.online}};
try{
 const hashes=execFileSync('shasum',['-a','256','-c','SHA256SUMS'],{cwd,encoding:'utf8'}).trim().split('\n').length;
 assert(hashes>=300);
 await start();
 const b=await health();
 assert.equal(b.adventures,0);
 const login={TEST_NAME:'watch-'+randomBytes(6).toString('hex'),TEST_KEY:randomBytes(24).toString('base64url')};
 const exercise=async(folder,params)=>{
   await mkdir(folder,{recursive:true});
   const child=spawn(process.execPath,[path.resolve(file),url,'--isolated',...params],{cwd:process.cwd(),stdio:'inherit',env:{...process.env,...login,
     ART_PRESERVE:'1',WATCH_TEST_DATA:save,OFFICE_STUDIO_OUT:folder,OFFICE_STUDIO_METRICS:folder}});
   const wait=once(child,'exit');await record('browser',child.pid);
   assert.equal((await wait)[0],0);
 };
 await exercise(out,args);
 const after=await health();
 const readWorld=async()=>{
   const data=path.join(save,'platform-p1');
   const files=await readdir(data,{recursive:true});
   const rows=[];
   for(const file of files.filter(x=>/snapshot-[01]\.json$/.test(x))){
     const j=JSON.parse(await readFile(path.join(data,file),'utf8'));
     const state=j.value?.state;
     if(state?.worldId&&state.buildings?.G01)rows.push({tick:state.tick,gate:state.buildings.G01.gateOpen,id:state.worldId,time:state.time});
   }
   return rows.sort((a,b)=>b.tick-a.tick)[0];
 };
 const initial=args.includes('--adventure')?await readWorld():null;
 await stop();
 await start();
 const again=await health();
 assert.equal(again.adventures,after.adventures);
 if(args.includes('--adventure')){
   assert.equal(again.adventures,1);
   await exercise(path.join(out,'reopen'),['--continue-save']);
   const load=async n=>JSON.parse(await readFile(path.join(out,n,'walk.json')));
   const before=(await load('.')).steps.find(x=>x.key==='saved');
   const loaded=(await load('reopen')).steps.find(x=>x.key==='restored');
   const current=await readWorld();
   assert(initial&&current&&initial.gate===false&&current.gate===false&&current.tick>=initial.tick&&current.id===initial.id);
   const entrance=(await load('.')).steps.find(x=>x.key==='spawn');
   // Room settlement intentionally creates the next slot, with a 1.2 m offset.
   // A settled career transfers inventory, not the former actor's injuries.
   // Check the new slot's health separately from the fields it inherits.
   const same=['ammo','weapon','credits','day','backpack'].filter(k=>loaded[k]!=null&&before[k]===loaded[k]);
   assert.equal(loaded.hp,entrance.hp);
   if(args.includes('--gather'))execFileSync(process.execPath,[path.join(import.meta.dirname,'check-bag.mjs'),tag],{stdio:'inherit'});
   again.resume={hp:[before.hp,loaded.hp],departed:[before.x,before.z],spawn:[loaded.x,loaded.z],same,gate:current.gate,worldPreserved:true,ticks:[initial.tick,current.tick]};
   assert(same.length===5&&Math.hypot(entrance.x-1.2-loaded.x,entrance.z-loaded.z)<.1,JSON.stringify(again.resume));
 }
 console.log('RESTART',hashes,after,again);
 await stop();
 await writeFile(path.join(out,'portable.json'),JSON.stringify({hashes,trace,after,again,fromRelease:args.includes('--from-release'),passed:true},null,2));
}finally{
 if(game&&game.exitCode==null&&game.signalCode==null)await stop();
}
