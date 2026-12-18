/** Old server for a one-way save compatibility test. Only operates on fresh QA data. */
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {cp,mkdir,readdir,readFile} from 'node:fs/promises';
const root=path.resolve(import.meta.dirname,'../..');
const base=path.resolve(process.env.WATCH_ROOT),data=path.resolve(process.env.WATCH_TEST_DATA);
assert(/^watch-[a-z0-9-]+$/.test(path.relative(path.join(root,'.runtime'),base)));
assert(path.dirname(data)===path.join(base,'work')&&/^save-[a-z0-9-]+-[A-Za-z0-9]{6}$/.test(path.basename(data)));
assert.deepEqual(await readdir(data),[]);
const release=path.resolve(process.env.OFFICE99_PREVIOUS_RELEASE||path.join(base,'work','previous-release'));
assert(release.startsWith(path.join(root,'.runtime')+path.sep),'Keep the old release in the isolated workspace.');
const dest=path.join(data,'old-code');
const ws=path.join(root,'server/node_modules/ws');
const version=async file=>JSON.parse(await readFile(path.join(file,'package.json'),'utf-8'));
assert.equal((await version(path.join(release,'server'))).version,'0.23.0','Use the verified previous release.');
assert.equal((await version(ws)).version,(await version(path.join(release,'server'))).dependencies.ws);
await mkdir(dest);
await cp(path.join(release,'server'),path.join(dest,'server'),{recursive:true,filter:src=>!['node_modules','data','saves','.env'].includes(path.basename(src))});
await cp(ws,path.join(dest,'server/node_modules/ws'),{recursive:true});
const {createGameServer}=await import(pathToFileURL(path.join(dest,'server/server.mjs')));
const host=await createGameServer({port:0,host:'127.0.0.1',platform:true,moba:true,economyVersion:1,
  webRoot:path.join(release,'web'),shutdownToken:'',saveFile:path.join(data,'save.json'),platformDataDir:path.join(data,'platform-p1')});
process.once('SIGTERM',async()=>{await host.stop()});
console.log(JSON.stringify({watch:true,pid:process.pid,origin:'http://127.0.0.1:'+host.port}));
