// Inject controlled frame gaps to exercise the governor; do not report these as device fps.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {base,uri,local,out} from './chrome.mjs';
const result={kind:'synthetic RAF, physical render timing measured separately in bench.json',stages:[]};
await local(async(p,ctx,errors)=>{
 const file=uri(base+'/deliverables/Office99-campus.html')+'?hero=lecturer&zone=10';
 await p.addInitScript(()=>{
  Object.defineProperty(navigator,'hardwareConcurrency',{configurable:true,value:12});
  Object.defineProperty(navigator,'deviceMemory',{configurable:true,value:8});
 });
 await p.setViewportSize({width:848,height:550});await p.goto(file);
 await p.waitForFunction(()=>window.office99?.sim.t>3);
 const initial=await p.evaluate(()=>{
  const o=office99;
  o.freeze();o.sim.activeBots=false;
  const real=requestAnimationFrame.bind(window),start=performance.now();
  let time=start,run,next;
  performance.now=()=>time;
  window.requestAnimationFrame=f=>{if(!run||f===run){run=next=f;return 421}return real(f)};
  o.resume();
  window.simulate=async(fps,seconds,until)=>{
   const changes=[],v=o.view,total=Math.ceil(fps*seconds),s=o.sim;
   let prev='',j=0;
   for(;j<total;j++){
    time+=1000/fps;
    const f=next;next=null;
    if(!f)throw Error('no frame callback');
    f(time);
    await Promise.resolve();
    if(j%20===0)await new Promise(resolve=>setTimeout(resolve,0));
    const key=v.tier+'/'+v.scale.toFixed(3);
    if(prev!==key){changes.push([+(time*.001).toFixed(2),v.tier,+v.scale.toFixed(3)]);prev=key}
    if(key===until)break;
   }
   await new Promise(resolve=>setTimeout(resolve,12));
   return {fps,frames:j+1,tick:s.t,stage:v.tier,selected:s.selected?.art,scale:+v.scale.toFixed(3),changes,health:s.p.hp,aim:v.held,hero:s.id,opts:o.app.options.tier,gl:v.renderer.getContext().getError()};
  };
  return [o.view.tier,o.sim.p.hp,o.sim.id];
 });
 assert.equal(initial[0],2);
 const run=async(fps,time,key)=>{
  const row=await p.evaluate(async a=>simulate(...a),[fps,time,key]);
  console.log(new Date().toISOString(),JSON.stringify(row).slice(0,250));
  assert.equal(row.gl,0);assert.equal(row.health,initial[1]);assert.equal(row.hero,initial[2]);assert.equal(row.selected,'relay');
  result.stages.push(row);fs.writeFileSync(out+'/adaptive.json',JSON.stringify(result,null,2));
  return row;
 };
 await p.keyboard.down('q');
 const aiming=await run(19,8);assert(aiming.aim&&aiming.stage===2);
 await p.keyboard.press('Escape');await p.keyboard.up('q');
 const low=await run(21,31,'0/0.757');
 assert.equal(low.stage,0);assert.equal(low.scale,.757);
 const recovery=await run(62,72,'2/1.000');
 assert.equal(recovery.stage,2);assert.equal(recovery.scale,1);
 await p.locator('#settings').click();await p.locator('[data-tier="2"]').click();await p.waitForFunction(()=>office99.view.tier===1);
 await p.locator('#close').click();
 const fixed=await run(18,13);assert.deepEqual([fixed.stage,fixed.opts,fixed.scale],[1,1,1]);
 await p.goto(file);await p.waitForFunction(()=>window.office99?.sim.t>2);
 const reloaded=await p.evaluate(()=>[office99.view.tier,office99.app.options.tier]);
 assert.deepEqual(reloaded,[1,1]);result.reload=reloaded;
 await p.locator('#settings').click();await p.locator('[data-tier="0"]').click();await p.locator('#close').click();
 await p.waitForFunction(()=>office99.app.options.tier<0&&office99.view.tier===2);
 const lesson=[];
 for(const [key,subject,slot,actor] of [['boxes','crate',1,'printer'],['cart','cart',2,'stapler'],['relay','relay',1,'lecturer']]){
  await p.locator('#log').click();await p.locator('[data-trial="'+key+'"]').click();
  await p.waitForFunction(id=>!office99.app.busy&&!office99.app.menu&&office99.sim.id===id,actor,{timeout:4500});
  const selected=await p.evaluate(()=>office99.sim.selected?.art);assert.equal(selected,subject);
  await p.locator('[data-slot="'+slot+'"]').click();
  await p.waitForFunction(k=>{
   const b=office99.sim.batch;
   return k==='cart'?office99.sim.log.some(r=>r.what==='位移'&&r.value===1.65):k==='boxes'?b?.direct?.size===3:b?.objects===4;
  },key,{timeout:3700});
  await p.locator('#report').click({timeout:2100});await p.waitForFunction(()=>office99.app.menu==='log');
  const completed=await p.locator('.goals button.on').count();
  console.log('goal',key,subject,completed);
  assert.equal(completed,lesson.length+1);
  if(completed===3)await p.screenshot({path:out+'/game-goals.jpg',quality:91});
  lesson.push([key,selected,completed]);await p.locator('#close').click();
 }
 result.challenges=lesson;result.errors=errors;
 fs.writeFileSync(out+'/adaptive.json',JSON.stringify(result,null,2)+'\n');
 console.log('PASS');
},'adaptive');
