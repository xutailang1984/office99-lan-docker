/** Isolated presentation profiling. The fixtures only alter a temporary
 * browser's PREP, DAY and RETURN. No clock override during NIGHT itself. */
import {strict as assert} from 'node:assert';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
export async function prepare(page,base){
  assert(base.hostname==='127.0.0.1'&&base.port!=='18996');
  await page.route(new URL('/platform/balance.json',base).href,async route=>{
    const original=await route.fetch();
    assert.equal(original.status(),200);
    const cfg=await original.json();
    for(const row of cfg.director.phaseRows){
      row.PREP=12;row.DAY=14;row.RETURN=15;
    }
    await route.fulfill({response:original,json:cfg});
  });
  await page.addInitScript(()=>{
    if(location.pathname!=='/play.html')return;
    const times=[],tasks=[],events=[],draws=[];
    window.probeData={times,tasks,events,draws};
    const t=()=>Math.round(performance.now()*100)/100;
    let life='',last=0,ob=null;
    const frame=now=>{
      const td=document.body?.dataset;
      if(td?.gameState){
        const s=JSON.parse(td.gameState);
        if(s.joined){
          if(life!==s.phase){life=s.phase;events.push([t(),life])}
          const gap=now-last;
          if(last&&gap>0){
           times.push([t(),Math.round(gap*100)/100,s.phase,s.drawCalls,s.fps,s.snapshotApplyMs,s.deltaFrames,td.audioLastCue,td.tidalCueCount]);
          }
          last=now;
        }
      }
      requestAnimationFrame(frame)
    };
    requestAnimationFrame(frame);
    if(PerformanceObserver.supportedEntryTypes.includes('longtask')){
      ob=new PerformanceObserver(q=>q.getEntries().forEach(e=>tasks.push([e.startTime,e.duration,e.name])));
      ob.observe({type:'longtask',buffered:true});
    }
    const proto=WebGL2RenderingContext.prototype;
    for(const name of ['compileShader','linkProgram','readPixels','getBufferSubData','getProgramInfoLog','getShaderInfoLog','finish']){
       const call=proto[name];
       proto[name]=function(...args){
         const start=t(),ret=call.apply(this,args);
         const ms=Math.round((t()-start)*100)/100;
         if(name==='compileShader'||name==='linkProgram'||ms>2)draws.push([start,name,ms,life]);
         return ret;
       };
    }
  });
}
export async function check(clients,dir,push){
 const get=({frame})=>frame.evaluate(()=>{
   const s=JSON.parse(document.body.dataset.gameState);
   return [s.phase,s.fps,s.drawCalls,s.deltaFrames]
 });
 const rows=[];
 for(let i=0;i<45;i++){
   const now=await Promise.all(clients.map(get));
   if(i%4===0)push('Profile '+i+' '+JSON.stringify(now));
   rows.push(now);
   if(rows.filter(p=>p.every(c=>c[0]==='NIGHT')).length>10)break;
   await new Promise(r=>setTimeout(r,2100));
 }
 for(const {frame,profile}of clients){
   const data=await frame.evaluate(()=>window.probeData);
   await writeFile(path.join(dir,profile+'-trace.json'),JSON.stringify(data));
   const night=data.times.filter(x=>x[2]==='NIGHT');
   const intervals=night.map(x=>x[1]).sort((a,b)=>a-b);
   push([profile,night.length,intervals[Math.floor(.95*night.length)],intervals.at(-1),data.draws.filter(a=>a.at(-1)==='NIGHT').slice(0,8)]);
   assert(night.length>100);
 }
}
