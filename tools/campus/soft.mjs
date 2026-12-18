// An explicitly software-only stress case. It cannot replace measurement on a low-end handset.
import {local,playable,uri,out} from './chrome.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const rows=[];
if(process.env.CAMPUS_SOFTWARE!=='1')throw Error('Run with CAMPUS_SOFTWARE=1');
await local(async(p,ctx,errors)=>{
 const cdp=await ctx.newCDPSession(p);
 for(const [w,h,dpr,touch,mode]of [[844,390,2,true,0],[1280,720,1,false,0],[844,390,2,true,-1]]){
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:touch,maxTouchPoints:touch?5:1});
  await cdp.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:touch});
  await p.goto(uri(playable)+'?hero=lecturer&zone=10');
  await p.waitForFunction(()=>window.office99?.sim.t>3,null,{timeout:16000});
  await p.locator('#settings').click();
  await p.locator('[data-tier="'+(mode+1)+'"]').click();await p.waitForFunction(m=>office99.app.options.tier===m,mode);
  await p.locator('#close').click();
  const init=await p.evaluate(()=>office99.view.inspect());
  console.log(new Date().toISOString(),'start',w,h,mode,init.tier,init.renderer);
  assert(/swiftshader/i.test(init.renderer));
  assert.deepEqual(await p.evaluate(()=>[innerWidth,innerHeight,devicePixelRatio]),[w,h,dpr]);
  const term=mode===-1?13600:5650;
  const row=await p.evaluate(async term=>{
   const api=office99,{sim:s,view:v}=api;
   const next=()=>new Promise(r=>requestAnimationFrame(r));
   const hist=[],samples=[],measured=performance.now(),start=s.t;
   let prev=0,high=0,chip=0,seen='',last=-100,broken=0,complete=0,attempts=0;
   while(performance.now()-measured<term){
    if(s.t-last>54&&s.t>=5){
     if(s.batch){
      if(s.batch.objects===4&&s.batch.damage===558&&s.batch.indirect===1560)complete++;else throw Error('Chain did not settle');
     }
     s.resetLocal();last=s.t;attempts++;s.request(1,null);
    }
    const t=await next();
    if(prev)samples.push(t-prev);prev=t;
    if(s.batch)broken=Math.max(broken,s.batch.objects);
    const state=[v.tier,+v.scale.toFixed(3),+v.ratio.toFixed(3)].join('/');
    if(state!==seen){hist.push([Math.round(t),state]);seen=state}
    high=Math.max(high,v.renderer.info.render.triangles);chip=Math.max(chip,v.chips);
   }
   const sec=(performance.now()-measured)/1000;
   const sorted=samples.sort((a,b)=>a-b),q=k=>+sorted[Math.floor(k*sorted.length)].toFixed(2);
   const gl=v.renderer.getContext();
   return {dimensions:[v.w,v.h,devicePixelRatio],target:[gl.drawingBufferWidth,gl.drawingBufferHeight],n:samples.length,sec:+sec.toFixed(2),fps:+(samples.length*1000/samples.reduce((a,b)=>a+b,0)).toFixed(1),p50:q(.5),p95:q(.95),elapsedSim:(s.t-start)/30,attempts,complete,broken,chip,high,hist,gl:v.renderer.getContext().getError()};
  },term);
  console.log(new Date().toISOString(),JSON.stringify(row));
  rows.push({w,h,dpr,touch,mode,renderer:init.renderer,...row});
  fs.writeFileSync(out+'/software.json',JSON.stringify(rows,null,2)+'\n');
  assert.deepEqual(row.dimensions,[w,h,dpr]);assert.equal(row.gl,0);assert.equal(row.broken,4);assert(row.complete>0);assert.equal(errors.length,0);
 }
 await cdp.detach();
},'software');
