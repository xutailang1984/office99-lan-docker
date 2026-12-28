/* One browser-facing graphics policy shared by the lobby, both games, and showroom.
 * No polling and no network telemetry. One sample per second comes from the render loop.
 * Root and child pages exchange only quality preferences on the same origin. */
(() => {
  'use strict';
  const config=window.office99Tiers;
  const order=['studio','balanced','light'].filter(id=>config[id]);
  const menu=['auto',...order];
  const valid=v=>menu.includes(v);
  const label=k=>k==='auto'?'自动':config[k].label;
  const forMenu=k=>order.includes(k)?label(k)+' · '+config[k].head+' mm':label(k);
  const key='office99.art';
  const memory=new Map();
  function get(name){
    if(memory.has(name))return memory.get(name);
    try{return localStorage.getItem(name)}catch{return null}
  }
  function set(name,v){
    memory.set(name,v);
    try{localStorage.setItem(name,v);return true}catch{return false}
  }
  const inFrame=window.parent!==window;
  function host(){
    if(inFrame)try{return window.parent.office99Graphics}catch{}
    return null;
  }
  const defaultMode=location.pathname.endsWith('/moba/index.html')||location.pathname.endsWith('/moba/')?'moba':'pve';
  let scope=defaultMode;
  const first=host()?.preference()??get(key);
  let choice=valid(first)?first:'auto';
  if(first!=null&&!valid(first))set(key,choice);
  const hintId=mode=>'office99.graphics.v2.'+mode;
  function deviceTier(){
    if(order.length===1)return order[0];
    const small=matchMedia('(pointer:coarse)').matches||navigator.userAgentData?.mobile===true;
    const low=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4||navigator.connection?.saveData===true;
    if(low)return 'light';
    if(small||navigator.hardwareConcurrency<8||innerWidth*innerHeight*devicePixelRatio**2>6500000)return 'balanced';
    return 'studio';
  }
  function recommended(mode){
    const hint=get(hintId(mode)),cap=deviceTier();
    // A stored hint may lower auto quality, never bypass a memory or data cap.
    return order.includes(hint)&&order.indexOf(hint)>order.indexOf(cap)?hint:cap;
  }
  // Do not interpret a narrow desktop window as a low-end device.
  function resolve(mode){
    if(choice!=='auto')return choice;
    // The hidden match frame has no viewport yet. Its host fills the exact
    // viewport it will occupy on launch and uses the same automatic policy.
    if(mode==='moba'&&inFrame&&location.pathname==='/moba-play.html'&&window.frameElement?.hidden){
      return host()?.resolve(mode)??recommended(mode);
    }
    return recommended(mode);
  }
  let active='',staged='',relief=0,scale=1,msaa=0,warm=4,slow=0,fast=0,good=0,changes=0,observed=0;
  let verified=false,reason='',mismatch=false;
  const selectors=new Map();
  function reset(){warm=4;slow=0;fast=0;good=0}
  function state(){
    const current=active||resolve(scope);
    return {scope,preference:choice,active:current,next:staged||resolve(scope),grid:config[current]?.head||0,
      scale,msaa,relief,automatic:choice==='auto',changes,observed,verified,mismatch,reason};
  }
  const describe=()=>{
    const s=state();
    const text=forMenu(s.active)+(s.relief?' · 减负 '+s.relief:'');
    return '当前 '+text+(s.next!==s.active?'，下次进场 '+forMenu(s.next):'');
  };
  function paint(){
    const s=state();
    document.documentElement.dataset.look=s.active;
    document.documentElement.dataset.graphics=s.preference;
    document.documentElement.dataset.relief=String(s.relief);
    for(const [el,mode] of selectors){
      const next=resolve(mode);
      el.querySelector('[value="auto"]').textContent='自动 · '+label(choice==='auto'&&active?active:recommended(mode));
      el.value=choice;el.title=describe()+'。模型在进场时载入。';
      el.dataset.next=next;
    }
    for(const n of document.querySelectorAll('[data-graphics-state]'))n.textContent=describe();
    window.dispatchEvent(new CustomEvent('office99:quality',{detail:s}));
  }
  function accept(v){
    if(!valid(v))return false;
    if(v==='auto'&&choice!=='auto')reason='';
    choice=v;staged='';reset();
    set(key,v);
    paint();return true;
  }
  function choose(v){
    if(!accept(v))return false;
    if(host())host().accept(v);
    else for(const f of document.querySelectorAll('iframe')){
      try{f.contentWindow?.office99Graphics?.accept(v)}catch{}
    }
    return true;
  }
  function bind(select,mode=scope,change){
    if(!select)return;
    selectors.set(select,mode);
    select.replaceChildren(...menu.map(k=>new Option(forMenu(k),k)));
    paint();
    select.onchange=()=>{
      const v=select.value;
      choose(v);
      if(change)change(v);
    };
  }
  function configure(mode,engine,requested){
    if(!['pve','moba','index'].includes(mode))throw Error('Unknown graphics context');
    if(valid(requested))choice=requested;
    scope=mode;active=resolve(mode);staged=active;
    const tier=config[active];
    const pack=tier.packs[scope];
    if(!pack)throw Error('Missing '+mode+' model pack');
    engine.mainPack=pack.file;
    engine.fileSizes={[pack.file]:pack.bytes,'index.wasm':engine.fileSizes['index.wasm']};
    engine.args=engine.args||[];
    if(!engine.args.includes('--'))engine.args.push('--');
    engine.args.push('--nightshift','--adaptive');
    scale=tier.scale;msaa=tier.msaa===2?1:0;
    paint();
    return pack;
  }
  function start(id,head){
    if(id!==active||config[id]?.head!==head){
      mismatch=true;
      console.error('Unexpected Office99 model profile',id,head,active);return false;
    }
    verified=true;return true;
  }
  function suggest(v){
    if(staged===v)return;
    staged=v;
    set(hintId(scope),v);
    host()?.note(scope,v);
    paint();
  }
  function note(mode,v){
    if(!['index','pve','moba'].includes(mode)||!order.includes(v))return;
    memory.set(hintId(mode),v);paint();
  }
  function sample(fps,p95,sec){
    const i=order.indexOf(active);
    if(i<0||!verified)return 0;
    if(document.hidden||!Number.isFinite(fps)||!Number.isFinite(p95)||!Number.isFinite(sec)||sec<.8||sec>1.6){
      reset();return relief;
    }
    if(choice!=='auto'){
      // Manual choice locks effects too. Never reload the running game.
      const desired=order.indexOf(choice);
      return desired<0?0:Math.max(0,desired-i);
    }
    if(warm>0){warm--;return relief}
    observed++;
    const low=fps<(i===0?39:28)||p95>(i===0?35:49);
    slow=low?slow+1:0;
    fast=!low&&fps>=55&&p95<=22?fast+1:0;
    good=relief===0&&fast>0?good+1:0;
    if(slow>=3){
      slow=0;fast=0;good=0;
      if(relief>=1&&i+1<order.length)suggest(order[i+1]);
      if(relief<2){reason='持续帧耗时偏高';return relief+1}
    }
    if(fast>=12&&relief>0){
      fast=0;slow=0;reason='帧耗时已稳定';
      return relief-1;
    }
    if(good>=36&&i>order.indexOf(deviceTier())&&(!staged||staged===active)){
      // Advance at most once, and only at a later load. Respect data saver.
      suggest(order[i-1]);good=0;
    }
    return relief;
  }
  function applied(n,s,m){
    relief=n;scale=s;msaa=m;changes++;paint();
  }
  window.office99Graphics=Object.freeze({configure,preference:()=>choice,choose,accept,bind,start,sample,
    applied,state,describe,note,resolve,forMenu,menuKeys:()=>menu.join(','),reset});
  document.addEventListener('visibilitychange',reset);
  window.addEventListener('resize',reset);
  window.addEventListener('storage',e=>{
    if(e.key===key){choice=valid(e.newValue)?e.newValue:'auto';memory.delete(key);staged='';reset();paint()}
    else if(e.key?.startsWith('office99.graphics.v2.')){memory.delete(e.key);paint()}
    else if(e.key===null){memory.clear();choice='auto';staged='';reset();paint()}
  });
})();
