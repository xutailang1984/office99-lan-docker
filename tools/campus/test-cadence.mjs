// Exercise a range of display schedules with the actual game loop. The
// companion test-motion suite measures unmodified real-time browser callbacks.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,uri,out,playable} from './chrome.mjs';
import {natural} from '../../server/moba/progression.mjs';
import {HZ} from '../../server/moba/kits.mjs';
import {useClock} from './motion-harness.mjs';
const report={clock:'synthetic (ms), WebGL and input handlers live',start:new Date(),cases:[]};
const save=()=>fs.writeFileSync(out+'/cadence.json',JSON.stringify(report,null,2)+'\n');
await local(async(p,ctx,errors)=>{
 await p.addInitScript(()=>{try{localStorage.setItem('office99.roof.garden.v1',JSON.stringify({tier:1}))}catch{}});
 await p.setViewportSize({width:1120,height:700});
 const open=async(query)=>{
  await p.goto(uri(playable)+'?hero=printer&'+query);
  await p.waitForFunction(()=>window.office99?.sim.t>=1);
  await p.evaluate(useClock);
 };
 await open('zone=5');
 for(const hz of [30,60,90,120,144,'uneven']){
  const r=await p.evaluate(async hz=>{
   const {s,v,key,at,draw,pose}=lab;
   const schedule=hz==='uneven'?[7,16,22,8,44,9,10,79,5]:[1000/hz];
   const range=a=>Math.max(...a)-Math.min(...a);
   const settle=n=>{for(let i=0;i<n;i++)draw(1000/60)};
   const length=a=>Math.hypot(a.drawX-a.x,a.drawZ-a.z);
   const rows=[],stop=[],back=[];
   const walk=async(ms,to)=>{
    let k=0,t=0;
    do{
     const delta=Math.min(ms-t,schedule[k++%schedule.length]);
     draw(delta);t+=delta;
     to.push({...pose(),tms:t});
     if(k%36===0)await new Promise(r=>setTimeout(r,0));
    }while(t<ms-.00001);
   };
   at(5);settle(8);
   const initial=pose();
   key('KeyA',true);await walk(1200,rows);key('KeyA',false);
   await walk(200,stop);
   key('KeyD',true);await walk(800,back);key('KeyD',false);
   const finish=pose();
   settle(13);
   const forward=rows.filter(a=>a.tms>=175);
   const speed=list=>list.slice(1).map((b,j)=>1000*(b.drawX-list[j].drawX)/(b.tms-list[j].tms));
   const steps=speed(forward),reversed=speed(back.filter(a=>a.tms>150));
   const all=rows.concat(stop,back);
   return {hz,count:steps.length,repeat:steps.filter(n=>Math.abs(n)<1e-6).length,
    ticks:finish.t-initial.t,netX:finish.x-initial.x,rangeX:range(all.map(a=>a.screenX)),rangeY:range(all.map(a=>a.screenY)),
    spread:range(steps),left:steps[0],right:reversed.at(-1),reverseSpread:range(reversed),
    maxLag:Math.max(...all.map(length)),stopDrift:range(stop.filter(a=>a.tms>40).map(a=>a.scene)),
    stopError:length(stop.at(-1)),tickAge:Math.max(...all.map(a=>a.t-a.shown)),tier:v.tier,gl:v.renderer.getContext().getError()};
  },hz);
  report.cases.push(r);save();
  console.log(new Date().toISOString(),hz,r.count,'intervals, repeat',r.repeat,'spread',r.spread,'ticks',r.ticks);
 }
 report.edges=await p.evaluate(()=>{
  const {s,v,key,at,draw,pose}=lab;
  const run=n=>{for(let i=0;i<n;i++)draw(1000/60)};
  const gap=q=>Math.hypot(q.x-q.drawX,q.z-q.drawZ);
  at(5);run(4);
  key('KeyW',true);key('KeyD',true);run(15);
  const before=pose();
  key('KeyW',false);key('KeyD',false);
  key('KeyM',true);key('KeyM',false);draw(800);draw(500);
  const paused=pose(),menu=office99.app.menu;
  key('Escape',true);key('Escape',false);draw(9000);const resume=pose();
  s.jump(0,false);draw(5);
  const jump=pose();
  key('KeyD',true);run(190);const wall=pose();run(16);const stuck=pose();key('KeyD',false);
  at(5);run(10);
  key('KeyF',true);run(2);const aim=Boolean(v.held);
  key('Escape',true);key('Escape',false);key('KeyF',false);run(2);
  const cancel=Boolean(v.held||office99.app.aim||s.stats.acts[4]);
  const pre=pose();
  key('KeyF',true);key('KeyF',false);
  const blinks=[];
  for(let j=0;j<30;j++){
   draw(1000/120);blinks.push(pose());
  }
  const blink=gap(blinks.find(a=>Math.hypot(a.x-pre.x,a.z-pre.z)>.0001)||{});
  const end=blinks.at(-1);
  return {before,paused,menu,resume,jump,wall,stuck,aim,cancel,blink,pre,end,casts:s.stats.acts[4],
   flashDistance:Math.hypot(end.x-pre.x,end.z-pre.z),jumpError:gap(jump),wallError:gap(stuck),resumeError:gap(resume),
   gl:v.renderer.getContext().getError()};
 });save();
 await open('mode=match');
 report.units=await p.evaluate(()=>{
  const {s,v,draw}=lab;
  let maxError=0,bad=0;
  const seen={},lastTick=new Map(),lastPose=new Map();
  const take=()=>{
   const frame=v.frame;
   if(!frame)return;
   for(const u of v.visible){
    if(!u.hp||u===s.p||!['hero','minion'].includes(u.kind))continue;
    const pos=v.rigs.get(u.id).root.position,a=frame.get(u);
    maxError=Math.max(maxError,Math.hypot(a.x-pos.x,a.z-pos.z));
    const prev=lastPose.get(u.id),sim=lastTick.get(u.id);
    if(prev&&sim&&sim.t===s.t&&Math.hypot(u.x-a.x,u.z-a.z)>.00005){
     seen[u.kind]=(seen[u.kind]||0)+1;
     if(Math.hypot(pos.x-prev.x,pos.z-prev.z)<1e-7)bad++;
    }
    lastTick.set(u.id,{t:s.t});
    lastPose.set(u.id,{x:pos.x,z:pos.z});
   }
  };
  for(let i=0;i<120;i++){draw(1000/120);take()}
  for(let i=0;i<360&&!s.troops.some(u=>u.hp);i++)s.advance();
  office99.step(0);lastTick.clear();lastPose.clear();
  for(let i=0;i<160;i++){draw(1000/120);take()}
  return {seen,maxError,bad,t:s.t,gl:v.renderer.getContext().getError()};
 });
 report.end=new Date();save();
 assert.equal(errors.length,0);
},'cadence');
for(const r of report.cases){
 assert.equal(r.gl,0);assert.equal(r.repeat,0);
 assert(r.rangeX<.01&&r.rangeY<.01);
 assert(r.left< -5&&r.right>5&&Math.abs(r.left+r.right)<.0001);
 // Limit interpolation to one fixed step, including heroes whose new
 // movement speed exceeds the prototype's 6.3 cells per second.
 const speed=natural('printer',4).speed;
 assert(Math.abs(r.right-speed)<1e-6);
 assert(r.spread<.0001&&r.reverseSpread<.0001&&r.maxLag<=speed/HZ+1e-6&&r.tickAge<=1.000001);
 assert(r.stopDrift<.001&&r.stopError<.001);
 assert.equal(r.ticks,66);
 assert(Math.abs(r.netX-r.left*.4)<1e-6,'same input must finish at the same position');
}
const e=report.edges;
assert.equal(e.gl,0);assert.equal(e.menu,'map');assert.deepEqual(e.before,e.paused);
assert.equal(e.resume.t,e.before.t);
assert(e.jumpError<1e-6&&e.wallError<1e-6&&e.resumeError<1e-6&&Math.abs(e.wall.x-e.stuck.x)<1e-6);
assert(e.aim&&!e.cancel&&e.casts===1&&e.flashDistance>.5&&e.blink===0);
const q=report.units;
assert.equal(q.gl,0);assert(q.seen.minion>15&&q.seen.hero>15&&!q.bad&&q.maxError<1e-5);
console.log('PASS',report.cases.length,'clock schedules plus pause, turn, wall, aim, teleport and actors',q.seen);
