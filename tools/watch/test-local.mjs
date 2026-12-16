/** Run one acceptance check with an isolated server, private data and a bounded lifetime. */
import {createGameServer} from '../../server/server.mjs';
import {resolve,join,relative} from 'node:path';
import {spawn} from 'node:child_process';
import {strict as assert} from 'node:assert';
import {once} from 'node:events';
import {mkdir,mkdtemp,writeFile,appendFile} from 'node:fs/promises';
import {connect} from 'node:net';
const [tag,web,script,...args]=process.argv.slice(2);
const base=resolve(process.env.WATCH_ROOT);
assert(/^[a-z0-9-]+$/.test(tag)&&relative(resolve('.runtime'),base).startsWith('watch-'));
const save=await mkdtemp(join(base,'work','save-'+tag+'-'));
const evidence=join(base,'evidence',tag);
await mkdir(evidence,{recursive:true});
const s=await createGameServer({host:'127.0.0.1',port:0,platform:true,moba:true,economyVersion:1,
 webRoot:resolve(web),saveFile:join(save,'save.json'),platformDataDir:join(save,'platform-p1')});
const url='http://127.0.0.1:'+s.port;
const record=async action=>{
 const row={at:new Date().toISOString(),action,tag,url,save,pid:process.pid,child:task?.pid};
 await appendFile(join(base,'logs','servers.jsonl'),JSON.stringify(row)+'\n');console.log(row.at,action,tag,url);
};
let task;
try {
 task=spawn(process.execPath,[script,url,'--isolated',...args],{stdio:'inherit',env:{...process.env,ART_PRESERVE:'1',WATCH_TEST_DATA:save,OFFICE_STUDIO_OUT:evidence,OFFICE_STUDIO_METRICS:evidence}});
 const status=once(task,'exit');
 process.once('SIGTERM',()=>task.kill('SIGTERM'));
 await record('start');
 const [code,signal]=await status;
 assert.equal(code,0,tag+' failed '+signal);
}finally{
 await s.stop();
 const closed=await new Promise(resolve=>{const c=connect({host:'127.0.0.1',port:s.port});c.once('connect',()=>{c.destroy();resolve(false)});c.once('error',err=>resolve(err.code==='ECONNREFUSED'))});
 assert(closed);await record('released');
}
