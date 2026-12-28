/** Emit a single, transferable showroom. No Node, Web server, CDN or login at runtime. */
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {strict as assert} from 'node:assert';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'../..');
const web=path.join(process.env.WATCH_ROOT||path.join(root,'release'),'web');
const dest=process.env.OFFICE99_OFFLINE||path.join(root,'.runtime/Office99 离线展示厅.html');
const read=file=>readFile(path.join(web,file),'utf8');
const digest=data=>createHash('sha256').update(data).digest('hex');
const proof=JSON.parse(await read('candidate.json'));
if(process.env.WATCH_ROOT)assert.equal((await read('.owner')).trim(),'office99-nightshift');
for(const [file,sha] of Object.entries({...proof.files,'index.pck':proof.sha256})){
  assert.equal(digest(await readFile(path.join(web,file))),sha,'Unexpected bytes in '+file);
}
const insert=(s,before,after)=>{
  assert.equal(s.split(before).length,2,'Expected a unique marker '+before);
  return s.replace(before,()=>after);
};
const js=source=>{
  assert(!/<\/script/i.test(source));
  return '<script>'+source+'\n</script>';
};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const notices=['NOTICE.md','third-party-licenses/GODOT_COPYRIGHT.txt','third-party-licenses/OFL.txt',
  'third-party-licenses/GAME-ICONS-ATTRIBUTION.md','release/web/platform/icons/LICENSE-feather',
  'release/web/audio/sfx/SOURCES.md','release/web/audio/sfx/LICENSE-KENNEY.txt','release/web/audio/sfx/office45/SOURCES.md'];
const licenses=[];
for(const file of notices){
  licenses.push('<details><summary>'+path.basename(file)+'</summary><pre>'+escape(await readFile(path.join(root,file),'utf8'))+'</pre></details>');
}
const smallFiles={};
for(const f of Object.keys(proof.files).filter(f=>f.startsWith('portraits/'))){
  smallFiles[path.parse(f).name]='data:image/webp;base64,'+(await readFile(path.join(web,f))).toString('base64');
}
assert.equal(Object.keys(smallFiles).length,17);
const payloads=[];
for(const file of ['index.wasm',...Object.values(proof.catalog).map(t=>t.index.file),...Object.keys(proof.files).filter(file=>file.startsWith('gallery-'))]){
  const data=await readFile(path.join(web,file));
  assert.equal(data.length,proof.bytes[file]);
  const compressed=gzipSync(data,{level:8});
  payloads.push('<script type="application/octet-stream" id="local-'+file+'" data-size="'+data.length+'">'+compressed.toString('base64')+'</script>');
  console.log('Embedded',file,data.length,'->',compressed.length);
}
// The Web template's loader requests these two files. Keep fetch and other browser APIs intact.
// A file URL has no service worker origin. Don't probe the network for PWA updates.
const script=await read('index.js');
const pwaProbe='"serviceWorker"in navigator';
assert.equal(script.split(pwaProbe).length,3);
const engine=insert(script.replaceAll(pwaProbe,'false'),'return fetch(file).then(function (response) {',
  'return window.office99Local(file).then(function (response) {');
const runtime=`
window.office99Pack='${proof.sha256}';
window.office99Faces=${JSON.stringify(smallFiles)};
window.office99Local=async function (file) {
  const name=String(file).split('/').pop();
  const node=document.getElementById('local-'+name);
  if(!node) throw new Error('Missing embedded file '+name);
  const source=node.textContent;
  const bytes=new Uint8Array(source.length*3/4);
  const step=131072;
  let cursor=0;
  for(let pos=0;pos<source.length;pos+=step){
    const block=atob(source.slice(pos,pos+step));
    for(let i=0;i<block.length;i++)bytes[cursor++]=block.charCodeAt(i);
  }
  const stream=new Blob([bytes.subarray(0,cursor)]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream,{headers:{
    'Content-Type':name.endsWith('.wasm')?'application/wasm':'application/octet-stream',
    'Content-Length':node.dataset.size
  }});
};
const help=document.getElementById('usage');
document.getElementById('play').onclick=()=>help.showModal();
document.getElementById('back').onclick=()=>location.reload();
`;
const extraStyles=`
#usage{background:#0e203c;border:1px solid #afc9ff55;border-radius:22px;color:#eff8ff;width:min(500px,92vw);max-height:80vh;padding:24px 28px}
#usage::backdrop{background:#020b1bb3;backdrop-filter:blur(5px)}
#usage h2{font-size:25px;margin:0 0 8px}
#usage summary{color:#87e7da;cursor:pointer;overflow-wrap:anywhere;padding:3px 0}
#usage pre,#usage small{white-space:pre-wrap;overflow-wrap:anywhere;font-size:11px;color:#b5ccea}
#usage button{width:100%;margin:20px 0 0;background:var(--mint);font-weight:750;color:#10213a}
#usage form{position:sticky;bottom:0}
`;
const usage=`<dialog id="usage" aria-labelledby="usage-title">
  <h2 id="usage-title">随身展示厅</h2>
  <p>点「特写」看发梢、眼睛和服饰，拖动转身，滚轮缩放。点头像换人，按 Q、E、R 看技能，点「连招」看被动联动。守夜队员可查看受击与修复，守夜营地可切换日夜。自动模式持续减轻光影负载，下次打开时再换模型。手动选择立即重新载入展示厅。</p>
  <p>在「十人同屏」中打开「技能叠加」，点击「测一下这台设备」。预热后会记录 12 秒画面。切换画质可在同一视角复测。</p>
  <p>本文件独立运行，不会联网或上传结果。使用支持 WebGL 2 和本地解压的新版浏览器。完整对局请在项目目录中打开「预览 Office99.command」。</p>
  <small>Godot ${escape(proof.engineVersion)} · 资源包 ${proof.sha256.slice(0,12)}</small>
  <details><summary>版权与第三方许可</summary>${licenses.join('')}</details>
  <form method="dialog"><button>回到展示厅</button></form>
</dialog>`;
let html=await read('studio.html');
html=insert(html,'href="/studio.html"','href="?view=heroes"');
html=insert(html,'<a id="play" class="action quiet" href="/">返回大厅</a>','<button type="button" id="play" class="action quiet">使用说明</button>');
html=insert(html,'<a href="/" hidden id="back">返回大厅</a>','<button type="button" hidden id="back">重新打开</button>');
html=insert(html,'href="/icon.svg"','href="data:image/svg+xml;base64,'+(await readFile(path.join(web,'icon.svg'))).toString('base64')+'"');
html=insert(html,'<link rel="stylesheet" href="studio.css">','<style>'+(await read('studio.css')).replace('url("icon.svg")','url("data:image/svg+xml;base64,'+(await readFile(path.join(web,'icon.svg'))).toString('base64')+'")')+extraStyles+'</style>');
html=insert(html,'<script src="index.js"></script>',usage+'\n'+payloads.join('\n')+js(runtime)+js(engine));
let studio=insert(await read('studio.js'),"img.src='portraits/'+key+'.webp';",'img.src=window.office99Faces[key];');
studio=insert(studio,'const config=window.officeConfig;',`const config=Object.assign(window.officeConfig,{
  persistentPaths:[],ensureCrossOriginIsolationHeaders:false,serviceWorker:''
});`);
studio=insert(studio,'const engine=new Engine(config);',"if(!window.DecompressionStream)throw new Error('DecompressionStream');\n  const engine=new Engine(config);");
studio=insert(studio,"$('loading').textContent='无法启动三维画面。","$('loading').textContent=!window.DecompressionStream?'请升级浏览器以打开压缩的离线展示厅。':'无法启动三维画面。");
html=insert(html,'<script src="/quality.js"></script>',js(await read('quality.js')));
// File URLs cannot fetch the network mixer's external samples.
html=insert(html,'<script src="/studio-sound.js"></script>',js(await read('combat-sound.js')));
html=insert(html,'<script src="studio.js"></script>',js(studio));
html=insert(html,'<script src="measure.js"></script>',js(await read('measure.js')));
await writeFile(dest,html);
console.log('OFFLINE_OK',dest,Buffer.byteLength(html),digest(html));
