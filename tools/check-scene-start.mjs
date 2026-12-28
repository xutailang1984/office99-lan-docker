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
  const context={engine:{init:track('wasm'),preloadFile:track('pack'),start:track('start')},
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
 const context={engine:{init:async()=>{},preloadFile:()=>promise,start:()=>assert.fail('late game startup')},
   prepareGraphics:async()=>{},config,performance:{mark(){}},disposePromise:null};
 const done=vm.runInNewContext(boot+'\nbootScene()',context);
 context.disposePromise=Promise.resolve();
 resolve();
 await done;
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
