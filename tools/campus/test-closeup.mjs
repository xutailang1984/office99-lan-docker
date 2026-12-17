import {base,out,uri,local} from './chrome.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
await local(async(p,ctx,errors)=>{
 const snaps=[],shots=[],report=()=>p.evaluate(()=>office99.snapshot());
 const screen=async name=>{shots.push(name);await p.screenshot({path:out+'/clinic-'+name+'.jpg',quality:90})};
 await p.goto(uri(base+'/deliverables/Office99-campus.html')+'?demo=repair&hero=printer');
 await p.waitForFunction(()=>window.office99);
 const items=await p.locator('#lineup button').evaluateAll(list=>list.map(b=>b.dataset.art));
 assert.equal(items.length,10);
 await p.waitForTimeout(220);
 await screen('whole');
 await p.mouse.move(660,453);await p.mouse.down();await p.mouse.move(833,401,{steps:8});await p.mouse.up();
 assert.notEqual((await report()).yaw,.67);
 await p.locator('#pivot').click();
 await p.locator('#plus').click();assert.ok((await report()).zoom>1);
 await p.locator('#minus').click();await p.locator('#dose-snd').click();
 for(const id of items){
  const choose=async()=>{
   await p.locator('[data-art="'+id+'"]').click();
   await p.waitForFunction(id=>office99.snapshot().id===id&&!office99.snapshot().busy,id);
  };
  await choose();
  const ranks=[];
  for(const dir of [1,-1]){
   for(let i=1;i<=4;i++){
    await p.locator(dir===1?'#knock':'#mend').click();
    const step=dir===1?i:4-i;
    const bank=id==='courier'&&dir===-1?[0,9,26,13,0][i]:0;
    const need=bank?[0,3,3,2][i]:step,hp=100-step*17-(bank||0);
    await p.waitForFunction(([need,step])=>{
     const s=office99.snapshot();return s.rank===need&&s.steps===step;
    },[need,step]);
    const state=await report();ranks.push({v:state.rank,hp:Math.round(state.hp*100),reserve:Math.round(state.reserve*100)});
    assert.equal(Math.round(state.hp*100),hp);
    assert.equal(Math.round(state.reserve*100),bank||0);
    assert.equal(await p.locator('#percent').textContent(),hp+'%');
    if(bank){
     assert.equal(await p.locator('#status').textContent(),'护盾 +'+bank+'%');
     if(i===2){
      await screen('reserve');
      await p.locator('#detail').click();await p.waitForFunction(()=>!office99.snapshot().busy);
      assert.equal(Math.round((await report()).reserve*100),26);
     }
    }
    if(need===4&&['guardian','printer','archer'].includes(id)){await p.waitForTimeout(340);await screen(id)}
   }
  }
  snaps.push({id,ranks});console.log(id,ranks.map(a=>a.v).join(','));
 }
 for(const [width,height,id] of [[390,844,'printer'],[320,568,'archer'],[844,390,'guardian'],[1024,768,'barista'],[568,320,'custodian']]){
  await p.setViewportSize({width,height});
  await p.locator('[data-art="'+id+'"]').click();await p.waitForFunction(id=>office99.snapshot().id===id&&!office99.snapshot().busy,id);
  await p.locator('#knock').click();await p.waitForTimeout(345);await screen(width);
  const overflows=await p.locator('#clinic button,#clinic a').evaluateAll(items=>items.filter(it=>{const {left,right,top,bottom}=it.getBoundingClientRect();return left<0||top<0||right>innerWidth+.1||bottom>innerHeight+.1}).map(i=>i.outerHTML.slice(0,60)));
  assert.deepEqual(overflows,[]);
  await p.locator('#renew').click();await p.waitForFunction(()=>office99.snapshot().rank===0);
 }
 const mark=[];
 for(let n=0;n<3;n++){
  await p.locator('#detail').click();await p.waitForFunction(()=>!office99.snapshot().busy);mark.push((await report()).render.tier);
 }
 assert.equal(new Set(mark).size,3);
 await p.locator('#to-garden').click();await p.waitForFunction(()=>window.office99?.app);
 assert.equal((await report()).id,'custodian');
 fs.writeFileSync(out+'/clinic.json',JSON.stringify({snaps,shots,mark,errors},null,2));
},'clinic');
