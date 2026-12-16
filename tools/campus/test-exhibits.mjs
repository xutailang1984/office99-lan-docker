import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,out,base,uri} from './chrome.mjs';
import {exhibits} from './exhibits.js';
const data=[];
await local(async (p,ctx,errors)=>{
 const file=uri(base+'/deliverables/Office99-campus.html')+'?demo=repair&subject=tower-bot';
 await p.goto(file);
 await p.waitForFunction(()=>window.office99);
 const settle=async id=>p.waitForFunction(id=>!office99.snapshot().busy&&office99.snapshot().id===id,id,{timeout:3200});
 await settle('tower-bot');
 for(const {key,art,area} of exhibits){
  await p.locator('#identity').selectOption(key);await settle(key);
  const record={key,states:[],area};
  const read=async n=>{
   const v=await p.evaluate(()=>{const w=office99,active=w.view.visible[0],m=w.view.rigs.get(active.id);
    return {...w.snapshot(),side:active.side,art:active.art,
     faces:m.joints.map(a=>a.m.geometry.index.count/3).reduce((a,b)=>a+b,0),visible:w.view.visible.length,
     progress:w.sim.hits.at(-1)?.down||false,detached:w.sim.hits.at(-1)?.cloud?.length||0};
   });
   assert.equal(v.rank,n);assert.equal(v.art,art);assert.equal(v.visible,1);
   assert.equal(Math.round(v.hp*100),[100,66,32,0][n]);
   assert(v.faces>10);
   if(n===3)assert(v.progress);
   else if(n>0)assert(v.detached>0);
   record.states.push({faces:v.faces,rank:v.rank,hp:v.hp,detached:v.detached,side:v.side});
  };
  await read(0);
  for(let k=1;k<=3;k++){
   await p.locator('#knock').click();await read(k);
   if(k===2){
    await p.waitForTimeout(158);await p.screenshot({path:out+'/specimen-'+key+'.jpg',quality:86});
   }else if(k===3&&['tower-bot','crab-neutral','core-ally','runner-bot'].includes(key)){
    await p.waitForTimeout(186);await p.screenshot({path:out+'/collapse-'+key+'.jpg',quality:86});
   }
  }
  await p.locator('#mend').click();await settle(key);
  assert.equal(await p.evaluate(()=>office99.snapshot().rank),2);
  await p.locator('#renew').click();await settle(key);await read(0);
  console.log(key,record.states.map(s=>s.faces).join(' '));data.push(record);
 }
 for(const [width,height,key]of [[390,844,'tower-ally'],[360,780,'crab-neutral'],[320,568,'glider-bot'],[844,390,'core-bot'],[568,320,'boiler-neutral']]){
  await p.setViewportSize({width,height});await p.locator('#identity').selectOption(key);await settle(key);
  const before=await p.evaluate(()=>office99.snapshot().rank);
  assert.equal(before,[390,844].includes(width)?0:width===320?2:1);
  await p.locator('#knock').click({timeout:1600});await p.waitForTimeout(75);await p.screenshot({path:out+'/specimen-'+width+'.jpg',quality:91});
 }
 await p.locator('[data-art="printer"]').click();await settle('printer');
 assert.equal(await p.evaluate(()=>office99.snapshot().rank),0);
 assert.equal(errors.length,0);
 fs.writeFileSync(out+'/exhibits.json',JSON.stringify(data,null,2)+'\n');
 console.log('PASS',data.length);
},'exhibits');
