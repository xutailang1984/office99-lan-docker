/** Two real clients in a fresh loopback adventure. Never attach to a public lobby. */
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {mkdir, writeFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';

const [address,flag]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&
  url.port&&url.port!=='8080'&&url.port!=='8199'&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password,
  'Requires a dedicated, temporary save on an isolated test port');
const pkg=path.join(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser'),'package.json');
const {chromium}=createRequire(pkg)('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/nightshift-check/coop');
const metrics=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
const read=async route=>{
  const res=await fetch(new URL(route,url),{redirect:'error',signal:AbortSignal.timeout(5000)});
  assert(res.ok);
  return res.json();
};
const status=await read('/health');
assert(status.ready&&status.platform.ready&&status.moba.enabled&&!status.platform.rooms&&!status.platform.online&&
  !status.moba.rooms&&!status.moba.online&&!status.platform.storage.adventures,'Needs an empty temporary store');
const pack=await read('/candidate.json');
assert(pack.profiles.includes('studio')&&pack.profiles.includes('light'));
await Promise.all([out,metrics].map(dir=>mkdir(dir,{recursive:true})));
const viewport=[{width:1440,height:900},{width:1280,height:720}];
const clients=[],errors=[];
const friendlyHit=process.argv.includes('--friendly-hit');
if(friendlyHit)assert(process.argv.length===5,'Run the two-client damage check separately on a fresh test room');
const httpFixture=process.argv.includes('--insecure-context');
const frameProbe=process.argv.includes('--profile-wave')?await import('../watch/frame-probe.mjs'):null;
if(frameProbe)assert(!httpFixture&&!process.argv.includes('--first-night')&&!process.argv.includes('--watch-movie'));
const watchMovie=process.argv.includes('--watch-movie')?await import('../watch/camera.mjs'):null;
let captureClock;
const shot=(p,name)=>p.screenshot({path:path.join(out,name+'.png')});
const roomName='彩虹夜班';
const push=(s)=>console.log(new Date().toISOString(),s);
async function signIn(i){
  const browser=await chromium.launch({headless:true,
    executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,
    channel:process.env.OFFICE99_SMOKE_CHROMIUM?undefined:'chromium',
    args:['--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader',
      ...(httpFixture?['--no-proxy-server','--host-resolver-rules=MAP office99-preview.test 127.0.0.1']:[])]});
  clients[i]={browser};
  const page=await browser.newPage({viewport:viewport[i]});
  if(friendlyHit)await page.addInitScript(()=>{
    if(location.pathname!=='/play.html')return;
    const data=window.impactProbe={links:0,inputs:[]};
    const gl=WebGL2RenderingContext.prototype,link=gl.linkProgram;
    gl.linkProgram=function(...args){data.links++;return link.apply(this,args);};
    for(const kind of ['mousedown','mouseup'])addEventListener(kind,e=>{
      data.inputs.push({kind,at:e.timeStamp,delay:Math.max(0,performance.now()-e.timeStamp)});
    },true);
  });
  if(watchMovie&&i===0)await watchMovie.prepareAudio(page);
  if(frameProbe)await frameProbe.prepare(page,url);
  const profile=i?'light':'studio';
  Object.assign(clients[i],{page,profile});
  page.on('pageerror',e=>errors.push(e.message.slice(0,180)));
  page.on('console',msg=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:/.test(msg.text()))errors.push(msg.text().slice(0,180));});
  await page.goto(httpFixture?'http://office99-preview.test:'+url.port+'/':friendlyHit?url.href+'?ui_audit=1':url.href);
  if(httpFixture)assert(await page.evaluate(()=>!isSecureContext&&!crossOriginIsolated));
  await page.locator('#night-profile').selectOption(profile);
  await page.locator('#auth-toggle').click();
  await page.locator('#username').fill('coop-'+randomBytes(6).toString('hex'));
  await page.locator('#password').fill(randomBytes(24).toString('base64url'));
  await page.locator('#display-name').fill(i?'卷卷':'格子鱼');
  await page.locator('#auth-submit').click();
  await page.locator('#new-adventure').waitFor({state:'visible'});
}
async function enter(client){
  const {page}=client;
  await page.waitForFunction(()=>{
    const d=window.tidalDiagnostics?.();
    return d?.room?.status==='running'&&d.gameLoaded;
  },undefined,{timeout:135000});
  await page.locator('#game-enter').click();
  const frame=page.frames().find(f=>new URL(f.url()).pathname==='/play.html');
  assert(frame);
  client.frame=frame;
  await frame.waitForFunction(()=>{
    const controls=JSON.parse(document.body.dataset.controlsState||'{}');
    const state=JSON.parse(document.body.dataset.gameState||'{}');
    return controls.ready&&controls.pointerLocked&&!controls.controlsBlocked&&state.joined&&state.onlinePlayers===2&&
        state.lifeDetail?.peers?.some(p=>p.visible)&&!state.overlay;
  },undefined,{timeout:30000});
}
async function observe({page,frame,profile}){
  const d=await page.evaluate(()=>{const x=window.tidalDiagnostics();return {host:x.room.runtimeHost,transport:x.peers.map(p=>p.transport)};});
  const s=await frame.evaluate(()=>{
    const {mode,joined,x,z,onlinePlayers,players,phase,day,lifeDetail,look,lite,msaa,renderScale,gridMm,modelTier,fullFrames,deltaFrames}=JSON.parse(document.body.dataset.gameState);
    return {mode,joined,x,z,onlinePlayers,players,phase,day,visible:lifeDetail.peers.filter(p=>p.visible).length,look,lite,msaa,renderScale,gridMm,modelTier,fullFrames,deltaFrames};
  });
  assert(s.mode!=='mission'&&s.onlinePlayers===2&&s.players===2&&s.joined&&s.look&&s.lite===(profile==='light')&&s.visible>0);
  assert.equal(s.modelTier,profile);assert.equal(s.gridMm,pack.tiers[profile].head);
  return {profile,...d,...s};
}
// Optional, one finite, real-time first night. Observe the ordinary room
// without advancing clocks, injecting state or changing any game settings.
async function firstNight(){
  const start=Date.now(),rows=[],transitions=[];
  const report={pck:pack.gamePacks.pve.sha256,activePacks:clients.map(c=>pack.catalog[c.profile].pve.sha256),viewport,started:new Date(start).toISOString(),rows,transitions,errors};
  const save=()=>writeFile(path.join(metrics,'first-night.json'),JSON.stringify(report,null,2)+'\n');
  const read=async({frame,profile})=>frame.evaluate(profile=>{
    const {phase,day,life,hp,drawCalls,fps,staticMemoryBytes,onlinePlayers,fullFrames,deltaFrames,joined,look,lite,x,z,overlay}=JSON.parse(document.body.dataset.gameState);
    const audio=window.office99Mix?.audit();
    const sound=audio&&{phase:audio.phase,active:audio.active,stems:audio.tracks,cues:audio.cues,state:audio.state,errors:audio.errors,
      mix:Object.fromEntries(Object.entries(audio.levels).map(([k,v])=>[k,Math.round(v.gain*1000)/1000])),gain:audio.musicGain,grouped:audio.grouped,byMaterial:audio.byMaterial};
    return {profile,phase,day,life,hp,drawCalls,fps,staticMemoryBytes,onlinePlayers,fullFrames,deltaFrames,joined,look,lite,x,z,overlay,sound};
  },profile);
  // One view of the clock, one of the corridor and the returning tide.
  await Promise.all([hold(clients[0].page,'ArrowRight',490),hold(clients[1].page,'ArrowLeft',869)]);
  let night=0,previous='',nightShot=0,directions;
  while(Date.now()-start<805000){
    const t=Date.now(),batch=await Promise.all(clients.map(read));
    const pair=batch.map(s=>s.day+'-'+s.phase);
    const entry={at:Math.round((t-start)/100)/10,batch};
    rows.push(entry);
    const both=pair[0]===pair[1],phase=batch[0].phase;
    const changed=both&&previous!==pair[0];
    if(watchMovie&&both&&phase==='RETURN'&&!report.lookSouth){
      const {page,frame}=clients[0];
      const ctrl=await frame.evaluate(()=>JSON.parse(document.body.dataset.controlsState));
      const rot=2.43-ctrl.yaw;
      await hold(page,rot>0?'ArrowLeft':'ArrowRight',Math.abs(rot)*1000/1.8);
      report.lookSouth=true;
    }
    if(watchMovie&&!captureClock&&night&&t-night>35000&&phase==='NIGHT'){
      const {page,frame}=clients[0];
      captureClock=watchMovie.camera(page,frame,out,push);
      report.origin=await captureClock.start();
      push('Recording host at '+entry.at);
      if(process.argv.includes('--watch-stand')){
        const {stand}=await import('../watch/stand.mjs');
        directions=stand(clients,hold,push).catch(e=>errors.push(String(e)));
      }
    }
    if(captureClock&&!report.opusBytes&&(t-night>75000||phase!=='NIGHT')){
      if(directions)await directions;
      report.opusBytes=await captureClock.finish();
      push('Host capture ready');
    }
    if(changed){
      transitions.push({stage:pair[0],at:entry.at});
      previous=pair[0];
      if(phase==='NIGHT')night=t;
    }
    let capture=changed?phase.toLowerCase():null;
    if(phase==='NIGHT'&&night&&t-night>(nightShot+1)*9000&&nightShot<12)capture='attack-'+(++nightShot);
    if(capture){
      entry.capture=capture;
      await Promise.all(clients.map((c,i)=>shot(c.page,'cycle-'+capture+'-'+i)));
    }
    if(capture||rows.length%6===0)push(JSON.stringify({elapsed:entry.at,pair,life:batch.map(s=>s.life),fps:batch.map(s=>s.fps),draws:batch.map(s=>s.drawCalls),capture,errors:errors.length}));
    await save();
    assert(!errors.length,errors.slice(0,3).join(' '));
    for(let i=0;i<2;i++){
      const s=batch[i];
      assert(s.joined&&s.look&&s.lite===(i===1)&&s.onlinePlayers===2,'Room membership or profile changed');
      if(process.argv.includes('--watch-mix')){
        assert(s.sound&&s.sound.state==='running'&&!s.sound.errors.length,'Check Watch mix '+JSON.stringify(s.sound));
        const mode=phase==='RETURN'?'return':phase==='NIGHT'?'night':'day';
        if(both&&phase===s.sound.phase&&entry.at-transitions.at(-1).at>6){
          assert(s.sound.mix[mode]>.38&&s.sound.gain>0,'No live transport for '+mode);
        }
      }
      if(rows.length>5)assert(s.fullFrames+s.deltaFrames>rows.at(-5).batch[i].fullFrames+rows.at(-5).batch[i].deltaFrames,'No snapshots for four readings');
    }
    if(night&&both&&batch[0].day>=2&&['PREP','RECOVERY'].includes(phase)){
      assert.deepEqual(transitions.slice(0,4).map(t=>t.stage),['1-PREP','1-DAY','1-RETURN','1-NIGHT']);
      report.passed=true;report.outcome=phase;
      await save();push('FIRST_NIGHT_OK '+phase);
      return;
    }
    await delay(phase==='NIGHT'||!both?1800:4900);
  }
  throw Error('No first-night outcome within the test window');
}

// The room and both accounts are disposable. Use the normal team menu,
// never an injected hit, a modified transport or a saved player's settings.
async function checkImpact(){
  const [host,peer]=clients,page=host.page;
  const snapshot=({frame})=>frame.evaluate(()=>{
    const {hp,life,x,z,ammo,shots,trails,heldSlot,overlay,lifeDetail}=JSON.parse(document.body.dataset.gameState);
    const {yaw,pitch,pointerLocked,controlsBlocked}=JSON.parse(document.body.dataset.controlsState);
    return {hp,life,x,z,ammo,shots,trails,heldSlot,overlay,yaw,pitch,pointerLocked,controlsBlocked,
      hands:lifeDetail.handsVisible,weapon:lifeDetail.weaponVisible,
      visible:lifeDetail.peers.filter(p=>p.visible).length,hurt:window.office99Mix.audit().byMaterial.hurt||0,
      links:window.impactProbe.links,inputs:window.impactProbe.inputs.slice(-2)};
  });
  const sample=()=>Promise.all(clients.map(snapshot));
  const audit=()=>host.frame.evaluate(()=>JSON.parse(document.body.dataset.uiAudit));
  await page.keyboard.press('Escape');
  await host.frame.waitForFunction(()=>{
    const d=document.body.dataset,c=JSON.parse(d.controlsState),ui=JSON.parse(d.uiAudit);
    return !c.pointerLocked&&JSON.parse(d.gameState).overlay==='pause'&&ui.scroll?.h>0&&ui.buttons.some(b=>!b.text&&!b.disabled);
  });
  // The overlay becomes visible before the deferred Godot panel layout.
  await delay(500);
  const box=await (await host.frame.frameElement()).boundingBox();
  const {viewport,scroll}=await audit();
  const center=r=>[box.x+(r.x+r.w/2)*box.width/viewport.w,box.y+(r.y+r.h/2)*box.height/viewport.h];
  await page.mouse.move(...center(scroll));
  await page.mouse.wheel(0,620);
  await host.frame.waitForFunction(()=>{
    const {scroll,buttons}=JSON.parse(document.body.dataset.uiAudit);
    return buttons.some(b=>!b.text&&!b.disabled&&b.y>=scroll.y&&b.y+b.h<=scroll.y+scroll.h+1);
  });
  const switches=(await audit()).buttons.filter(i=>!i.text&&!i.disabled);
  assert.equal(switches.length,1,'Expected only the friendly-fire switch on the host team tab');
  const toggle=switches[0];
  assert(toggle.y>=scroll.y && toggle.y+toggle.h<=scroll.y+scroll.h+1,'Switch clipped by scroll area');
  await page.mouse.click(...center(toggle));await delay(620);
  await shot(page,'team-setting');
  await page.keyboard.press('Escape');
  await host.frame.waitForFunction(()=>{
    const c=JSON.parse(document.body.dataset.controlsState);
    return c.pointerLocked&&!c.controlsBlocked&&!JSON.parse(document.body.dataset.gameState).overlay;
  });
  // Turn by keyboard towards the peer's torso after the approach in the coop test.
  for(let n=0;n<2;n++){
    const [a,b]=await sample();
    const angle=Math.atan2(a.x-b.x,a.z-b.z)-a.yaw;
    const yaw=Math.atan2(Math.sin(angle),Math.cos(angle));
    const pitch=-Math.atan2(.52,Math.hypot(a.x-b.x,a.z-b.z))-a.pitch;
    if(Math.max(Math.abs(yaw),Math.abs(pitch))<.03)break;
    await Promise.all([Math.abs(yaw)>.02&&hold(page,yaw>0?'ArrowLeft':'ArrowRight',Math.abs(yaw)*1000/1.8),
      Math.abs(pitch)>.02&&hold(page,pitch>0?'ArrowUp':'ArrowDown',Math.abs(pitch)*1000)]);
    await delay(350);
  }
  const rows=[await sample()];
  const [shooter,target]=rows[0];
  assert.equal(shooter.heldSlot,'weapon');
  await shot(page,'impact-before');
  for(const index of [1,2,3,4,5]){
    // A move to the canvas center becomes a camera turn under pointer lock.
    const pressAt=performance.now();
    await page.mouse.down();
    try{await delay(50);}finally{await page.mouse.up();}
    const duration=Math.round(performance.now()-pressAt);
    push({index,pressMs:duration});
    await delay(54);
    await Promise.all([shot(page,'impact-peer-'+index),shot(peer.page,'impact-self-'+index)]);
    await delay(620);
    const [a,b]=await sample();
    rows.push([a,b]);
    await writeFile(path.join(metrics,'impact.json'),JSON.stringify(rows,null,2)+'\n');
    // Plate loss on the second hit used to compile the instanced material,
    // blocking mouseup long enough for a tap to become a burst.
    assert.deepEqual(a.inputs.map(e=>e.kind),['mousedown','mouseup']);
    assert.equal(a.links,shooter.links,'Runtime shader link while drawing a confirmed hit');
    assert.equal(b.links,target.links,'Runtime shader link while receiving a hit');
    assert.equal(a.shots-shooter.shots,index);
    assert.equal(a.trails-shooter.trails,index);
    assert.equal(shooter.ammo-a.ammo,index);
    assert.equal(a.hp,shooter.hp);
    assert.equal(b.hp,target.hp-20*index);
    assert.equal(b.life,index===5?'DOWNED':'ALIVE');
    assert.equal(b.weapon,index!==5);
    assert(b.hands);
    assert(a.visible===1&&b.visible===1&&b.pointerLocked&&!b.controlsBlocked&&!b.overlay);
    assert(Math.abs(b.pitch-target.pitch)<1e-5&&Math.abs(b.yaw-target.yaw)<1e-5,'Damage changed aim');
    assert.equal(b.hurt-target.hurt,index,'One hurt cue per confirmed shot');
  }
  push('FIVE_HITS_OK '+rows.map(([,b])=>b.hp).join(' -> '));
  // Approach normally. Facing and the interaction prompt must both come
  // from the room. Moving during the hold would cancel first aid.
  const [a,b]=rows.at(-1);
  const distance=Math.hypot(a.x-b.x,a.z-b.z);
  if(distance>2.)await hold(page,'w',Math.min(800,(distance-1.72)/4.5*1000));
  await host.frame.waitForFunction(()=>JSON.parse(document.body.dataset.gameState).lifeDetail.target==='revive',undefined,{timeout:4500});
  await delay(310);
  await page.keyboard.down('e');
  try{
    await host.frame.waitForFunction(()=>JSON.parse(document.body.dataset.gameState).lifeDetail.work?.kind==='Revive',undefined,{timeout:4500});
    await delay(1200);
    await Promise.all([shot(page,'rescue'),shot(peer.page,'downed')]);
    await peer.frame.waitForFunction(()=>JSON.parse(document.body.dataset.gameState).life==='ALIVE',undefined,{timeout:9500});
  }finally{await page.keyboard.up('e');}
  await delay(890);
  await Promise.all([shot(page,'restored'),shot(peer.page,'revived')]);
  const result=await sample();
  rows.push(result);
  await writeFile(path.join(metrics,'impact.json'),JSON.stringify(rows,null,2)+'\n');
  const revived=result[1];
  assert.equal(revived.hp,30);
  assert(revived.hands&&revived.weapon&&revived.life==='ALIVE');
  assert.equal(revived.hurt,b.hurt,'Revive must not replay the previous hit');
  assert(Math.abs(revived.pitch-target.pitch)<1e-5&&Math.abs(revived.yaw-target.yaw)<1e-5);
  assert.deepEqual(errors,[]);
  push('REVIVE_OK '+revived.hp);
}

async function hold(page,key,ms){
  await page.keyboard.down(key);
  try{await delay(ms);}finally{await page.keyboard.up(key);}
}
try{
  push('Opening two independent browsers');
  await Promise.all([signIn(0),signIn(1)]);
  const [a,b]=clients.map(c=>c.page);
  push('Opening cooperative room');
  await a.locator('#new-adventure').click();
  assert(await a.locator('#multi-mode').isChecked());
  await a.locator('#adventure-title').fill(roomName);
  await a.locator('#create-submit').click();
  await a.locator('#ready').waitFor({state:'visible'});
  await b.locator('#refresh').click();
  await b.locator('#room-list .list-row').filter({hasText:roomName}).locator('[data-action=open]').click();
  await Promise.all(clients.map(async({page})=>{
    await page.waitForFunction(()=>window.tidalDiagnostics?.().room?.players===2);
    if((await page.locator('#ready').textContent()).trim()==='准备好了')await page.locator('#ready').click();
  }));
  await a.waitForFunction(()=>!document.querySelector('#start').disabled);
  await shot(a,'coop-room');
  push('Loading two game instances');
  await a.locator('#start').click();
  await Promise.all(clients.map(enter));
  await delay(950);
  const before=await Promise.all(clients.map(observe));
  push(before);
  assert(before[0].host&&!before[1].host);
  const sign=Math.sign(before[0].x-before[1].x)||1;
  await Promise.all([hold(a,sign>0?'d':'a',330),hold(b,sign>0?'a':'d',300)]);
  await delay(450);
  const moved=await Promise.all(clients.map(observe));
  push(moved);
  const dist=Math.hypot(moved[0].x-moved[1].x,moved[0].z-moved[1].z);
  await Promise.all(clients.map(async({page},i)=>{
    const angle=Math.atan2(moved[i].x-moved[1-i].x,moved[i].z-moved[1-i].z);
    await Promise.all([hold(page,angle>0?'ArrowLeft':'ArrowRight',Math.abs(angle)*1000/1.8),
      hold(page,'ArrowDown',Math.atan2(.65,dist)*1000/1.48)]);
  }));
  await delay(1100);
  const after=await Promise.all(clients.map(observe));
  await Promise.all([shot(a,'coop-host'),shot(b,'coop-peer')]);
  await hold(b,'w',205);
  await delay(260);
  await shot(a,'coop-close');
  const close=await Promise.all(clients.map(observe));
  assert(after[0].day===after[1].day&&after[0].phase===after[1].phase);
  for(const i of [0,1]){
    assert(Math.hypot(moved[i].x-before[i].x,moved[i].z-before[i].z)>.2);
    assert(close[i].fullFrames+close[i].deltaFrames>before[i].fullFrames+before[i].deltaFrames);
  }
  assert(Math.hypot(close[1].x-moved[1].x,close[1].z-moved[1].z)>.25);
  assert.deepEqual(errors,[]);
  const downloads=[];
  for(const {page} of clients){
    const view=page.frames().find(f=>new URL(f.url()).pathname==='/play.html');
    const files=await view.evaluate(()=>performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.pck')).map(r=>[new URL(r.name).pathname,r.decodedBodySize]));
    const tier=pack.catalog[clients[downloads.length].profile].pve;
    assert.deepEqual(files,[['/'+tier.file,tier.bytes]]);
    downloads.push(files[0]);
  }
  if(friendlyHit)await checkImpact();
  const save={httpFixture,pck:pack.sha256,activePack:pack.gamePacks.pve.sha256,packs:clients.map(c=>pack.catalog[c.profile].pve.sha256),downloads,viewport,before,moved,after,close,errors,passed:true};
  await writeFile(path.join(metrics,'cooperative.json'),JSON.stringify(save,null,2)+'\n');
  push('COOP_OK');
  if(process.argv.includes('--first-night'))await firstNight();
  if(frameProbe)await frameProbe.check(clients,out,push);
}catch(e){
  console.error(e.message,errors);
  for (const [i,c] of clients.entries())if(c?.page){
    await shot(c.page,'diagnostic-'+i).catch(()=>{});
    console.error('Client',i,await c.page.evaluate(()=>{const d=window.tidalDiagnostics?.();
      const frame=document.querySelector('iframe')?.contentDocument;
      const s=JSON.parse(frame?.body?.dataset?.gameState||'{}');
      return [d?.room?.status,d?.workerReady,d?.gameLoaded,d?.room?.players,s.joined,s.onlinePlayers,s.overlay,s.phase,s.lifeDetail?.peers?.length];
    }).catch(()=>[]));
  }
  if(process.env.ART_PRESERVE==='1'){
    push('Evidence preserved. Send SIGUSR2 to finish review.');
    await new Promise(resolve=>process.once('SIGUSR2',resolve));
  }
  throw e;
}finally{
  for(const c of [...clients].reverse())if(c)await c.browser.close();
}
