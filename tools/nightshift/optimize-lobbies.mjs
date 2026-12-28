// Build from the final exported modules, including the touch and quality hooks.
// Keep the source modules available to workers and to older open pages.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';

export async function optimizeLobbies(web){
  const {build}=createRequire(new URL('../campus/package.json',import.meta.url))('esbuild');
  const changed=new Set();
  const save=async(name,data)=>{
    await writeFile(path.join(web,name),data);
    changed.add(name);
  };
  const versions=new Map();
  const version=async name=>{
    if(!versions.has(name)){
      const hash=createHash('sha256').update(await readFile(path.join(web,name))).digest('hex');
      versions.set(name,'/'+name+'?v='+hash);
    }
    return versions.get(name);
  };
  // Only pin simple same-origin file references. HTML, API and navigation
  // queries always retain their original semantics.
  async function stamp(name,pattern){
    const before=await readFile(path.join(web,name),'utf8');
    const matches=[...before.matchAll(pattern)];
    let after='',start=0;
    for(const {index,0:full,1:prefix,2:resource} of matches){
      after+=before.slice(start,index)+prefix+await version(resource);
      start=index+full.length;
    }
    if(matches.length)await save(name,after+before.slice(start));
  }
  for(const css of ['platform/app.css','platform/auth.css','platform/controls.css','nightshift.css','moba/style.css']){
    await stamp(css,/(url\(\s*['"]?)\/([\w/-]+\.(?:webp|svg|png))(?:\?v=[a-f0-9]{64})?(?=['"]?\))/g);
  }
  for(const dir of ['platform','moba']){
    const {outputFiles}=await build({
      absWorkingDir:path.resolve(web),entryPoints:[dir+'/app.mjs'],bundle:true,
      format:'esm',platform:'browser',target:'es2022',minify:true,write:false,legalComments:'inline',
    });
    assert.equal(outputFiles.length,1);
    await save(dir+'/entry.mjs',outputFiles[0].contents);
    const page=dir==='platform'?'index.html':'moba/index.html';
    const html=(await readFile(path.join(web,page),'utf8')).replace(
      'src="/'+dir+'/app.mjs"','src="/'+dir+'/entry.mjs"');
    assert(html.includes('src="/'+dir+'/entry.mjs'));
    await save(page,html);
    await stamp(page,/((?:src|href)=")\/([\w/-]+\.(?:m?js|css|svg|webp|png))(?:\?v=[a-f0-9]{64})?(?=")/g);
  }
  return [...changed];
}
