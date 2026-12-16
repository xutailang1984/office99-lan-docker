import fs from 'node:fs';
import {playable,local,uri,out,base} from './chrome.mjs';
import assert from 'node:assert/strict';
await local(async(p,ctx,errors)=>{
 const begin=Date.now(),root=uri(playable);
 await p.setViewportSize({width:1440,height:900});
 await p.goto(root);
 await p.waitForFunction(()=>window.office99?.sim.t>2);
 console.log('Load',Date.now()-begin,JSON.stringify((await p.evaluate(()=>office99.snapshot())).render));
 const scan=async label=>{
  await p.screenshot({path:out+'/ui-'+label+'.jpg',quality:93});
  const state=await p.evaluate(()=>[...document.querySelectorAll('#hud button, #card button, #resource, #report')].filter(b=>b.getBoundingClientRect().width>2&&b.getBoundingClientRect().height>2).map(b=>{
   const q=b.getBoundingClientRect();
   return [b.id||b.getAttribute('aria-label')||b.textContent,Math.round(q.x),Math.round(q.y),Math.round(q.width),Math.round(q.height),b.scrollWidth-b.clientWidth];
  }));
  console.log(label,state.filter(a=>a.at(-1)>2).map(q=>q[0]).join(' '));
  return state;
 };
 const data={};data.desk=await scan('desktop');
 for(const k of ['pick','map','settings','book','match']){
  await p.locator('#'+(k==='book'?'guidebtn':k)).click();
  data[k]=await scan(k);await p.locator('#close').click();
 }
 for(const [w,h] of [[390,844],[852,393],[360,690],[1280,720]]){
  await p.setViewportSize({width:w,height:h});await p.waitForFunction(x=>office99.view.w===x,w);
  data[w]=await scan(w);
  if(w<1000){
   for(const [btn,name] of [['pick','select'],['map','zones']]){
    await p.locator('#'+btn).click();data[w+name]=await scan(w+name);await p.locator('#close').click();
   }
  }
 }
 await p.locator('#match').click();await p.locator('[data-enter="courier"]').click();
 await p.waitForFunction(()=>office99.sim.match&&office99.sim.t>5);
 data.play=await scan('league');
 await p.locator('#match').click();data.score=await scan('table');await p.locator('#close').click();
 await p.setViewportSize({width:360,height:690});await p.waitForFunction(()=>office99.view.w===360);
 data.small=await scan('league-small');
 await p.locator('#map').click();data.atlas=await scan('march');await p.locator('#close').click();
 fs.writeFileSync(out+'/ui.json',JSON.stringify(data,null,2));
},'ui');
