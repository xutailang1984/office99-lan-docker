// Use the actual real-time game loop. Touch and pixel ratios here are browser emulation.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {playable,local,uri,out,base} from './chrome.mjs';
const runs=[],file=uri(playable);
const start=Date.now();
const record=()=>fs.writeFileSync(out+'/bench.json',JSON.stringify({at:new Date(),elapsed:Date.now()-start,runs},null,2)+'\n');
await local(async(p,ctx,errors)=>{
 const cdp=await ctx.newCDPSession(p);
 for(const [w,h,dpr,tier,touch]of [[1440,900,1,2,false],[1440,900,1,1,false],[1440,900,1,0,false],[844,390,3,1,true],[390,844,3,0,true]]){
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:touch,maxTouchPoints:touch?5:1});
  await cdp.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:touch});
  const init=Date.now();
  await p.goto(file+'?hero=printer&zone=10');
  await p.waitForFunction(()=>window.office99?.sim.t>1);
  const cold=Date.now()-init;
  await p.locator('#settings').click();await p.locator('[data-tier="'+(tier+1)+'"]').click();
  await p.waitForFunction(t=>office99.view.tier===t,tier);await p.locator('#close').click();
  const check=await p.evaluate(async()=>{
   const api=office99,v=api.view,s=api.sim;
   s.activeBots=true;
   const next=()=>new Promise(r=>requestAnimationFrame(r));
   for(let j=0;j<24;j++)await next();
   const stats=[],times=[];let t=s.t;
   s.resetLocal();let prev=await next();
   const a=s.t;
   for(let j=0;j<198;j++){
    if(s.t-t>=42){s.resetLocal();t=s.t}
    if(s.t-t<2&&!s.active&&s.selected?.hp&&s.cooldown(3)===0)s.request(3,null);
    const now=await next();
    if(j>2)times.push(now-prev);prev=now;
    stats.push([v.chips,v.renderer.info.render.calls,v.renderer.info.render.triangles]);
   }
   const sorted=times.slice().sort((a,b)=>a-b),ave=times.reduce((a,b)=>a+b)/times.length;
   const gl=v.renderer.getContext();
   return {clock:s.t-a,draws:times.length,first:v.inspect(),w:v.w,h:v.h,dpr:devicePixelRatio,
    target:[gl.drawingBufferWidth,gl.drawingBufferHeight],ms:+ave.toFixed(2),p95:+sorted[Math.floor(sorted.length*.95)].toFixed(2),
    fps:+(1e3/ave).toFixed(2),over33:times.filter(t=>t>33.5).length,over50:times.filter(t=>t>50).length,
    peaks:[0,1,2].map(i=>Math.max(...stats.map(f=>f[i]))),broken:s.counts.relay,casts:s.stats.acts,err:gl.getError(),hasGPU:!!v.renderer.getContext()};
  });
  const res={w,h,dpr,tier,touch,cold,...check};
  runs.push(res);record();console.log(w,h,tier,cold,check.fps,check.p95,check.peaks,'casts',check.casts[3],new Date().toISOString());
  assert(check.w===w&&check.h===h&&check.dpr===dpr&&check.err===0&&check.casts[3]>=1&&check.peaks[0]>0&&check.peaks[0]<=[42,92,178][tier]);
 }
 await cdp.detach();
},'bench');
console.log('done',(Date.now()-start)/1000);
