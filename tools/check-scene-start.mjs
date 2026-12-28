// Assert the web boot boundary without downloading a renderer or an asset.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const shell=readFileSync(new URL('../client/web_shell.html',import.meta.url),'utf8');
const boot=shell.slice(shell.indexOf('async function bootScene()'),shell.indexOf('bootScene().then('));
const config={mainPack:'pve-balanced.pck',executable:'index',args:['--','--watch']};

test('Boot starts the selected pack, WASM and graphics setup together and waits for all three',async()=>{
 for(const delayed of ['graphics','wasm','pack']){
  const calls=[];
  const {promise,resolve}=Promise.withResolvers();
  const track=key=>(...args)=>{calls.push([key,...args]);return key===delayed?promise:Promise.resolve()};
  const context={window:{},engine:{init:track('wasm'),preloadFile:track('pack'),start:track('start')},
    requestSceneAudio:track('audio'),prepareGraphics:track('graphics'),config,performance:{mark(){}},disposePromise:null};
  const done=vm.runInNewContext(boot+'\nbootScene()',context);
  await new Promise(r=>setImmediate(r));
  assert.deepEqual(calls,[['wasm','index'],['pack',config.mainPack,config.mainPack],['graphics']]);
  resolve();
  await done;
  assert.equal(calls.length,5);
  assert.equal(calls[3][0],'audio');
  assert.equal(calls.at(-1)[0],'start');
  assert.deepEqual([...calls.at(-1)[1].args],['--main-pack',config.mainPack,...config.args]);
 }
});

test('Leaving during asset setup never launches a stale scene',async()=>{
 const {promise,resolve}=Promise.withResolvers();
 const context={window:{},engine:{init:async()=>{},preloadFile:()=>promise,start:()=>assert.fail('late game startup')},
   prepareGraphics:async()=>{},config,performance:{mark(){}},disposePromise:null};
 const done=vm.runInNewContext(boot+'\nbootScene()',context);
 context.disposePromise=Promise.resolve();
 resolve();
 await done;
});

test('MOBA waiting room owns one transfer per asset, with no engine or audio until launch',async()=>{
 const pack='moba-studio.pck';
 for(const scenario of ['start-during-transfer','start-after-transfer','leave','mismatch','fast-start','failed']){
  const gate=Promise.withResolvers(),download=Promise.withResolvers(),calls=[];
  const track=name=>(...args)=>{calls.push([name,...args]);return Promise.resolve()};
  const context={
   window:{mobaTransport:{
    holdForMatch:(file,size)=>{
     assert.equal(file,pack);
     assert.equal(size,34);
     if(scenario==='fast-start')return;
     return scenario==='mismatch'?false:gate.promise;
    },
    loading:({phase})=>{assert.equal(phase,'error');gate.resolve(false)}
   }},
   config:{mainPack:pack,executable:'index',args:['--','--moba'],fileSizes:{[pack]:34,'index.wasm':56}},
   Engine:{load:track('load')},
   engine:{init:track('init'),preloadFile:(...args)=>{calls.push(['pack',...args]);return download.promise},start:track('start')},
   prepareGraphics:track('graphics'),requestSceneAudio:track('audio'),performance:{mark(){}},disposePromise:null
  };
  const done=vm.runInNewContext(boot.replaceAll('window.tidalTransport','window.mobaTransport')+'\nbootScene()',context);
  if(scenario==='mismatch'){
   assert.equal(await done,false);
   assert.deepEqual(calls,[]);
   continue;
  }
  if(scenario==='start-after-transfer')download.resolve();
  await new Promise(r=>setImmediate(r));
  if(scenario!=='fast-start')assert.deepEqual(calls,[['load','index',56],['pack',pack,pack]]);
  if(scenario==='failed'||scenario==='leave'){
   if(scenario==='failed')download.reject(new Error('offline'));
   else gate.resolve(false);
   assert.equal(await done,false);
   assert.equal(calls.length,2);
   continue;
  }
  gate.resolve(true);
  if(scenario==='start-during-transfer'){
   await new Promise(r=>setImmediate(r));
   assert.ok(calls.some(([k])=>k==='init'));
   assert.ok(!calls.some(([k])=>k==='start'));
  }
  download.resolve();
  await done;
  for(const key of ['init','pack','graphics','start'])assert.equal(calls.filter(([k])=>k===key).length,1,key);
  assert.equal(calls.at(-1)[0],'start');
  assert.deepEqual([...calls.at(-1)[1].args],['--main-pack',pack,'--','--moba']);
 }
});

test('Only the single watch bank yields the initial transfer, with progress and slow-link fallbacks',()=>{
 const source=shell.slice(shell.indexOf('const loadStarted='),shell.indexOf('async function bootScene()'));
 for(const mode of ['watch','slow','moba','disposed']){
  let clock=0,requests=0;
  const context={window:{preloadTidalAudio(){requests++}},performance:{now:()=>clock},
   status:{},progress:{},config:{args:[mode==='moba'?'--moba':'--watch']},disposePromise:null};
  const report=vm.runInNewContext(source+'\ndownloadProgress',context);
  report(1000,30000000);
  assert.equal(requests,mode==='moba'?1:0);
  if(mode==='disposed')context.disposePromise=Promise.resolve();
  if(mode==='slow'){
   clock=12100;
   report(15000000,30000000);
   assert.equal(requests,1);
  }
  report(29900000,30000000);
  report(30000000,30000000);
  assert.equal(requests,mode==='disposed'?0:1);
 }
});

test('MOBA preloads both distance variants for every live cue and skips PVE weapons',()=>{
 const read=file=>readFileSync(new URL('../client/'+file,import.meta.url),'utf8');
 const manifest=JSON.parse(read('audio/sfx/manifest.json'));
 const from=shell.indexOf('  const matchCues='),to=shell.indexOf('  const fetchAsset=',from);
 const config={args:['--','--moba']};
 const list=vm.runInNewContext(shell.slice(from,to)+'\nassetList',{config});
 const files=new Set(list(manifest));
 const events=[...read('moba/game.gd').matchAll(/\bcue\s*=\s*"([a-z_]+)"/g)].map(m=>m[1]);
 const hero=read('moba/hero_fx.gd').split('static func sound(')[1].split('\n\n')[0];
 const skills=[...hero.matchAll(/(?:":|hero,)"([a-z_]+)"/g)].map(m=>m[1]);
 assert(events.length>=7&&skills.length>=20);
 for(const cue of new Set([...events,...skills])){
   const {near,far=[]}=manifest.cues[cue];
   for(const f of [...near,...far])assert(files.has(f),cue+' '+f);
 }
 const pistol=manifest.cues.pistol.near[0];
 assert(!files.has(pistol));
 assert(list(manifest,'pistol').includes(pistol));
 config.args=['--','--watch'];
 assert(list(manifest).includes(pistol));
});

const loader=readFileSync(new URL('nightshift/web/match-packs.js',import.meta.url),'utf8');
test('First-use model groups overlap a fresh start, while rejoining waits for both',async()=>{
 for(const fresh of [true,false]){
  const pending=Promise.withResolvers(),files=[],requests=[],window={};
  const part=file=>({file,bytes:4});
  const data=()=>new Response('GDPC');
  const context={window,AbortController,setTimeout,clearTimeout,fetch:async file=>{
   requests.push(file);
   if(file==='wild')await pending.promise;
   return data();
  }};
  const prepare=vm.runInNewContext(loader+'\nprepareMatchParts',context);
  const packs=prepare({font:part('font'),shared:part('shared'),wild:part('wild'),rigs:part('rigs')},
   {copyToFS:file=>files.push(file)},{freshMatch:()=>fresh},()=>false);
  await packs.initial;
  assert.deepEqual(requests,['font','shared']);
  let launched=false;
  const start=packs.install().then(()=>{launched=true});
  await new Promise(r=>setImmediate(r));
  assert.equal(launched,fresh);
  assert.equal(window.office99MatchPacks.monstersReady,false);
  assert.deepEqual(files,['/match-font.pck','/match-shared.pck']);
  pending.resolve();await start;await new Promise(r=>setImmediate(r));
  assert.equal(window.office99MatchPacks.monstersReady,true);
  assert.deepEqual(files.slice(2),['/match-rigs.pck','/match-wild.pck']);
  assert.deepEqual(requests,['font','shared','rigs','wild']);
 }
});
test('An incomplete part retries without cache and a retired frame writes nothing',async()=>{
 const window={},calls=[];
 let retired=false;
 const prepare=vm.runInNewContext(loader+'\nprepareMatchParts',{window,AbortController,setTimeout,clearTimeout,
  fetch:async(file,{cache})=>{
   if(file==='font')calls.push(cache);
   return new Response(file==='font'&&cache==='default'?'GD':'GDPC');
  }});
 const assets=prepare({font:{file:'font',bytes:4},shared:{file:'shared',bytes:4}},
  {copyToFS:()=>assert.fail('retired frame wrote to FS')},{},()=>retired);
 await assets.initial;
 assert.deepEqual(calls,['default','reload']);
 retired=true;
 await assets.install();
 assert(!window.office99MatchPacks.monstersReady);
});
