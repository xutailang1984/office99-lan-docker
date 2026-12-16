// Compare the film timeline against actual keyboard and touch handlers.
// Recreate opponents from the menu to preserve the default AI and counters.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {out,local,playable,uri} from './chrome.mjs';
const inputs=JSON.parse(fs.readFileSync(out+'/takes-live.json'));
const touchOnly=process.env.REPLAY_TOUCH==='1';
const trials=touchOnly?JSON.parse(fs.readFileSync(out+'/replay.json')).filter(v=>!v.touch):[],write=()=>fs.writeFileSync(out+'/replay.json',JSON.stringify(trials,null,2)+'\n');
const chapters=inputs.events.filter(k=>k.complete);
assert.equal(chapters.length,10);
await local(async(p,ctx,errors)=>{
 const cdp=await ctx.newCDPSession(p);
 for(const [touch,width,height] of [[false,1280,720],[true,844,390]]){
  if(!touch&&touchOnly)continue;
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:touch,maxTouchPoints:touch?5:1});
  await cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:touch?2:1,mobile:touch});
  await p.goto(uri(playable));
  await p.waitForFunction(()=>window.office99?.sim.t>2);
  await p.evaluate(()=>office99.freeze());
  assert.deepEqual(await p.evaluate(()=>[innerWidth,innerHeight,matchMedia('(pointer:coarse)').matches]),[width,height,touch]);
  const enter=async q=>{
   const a=p.locator(q);
   if(!touch)return a.click();
   await a.scrollIntoViewIfNeeded({timeout:2500});
   const b=await a.boundingBox();
   assert(b,q);
   const x=b.x+b.width/2,y=b.y+b.height/2;
   assert(await a.evaluate((el,[x,y])=>el.contains(document.elementFromPoint(x,y)),[x,y]),'Occluded: '+q);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x,y,force:.7,radiusX:3,radiusY:3}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  };
  const step=async to=>p.evaluate(to=>{
   const api=office99;
   if(api.sim.t>to)throw Error('Jumped over input');
   while(api.sim.t+3<to)api.step(3);
   api.step(to-api.sim.t);
   return [api.sim.t,api.sim.stats.acts,api.view.held];
  },to);
  for(const chapter of chapters){
   const {id,i,goal}=chapter;
   await enter('#pick');await enter('[data-hero="'+id+'"]');
   await p.waitForFunction(id=>office99.sim.id===id&&!office99.app.menu&&!office99.app.busy,id);
   const lines=inputs.events.filter(q=>q.i===i&&!q.complete);
   for(const {slot,t} of lines){
    const [frame,acts]=await step(t);
    assert.equal(frame,t);
    if(touch)await enter('[data-slot="'+slot+'"]');
    else await p.keyboard.press(['Space','q','e','r'][slot]);
    const [,next,held]=await step(t);
    assert.equal(next[slot],acts[slot]+1,id+' '+slot+' @ '+t);
    assert.equal(held,null);
   }
   await step(180);
   const result=await p.evaluate(()=>{
    const {sim:s,view:v}=office99,a=s.batch;
    return {badges:s.stats.badges,inputs:s.stats.acts,records:JSON.parse(JSON.stringify(s.log)),hits:a?.count,damage:a?.damage,cc:a?.cc,healing:a?.healing,
     gl:v.renderer.getContext().getError(),tick:s.t,tier:v.tier,hero:v.model.id};
   });
   const {records,...row}=result;
   console.log(new Date().toISOString(),touch?'touch':'keys',id,goal,row.hits,row.damage,row.cc,row.healing,records.length);
   assert.equal(result.hero,id);assert.equal(result.gl,0);assert.equal(errors.length,0);
   for(const q of ['inputs','badges','damage','hits','cc','healing','records'])assert.deepEqual(result[q],chapter[q],id+' '+q);
   if(i===0){
    console.log('after 180',JSON.stringify(await p.evaluate(()=>office99.snapshot().render)).slice(0,320));
    await p.waitForTimeout(120);
    const file=out+'/garden-key-'+Number(touch)+'.jpg';
    fs.writeFileSync(file,Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:94})).data,'base64'));
   }
   await enter('#log');
   const totals=await p.locator('.totals strong').evaluateAll(nodes=>nodes.map(n=>Number(n.innerText)));
   assert.deepEqual([totals[0],totals[1],totals[3]],[result.damage,result.hits,result.cc]);
   if(result.healing)assert((await p.locator('#content').innerText()).includes('实际治疗 '+result.healing));
   await enter('#close');
   trials.push({touch,width,height,id,goal,inputsSent:lines.length,items:records.length,...row});write();
  }
 }
 await cdp.detach();
 assert.equal(trials.length,20);
 console.log('PASS',trials.length,trials.reduce((n,x)=>n+x.inputsSent,0),trials.reduce((n,x)=>n+x.items,0));
},'replay');
