// Run the real offline page and read the transforms submitted for drawing.
// The controlled clock lets each bundle encounter exactly the same waves.
import {local,uri,playable,out} from './chrome.mjs';
import {useClock} from './motion-harness.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const file=process.argv[2]||playable,baseline=!!process.argv[2];
const label=(baseline?'previous-':'')+'garden-turns';
const results=[];
await local(async p=>{
 await p.addInitScript(()=>{try{localStorage.setItem('office99.roof.garden.v1',JSON.stringify({tier:1}))}catch{}});
 await p.setViewportSize({width:960,height:600});
 // Live encounters in the top, centre and bottom lanes. The last fixtures
 // isolate centre crossings and the patrol radius without other targets.
 for(const [zone,start,lane,kind]of [[4,2080,0,'handoff'],[4,2130,0,'lane'],[1,130,1,'lane'],[5,316,2,'lane'],[0,60,0,'partner'],[0,60,0,'patrol']]){
  await p.goto(uri(file)+'?hero=printer&zone='+zone);
  await p.waitForFunction(()=>window.office99?.sim.t>=1);
  await p.evaluate(useClock);
  const row=await p.evaluate(async({start,lane,kind})=>{
   const {s,v,draw}=lab;
   if(s.t>start)throw Error('Missed initial tick');
   office99.step(start-s.t);
   const patrol=kind==='patrol',partner=kind==='partner';
   const u=partner?s.dummies[0]:s.rivals.find(q=>q.l===lane&&q.side===(patrol?'bot':'ally'));
   const p=s.p,root=v.rigs.get(u.id).root,home=u.home;
   if(patrol){
    s.faction.ally=[p];s.jump({x:home.x+9.5,z:home.z},false);
    Object.assign(u,{x:home.x+5.96,z:home.z,aggro:p,attackT:s.t});
    office99.step(0);
   }
   const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))*180/Math.PI;
   const data=[],shots=[];
   let peak=0,travel=0,held=0,peakDrift=0,changes=0,old,prevSign=0,moved=0;
   for(let i=0;i<168;i++){
    if(partner){
     // Close interruptions should not produce a series of 180 degree turns.
     p.x=u.x+(i<26?-1.8:i<110?(i%8<4?.29:-.29):1.8);p.z=u.z;
    }
    if(patrol&&i===104){p.x=home.x+7.8;p.z=home.z}
    if(patrol&&i===130){p.x=home.x+14.5;u.aggro=null}
    draw(1000/60);
    const a=root.rotation.y,t=s.t,seen=root.visible;
    if(t===u.fire&&shots.at(-1)!==t)shots.push(t);
    const gap=Math.hypot(u.x-home.x,u.z-home.z);
    const q={t,seen,yaw:+(a*180/Math.PI).toFixed(3),x:+u.x.toFixed(3),z:+u.z.toFixed(3),target:u.aggro?.id};
    if(seen&&old?.seen){
     const step=delta(a,old.a);
     peak=Math.max(peak,Math.abs(step));
     if(i>=26&&i<104){
      travel+=Math.abs(step);
      const walk=Math.hypot(u.x-old.x,u.z-old.z);
      moved+=walk;
      if(Math.abs(step)>.5){
       if(prevSign&&Math.sign(step)!==prevSign)changes++;
       prevSign=Math.sign(step);
      }
      if(patrol){
       held=Math.max(held,Math.abs(gap-6));
       peakDrift=Math.max(peakDrift,walk);
      }
     }
    }
    old={a,seen,x:u.x,z:u.z};data.push(q);
    if(i%40===39)await new Promise(r=>setTimeout(r,0));
   }
   return {name:u.title,kind,shots,peak,travel,changes,moved,held,peakDrift,last:Math.hypot(u.x-home.x,u.z-home.z),
    visible:data.filter(k=>k.seen).length,endAngle:delta(root.rotation.y,-Math.PI/2),gl:v.renderer.getContext().getError(),data};
  },{start,lane,kind});
  results.push(row);
  fs.writeFileSync(out+'/'+label+'.json',JSON.stringify(results)+'\n');
  const {data,...details}=row;console.log(zone,JSON.stringify(details));
  if(!baseline){
   assert.equal(row.gl,0);assert.equal(row.visible,168);
   assert.ok(row.peak<=9.01,'Excessive speed');
   // The original window now contains one real change of target. Check
   // the turn itself and also a whole second window on a stable target.
   if(kind==='handoff'){
    const targets=row.data.map(u=>u.target).filter(id=>id!=null);
    assert.equal(new Set(targets).size,2);
    assert(row.changes===0&&row.travel<65&&row.moved<.01);
   }else assert.ok(row.travel<24,'Turning between attacks');
   if(kind==='partner')assert.ok(Math.abs(row.endAngle)<1,'Stopped following the player');
   else if(kind==='patrol'){
    assert.ok(row.held<=.061&&row.peakDrift<.001&&row.shots.length>0&&row.last<5,'Failed to hold, attack or return');
   }else assert.ok(row.shots.length>1,'No repeated attacks');
  }
 }
},label);
