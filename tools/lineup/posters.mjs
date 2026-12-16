// Re-render offline fallbacks and current roster portraits from the model set.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const dir=path.resolve(import.meta.dirname,'../../docs/lineup');
const ids=Object.keys(globalThis.O99_ROSTER.heroes);
const logs=path.resolve(process.env.LINEUP_OUTPUT);
fs.mkdirSync(logs,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:960,height:540}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
try{
 const posters={},photos={};
 await page.goto(pathToFileURL(path.join(dir,'assets/THREE-LICENSE.txt')).href);
 await page.setContent('<style>body{margin:0}canvas{height:540px;width:960px}</style><canvas></canvas>');
 for(const f of ['heroes.js','assets/models.js','assets/mobile.js','assets/stage.js'])await page.addScriptTag({path:path.join(dir,f)});
 await page.evaluate(()=>{window.shot=new O99.Theatre(document.querySelector('canvas'))});
 for(const [i,id] of ids.entries()){
  photos[id]=await page.evaluate(async id=>{
   shot.mode='close';
   await shot.choose(id,false,false,.18);
   const turn=({printer:-.36,barista:.42,archer:-.34,guardian:.43,custodian:-.41,broadcaster:.33,courier:.37,mechanic:-.32})[id]??.37;
   O99.study(shot,{kind:'portrait',turn,look:.071,zoom:1.17});
   const crop=document.createElement('canvas');crop.width=crop.height=240;
   const ctx=crop.getContext('2d');ctx.imageSmoothingQuality='high';
   const w=shot.canvas.width,v=shot.canvas.height;
   ctx.drawImage(shot.canvas,(w-v)*.5,0,v,v,0,0,240,240);
   shot.mode='play';shot.spin=undefined;
   return crop.toDataURL('image/webp',.92);
  },id);
  assert(photos[id].length>2500);
  posters[id]=await page.evaluate(async id=>{
   const out=[];
   for(const bad of [false,true]){
    await shot.choose(id,bad,false,O99.cuts[id][bad?3:2]);
    shot.render();
    out.push(shot.canvas.toDataURL('image/webp',.89));
   }
   return out;
  },id);
  assert.equal(errors.length,0,errors.join('\n'));
  assert(posters[id][0]!==posters[id][1]&&posters[id].every(s=>s.length>3000));
  console.log(new Date().toISOString(),i+1,'/ 10',id,posters[id].map(x=>x.length).join(','));
 }
 fs.writeFileSync(path.join(dir,'assets/stills.js'),'/* Office99 preview frames and avatars */\nglobalThis.O99_PHOTOS='+JSON.stringify(photos)+';\nglobalThis.O99_STILLS='+JSON.stringify(posters)+';\n');
}catch(e){
 console.error(e,errors);await page.screenshot({path:path.join(logs,'posters-error.png')}).catch(()=>{});process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
