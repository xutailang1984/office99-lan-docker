/** Deterministic unit tests for auto/manual policy. No renderer or real speed claims. */
import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
const read=relative=>fs.readFileSync(new URL(relative,import.meta.url),'utf8');
const source=read('web/quality.js');
const tiers=JSON.parse(read('../../art/nightshift/profiles.json'));
for(const [id,cfg] of Object.entries(tiers)){
  cfg.packs=Object.fromEntries(['index','pve','moba'].map(mode=>[mode,{file:id+'-'+mode+'.pck',bytes:234}]));
}
function setup({touch=false,cores=12,memory=8,saveData=false,storage=new Map(),dpr=1,unavailable=false,mode='pve',profiles=tiers,host,pathname='/',frameElement}={}){
  const events=new Map();
  const win={office99Tiers:profiles,dispatchEvent(){},addEventListener:(name,fn)=>events.set(name,fn)};
  win.parent=host||win;
  win.frameElement=frameElement;
  const doc={documentElement:{dataset:{}},querySelector(){},querySelectorAll:()=>[],hidden:false,addEventListener:win.addEventListener};
  const navigator={connection:{saveData},hardwareConcurrency:cores,deviceMemory:memory};
  const localStorage={
    setItem:(k,v)=>{if(unavailable)throw Error('disabled');storage.set(k,v)},
    getItem:k=>{if(unavailable)throw Error('disabled');return storage.get(k)??null}
  };
  const context={window:win,document:doc,location:{pathname},navigator,localStorage,
    matchMedia:()=>({matches:touch}),innerWidth:1600,innerHeight:900,devicePixelRatio:dpr,CustomEvent:class{}};
  vm.runInNewContext(source,context);
  const p=win.office99Graphics,engine={fileSizes:{'index.wasm':123}};
  const file=p.configure(mode,engine);
  const id=p.state().active;
  assert(p.start(id,tiers[id].head));
  const tick=(n,fps=60,p95=17,sec=1)=>{
    for(let i=0;i<n;i++){
      const level=p.sample(fps,p95,sec);
      if(level!==p.state().relief)p.applied(level,1,0);
    }
    return p.state().relief;
  };
  return {p,win,doc,events,storage,tick,id,engine,file};
}
test('First load chooses one pack for the requested game',()=>{
  for(const mode of ['index','pve','moba'])for(const [opts,id] of [
    [{},'studio'],[{saveData:true},'light'],[{cores:4},'light'],[{memory:2},'light'],
    [{touch:true},'balanced'],[{touch:true,memory:4},'light'],[{cores:6},'balanced'],[{dpr:3},'balanced']
  ]){
    const t=setup({mode,...opts});
    assert.equal(t.id,id);
    assert.deepEqual(Object.keys(t.engine.fileSizes).sort(),['index.wasm',id+'-'+mode+'.pck'].sort());
    assert.equal(t.engine.mainPack,t.file.file);
  }
});
test('Only a hidden MOBA frame uses its full-screen host for automatic selection',()=>{
  const {win:host}=setup({mode:'moba',dpr:3});
  const frame={host,mode:'moba',pathname:'/moba-play.html',frameElement:{hidden:true}};
  assert.equal(setup(frame).id,'balanced');
  assert.equal(setup({...frame,frameElement:{hidden:false}}).id,'studio');
  assert.equal(setup({...frame,pathname:'/play.html',mode:'pve'}).id,'studio');
  host.office99Graphics.choose('light');
  assert.equal(setup(frame).id,'light');
});
test('Warm-up, one spike, hidden tabs, viewport changes and long samples do not downgrade',()=>{
  const {tick,doc,events,p}=setup();
  assert.equal(tick(4,12,94),0);
  assert.equal(tick(2,22,70),0);
  tick(1);
  assert.equal(tick(2,20,50),0);
  doc.hidden=true;events.get('visibilitychange')();
  assert.equal(tick(20,5,120),0);
  doc.hidden=false;events.get('visibilitychange')();
  assert.equal(tick(6,20,50),0);events.get('resize')();
  assert.equal(tick(6,20,50),0);
  assert.equal(tick(2,3,900,2),0);
  assert.equal(tick(6,20,50),0);
  assert.equal(p.state().changes,0);
});
test('Three bad seconds trim effects. Six stage a new grid. Recovery requires 12 good seconds per step',()=>{
  const {p,tick,storage}=setup();
  tick(4);
  assert.equal(tick(2,60,46),0);
  assert.equal(tick(1,60,46),1);
  assert.equal(p.state().next,'studio');
  assert.equal(tick(3,24,40),2);
  assert.equal(p.state().next,'balanced');
  assert.equal(tick(11),2);
  assert.equal(tick(1),1);
  assert.equal(tick(12),0);
  assert.equal(p.state().active,'studio');
  assert.equal(p.state().changes,4);
  assert.equal(setup({storage}).id,'balanced');
  assert.equal(setup({mode:'moba',storage}).id,'studio');
  assert.equal(setup({mode:'index',storage}).id,'studio');
});
test('Stable subsequent sessions can go up one level, never above device cap',()=>{
  const data=new Map([['office99.graphics.v2.pve','light']]);
  const t=setup({storage:data});
  t.tick(39);assert.equal(t.p.state().next,'light');
  t.tick(1);assert.equal(t.p.state().next,'balanced');
  t.tick(80);assert.equal(t.p.state().next,'balanced');
  const tab=setup({storage:data,touch:true});
  tab.tick(100);assert.equal(tab.p.state().next,'balanced');
  const fast=setup({storage:data});fast.tick(42);assert.equal(fast.p.state().next,'studio');
  for(const opts of [{cores:4},{memory:4},{saveData:true}]){
    const low=setup({storage:data,...opts});low.tick(80);
    assert.equal(low.id,'light');assert.equal(low.p.state().next,'light');
    assert.equal(low.p.choose('studio'),true);
    assert.equal(setup({storage:data,...opts}).id,'studio');
    assert(low.p.choose('auto'));
  }
});
test('Stale options and unavailable storage are tolerated. Manual choices propagate to the host',()=>{
  const storage=new Map([['office99.art','?'],['office99.graphics.v2.pve','invalid']]);
  const host=setup({storage,unavailable:true});
  const child=setup({host:host.win,storage,unavailable:true});
  assert.equal(child.p.choose('broken'),false);
  assert.equal(child.p.preference(),'auto');
  assert(child.p.choose('light'));
  assert.equal(host.p.preference(),'light');
  assert.equal(child.tick(2),2);
  assert.equal(child.p.state().active,'studio');
  assert.equal(child.p.state().next,'light');
  assert.equal(child.tick(120),2);
  assert(child.p.choose('auto'));
  assert.equal(child.tick(28),0);
  child.events.get('storage')({key:'office99.art',newValue:'balanced'});
  assert.equal(child.p.preference(),'balanced');
  child.events.get('storage')({key:null});
  assert.equal(child.p.preference(),'auto');
});
test('Retired bookmarks and local settings cannot load superseded art',()=>{
  for(const mode of ['pve','moba','index']){
    const storage=new Map([['office99.art','classic']]);
    const {p,id,engine}=setup({mode,storage,touch:true});
    assert.equal(id,'balanced');
    assert.equal(storage.get('office99.art'),'auto');
    assert.equal(p.menuKeys(),'auto,studio,balanced,light');
    assert.equal(p.choose('classic'),false);
    const next={fileSizes:{'index.wasm':123}};
    p.configure(mode,next,'classic');
    assert.equal(next.mainPack,engine.mainPack);
    assert(next.args.includes('--nightshift'));
  }
});
test('The editor export only offers the source model it contains',()=>{
  for(const mode of ['index','pve','moba']){
    const {p,tick}=setup({mode,profiles:{studio:tiers.studio},cores:2,touch:true});
    assert.equal(p.menuKeys(),'auto,studio');
    assert.equal(p.choose('balanced'),false);
    tick(24,16,72);
    assert.equal(p.state().next,'studio');
  }
});
