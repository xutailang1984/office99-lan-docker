/** Input-only walkthrough of a disposable practice room. Never logs account details. */
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {writeFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';
import {once} from 'node:events';
const [address,flag]=process.argv.slice(2),u=new URL(address);
assert(flag==='--isolated'&&u.hostname==='127.0.0.1'&&u.protocol==='http:'&&u.port&&!['8080','8199'].includes(u.port)&&!u.username&&!u.password);
const resume=process.argv.includes('--continue-save');
const previous=process.argv.includes('--from-release')&&!resume;
const h=await(await fetch(address+'/health',{redirect:'error'})).json();
assert(h.ready&&h.platform.ready&&h.platform.storage.adventures===(resume?1:0)&&!h.platform.online&&!h.platform.rooms);
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR,'package.json'))('playwright');
const out=process.env.OFFICE_STUDIO_OUT,profile=process.env.ART_PROFILE||'studio';
const solo=resume||process.argv.includes('--adventure'),video=process.argv.includes('--movie');
const now=()=>new Date().toISOString();
const log=(...v)=>console.log(now(),...v);
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const report={at:now(),profile,steps:[],errors:[],failed:[]};
const errors=report.errors;
page.on('pageerror',e=>errors.push(e.message.slice(0,220)));
page.on('console',msg=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:/.test(msg.text()))errors.push(msg.text().slice(0,220))});
page.on('response',r=>{if(r.status()>=400&&!(r.status()===401&&new URL(r.url()).pathname==='/api/platform/me'))report.failed.push([new URL(r.url()).pathname,r.status()])});
import {prepareAudio,camera} from './camera.mjs';
let frame;
const snap=async key=>page.screenshot({path:path.join(out,key+'.png')});
const save=()=>writeFile(path.join(out,'walk.json'),JSON.stringify(report,null,2));
const state=()=>frame.evaluate(()=>{
 const d=document.body.dataset;
 const {watch,mode,x,z,hp,ammo,shots,trails,backpack,credits,day,weapon,phase,ads,life,heldSlot,fps,drawCalls,overlay,fishState,notice,joined,gridMm,water,lifeDetail}=JSON.parse(d.gameState||'{}');
 return {watch,mode,x,z,hp,ammo,shots,trails,backpack,credits,day,weapon,phase,ads,life,heldSlot,fps,drawCalls,overlay,fishState,notice,joined,gridMm,water,target:lifeDetail?.target,controls:JSON.parse(d.controlsState||'{}'),mix:window.office99Mix?.audit(),cue:d.audioLastCue,record:!!window.top.captureWatch,theme:d.watchTheme};
});
const step=async key=>{
 const row={key,at:now(),...await state()};
 report.steps.push(row);await save();await snap(key);
 log(key,row.overlay||'-',row.x,row.z,row.heldSlot,row.fps,row.cue,row.theme,row.mix?.state,row.mix?.cues,row.mix?.errors);
 return row;
};
const menu=()=>frame.evaluate(()=>JSON.parse(document.body.dataset.uiAudit||'{}'));
const button=async (name,tab=false)=>{
 const data=await menu();
 const items=data[tab?'tabs':'buttons']||[];
 const b=items.find(i=>i.text===name&&!i.disabled);
 assert(b,JSON.stringify([name,items.map(i=>i.text)]));
 const box=await (await frame.frameElement()).boundingBox();
 await page.mouse.click(box.x+(b.x+b.w/2)*box.width/data.viewport.w,box.y+(b.y+b.h/2)*box.height/data.viewport.h);
 await delay(480);
};
const press=async (k,ms=0)=>{await page.keyboard.down(k);if(ms)await delay(ms);await page.keyboard.up(k);await delay(320)};
const ready=()=>frame.waitForFunction(()=>{
 const c=JSON.parse(document.body.dataset.controlsState||'{}'),d=JSON.parse(document.body.dataset.gameState||'{}');
 return c.ready&&c.pointerLocked&&!c.controlsBlocked&&d.joined&&!d.overlay;
},undefined,{timeout:30000});
try{
 await prepareAudio(page);
 await page.goto(address+'/?ui_audit=1');
 await page.locator('#night-profile').selectOption(profile);
 await delay(520);await snap('login');
 if(!resume)await page.locator('#auth-toggle').click();
 await page.locator('#username').fill(process.env.TEST_NAME||'watch-'+randomBytes(6).toString('hex'));
 await page.locator('#password').fill(process.env.TEST_KEY||randomBytes(24).toString('base64url'));
 if(!resume)await page.locator('#display-name').fill('糖豆');
 await page.locator('#auth-submit').click();await page.locator('#new-adventure').waitFor();
 if(!resume)await page.locator('#mission-entry-secondary').click();
 await page.waitForFunction(()=>document.querySelector('#mission-entry-primary').textContent==='自由试用');
 await snap('lobby');
 if(solo){
   if(resume){
     const saved=page.locator('.list-row').filter({hasText:'山海收发室'});
     await saved.getByRole('button',{name:'继续',exact:true}).click();
     assert((await page.locator('#resume-name').textContent()).includes('山海收发室'));
   }else await page.locator('#new-adventure').click();
   await page.locator('label:has(#single-mode)').click();
   if(!resume)await page.locator('#adventure-title').fill('山海收发室');
   await page.locator('#create-submit').click();
   await page.locator('#ready').waitFor({state:'visible'});
   if((await page.locator('#ready').textContent()).trim()==='准备')await page.locator('#ready').click();
   await page.locator('#start:enabled').waitFor();
   await snap('ready');await page.locator('#start').click();
 }else{
   await page.locator('#mission-entry-primary').click();await page.locator('label:has(#practice-solo)').click();await page.locator('#practice-submit').click();
 }
 log('room');
 await page.waitForFunction(()=>{const d=window.tidalDiagnostics?.();return d?.room?.status==='running'&&d.gameLoaded},undefined,{timeout:135000});
 await page.locator('#game-enter').click();
 frame=page.frames().find(f=>new URL(f.url()).pathname==='/play.html');
 assert(frame);await ready();await delay(2000);
 const a=await step('spawn');
 if(previous){
   assert(h.build==='0.23.1'&&a.joined&&a.watch&&a.mix?.joined);
   await press('ArrowLeft',Math.PI*1000/1.8);await step('facing');
   await press('e');await delay(760);await step('saved');
   await frame.evaluate(()=>{void window.tidalTransport.leave()});
   await page.locator('#new-adventure').waitFor({timeout:30000});
   await delay(600);await snap('exit');
   assert(!errors.length,JSON.stringify(errors.slice(0,4)));
   report.pass=true;report.fromRelease=true;await save();log('Legacy room closed',report.failed);
 }else{
 assert(a.watch&&a.mix?.joined&&a.mix?.state==='running'&&a.mix?.decoded>100&&a.record);
 const trip=process.argv.includes('--gather')&&!resume;
 const recorder=camera(page,frame,out,log);
 const begin=async()=>{report.origin=await recorder.start(video)};
 if(!trip)await begin();
 if(resume){
   const progress=await step('restored');
   assert(progress.mode!=='mission'&&progress.life==='ALIVE');
   await delay(2350);await press('Escape');
 }else if(solo){
   assert(a.mode!=='mission');
   await press('Tab');await step('bag');await press('Tab');
   if((await state()).overlay)await press('Escape');
   if((await state()).overlay)await button('返回游戏');
   await ready();
   const turn=async angle=>{
     for(let i=0;i<3;i++){
       const v=await state(),diff=angle-v.controls.yaw;
       const r=Math.atan2(Math.sin(diff),Math.cos(diff));if(Math.abs(r)<.046)return;
       await press(r>0?'ArrowLeft':'ArrowRight',Math.abs(r)*1000/1.8);
     }
   };
   if(trip){
     const {errand}=await import('./errand.mjs');
     await errand({page,frame,state,step,turn,press,log,delay,begin});
   }else{
   await turn(Math.PI);
   const g=await step('south');
   assert.equal(g.target,'building');
   await press('e');await delay(600);const closed=await step('closed');assert.equal(closed.mix.byMaterial?.gate,1);
   await press('w',780);const stopped=await step('blocked');assert(stopped.z<6&&stopped.z>a.z+.05);
   await press('e');await delay(690);const open=await step('opened');assert.equal(open.mix.byMaterial?.gate,2);
   await press('w',1750);const walk=await step('outside');assert(walk.z>9);
   await turn(0);await step('home');await page.keyboard.down('w');
   try{await frame.waitForFunction(()=>JSON.parse(document.body.dataset.gameState||'{}').z<4.9,undefined,{timeout:3600})}
   finally{await page.keyboard.up('w')}await delay(250);
   const home=await step('back');assert(home.z<6);
   await turn(Math.PI);const facing=await step('facing');assert.equal(facing.target,'building');
   await press('e');await delay(450);
   const latched=await step('latched');assert.equal(latched.mix.byMaterial.gate,3);
   }
   await press('Escape');await step('save-menu');
   await button('保存进度');await delay(420);
   if(!(await state()).overlay)await press('Escape');
   await step('saved');
 }else{
 await delay(1200);
 if(process.argv.includes('--feet')){
   await frame.evaluate(()=>{
     const t=window.tidalTransport,send=t.send,poll=t.poll;
     const readout=window.stepsAudit={jump:[],keys:[],actions:[]};
     t.send=s=>{const p=JSON.parse(s);if(p.type==='input'&&p.jump)readout.jump.push(p.seq);return send(s)};
     t.poll=()=>{const s=poll();if(s.includes('jump'))readout.actions.push(Date.now());return s};
     for(const type of ['keydown','keyup'])window.addEventListener(type,e=>readout.keys.push([type,e.key,e.code,e.target?.tagName]),true);
   });
   for(let i=0;i<5;i++){
     await press('Space',[110,260,8,50,24][i]);await delay(851);
     const hits=(await state()).mix.byMaterial.land;
     const audit=await frame.evaluate(()=>window.stepsAudit);
     log('Jump',i,audit.jump.length,audit.actions.length,hits);
     assert.equal(hits,i+1);
     if(i===4)await writeFile(path.join(out,'jump.json'),JSON.stringify({...audit,hits}));
   }
 }else{
   await press('Space',186);await delay(810);
   assert.equal((await state()).mix.byMaterial.land,1);
 }
 await press('d',920);const b=await step('walk');assert(Math.hypot(b.x-a.x,b.z-a.z)>.3);
 await page.mouse.down({button:'right'});await delay(650);
 const c=await step('focus');assert(c.ads);
 await page.mouse.down();await delay(320);await page.mouse.up();await page.mouse.up({button:'right'});
 await delay(250);const d=await step('impact');assert(d.ammo<c.ammo);
 if(d.watch){
   assert(d.shots>c.shots&&d.trails-c.trails>=d.shots-c.shots,'Missing post-shot feedback');
   log('Local visual cues',d.shots-c.shots,d.trails-c.trails);
 }
 await press('r');await delay(2040);const reloaded=await step('reload');assert(reloaded.ammo>d.ammo);
 for(const [key,slot] of [['2','rod'],['3','melee'],['1','weapon']]){
   await press(key);await delay(450);const v=await step('slot-'+slot);assert.equal(v.heldSlot,slot);
 }
 await press('Escape');await step('menu');report.menu=await menu();
 await button('设置',true);await step('settings');
 const data=await menu();
 const sliders=data.sliders||[];
 if(sliders.length){
   const vol=sliders.find(v=>v.title==='音乐');assert(vol);
   const box=await(await frame.frameElement()).boundingBox();
   const drag=async f=>{
     await page.mouse.click(box.x+(vol.x+vol.w*f)*box.width/data.viewport.w,box.y+(vol.y+vol.h*.5)*box.height/data.viewport.h);
     await delay(450);
   };
   // Reach the end-stop by dragging the thumb, even on a compact slider
   // where a fractional click can land just outside the control.
   const axis=box.y+(vol.y+vol.h*.5)*box.height/data.viewport.h;
   const pointer=f=>page.mouse.move(box.x+(vol.x+vol.w*f)*box.width/data.viewport.w,axis,{steps:6});
   await pointer((await state()).mix.music);
   await page.mouse.down();
   try {await pointer(-.04)} finally {await page.mouse.up()}
   await delay(450);
   const silent=await state();
   assert(silent.mix.music<.015&&silent.mix.musicGain<.01&&silent.mix.effectGain>.8);
   await drag(.55);
   const back=await state();assert(back.mix.music>.50&&back.mix.musicGain>.06);
   report.sliders=[silent.mix,back.mix];
 }
 await button('任务',true);
 if(process.argv.includes('--arrival')){
   // Delay delivery of real post-teleport snapshots while delivering the cue
   // immediately. Restore each held packet verbatim, in its original order.
   await frame.evaluate(()=>{
     const t=window.tidalTransport,poll=t.poll;
     const pending=[];
     let after=0;
     window.lateCount=0;
     t.poll=()=>{
       const now=performance.now(),packets=JSON.parse(poll());
       const fresh=[];
       if(now>=after)fresh.push(...pending.splice(0));
       for(const item of packets){
         if(item.eventType==='MissionTeleported'){after=now+280;window.lateCount++}
         if(now<after&&['state','state_delta'].includes(item.type))pending.push(item);
         else fresh.push(item);
       }
       return JSON.stringify(fresh);
     };
   });
   for(let i=0;i<5;i++){
     for(const [name,angle,z]of [['前往巡逻',0,-21],['前往水岸',Math.PI,21.5]]){
       await button(name);
       const v=await state();
       assert(Math.abs(v.z-z)<.54&&Math.abs(v.controls.yaw-angle)<.012,JSON.stringify([i,z,v.z,v.controls.yaw]));
       log('Arrival',i,name,v.z,v.controls.yaw);
     }
   }
   assert.equal(await frame.evaluate(()=>window.lateCount),10);
 }
 for(const [name,f] of [['前往拆解','break'],['前往巡逻','patrol'],['前往水岸','bank'],['前往展架','rack']]){
   await button(name);
   if((await state()).overlay)await button('返回游戏');
   await ready();await delay(650);const at=await step(f);
   if(f==='bank')assert(Math.abs(at.controls.yaw-Math.PI)<.025&&Math.abs(at.controls.pitch+.12)<.025,'bank faces water');
   if(f==='break'||f==='patrol'){
     if(f==='break')await press('ArrowDown',163);
     await page.mouse.down();await delay(f==='break'?1210:525);await page.mouse.up();await delay(120);const event=await step(f+'-hit');if(f==='break')assert(event.mix.byMaterial.break_wood);await press('r');await delay(2230);
   }
   if(f==='bank'){
     await press('2');await delay(500);await page.mouse.down();await delay(620);await page.mouse.up();await delay(1150);const fish=await step('fish');assert(fish.fishState&&fish.mix.byMaterial.splash);await press('1');
   }
   await press('Escape');
 }
 }
 report.opusBytes=await recorder.finish();await step('return');
 await button('返回大厅');
 await page.locator('#new-adventure').waitFor({timeout:30000});
 await delay(900);await snap('exit');
 report.exit=await page.evaluate(()=>window.auditAfter());
 assert(report.exit.closed&&!report.exit.active&&!report.exit.tracks.length&&!report.exit.decoded);
 assert(!report.exit.errors.length);assert(!errors.length,JSON.stringify(errors.slice(0,4)));
 report.pass=true;await save();log('PASS',report.exit.cues,report.failed);
 }
}catch(e){
 report.error=String(e).slice(0,650);
 await snap('failure').catch(()=>{});
 if(frame){report.last=await state().catch(()=>null);report.panel=await menu().catch(()=>null)}
 await save();log('evidence preserved',e.message.slice(0,420),errors.slice(0,4),report.failed.slice(0,4));
 if(process.env.ART_PRESERVE==='1'){log('inspect PID',process.pid);await once(process,'SIGUSR2')}
 throw e;
}finally{await browser.close()}
