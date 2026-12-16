// Exercise real menu handlers and all model variants. Only request GC between
// samples so retained heap and transient animation allocations stay separate.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {out,uri,playable,local} from './chrome.mjs';
const rows=[];
await local(async(p,ctx,errors)=>{
 await p.setViewportSize({width:1068,height:694});
 await p.goto(uri(playable)+'?hero=printer');
 await p.waitForFunction(()=>window.office99?.sim.t>2);
 const cdp=await ctx.newCDPSession(p);
 try{
  await p.evaluate(()=>office99.freeze());
  for(let pass=0;pass<6;pass++){
   const row=await p.evaluate(async pass=>{
    const api=office99,app=api.app,v=api.view;
    const next=()=>new Promise(r=>setTimeout(r,2)),click=q=>{
     const el=document.querySelector(q);
     if(!el||el.disabled)throw Error('Control missing '+q);
     el.click();
    };
    const settled=async cond=>{
     const start=performance.now();
     while(!cond()){if(performance.now()-start>4000)throw Error('Handler did not finish '+app.menu);await next()}
    };
    const ids=Object.keys(O99_ROSTER.heroes),lineups=[];
    let swaps=0,leagues=0,ramps=0,high=0;
    const observe=()=>{
     api.step(2);
     if(app.errors.length||v.model.id!==api.sim.id||v.rigs.size!==api.sim.everyone.length||v.renderer.getContext().getError())throw Error('Rig or context mismatch');
     high=Math.max(high,v.renderer.info.render.triangles);
    };
    const begin=performance.now();
    for(const [i,id]of ids.entries()){
     click('#pick');click('[data-hero="'+id+'"]');
     await settled(()=>!app.busy&&!app.menu&&api.sim.id===id);
     observe();
     for(const tier of [0,1,2]){
      click('#settings');click('[data-tier="'+(tier+1)+'"]');
      await settled(()=>v.tier===tier&&app.options.tier===tier);
      await next();
      click('#close');observe();
      const s=api.sim;
      for(const ratio of [.83,.66,.49,.32,1]){
       s.p.hp=Math.floor(s.p.max*ratio);
       api.step(1);ramps++;
      }
      for(let k=0;k<4;k++){api.step(8);ramps++}
      if(v.model.damageRank!==0)throw Error('Equipment failed to restore: '+id+' '+tier);
      swaps++;
     }
     if(i%3===0){
      click('#match');
      // The first two passes must cover both members of every role. Otherwise
      // a previously unseen ally may legitimately upload a new mesh in pass 3.
      // Control only the synchronous team draw, never the game loop.
      const seed=[0,31,10,21,5,26][pass],random=Math.random;
      Math.random=()=>seed/32;
      try{click('[data-enter="'+id+'"]')}finally{Math.random=random}
      await settled(()=>!app.busy&&api.sim.match&&!app.menu);
      if(api.sim.seed!==seed)throw Error('Lineup was not selected');
      observe();leagues++;
      lineups.push(api.sim.teams.ally.filter(u=>u!==api.sim.p).map(u=>u.art));
      click('#match');click('[data-open="leave"]');click('[data-leave]');
      await settled(()=>!app.busy&&!api.sim.match&&!app.menu);
      observe();
     }
    }
    const info=v.renderer.info;
    return {pass,swaps,ramps,leagues,high,lineups,ms:Math.round(performance.now()-begin),geometries:info.memory.geometries,
     programs:info.programs.length,textures:info.memory.textures,skins:v.skins.size,sceneChildren:v.scene.children.length,rigs:v.rigs.size,
     render:v.inspect(),gl:v.renderer.getContext().getError()};
   },pass);
   await cdp.send('HeapProfiler.collectGarbage');
   const {usedSize,embedderHeapUsedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage');
   Object.assign(row,{heap:usedSize,embedderHeapUsedSize,arrays:backingStorageSize,dom:await cdp.send('Memory.getDOMCounters')});
   rows.push(row);
   fs.writeFileSync(out+'/soak.json',JSON.stringify(rows,null,2)+'\n');
   console.log(new Date().toISOString(),pass+1,'/ 6',row.swaps,row.geometries,row.textures,row.skins,row.heap,row.arrays,row.dom);
   assert.equal(row.gl,0);assert.equal(row.skins,30);assert.equal(row.swaps,30);assert.equal(row.ramps,270);
   assert.equal(errors.length,0);
  }
  assert.equal(new Set(rows.slice(0,2).flatMap(r=>r.lineups.flat())).size,10);
  for(const key of ['geometries','programs','textures','sceneChildren','rigs','skins']){
   for(const row of rows.slice(2))assert.equal(rows[1][key],row[key],key);
  }
 }finally{await cdp.detach()}
},'soak');
