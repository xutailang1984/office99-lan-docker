/** One rendered Godot host and seven protocol clients using the real lobby, transport and Worker. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {randomBytes} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {restoreState} from '../testing/bots/observer.mjs';

const [address,flag,...args]=process.argv.slice(2),url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&
  url.port&&!['8080','8199'].includes(url.port)&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password);
const health=await(await fetch(url.origin+'/health',{redirect:'error'})).json();
assert(health.ready&&health.platform.ready&&!health.platform.online&&!health.platform.rooms&&!health.platform.storage.adventures);
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser','package.json'))('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/check-roster');
await mkdir(out,{recursive:true});
const meta=await(await fetch(url.origin+'/candidate.json',{redirect:'error'})).json();
const stats={started:new Date().toISOString(),pck:meta.catalog.balanced.pve.sha256,renderers:1,clients:7,records:[],errors:[],passed:false};
const save=()=>writeFile(path.join(out,'roster.json'),JSON.stringify(stats,null,2)+'\n');
const record=async(step,values={})=>{
  const at=new Date().toISOString();
  stats.records.push({at,step,...values});await save();
  console.log(at,step,JSON.stringify(values).slice(0,192));
};
const browsers=[],pages=[],roomName='天台八人队';
const shot=(page,name)=>page.screenshot({path:path.join(out,name+'.png')});
// This stub replaces only the guest renderer. Each account still joins on its
// own cookies, receives the real state stream and sends movement and ACKs.
function guest(restore,check,index){
  const link=parent.makeGameTransport(window);
  const send=value=>link.send(JSON.stringify(value));
  let state,hello=false,seq=0,lastInput=0;
  const peer=window.peer={full:0,delta:0,welcomes:0,ack:0,errors:[],index};
  window.finish=()=>link.leave();
  const tick=setInterval(()=>{
    try{
      if(!link.ready())return;
      if(!hello){
        send({type:'hello',clientReady:true,snapshotAck:true,stateDelta:1,name:link.name()});hello=true;
      }
      for(const message of JSON.parse(link.poll())){
        switch(message.type){
          case 'platform_reconnect':hello=false;break;
          case 'welcome':peer.id=message.selfId;peer.welcomes++;state=null;send({type:'client_ready'});link.loaded();break;
          case 'state':case 'state_delta':{
            state=restore(state,message);
            peer[message.type==='state'?'full':'delta']++;
            const me=state.players.find(p=>p.id===peer.id);
            check(me&&state.maxPlayers===8&&state.players.length<=8,'invalid roster');
            Object.assign(peer,{count:state.players.length,tick:state.serverTick,world:state.worldId,phase:state.phase,
              life:me.lifeState,ack:me.inputAck,x:me.x,z:me.z,bag:me.backpackId});
            seq=Math.max(seq,me.inputAck);
            send({type:'snapshot_ack',snapshotId:message.snapshotId});
            break;
          }
          case 'error':peer.errors.push(message.code);break;
        }
      }
      const now=performance.now();
      if(state&&now-lastInput>=90){
        const angle=now*.002+index;
        send({type:'input',seq:++seq,dx:.45*Math.sin(angle),dz:.45*Math.cos(angle),yaw:angle%(2*Math.PI),pitch:0});
        lastInput=now;
      }
    }catch(error){peer.errors.push(error.message);clearInterval(tick);}
  },25);
}
const frame=p=>p.frames().find(f=>new URL(f.url()).pathname==='/play.html');
const preview=async page=>page.evaluate(()=>{
  const d=window.tidalDiagnostics?.(),f=document.querySelector('#game-stage iframe')?.contentWindow;
  const s=JSON.parse(f?.document?.body?.dataset.gameState||'{}');
  return {n:d?.room?.players,host:d?.room?.runtimeHost,epoch:d?.room?.epoch,queue:d?.queuedPackets,net:d?.peers?.map(v=>v.transport),
    saveError:d?.save?.error,revision:d?.revision,view:s.joined?{fps:s.fps,phase:s.phase,players:s.onlinePlayers,life:s.life,full:s.fullFrames,delta:s.deltaFrames,draws:s.drawCalls,day:s.day,x:s.x,z:s.z}:null,peer:f?.peer};
});
const join=async p=>{
  await p.locator('#refresh').click();
  await p.locator('#room-list .list-row').filter({hasText:roomName}).locator('[data-action=open]').click();
  await p.waitForFunction(()=>tidalDiagnostics().room?.status==='running');
  await p.waitForFunction(()=>document.querySelector('#game-stage iframe')?.contentWindow?.peer?.delta>=3,undefined,{timeout:45000});
};
const register=async (i,browser)=>{
  const p=pages[i]=await browser.newPage({viewport:{width:1280,height:720},locale:'zh-CN'});
  if(i){
    if(i%2===0)await p.addInitScript(()=>Object.defineProperty(window,'RTCPeerConnection',{value:undefined,configurable:true}));
    await p.route('**/play.html',async route=>route.fulfill({response:await route.fetch(),contentType:'text/html',
      body:'<!doctype html><body><canvas id="canvas"></canvas><script>const assert=(ok,msg)=>{if(!ok)throw Error(msg)};('+guest+')('+restoreState+',assert,'+i+');</script>'}));
  }
  p.on('pageerror',e=>stats.errors.push([i,e.message.slice(0,180)]));
  p.on('console',m=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))stats.errors.push([i,m.text().slice(0,180)]);});
  await p.goto(url.origin+'/');
  await p.locator('#night-profile').selectOption('balanced');
  await p.locator('#auth-toggle').click();
  await p.locator('#username').fill('roster-'+randomBytes(6).toString('hex'));
  await p.locator('#password').fill(randomBytes(24).toString('base64url'));
  await p.locator('#display-name').fill('队员'+i);
  await p.locator('#auth-submit').click();
  await p.waitForSelector('#new-adventure');
};
const checkCount=async (n,label)=>{
  await frame(pages[0]).waitForFunction(k=>JSON.parse(document.body.dataset.gameState||'{}').onlinePlayers===k,n,{timeout:30000});
  const target=pages.slice(1,n);
  await Promise.all(target.map(p=>p.waitForFunction(k=>{
    const peer=document.querySelector('#game-stage iframe')?.contentWindow?.peer;
    return peer?.count===k&&peer.ack>0&&peer.delta>=4;
  },n,{timeout:30000})));
  const group=await Promise.all(pages.slice(0,n).map(preview)),all=group.slice(1).map(r=>r.peer);
  await record(label,{host:group[0],guests:all});
  assert.equal(new Set(all.map(g=>g.id)).size,n-1);
  assert(group.every(r=>r.n===n&&!r.saveError&&r.queue<100));
  assert(all.every(g=>!g.errors.length&&g.world===all[0].world&&g.full>0&&g.count===n));
  assert.deepEqual(stats.errors,[]);
  return group;
};
const measure=async (n,label)=>{
  const group=await checkCount(n,label);
  const readings=await frame(pages[0]).evaluate(async()=>{
    const readings=[];
    for(let i=0;i<12;i++){
      await new Promise(r=>setTimeout(r,500));
      const {fps,onlinePlayers,phase,deltaFrames,fullFrames,drawCalls,life,day}=JSON.parse(document.body.dataset.gameState);
      readings.push({fps,onlinePlayers,phase,deltaFrames,fullFrames,drawCalls,life,day});
    }
    return readings;
  });
  assert(readings.every(v=>v.onlinePlayers===n&&v.fps>0));
  assert(readings.at(-1).deltaFrames>readings[0].deltaFrames);
  await record('performance-'+label,{fps:readings.map(v=>v.fps),readings});
  return group;
};
try{
  for(let i=0;i<2;i++)browsers.push(await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,
    args:['--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding']}));
  for(let i=0;i<9;i++)await register(i,browsers[+!!i]);
  await record('profiles-ready');
  const a=pages[0];
  await a.locator('#new-adventure').click();assert(await a.locator('#multi-mode').isChecked());
  await a.locator('#adventure-title').fill(roomName);await a.locator('#create-submit').click();
  await a.waitForSelector('#ready');
  if((await a.locator('#ready').textContent()).trim()==='准备')await a.locator('#ready').click();
  await a.locator('#start:enabled').click();
  await a.locator('#game-enter').click({timeout:90000});
  await frame(a).waitForFunction(()=>JSON.parse(document.body.dataset.controlsState||'{}').pointerLocked);
  await record('host-entered');await measure(1,'one');
  for(let i=1;i<=7;i++){
    await join(pages[i]);
    if([1,3].includes(i))await measure(i+1,'group-'+(i+1));
  }
  const group=await measure(8,'full');
  assert(group[0].net.includes('direct')&&group[0].net.includes('relay'));
  const ninth=pages[8];
  await ninth.locator('#refresh').click();
  const fullRoom=ninth.locator('#room-list .list-row').filter({hasText:'房间已满'});
  await fullRoom.locator('button:disabled').filter({hasText:/^加入$/}).waitFor();
  await shot(ninth,'full-room');await shot(a,'host-8');
  const b=pages[7],old=group[7].peer;
  await b.reload();await checkCount(7,'guest-disconnected');await b.waitForSelector('#new-adventure');
  await join(b);
  const after=await checkCount(8,'rejoined'),back=after[7].peer;
  assert.equal(back.world,old.world);
  assert.equal(back.id,old.id);
  assert.equal(back.bag,old.bag);
  assert(back.tick>old.tick&&back.ack>old.ack);
  await record('reconnected-same-character');
  if(args.includes('--night')){
    const end=Date.now()+790000;
    const phases=new Set();
    do {
      const entry=(await checkCount(8,'live'))[0];
      if(!phases.has(entry.view.phase)){
        await shot(a,'host-8-'+entry.view.phase);
        phases.add(entry.view.phase);
        if(['DAY','NIGHT'].includes(entry.view.phase))await measure(8,entry.view.phase);
      }
      if(entry.view.day===2)break;
      await delay(10000);
    }while(Date.now()<end);
    assert(['DAY','RETURN','NIGHT'].every(v=>phases.has(v)));
    assert.equal((await preview(a)).view.day,2);
  }
  for(const p of pages.slice(1,8).reverse()){
    await frame(p).evaluate(()=>{void window.finish();});await p.waitForSelector('#new-adventure');
  }
  await checkCount(1,'guests-returned');
  assert.deepEqual(stats.errors,[]);
  stats.passed=true;await record('ROSTER_OK');
}catch(error){
  console.error('Review',process.pid,error,stats.errors);
  await record('error',{message:error.message,clients:await Promise.all(pages.map(p=>preview(p).catch(()=>null)))});
  await Promise.allSettled(pages.map((p,i)=>shot(p,'diagnostic-'+i)));
  if(process.env.ART_PRESERVE==='1')await new Promise(resolve=>process.once('SIGUSR2',resolve));
  throw error;
}finally{await Promise.all(browsers.map(b=>b.close()));}
