// Measure the camera and the actual model roots on consecutive browser frames.
// A healthy RAF counter alone cannot detect a model alternating between two pixels.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,playable,out,uri} from './chrome.mjs';
const files=process.env.MOTION_SOURCE||playable;
const label=process.env.MOTION_LABEL||'motion';
const report=[], start=Date.now();
const legacy=!!process.env.MOTION_BASELINE;
const software=process.env.CAMPUS_SOFTWARE==='1';
const cases=software?[[1280,720,1,0,5],[1280,720,1,0,0],[844,390,2,0,5]]:
 [[1440,900,1,2,5],[1920,1080,1,1,5],[1440,900,1,0,0],[1440,900,2,2,'match'],[844,390,2,1,5]];
await local(async(p,ctx,errors)=>{
 const cdp=await ctx.newCDPSession(p);
 for(const [width,height,dpr,tier,zone] of cases){
  const touch=width===844;
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:touch,maxTouchPoints:touch?5:1});
  await cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:dpr,mobile:touch});
  await p.goto(uri(files)+'?hero=printer&'+(zone==='match'?'mode=match':'zone='+zone));
  await p.waitForFunction(()=>window.office99?.sim.t>2,null,{timeout:13000});
  await p.locator('#settings').click();
  await p.locator('[data-tier="'+(tier+1)+'"]').click();
  await p.waitForFunction(t=>office99.view.tier===t,tier);
  await p.locator('#close').click();
  await p.evaluate(async()=>{
   const {view:v,sim:s}=office99;
   const wait=()=>new Promise(r=>requestAnimationFrame(r));
   for(let j=0;j<8;j++)await wait();
   const o=document.getElementById('overlay').getContext('2d'),rr=o.roundRect;
   let barX=0;
   o.roundRect=function(x,y,w,...rest){
    if(this.fillStyle==='#76fac0'&&w>16)barX=x+w/2;
    return rr.call(this,x,y,w,...rest)
   };
   const rows=window.motionRows=[];
   window.measureFor=async (duration,phase)=>{
    let t0=0;
    do{
     const now=await wait();
     if(!t0)t0=now;
     const actual=v.model.root.position,proj=v.point(actual),world=v.point({x:0,z:0});
     rows.push({phase,now,tick:s.t,x:s.p.x,z:s.p.z,renderX:actual.x,renderZ:actual.z,screenX:proj.x,screenY:proj.y,barX,worldX:world.x,worldY:world.y,goalX:s.goal?.x,span:v.span,cx:v.cx,cz:v.cz,hp:s.p.hp});
     if(now-t0>=duration)break;
    }while(rows.length<1400);
   }
  });
  const keys=zone==='match'?['d','w']:zone===0?['d']:['a'];
  const point=touch?await p.locator('#stick').boundingBox():null;
  const finger=(type,pos)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:pos==null?[]:[{x:point.x+point.width*(.5+pos),y:point.y+point.height*.5,id:1}]});
  const down=async()=>{if(touch){await finger('Start',0);await finger('Move',-.47)}else for(const k of keys)await p.keyboard.down(k)};
  const up=async()=>{if(touch)await finger('End');else for(const k of keys)await p.keyboard.up(k)};
  await down();
  await p.evaluate(ms=>measureFor(ms,'walk'),zone===0?1450:2800);
  await up();
  await p.evaluate(()=>measureFor(435,'stop'));
  const rec=await p.evaluate(()=>{
   const v=office99.view,gl=v.renderer.getContext();
   return {rows:motionRows,render:v.inspect(),gl:gl.getError(),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],ready:!document.querySelector('#load').hidden?'blocked':'ready'}
  });
  const rows=rec.rows.filter(x=>x.phase==='walk'),stop=rec.rows.filter(x=>x.phase==='stop');
  const walk=rows.filter(x=>x.now-rows[0].now>415);
  const diff=walk.slice(1).map((b,j)=>{
   const a=walk[j],dt=b.now-a.now,view=(b.worldX-a.worldX)/dt;
   return {dt,view,change:b.renderX-a.renderX,screen:b.screenX-a.screenX,bar:Math.abs(b.screenX-b.barX)};
  });
  const abs=Math.abs,avg=a=>a.reduce((k,v)=>k+v,0)/a.length;
  const f=x=>+x.toFixed(4),spread=a=>Math.max(...a)-Math.min(...a);
  const speeds=diff.map(d=>d.view),mean=avg(speeds),fps=1000/avg(diff.map(d=>d.dt));
  const vstep=diff.map(d=>Math.abs(d.screen));
  const summary={width,height,dpr,tier,zone,touch,fps:f(fps),n:diff.length,repeat:diff.filter(d=>abs(d.change)<1e-6).length,
   jitterPX:f(spread(walk.map(d=>d.screenX))),movePX:f(Math.max(...vstep)),meanSpeed:f(mean),
   speedCV:f(Math.sqrt(avg(speeds.map(v=>(v-mean)**2)))/abs(mean)),barErr:f(Math.max(...diff.map(d=>d.bar))),
   stopDriftPX:f(spread(stop.map(d=>d.worldX))),distance:f(abs(rows.at(-1).x-rows[0].x)),
   agePX:f(Math.max(...walk.map(d=>abs(d.renderX-d.x)*width/d.span))),
   p95ms:f(diff.map(d=>d.dt).sort((a,b)=>a-b)[Math.floor(diff.length*.95)])};
  report.push({summary,...rec});
  fs.writeFileSync(out+'/'+label+'.json',JSON.stringify({time:new Date(),elapsed:Date.now()-start,report})+'\n');
  console.log(new Date().toISOString(),JSON.stringify(summary));
  assert.equal(rec.ready,'ready');assert.equal(rec.gl,0);assert.equal(errors.length,0);
  assert.equal(rec.render.tier,tier);
  assert(summary.n>=6&&summary.distance>5);
  assert(rec.render.triangles>0);
  if(!legacy){
   assert(summary.jitterPX<.5,'model jitter');
   assert(summary.barErr<.5,'health bar drift');
   assert(summary.speedCV<.045,'camera velocity');
   assert(summary.repeat===0,'repeated positions while running');
  }
 }
 await cdp.detach();
},label);
console.log('PASS',report.length,new Date().toISOString());
