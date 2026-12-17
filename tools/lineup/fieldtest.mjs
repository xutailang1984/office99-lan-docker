// Replay level-four inputs at the original 30 Hz, render sampled intermediate poses.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {combos} from './inputs.mjs';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const dir=path.resolve(import.meta.dirname,'../../docs/lineup');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:990,height:540}});
const log=path.resolve(process.env.LINEUP_OUTPUT,process.env.LINEUP_RUN||'field');
fs.mkdirSync(log,{recursive:true});
const errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e)});
page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text())}});
const report={pid:process.pid,start:new Date(),errors,results:[]};
console.log(report.pid,report.start);
try{
 await page.goto(pathToFileURL(path.join(dir,'assets/THREE-LICENSE.txt')).href);
 await page.setContent('<style>body{margin:0}canvas{height:540px;width:990px}</style><canvas></canvas>');
 for(const f of ['heroes.js','tests.js','assets/models.js','assets/mobile.js','assets/stage.js'])await page.addScriptTag({path:path.join(dir,f)});
 await page.evaluate(()=>{window.g=new O99.Rooftop(document.querySelector('canvas'))});
 for(const [id,arr]of Object.entries(combos)){
  for(const low of [false,true]){
   const record=await page.evaluate(async({id,arr,low})=>{
    const sim=new O99.Drill(id);await g.load(id,low);g.trackAim=true;g.draw(sim,null,true);
    const states=[],stills=[],previews=[];
    if(g.info().held)throw Error('Unexpected aim at rest '+id);
    for(const [slot,n]of arr){
     if(slot<0){
      sim.start();sim.dir={x:1,z:0};
      for(let f=0;f<n;f++){sim.advance();g.draw(sim)}
      sim.dir={x:0,z:0};continue;
     }
     const aim=sim.aimInfo(slot);
     g.draw(sim,aim);
     const held=g.info().held;
     if(slot===3&&(!held||held.slot!==3))throw Error('Missing aim '+id);
     if(held&&held.slot!==slot)throw Error('Incorrect aim '+id);
     previews.push({slot,held});
     g.draw(sim);
     if(g.info().held)throw Error('Aim after cancellation '+id);
     if(!sim.request(slot))throw Error('Action refused '+id+' '+slot);
     g.draw(sim);if(g.info().held)throw Error('Aim on release '+id);
     for(let f=0;f<n;f++){
      sim.advance();
      if(f%4===0||f===n-1){
       g.draw(sim);states.push(g.info());
       if(slot===3&&[0,8,16,20,28].includes(f))stills.push([f,g.canvas.toDataURL('image/webp',.91)]);
      }
     }
    }
    // Sweep the actual floor projection at the four skill slots, including
    // off-axis thumb gestures. The input distances stay in world units.
    const edge={tested:0,valid:0,hidden:0,invalid:0,absent:0,clips:[],minMargin:1};
    for(const [width,height,zoom] of [[390,417,'auto'],[360,392,'near'],[844,240,'auto'],[568,160,'near'],[1200,700,'far']]){
     for(const charged of id==='custodian'?[false,true]:[false]){
     const entry=new O99.Drill(id);
     if(charged){
      entry.start();entry.dir={x:1,z:0};
      for(let j=0;j<41;j++)entry.advance();
      if(!entry.charged)throw Error('Uncharged alternate preview');
     }
     const view=g.canvas;
     view.style.width=width+'px';view.style.height=height+'px';g.zoom=zoom;g.resize();
     const probe=(slot,aim,direction)=>{
      g.draw(entry,aim,true);
      const {held,frame}=g.info();
      edge.tested++;
      const personal=slot===1&&['stapler','archer','mechanic','barista','guardian'].includes(id)||
         id==='custodian'&&!charged&&(slot===2||slot===3);
      if(Boolean(held)===personal)throw Error('Incorrect preview '+JSON.stringify({id,slot,direction,charged,held}));
      if(!held){edge.absent++;return}
      if(!held.valid){edge.invalid++;return}
      edge.valid++;
      const player=g.pixel(entry.p,1.47);
      const {light}=frame;
      const margin=({x,y})=>Math.min(x/width,1-x/width,y/height,1-y/height);
      const amount=Math.min(margin(light),margin(player));
      edge.minMargin=Math.min(edge.minMargin,amount);
      if(amount<.015){
       edge.hidden++;
       edge.clips.push({id,slot,direction,width,height,zoom,player,light,held});
      }
     };
     for(const slot of [1,2,3,4]){
      const auto=entry.aimInfo(slot);
      probe(slot,auto,'tap');
      for(let j=0;j<8;j++){
       const aim=entry.aimInfo(slot,{x:entry.p.x+auto.n*Math.cos(j*Math.PI/4),z:entry.p.z+auto.n*Math.sin(j*Math.PI/4)});
       probe(slot,aim,j*45);
      }
     }
     }
    }
    g.zoom='auto';g.canvas.style.width='990px';g.canvas.style.height='540px';g.resize();
    return {result:sim.snapshot(),states,stills,previews,edge};
   },{id,arr,low});
   assert.equal(errors.length,0,errors.join('\n'));assert(record.result.stats.finished);
   if(low)assert.deepEqual(record.result,report.results.at(-1).result);
   const prefix=id+(low?'-low':'');
   for(const [num,webp] of record.stills)fs.writeFileSync(path.join(log,prefix+'-'+num+'.webp'),Buffer.from(webp.split(',')[1],'base64'));
   const rows=record.states;
   assert(rows.every(r=>r.held===null));
   report.results.push({id,low,result:record.result,previews:record.previews,metrics:rows,edge:record.edge});
   if(record.edge.hidden)console.warn('off-screen',record.edge.hidden,JSON.stringify(record.edge.clips[0]));
   console.log(new Date().toISOString(),prefix,rows.length,Math.max(...rows.map(r=>r.calls)),Math.max(...rows.map(r=>r.triangles)));
  }
 }
 report.edge=Object.fromEntries(['tested','valid','hidden','invalid','absent'].map(k=>[k,report.results.reduce((s,v)=>s+v.edge[k],0)]));
 console.log(report.edge);
 assert.equal(report.edge.tested,3960);
 assert.equal(report.edge.valid+report.edge.absent+report.edge.invalid,report.edge.tested);
 assert.equal(report.edge.absent,630);
 assert.equal(report.edge.valid,3330);
 assert.equal(report.edge.hidden,0);
 report.end=new Date();console.log('MATCHED',report.results.length,report.end);
}catch(error){
 process.exitCode=1;console.error(error);await page.screenshot({path:path.join(log,'first-error.png')}).catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{fs.writeFileSync(path.join(log,'field.json'),JSON.stringify(report,null,2));await browser.close()}
