/** Stage a new dual-mode release. The running service and existing release stay untouched. */
import path from 'node:path';
import {mkdir,realpath,readFile,writeFile,copyFile,readdir,lstat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {checkArt} from './nightshift/check-art.mjs';
import {VERSION} from '../server/moba/catalog.mjs';

const root=path.resolve(import.meta.dirname,'..');
const runtime=path.join(root,'.runtime');
const [source,output]=process.argv.slice(2);
assert(source&&output,'Usage: node tools/freeze-release.mjs <generated web directory> <new staging directory in .runtime>');
const web=await realpath(source),dest=path.resolve(output);
assert.equal(await realpath(runtime),runtime);
assert(web.startsWith(runtime+path.sep)&&dest.startsWith(runtime+path.sep)&&!dest.startsWith(web+path.sep));
assert.equal(path.dirname(dest),await realpath(path.dirname(dest)));
console.log('ART_OK',checkArt(web));
await mkdir(dest);
await mkdir(path.join(dest,'docker-data'));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const files={};
async function put(base,name,target=name){
  const src=path.join(base,name),to=path.join(dest,target);
  assert((await lstat(src)).isFile(),src);
  assert(!/(^|\/)(?:\.|data\/|node_modules\/|accounts\/|save\.json$|sessions\/|platform-p1\/)/.test(target)||target==='.dockerignore',target);
  assert(!files[target]);
  await mkdir(path.dirname(to),{recursive:true});
  await copyFile(src,to);
  const data=await readFile(to);
  assert(data.length>0);
  files[target]={bytes:data.length,sha256:hash(data)};
}
for(const f of ['.dockerignore','Dockerfile','compose.yaml','docker/healthcheck.mjs','docs/DOCKER-DEPLOYMENT.md','tools/build-docker-release.mjs','tools/verify-docker-release.mjs'])await put(path.join(root,'release'),f);
for(const f of ['server.mjs','package.json','package-lock.json'])await put(root,'server/'+f);
for(const dir of ['platform','survival','moba']){
  for(const file of (await readdir(path.join(root,'server',dir))).sort()){
    if(file.endsWith('.mjs'))await put(root,'server/'+dir+'/'+file);
  }
}
const proof=JSON.parse(await readFile(path.join(web,'candidate.json')));
for(const f of (await readdir(web,{recursive:true})).sort()){
  const name=f.split(path.sep).join('/');
  if(name==='.owner'||name.endsWith('/.gdignore')||name.endsWith('.import'))continue;
  const info=await lstat(path.join(web,f));
  assert(!info.isSymbolicLink());
  if(!info.isDirectory())await put(web,name,'web/'+name);
}
for(const [name,digest]of Object.entries(proof.files))assert.equal(files['web/'+name]?.sha256,digest,name);
const {version}=JSON.parse(await readFile(path.join(root,'server/package.json')));
const manifest={schema:1,version,mobaVersion:VERSION,source:'workspace-export',fileCount:Object.keys(files).length,files};
await writeFile(path.join(dest,'release-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
execFileSync(process.execPath,[path.join(dest,'tools/verify-docker-release.mjs'),dest],{stdio:'inherit'});
