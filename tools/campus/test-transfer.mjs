// Award the objective once per view. Use actual UI inputs for the transfer itself.
import {local,uri,out,playable} from './chrome.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const result=[],save=()=>fs.writeFileSync(out+'/transfer.json',JSON.stringify({result},null,2)+'\n');
const sizes=[[1440,900],[1280,720],[1024,768],[1024,600],[1024,1024],[768,1024],
 [844,390],[740,410],[667,375],[640,360],[568,320],[640,560],[580,420],[320,568],[390,844],[430,932]];
await local(async(p,ctx)=>{
 const cdp=await ctx.newCDPSession(p);
 for(const [width,height]of sizes){
  const touch=width<=1024&&height!==768;
  await p.setViewportSize({width,height});
  if(touch){
   await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
   await cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:2,mobile:true});
  }
  await p.goto(uri(path.resolve(process.argv[2]||playable))+'?hero=guardian&mode=match&layer=roads');
  await p.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h&&window.office99?.app.menu==='map',[width,height]);
  await p.evaluate(()=>{
   office99.freeze();document.getElementById('close').click();
   const s=office99.sim;
   s.captains=[];s.spawnNext=Infinity;s.t=1799;office99.step(1);
   Object.assign(s.p,{x:-49.2,z:-46.28,exitBoost:false});
   s.harm(s.bell,s.bell.max,'true','普攻',s.p);office99.step(1);
   if(s.bell.hp||!s.canRide())throw Error('Transfer not awarded after claiming the objective');
  });
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>{office99.step(0);r()}))));
  const row=await p.evaluate(()=>{
   const q=document.getElementById('shuttle'),a=q.getBoundingClientRect(),x=a.x+a.width*.5,y=a.y+a.height*.5;
   const overlap=[...document.querySelectorAll('#actions button,#report,#stick,#book,#tools button,#map,#pick,#guidebtn')].map(v=>{
    const b=v.getBoundingClientRect(),width=Math.min(a.right,b.right)-Math.max(a.left,b.left),height=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    return width>0&&height>0?[v.id||v.dataset.slot,Math.round(width*height)]:null;
   }).filter(Boolean);
   const points=[[x,y],[a.left+10,y],[a.right-10,y],[x,a.top+6],[x,a.bottom-6]];
   return {width:innerWidth,height:innerHeight,x,y,clickable:!q.hidden&&a.height>=44&&points.every(([u,v])=>q.contains(document.elementFromPoint(u,v))),overlap,
    ready:office99.sim.canRide(),acts:JSON.stringify(office99.sim.stats.acts),errors:office99.app.errors};
  });
  console.log(row.width,row.height,row.clickable,row.overlap);result.push(row);
  row.touch=touch;save();
  if(row.overlap.length||!row.clickable||[844,568,390,1440,320,640].includes(width))await p.screenshot({path:out+'/shuttle-'+width+'-'+height+'.jpg',quality:90});
  const {x,y}=row;
  if(touch){
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1,radiusX:2,radiusY:2,force:.7}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else await p.mouse.click(x,y);
  await p.waitForFunction(()=>document.getElementById('shuttle').hidden,null,{timeout:2200});
  const ticket=row.ticket=await p.evaluate(()=>({x:office99.sim.p.x,z:office99.sim.p.z,redemption:office99.sim.scenes.filter(e=>e.what==='transit'),
   acts:JSON.stringify(office99.sim.stats.acts),aim:!!office99.app.aim,err:office99.view.renderer.getContext().getError()}));
  save();
  assert(Math.hypot(ticket.x-37,ticket.z-37)<.01&&ticket.redemption.length===1&&!ticket.err);
  assert(row.clickable&&!row.overlap.length&&row.ready&&!row.errors.length&&!ticket.aim&&ticket.acts===row.acts);
 }
 console.log('PASS transfer',result.length,result.filter(r=>r.touch).length,'touch');
},'transfer');
