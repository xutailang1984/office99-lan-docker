/** Build an allow-listed portable bundle with the current signed Apple silicon Node runtime. */
import path from 'node:path';
import {readFile,writeFile,copyFile,readdir,mkdir,lstat,chmod} from 'node:fs/promises';
import {strict as assert} from 'node:assert';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'../..'),home=path.resolve(process.env.WATCH_ROOT);
assert(/^watch-[a-z0-9-]+$/.test(path.relative(path.join(root,'.runtime'),home)));
const pack=process.env.WATCH_PACKAGE||'Office99-守夜';
assert(/^Office99-守夜(-[0-9]+)?$/.test(pack));
const preview=process.env.WATCH_CHANNEL==='playfeel';
const parent=path.join(home,'deliverables'),dest=path.join(parent,pack),web=path.join(home,'web');
const target=path.join(dest,'Game');
const copy=async(from,to)=>{
 assert(!(await lstat(from)).isSymbolicLink());
 await mkdir(path.dirname(to),{recursive:true});
 await copyFile(from,to);
};
const syncTree=async (dir,out,allowed)=>{
 for(const child of await readdir(dir,{withFileTypes:true})){
   const from=path.join(dir,child.name),to=path.join(out,child.name);
   if(!allowed(child))continue;
   if(child.isDirectory())await syncTree(from,to,allowed);
   else await copy(from,to);
 }
};
// A valid ad-hoc signature alone does not make a package-manager build portable.
assert(process.platform==='darwin');
const runtime=path.resolve(process.env.WATCH_NODE||process.execPath);
execFileSync('/usr/bin/codesign',['--verify','--strict',runtime]);
const linked=execFileSync('/usr/bin/otool',['-L',runtime],{encoding:'utf8'}).trim().split('\n').slice(1);
for(const line of linked)assert(/^\s*\/(usr\/lib|System\/Library)\//.test(line),
  'Not a standalone runtime: '+line.trim()+'. Set WATCH_NODE to the official Node.js 22 darwin-arm64 binary.');
const readRuntime=bin=>execFileSync('/usr/bin/arch',['-arm64',bin,'-p','process.arch+" "+process.versions.node'],
  {env:{PATH:'/usr/bin:/bin'},encoding:'utf8'}).trim();
const nodeVersion=readRuntime(runtime);
assert.match(nodeVersion,/^arm64 22\./);
await mkdir(dest);
const binary=path.join(target,'bin','node');
await copy(runtime,binary);
await chmod(binary,0o755);
assert.equal(readRuntime(binary),nodeVersion);
await copy(path.resolve(runtime,'../../LICENSE'),path.join(target,'bin','LICENSE'));
for(const [local,flag] of [['开始办公守夜',''],['局域网组队','--lan']]){
 const file=path.join(dest,local+'.command');
 await writeFile(file,'#!/bin/zsh\nset -eu\ncd "${0:A:h}/Game"\nif [[ "$(/usr/sbin/sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" != 1 ]]; then\n  echo "此包适用于 Apple 芯片的 Mac。"\n  exit 1\nfi\nexec /usr/bin/arch -arm64 "$PWD/bin/node" "$PWD/start.mjs" '+flag+(preview?' --playfeel':'')+' "$@"\n',{mode:0o755});
}
await copy(path.join(import.meta.dirname,'start.mjs'),path.join(target,'start.mjs'));
await copy(path.join(root,'server/platform/asset-delivery.mjs'),path.join(target,'delivery.mjs'));
await syncTree(web,path.join(target,'web'),v=>!v.name.startsWith('.')&&!v.name.endsWith('.import'));
for(const k of ['package.json','package-lock.json','server.mjs'])await copy(path.join(root,'server',k),path.join(target,'server',k));
for(const name of ['survival','platform','moba'])await syncTree(path.join(root,'server',name),path.join(target,'server',name),d=>d.isFile()&&d.name.endsWith('.mjs'));
await syncTree(path.join(root,'server/node_modules/ws'),path.join(target,'server/node_modules/ws'),v=>!v.name.startsWith('.'));
await syncTree(path.join(root,'third-party-licenses'),path.join(target,'third-party-licenses'),v=>/^[A-Za-z0-9._-]+$/.test(v.name));
await copy(path.join(root,'art/watch/CC0-sources.txt'),path.join(target,'third-party-licenses/CC0-sources.txt'));
const legal=await readFile(path.join(root,'NOTICE.md'),'utf8');
await writeFile(path.join(target,'NOTICE.md'),legal.replaceAll('release/web','web').replaceAll('art/watch/','third-party-licenses/').split('release/ 保留')[0]+
'办公守夜的作曲和配器由本项目制作。乐器录音来自 Versilian Studios 的 VSCO 2 Community Edition，项目按 CC0 版本固定样本。\n'+
'https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e\n'+
'拟音基于本项目的同事动作与办公室素材、原有音库和 OpenGameArt 上的 CC0 录音，分别为 MoreSounds.zip、100-CC0-wood-metal-SFX.zip、RPGsounds_Kenney.zip 和 150gameeffectsounds.zip。后者的逐项来源见 third-party-licenses/CC0-sources.txt。\n'+
'Node.js 授权正文见 bin/LICENSE，ws 授权正文见 server/node_modules/ws/LICENSE。\n');
let guide=await readFile(path.join(import.meta.dirname,'play-guide.txt'),'utf8');
if(preview)guide=guide.replaceAll('Office99-AfterHours','Office99-Playfeel').replaceAll('18996','18997');
await writeFile(path.join(dest,'先读我.txt'),guide);
const all={};
for(const name of (await readdir(dest,{recursive:true})).sort()){
 const f=path.join(dest,name);
 if(!(await lstat(f)).isFile())continue;
 assert(!/(?:^|\/)(?:\.env[^/]*|\.git|save\.json|instance\.json|data|sessions|accounts|platform-p1|test|.DS_Store)(?:\/|$)/i.test(name));
 const bytes=await readFile(f);
 if(/\.(js|mjs|txt|json|md|html|command|css)$/.test(name))assert(!bytes.includes('/Users/'),name);
 all[name]=createHash('sha256').update(bytes).digest('hex');
}
for(const [key,digest]of Object.entries(JSON.parse(await readFile(path.join(web,'candidate.json'))).files)){
 assert.equal(all['Game/web/'+key],digest,key);
}
const stamp=Object.entries(all).map(([key,sha])=>sha+'  '+key+'\n').join('');
await writeFile(path.join(dest,'SHA256SUMS'),stamp);
console.log(new Date().toISOString(),Object.keys(all).length,'files ready');
const archive=dest+'-Mac-arm64.zip';
execFileSync('python3',[path.join(import.meta.dirname,'archive-mac.py'),pack,archive],{cwd:parent});
const bytes=await readFile(archive);
const result={archive:path.basename(archive),size:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),files:Object.keys(all).length,version:nodeVersion.split(' ')[1]};
await writeFile(path.join(home,'evidence','portable-'+pack+'.json'),JSON.stringify(result,null,2)+'\n');console.log(new Date().toISOString(),result);
