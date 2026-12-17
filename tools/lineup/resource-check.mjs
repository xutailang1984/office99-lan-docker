// Read back the actual framebuffer, independently project every vertex and
// verify empty, partial and full resources for each character that uses them.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const folder=path.resolve('docs/lineup'),log=path.resolve(process.env.LINEUP_OUTPUT,process.env.LINEUP_RUN||'charges');
fs.mkdirSync(log,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN});
const page=await browser.newPage({viewport:{width:1200,height:800}});
const report={pid:process.pid,begin:new Date(),errors:[],tests:[],screens:[]};
function note(step){
 report.step=step;report.now=new Date();console.log(report.now,step,report.tests.length);
 fs.writeFileSync(path.join(log,'report.json'),JSON.stringify(report,null,2)+'\n');
}
page.on('pageerror',e=>report.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
try{
 await page.goto(pathToFileURL(path.join(folder,'assets/THREE-LICENSE.txt')).href);
 await page.setContent('<style>body{margin:0}canvas{height:645px;width:1080px}</style><canvas></canvas>');
 for(const f of ['heroes.js','tests.js','assets/models.js','assets/mobile.js','assets/stage.js'])await page.addScriptTag({path:path.join(folder,f)});
 await page.evaluate(()=>{window.view=new O99.Rooftop(document.querySelector('canvas'))});
 const caps={stapler:5,archer:3,mechanic:6,courier:3,lecturer:10};
 for(const id of Object.keys(caps))for(const low of [false,true]){
  const sample=await page.evaluate(async({id,low,cap})=>{
    const g=view,canvas=g.canvas,rows=[],shots=[];
    await g.load(id,low);
    const s=new O99.Drill(id);
    s.p.x=s.p.z=0;
    const pixel=document.createElement('canvas');pixel.width=pixel.height=1;
    const cx=pixel.getContext('2d',{willReadFrequently:true});
    for(const [width,height,zoom] of [[1080,614,'auto'],[390,417,'auto'],[844,240,'auto'],[568,160,'near'],[680,420,'far']]){
     canvas.style.width=width+'px';canvas.style.height=height+'px';g.zoom=zoom;g.resize();
     for(let d=0;d<8;d++){
      s.p.d={x:Math.sin(d*Math.PI/4),z:Math.cos(d*Math.PI/4)};
      for(let count=0;count<=cap;count++){
        s.gauge=count;
        g.model.angle=undefined;
        g.draw(s,null,true);
        const v=g.info(),r=v.resource;
        if(d===1&&((width===390&&low)||(width===1080&&!low)))shots.push({name:id+'-'+width+'-'+count,data:canvas.toDataURL('image/png').split(',')[1]});
        const row={id,low,width,height,zoom,d,count,shown:r?.count||0,calls:v.calls};
        if(r){
         const point=g.model.root.position.clone();
         let top=Infinity;
         g.model.root.traverseVisible(m=>{
           if(!m.isMesh)return;
           const attr=m.geometry.attributes.position;
           for(let k=0;k<attr.count;k++){
            point.fromBufferAttribute(attr,k).applyMatrix4(m.matrixWorld);
            top=Math.min(top,g.pixel(point,point.y).y);
           }
         });
         row.gap=+(top-r.y-1.5*r.r).toFixed(2);
         row.rgb=Array.from({length:count},(_,i)=>{
           const x=(r.x+(i-(count-1)*.5)*r.step)*canvas.width/width;
           const y=r.y*canvas.height/height;
           cx.drawImage(canvas,Math.floor(x),Math.floor(y),1,1,0,0,1,1);
           return [...cx.getImageData(0,0,1,1).data].slice(0,3);
         });
        }
        rows.push(row);
      }
     }
    }
    return {rows,shots};
  },{id,low,cap:caps[id]});
  report.tests.push(...sample.rows);
  for(const img of sample.shots){
   fs.writeFileSync(path.join(log,img.name+'.png'),Buffer.from(img.data,'base64'));report.screens.push(img.name);
  }
  note(id+' '+(low?'light':'studio'));
 }
 const invalid=report.bad=report.tests.filter(r=>r.shown!==r.count||r.shown&&(r.gap<2||r.rgb.some(([red,green,blue])=>red<211||green<158||blue>182)));
 report.minimumGap=Math.min(...report.tests.filter(r=>r.shown).map(r=>r.gap));
 assert.deepEqual(report.errors,[]);assert.equal(report.tests.length,2560);
 assert.equal(invalid.length,0,JSON.stringify(invalid.slice(0,3)));note('done');
}catch(e){
 report.errors.push(e.message);note('failure');console.error(e);
 await page.screenshot({path:path.join(log,'failure.jpg')}).catch(()=>{});process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
