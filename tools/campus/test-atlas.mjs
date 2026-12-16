// Exercise the actual map tabs, camera changes, jump, click-to-walk and touch.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {out,local,playable,uri} from './chrome.mjs';
import {jumps,sites,safe} from './plan.js';
import {approach} from './connections.js';
import {landmark} from './cartography.js';
import {dist} from '../lineup/practice.js';
import {layers} from './atlas.js';
const data={screens:[],trips:[],external:[]};
const save=()=>fs.writeFileSync(out+'/atlas.json',JSON.stringify(data,null,2)+'\n');
const pages=Object.keys(layers);
await local(async(p,ctx)=>{
 ctx.on('request',r=>{if(/^https?:/i.test(r.url()))data.external.push(r.url())});
 const cdp=await ctx.newCDPSession(p);
 const shot=async k=>{
  const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:91,fromSurface:true});
  fs.writeFileSync(out+'/atlas-'+k+'.jpg',Buffer.from(data,'base64'));
 };
 for(const [w,h,match,touch]of [[1440,900,false,false],[1280,780,true,false],[844,390,true,true],[390,844,false,true],[360,740,true,true],[568,320,false,true]]){
  await p.setViewportSize({width:w,height:h});
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:touch,maxTouchPoints:touch?5:1});
  await cdp.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:touch?2:1,mobile:touch});
  const tap=async(x,y)=>{
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x,y,force:.7,radiusX:3,radiusY:3}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  };
  const click=async q=>{
   const node=p.locator(q).first();
   if(!touch)return node.click();
   await node.scrollIntoViewIfNeeded();
   const a=await node.boundingBox(),x=a.x+a.width/2,y=a.y+a.height/2;
   assert(await node.evaluate((u,[x,y])=>u.contains(document.elementFromPoint(x,y)),[x,y]),'Overlay at '+q);
   await tap(x,y);
  };
  await p.goto(uri(playable)+'?hero=mechanic'+(match?'&mode=match':'')+'&layer=roads');
  await p.waitForFunction(()=>window.office99?.app.menu==='map');
  assert.deepEqual(await p.evaluate(()=>[innerWidth,innerHeight,matchMedia('(pointer:coarse)').matches]),[w,h,touch]);
  const start=await p.evaluate(()=>{office99.freeze();return office99.snapshot()});
  const goto=async(x,z)=>{
   await p.locator('#atlas').scrollIntoViewIfNeeded();
   const box=await p.locator('#atlas').boundingBox();
   const pt=[box.x+box.width*(68+x)/136,box.y+box.height*(68+z)/136];
   if(touch)await tap(...pt);else await p.mouse.click(...pt);
  };
  const view=()=>p.evaluate(()=>{const {sim:s}=office99;return {p:{x:s.p.x,z:s.p.z},t:s.t,selected:s.selected?.site?.code,stop:s.lastStop,
    path:s.paths.length,goal:s.goal,layer:s.mapLayer,route:s.track,menu:office99.app.menu,err:office99.view.renderer.getContext().getError()}});
  for(const k of pages){
   await click('[data-layer="'+k+'"]');
   const r=await p.evaluate(()=>{
    const get=q=>document.querySelector(q),c=get('#content'),a=get('#atlas');
    const w=a.getBoundingClientRect().width;
    const img=a.getContext('2d').getImageData(0,0,a.width,a.height).data;
    const hues=new Set();for(let i=0;i<img.length;i+=104)hues.add(img[i]*65536+img[i+1]*256+img[i+2]);
    return {active:get('[data-layer][aria-pressed=true]').dataset.layer,width:w,hues:hues.size,
      overflow:Math.max(c.scrollWidth-c.clientWidth,document.body.scrollWidth-innerWidth),
      off:[...c.querySelectorAll('button')].filter(q=>q.scrollWidth>q.clientWidth+1).map(q=>q.innerText),t:office99.sim.t};
   });
   data.screens.push({w,h,match,k,...r});save();
   assert.equal(r.active,k);assert.equal(r.t,start.t);assert(r.hues>18&&r.width>150);
   await shot(w+'-'+k);
   if(k==='ports'&&!match){
    const q=landmark(3);await goto(q.x,q.z);const st=await view();
    assert.equal(st.stop,3);assert(dist(st.p,jumps[3][1])<.01);
    await click('#map');
   }
   if(k==='jungle'){
    assert.equal(await p.locator('[data-camp]').count(),12);
    await click('[data-path="red"]');assert.equal((await view()).route,'red');
    assert.match(await p.locator('[data-camp]').first().textContent(),/烘焙炉/);
    await shot(w+'-red');
    await click('[data-path="blue"]');assert.match(await p.locator('[data-camp]').first().textContent(),/冷萃机/);
   }
  }
  await click('[data-layer="jungle"]');
  const target=sites.find(q=>q.owner==='ally'&&q.code===(match?'ember':'frost'));
  if(match)await click('[data-path="red"]');
  if(w===390||w===1280)await goto(target.x,target.z);
  else await click('[data-camp]');
  const before=await view();
  assert(!before.menu);
  if(match){
   assert(dist(before.p,start.p)<.001&&before.goal&&before.path);
   await p.evaluate(()=>{for(let i=0;i<21;i++)office99.step(15)});
  }else{
   assert.equal(before.selected,target.code);await p.evaluate(()=>office99.step(1));
  }
  const end=await view();assert.equal(end.err,0);
  assert(safe(end.p,.559));assert(dist(end.p,approach(target))<.4,JSON.stringify({w,before,end}));
  data.trips.push({w,name:target.code,before,end});save();
  await shot(w+'-arrival');
  if(!match){
   await click('#map');await click('[data-layer="roads"]');await click('[data-goto="passage"]');
   if(!touch){
    await p.keyboard.down('d');await p.evaluate(()=>office99.step(17));await p.keyboard.up('d');
    const st=await view();assert(st.p.x>=37.3);data.gate=st;
    await p.keyboard.press('m');assert.equal((await view()).menu,'map');
    await p.keyboard.press('Escape');assert(!(await view()).menu);
   }
  }
  console.log('PASS',w,h,match,JSON.stringify(end.p),new Date().toISOString());
 }
 await cdp.detach();
},'atlas');
assert.equal(data.external.length,0);
assert.deepEqual(data.screens.filter(d=>d.overflow>1||d.off.length),[]);
save();
