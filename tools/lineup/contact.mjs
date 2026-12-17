// Capture matching, lossless-in-time poses from two build roots without montage animation.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {combos} from './inputs.mjs';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const folder=path.resolve(process.env.CONTACT_ROOT||'docs/lineup');
const out=path.resolve(process.env.LINEUP_OUTPUT,process.env.LINEUP_RUN||'contact');
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1280,height:720}});
const report={pid:process.pid,started:new Date(),errors:[],images:{},complete:false};
const update=(label)=>{report.current=label;report.updated=new Date();fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));console.log(report.updated,process.pid,label,Object.keys(report.images).length)};
page.on('pageerror',e=>report.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
const ids=(process.env.ONLY_IDS||Object.keys(combos).join(',')).split(',');
try{
 await page.goto(pathToFileURL(path.join(folder,'assets/THREE-LICENSE.txt')).href);
 await page.setContent('<style>body{margin:0}canvas{display:block;position:absolute;left:0;top:0;height:720px;width:1280px}</style><canvas></canvas>');
 for(const f of ['heroes.js','tests.js','assets/models.js','assets/mobile.js','assets/stage.js'])await page.addScriptTag({path:path.join(folder,f)});
 await page.evaluate(()=>{
   const screen=document.querySelector('canvas');
   window.s=new O99.Theatre(screen);
   window.grab=(id,key)=>{
    const close=key.startsWith('model');
    const img=document.createElement('canvas');
    img.width=close?728:1280;img.height=720;
    img.getContext('2d').drawImage(screen,(img.width-1280)*.5,0);
    return {id,key,image:img.toDataURL('image/webp',.966).split(',')[1]};
   }
 });
 const save=arr=>{
  for(const {id,key,image} of arr){
   const leaf=`${id}-${key}.webp`;
   const body=Buffer.from(image,'base64');
   assert(body.length>4200,leaf);fs.writeFileSync(path.join(out,leaf),body);
   report.images[leaf]=body.length;
  }
  assert.deepEqual(report.errors,[]);
 };
 const times={printer:4.306,lecturer:4.131,stapler:3.51,archer:3.456,courier:3.491,mechanic:3.77,barista:4.346,broadcaster:2.472,guardian:4.034,custodian:4.178};
 for(const id of ids){
   const batch=await page.evaluate(async({id,time,lite})=>{
    const list=[];
    for(const low of [false,true]){
      s.mode='close';s.reduced=low;
      await s.choose(id,false,false,.185);
      for(const [a,spin] of Object.entries({front:-.967,angle:-.399,side:.58,back:2.61})){
        if(lite&&a!=='angle')continue;
        s.spin=spin;s.render();list.push(grab(id,'model-'+a+(low?'-low':'')));
      }
    }
    if(!lite){
     s.reduced=false;s.mode='play';
     await s.choose(id,false,false,time);
     for(const [key,t]of Object.entries({hit:time,cast:O99.cuts[id][0][2]+.32,prep:O99.cuts[id][0][3]+.29})){
      s.seek(t);list.push(grab(id,key));
     }
     await s.choose(id,true,false,O99.cuts[id][3]);
     s.render();list.push(grab(id,'counter'));
    }
    return list;
   },{id,time:times[id],lite:!!process.env.BUST});
   save(batch);update('stage '+id);
 }
 if(!process.env.BUST){
  await page.evaluate(()=>{
   s.canvas.style.display='none';
   const c=document.createElement('canvas');document.body.append(c);
   window.g=new O99.Rooftop(c);
  });
  for(const id of ids){
   const batch=await page.evaluate(async({id,sequence})=>{
    const sim=new O99.Drill(id);
    await g.load(id,false);g.draw(sim,null,true);
    const images=[];
    const take=key=>images.push({id,key,image:g.canvas.toDataURL('image/webp',.965).split(',')[1]});
    for(const [button,wait]of sequence){
     if(button<0){
      sim.start();sim.dir={x:1,z:0};
      for(let i=0;i<wait;i++)sim.advance();
      sim.dir={x:0,z:0};continue;
     }
     if(button===3){
      g.draw(sim,null);take('rest');
      g.draw(sim,sim.aimInfo(3));take('aim');
      g.draw(sim,null);take('cancel');
     }
     if(!sim.request(button))throw Error('Refused '+id);
     for(let i=0;i<wait;i++){
       sim.advance();if(button===3&&[0,7,15,23,31].includes(i)){
        g.draw(sim,null);take('live-'+i);
       }
     }
    }
    if(!sim.snapshot().stats.finished)throw Error('Incomplete '+id);
    return images;
   },{id,sequence:combos[id]});
   save(batch);update('field '+id);
  }
 }
 report.complete=true;update('DONE');
}catch(e){
 report.errors.push(String(e));console.error(e);process.exitCode=1;update('FAILED');
 await page.screenshot({path:path.join(out,'first-error.png')}).catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
