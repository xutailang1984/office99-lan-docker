/** Build an isolated visual candidate with the matching single-threaded Web runtime.
 * No write to release, accounts, .env, current LAN services or game rules.
 */
import {spawnSync} from 'node:child_process';
import {readFile, writeFile, copyFile, mkdir, stat, access, cp, readdir} from 'node:fs/promises';
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {HEROES,ITEMS,VERSION,RULES,TACTICS} from '../../server/moba/catalog.mjs';
import {soundBank} from '../moba/sound-bank.mjs';
import {verifyShowreel,clips} from '../moba/showreel.mjs';
import {trackScript} from '../moba/track-script.mjs';
import {fixtures} from '../moba/fixtures.mjs';
import {terrace} from '../moba/terrain.mjs';
import {MAP} from '../../server/moba/map.mjs';
import {verifyPng} from './verify-png.mjs';
import {checkArt} from './check-art.mjs';
import {buildTiers} from './tiers.mjs';
import {emblemStyles} from './emblems.mjs';
const root=path.resolve(import.meta.dirname,'../..');
const editor=process.env.OFFICE99_EDITOR_EXPORT && path.resolve(process.env.OFFICE99_EDITOR_EXPORT);
if(editor)assert(editor.startsWith(path.join(root,'.runtime')+path.sep));
const watch=!editor&&process.env.WATCH_ROOT && path.resolve(process.env.WATCH_ROOT);
if(!watch&&!editor){
  const full=spawnSync(process.execPath,['tools/watch/build.mjs','--web-only'],{cwd:root,stdio:'inherit'});
  if(full.error)throw full.error;
  process.exit(full.status??1);
}
if(watch)assert(/^watch-[a-z0-9-]+$/.test(path.relative(path.join(root,'.runtime'),watch)));
const web=editor||path.join(watch,'web');
const base=path.join(root,'release/web');
const project=path.join(root,'client');
const godot=process.env.GODOT || (process.platform==='darwin'?'/Applications/Godot.app/Contents/MacOS/Godot':'godot');
function run(command,args,strict=false){
  const r=spawnSync(command,args,{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});
  if(r.error) throw r.error;
  const log=r.stdout+'\n'+r.stderr;
  if(r.status!==0 || (strict && /(^|\s)(SCRIPT |SHADER )?ERROR:/m.test(log)))throw new Error(log);
  return log.trim();
}
const digest=async file=>createHash('sha256').update(await readFile(file)).digest('hex');
const engineVersion=run(godot,['--version']);
assert.match(engineVersion,/^4\.7\.2\./,'The bundled Web engine requires Godot 4.7.2');
verifyShowreel(await readFile(path.join(project,'moba/rehearsal.json'),'utf8'));
assert.equal(await readFile(path.join(project,'moba/combat_tracks.gd'),'utf8'),trackScript,'Run node tools/moba/sync-data.mjs to export attack poses');
assert.equal((await readFile(path.join(project,'moba/fixtures.json'),'utf8'))===fixtures(MAP),true,'Run node tools/moba/sync-data.mjs to export cover');
verifyPng(await readFile(path.join(project,'moba/terrace.png')),terrace(MAP),'Run node tools/moba/sync-data.mjs to bake updated lanes');
assert.deepEqual(JSON.parse(await readFile(path.join(project,'moba/data.json'))),{version:VERSION,rules:RULES,map:MAP,heroes:HEROES,items:ITEMS},'Run node tools/moba/sync-data.mjs before packaging');
const read=name=>readFile(path.join(web,name),'utf8');
const write=(name,data)=>writeFile(path.join(web,name),data);
await mkdir(web,{recursive:true});
if(!editor)try{
  await access(path.join(web,'index.html'));
  assert.equal((await read('.owner')).trim(),'office99-nightshift');
}catch(e){if(e.code!=='ENOENT'||!e.path.endsWith('/index.html'))throw e;}
await write('.owner','office99-nightshift\n');
console.log('1/4',engineVersion,'Checking source art',checkArt());
console.log('2/4 Exporting Web pack');
const work=editor?null:process.env.OFFICE99_TIER_EVIDENCE;
const options={watch};
if(work){
  assert(path.isAbsolute(work)&&work.startsWith(path.join(root,'.runtime')+path.sep));
  options.logDir=path.join(work,'logs');
  await mkdir(options.logDir,{recursive:true});
  if(process.env.OFFICE99_TIER_STUDY==='1'){
    const {studyTier}=await import('./capture-tier.mjs');
    options.study=ctx=>studyTier({...ctx,work});
  }
}
const {catalog,tiers}=await buildTiers(web,options);
const split=editor?null:await (await import('./scene-packs.mjs')).splitScenes(web,catalog);
const gamePacks={pve:catalog.studio.pve,moba:catalog.studio.moba};
const clientInfo=Object.fromEntries(Object.entries(tiers).map(([k,v])=>[k,{
  head:v.head,overview:v.overview,scale:v.scale,label:v.label,msaa:v.msaa,
  packs:Object.fromEntries(Object.entries(catalog[k]).map(([mode,{file,bytes}])=>[mode,{file,bytes}]))
}]));
const settings='<script>window.office99Tiers='+JSON.stringify(clientInfo)+'</script><script src="/quality.js"></script>';
console.log('3/4 Copying verified runtime and finalizing both game modes');
if(!editor)for(const file of ['index.wasm','index.js','index.audio.position.worklet.js','index.audio.worklet.js']){
  await copyFile(path.join(base,file),path.join(web,file));
  assert.equal(await digest(path.join(base,file)),await digest(path.join(web,file)));
}
await copyFile(path.join(project,'nightshift/boot.png'),path.join(web,'index.png'));
const original=editor?await read('index.html'):await readFile(path.join(base,'play.html'),'utf8');
const config=JSON.parse(original.match(editor?/const GODOT_CONFIG = (\{[^\n]+\});/:/^const config=(\{[^\n]+\});/m)[1]);
config.fileSizes['index.pck']=(await stat(path.join(web,'index.pck'))).size;
await write('index.html','const GODOT_CONFIG = '+JSON.stringify(config)+';\n');
console.log(run(process.execPath,['tools/finalize_web.mjs',web]));
console.log('4/4 Adding showroom, portraits and local quality selector');
for(const file of ['play.html','moba-play.html']){
  const data=await read(file);
  const marker='const engine=new Engine(config);';
  assert(data.includes(marker));
  const mode=file.startsWith('moba')?'moba':'pve';
  const select='window.office99Graphics.configure("'+mode+'",config);\n';
  const matchScripts=mode==='moba'&&split
    ?'<script>window.office99Matches='+JSON.stringify(split.matches)+'</script><script>'+
      await readFile(new URL('./web/match-packs.js',import.meta.url),'utf8')+'</script>'
    :'';
  await write(file,data.replace('</head>',()=>settings+matchScripts+'</head>').replace('<script src="index.js">','<script src="/touch.js"></script><script src="index.js">').replace(marker,select+marker));
  const text=await read(file);
  assert(text.includes('/touch.js')&&text.includes('/quality.js'));
  // The shared audio selector reads the flag in both shells. Check the
  // actual launch argument writes, not every mention of the mode name.
  const writes=text.match(/config\.args\s*(?:=|\.push\()[^;]*/g)||[];
  assert.equal(writes.filter(line=>line.includes('--moba')).length,mode==='moba'?1:0,file+' launch arguments');
  assert(text.includes(mode==='moba'?'makeMobaTransport':'makeGameTransport'),file+' transport');
}
const platform=await read('platform/app.mjs');
assert(platform.includes('pointerGuard?.request(capture);')&&platform.includes('capture:nativeUI.resumeCapture'));
await write('platform/app.mjs',platform.replace("pointerGuard?.request(capture);","pointerGuard?.request(capture&&!frame.contentWindow?.office99Touch);")
  .replace('capture:nativeUI.resumeCapture','capture:nativeUI.resumeCapture&&!child.office99Touch'));
const lobby=await read('index.html');
const menu=`<label class="night-chooser">画质<select class="quality-select" id="night-profile" aria-label="画质，进入场景时加载所选模型"></select></label>`;
const script=`<script>window.office99Graphics.bind(document.getElementById('night-profile'),'pve')</script>`;
assert(lobby.includes('<details id="identity">'));
await write('index.html',lobby.replace('<details id="identity">',menu+'<details id="identity">')
  .replace('</head>','<link href="/nightshift.css" rel="stylesheet">'+settings+'</head>')
  .replace('</body>',script+'</body>'));
const assets=path.join(import.meta.dirname,'web');
await cp(assets,web,{recursive:true,filter:p=>!p.endsWith('.gitattributes')});
await write('combat-sound.js',soundBank);
const glyphs=emblemStyles(HEROES);
await write('studio.css',await read('platform/controls.css')+'\n'+await read('studio.css')+'\n'+glyphs.studio);
const studio=await read('studio.html');
assert(studio.includes('$GODOT_CONFIG') && studio.includes('$HEROES') && studio.includes('$PROFILE_SETTINGS'));
const chains=Object.fromEntries(Object.entries(clips).map(([id,c])=>[id,{
  hint:TACTICS[id][0],
  keys:id==='custodian'?'助跑 → R → 助跑 → Q → E':c.chain.actions.map(a=>a.key==='attack'?'普攻':a.key.toUpperCase()).join(' → ')
}]));
await write('studio.html',studio.replace('$CHAINS',()=>JSON.stringify(chains)).replace('$PROFILE_SETTINGS',()=>settings+(split?'<script>window.office99Gallery='+JSON.stringify(split.gallery)+'</script>':'')).replace('$GODOT_CONFIG',()=>JSON.stringify(config)).replace('$HEROES',()=>JSON.stringify(HEROES)));
const mobaLobby=await read('moba/index.html');
const mobaMenu='<h3 class="setting-title">画面与声音</h3><label class="setting">画质<select class="quality-select" id="match-profile"></select></label><p class="quality-note" id="match-note"></p><p class="mobile-help">点地移动，点对手攻击。选技能后点落点，再点同一技能可取消。</p>';
const mobaScript=`<script>
const qualityPanel=window.office99Graphics;
const matchQuality=()=>{
  const game=document.getElementById('game-frame').contentWindow?.office99Graphics;
  document.getElementById('match-note').textContent=(game?.describe()||qualityPanel.describe())+'。'+(qualityPanel.preference()==='auto'?'光影自动调整，模型进场时载入。':'已记住选择。');
};
qualityPanel.bind(document.getElementById('moba-profile'),'moba');
qualityPanel.bind(document.getElementById('match-profile'),'moba',matchQuality);
new MutationObserver(matchQuality).observe(document.getElementById('menu'),{attributes:true,attributeFilter:['open']});
</script>`;
assert(mobaLobby.includes('<span id="connection">')&&mobaLobby.includes('<section id="settings-controls">'));
await write('moba/index.html',mobaLobby.replace('</head>','<link rel="stylesheet" href="/nightshift.css">'+settings+'</head>')
  .replace('<span id="connection">','<label class="night-chooser">画质<select class="quality-select" id="moba-profile" aria-label="对战画质"></select></label><span id="connection">')
  .replace('<section id="settings-controls">','<section id="settings-controls">'+mobaMenu)
  .replace('</body>',mobaScript+'</body>'));
const mobaApp=await read('moba/app.mjs');
assert(mobaApp.includes('function loadGame(){if(loadedURL)return;'));
assert(mobaApp.includes("$('self-icon').dataset.hero=m.heroId"));
assert(mobaApp.includes('function wireSkill(')&&mobaApp.includes('box.dataset.presenting='));
await write('moba/app.mjs',mobaApp);
let css=await readFile(path.join(import.meta.dirname,'nightshift.css'),'utf8');
for(const [id,h] of Object.entries(HEROES)){
  await access(path.join(web,'portraits',id+'.webp'));
  css+='[data-hero="'+id+'"],[data-portrait="'+id+'"]{--coat:'+h.color+';--portrait:url("/portraits/'+id+'.webp")}\n';
}
await write('nightshift.css',css+'\n'+glyphs.match);
assert((await read('index.html')).includes('office99Graphics.bind'));
const files={...split?.files};
{
  const {finish}=await import('../watch/finish.mjs');
  await finish(web,watch);
  const {linkCampus}=await import('../watch/lobby.mjs');
  await linkCampus(web);
  for(const file of ['campus.html','studio-sound.js','campus-fx.mp3','campus-score.mp3']){
    files[file]=await digest(path.join(web,file));
  }
  // Keep the editor export dependency-free and easy to debug.
  if(!editor){
    const {optimizeLobbies}=await import('./optimize-lobbies.mjs');
    await optimizeLobbies(web);
  }
  for(const name of await readdir(path.join(web,'watch'),{recursive:true})){
    const key='watch/'+name;
    if((await stat(path.join(web,key))).isFile())files[key]=await digest(path.join(web,key));
  }
}
for(const file of ['index.wasm','index.js','index.png','icon.svg','cover.webp','classic.html','legacy.html','platform/index.html','index.html','play.html','moba-play.html','nightshift.css','moba/app.mjs','moba/index.html','platform/app.mjs','quality.js','touch.js','touch.css','combat-sound.js','studio.js','measure.js','studio.css','studio.html','platform/controls.css','platform/app.css','platform/auth.css','platform/reel.mjs','platform/reel-640.mp4','platform/reel-960.mp4','platform/garden.webp','platform/match.webp','moba/formation.webp','moba/style.css',...(await readdir(path.join(assets,'portraits'))).filter(f=>f.endsWith('.webp')).sort().map(f=>'portraits/'+f)]){
  files[file]=await digest(path.join(web,file));
}
// Include imported modules and lobby icons so HTTP validators follow their content.
for(const section of ['moba','platform']){
  for(const file of (await readdir(path.join(web,section),{recursive:true})).sort()){
    const key=section+'/'+file.split(path.sep).join('/');
    if(/\.(mjs|json|svg)$/.test(file)&&!files[key])files[key]=await digest(path.join(web,section,file));
  }
}
const bytes={...config.fileSizes,...split?.sizes};
for(const pack of Object.values(catalog).flatMap(entry=>Object.values(entry))){
  files[pack.file]=pack.sha256;
  bytes[pack.file]=pack.bytes;
}
const proof={engineVersion,gallery:split?.gallery,matches:split?.matches,files,gamePacks,bytes,sha256:await digest(path.join(web,'index.pck')),catalog,tiers,profiles:['auto',...Object.keys(catalog)]};
await write('candidate.json',JSON.stringify(proof,null,2)+'\n');
if(!editor)console.log('ART_OK',checkArt(web));
console.log('NIGHTSHIFT_BUILT',proof.engineVersion,proof.sha256,proof.bytes);
