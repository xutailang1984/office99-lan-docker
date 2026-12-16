// Render real WebGL, with identical cameras across actors, side by side.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
const work=path.resolve(process.env.LINEUP_DEPS),browserRoot=path.resolve(process.env.LINEUP_BROWSER);
const {chromium}=createRequire(path.join(browserRoot,'package.json'))('playwright');
const es=createRequire(path.join(work,'package.json'))('esbuild');
const dir=path.resolve(process.env.CONTACT_ROOT||'docs/lineup');
const tag=process.env.LINEUP_RUN||'portraits';
const log=path.join(process.env.LINEUP_OUTPUT,tag);fs.mkdirSync(log,{recursive:true});
const ids=(process.env.ONLY_IDS||Object.keys(O99_ROSTER.heroes).join(',')).split(',');
const facial=ids.filter(id=>!['courier','mechanic','guardian','custodian'].includes(id));
const source=path.resolve(import.meta.dirname);
const root=path.resolve(dir,'../../tools/lineup');
const build=await es.build({stdin:{contents:`import ${JSON.stringify(path.join(root,'stage.js'))};
import {study} from './portrait.js';globalThis.study=study;`,resolveDir:source,sourcefile:'studies-entry.js',loader:'js'},
 nodePaths:[path.join(work,'node_modules')],bundle:true,target:'es2021',format:'iife',platform:'browser',write:false,minify:true});
const width=Number(process.env.STUDY_SIZE)||600;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width,height:width}});
const report={pid:process.pid,start:new Date(),version:browser.version(),width,errors:[],images:{},complete:false};
function update(step){
 report.step=step;report.time=new Date();
 console.log(report.time,step,Object.keys(report.images).length,report.errors.length);
 fs.writeFileSync(path.join(log,'report.json'),JSON.stringify(report,null,2)+'\n');
}
page.on('pageerror',e=>report.errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
await page.route(/^https?:/,r=>{report.errors.push('network');return r.abort()});
try{
 await page.goto(pathToFileURL(path.join(dir,'assets/THREE-LICENSE.txt')).href);
 await page.setContent('<style>body{margin:0}canvas{display:block;width:100vw;height:100vh}</style><canvas></canvas>');
 const control=process.env.OFFICE99_FACE_CONTROL==='1';
 for(const file of ['heroes.js','assets/models.js','assets/mobile.js']){
   const base=control&&file==='assets/models.js'?path.join(work,'control'):dir;
   await page.addScriptTag({path:path.join(base,file)});
 }
 report.control=control;
 await page.addScriptTag({content:build.outputFiles[0].text});
 await page.evaluate(()=>{window.theatre=new O99.Theatre(document.querySelector('canvas'))});
 for(const id of ids){
  const batch=await page.evaluate(async({id,face,limited,control})=>{
   const t=theatre,out=[];
   t.mode='close';
   const capture=(kind,dir,turn,look,flat=false,zoom=1)=>{
     const info=study(t,{kind,turn,look,flat,zoom});
     out.push({key:kind+'-'+dir+(t.reduced?'-low':''),info,bits:t.canvas.toDataURL('image/webp',.973).split(',')[1]});
   };
   for(const low of (control?[false]:[false,true])){
    t.reduced=low;await t.choose(id,false,false,.185);
    if(face||!limited){
      capture('face','front',0,.038);
      capture('portrait','angle',.5,.069);
      if(!low)capture('portrait','front',0,.044);
      capture('face','angle',.62,.104);
      if(!low)capture('face','side',Math.PI*.5,.01);
    }
    if(!low&&face){
     capture('bones','front',0,.025);
     capture('bones','angle',.751,.111);
     capture('bones','side',Math.PI*.5,.014);
     capture('clay','angle',.655,.085);
    }
    if(!limited){
     capture('shape','front',0,.073,true);capture('full','angle',.52,.178);
     if(!low){
        capture('shape','angle',.56,.158);
        capture('full','front',0,.086);
        capture('ink','front',0,.073,true);
        capture('full','back',2.7,.17);
        capture('full','side',1.56,.076);
     }
    }
   }
   return out;
  },{id,control,face:facial.includes(id),limited:process.argv.includes('--faces')});
  for(const {key,info,bits}of batch){
   const filename=id+'-'+key+'.webp',body=Buffer.from(bits,'base64');
   assert(info.triangles>0&&body.length>900,filename);
   fs.writeFileSync(path.join(log,filename),body);
   report.images[filename]={...info,bytes:body.length};
  }
  assert.deepEqual(report.errors,[]);
  update(id);
 }
 report.complete=true;update('DONE');
}catch(e){
 console.error(e);report.errors.push(String(e));update('FAILED');process.exitCode=1;
 await page.screenshot({path:path.join(log,'first-error.png')}).catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
