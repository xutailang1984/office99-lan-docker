// Match the in-game camera and pixel budget. Crop at 1:1 on both sides.
// Position and facing are fixed for this layout test. No battle is simulated.
import path from 'node:path';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const dir=path.resolve(process.env.LINEUP_OUTPUT,process.env.LINEUP_RUN||'court');
const dest=path.resolve(process.env.LINEUP_DELIVERY);
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN});
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
const report={pid:process.pid,begin:new Date(),version:browser.version(),errors:[],measures:[]};
function note(step){
 report.time=new Date();report.step=step;
 fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(report,null,2)+'\n');
 console.log(report.time,step,report.measures.length);
}
page.on('pageerror',e=>report.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
await page.route(/^https?:/,r=>{report.errors.push('network');return r.abort()});
try{
 note('open');
 await page.goto(pathToFileURL(path.join(dest,'Office99-compare.html')).href);
 await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().ready);
 await page.evaluate(()=>{
   const canvas=document.createElement('canvas');
   canvas.style.cssText='position:fixed;left:0;top:0;z-index:1000';document.body.append(canvas);
   const field=new O99.Rooftop(canvas);
   const dest=document.createElement('canvas');
   dest.width=1640;dest.height=1278;
   const ctx=dest.getContext('2d',{alpha:false});
   const cream='#fffbf3',lead='#b7c9e0',mint='#92f5ce',gold='#ffcc64';
   const block=(x,y,w,h,color,r=9)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
   const text=(str,x,y,pt,color=cream,weight=690,align='left')=>{
     ctx.fillStyle=color;ctx.textBaseline='middle';ctx.textAlign=align;ctx.font=`${weight} ${pt}px "PingFang SC",system-ui`;ctx.fillText(str,x,y);
   };
   block(0,0,1640,1278,'#0f1c32',0);
   for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]])block(46+i*18,48+j*18,15,15,i*j?mint:gold,2);
   text('OFFICE',96,65,32,cream,870);text('99',222,65,32,gold,860);
   text('训练场俯视',320,64,45);
   text('同一朝向与站姿     /     保留装备     /     原图像素裁切',1590,66,25,lead,620,'right');
   const order=[4,0,1,2,3],dye=['#cfadff','#ffd480','#84e9cc','#ffa3c6','#81bcff'];
   const {rosters}=O99_COMPARE;
   const widths=[1920,390],heights=[839,417];
   window.fillColumn=async i=>{
     const role=order[i],x=42+314*i,results=[];
     block(x,124,300,63,'#233856');
     block(x+18,144,8,23,dye[role],2);
     text(rosters[role*2].lane,x+41,156,29);
     for(const row of [0,1]){
       const hero=rosters[role*2+row],y=206+row*484;
       for(const j of [0,1]){
         const w=widths[j],h=heights[j];
         canvas.style.width=w+'px';canvas.style.height=h+'px';
         const s=new O99.Drill(hero.id);
         s.p.x=0;s.p.z=0;s.p.d={x:.6,z:.8};s.everyone=[s.p];s.walls=[];
         await field.load(hero.id,!!j);
         for(const c of field.crew)if(c)c.root.visible=false;
         field.draw(s,null,true);
         const p=field.pixel(s.p,1.26);
         const size=j?122:300,px=Math.round(p.x-size/2),py=Math.round(p.y-size/2);
         const dx=x+(300-size)*.5,dy=j?y+300:y;
         if(j)block(x,dy,300,size,'#152b42',0);
         ctx.save();ctx.beginPath();ctx.roundRect(dx,dy,size,size,j?0:[12,12,0,0]);ctx.clip();
         ctx.drawImage(canvas,px,py,size,size,dx,dy,size,size);ctx.restore();
         const measure={id:hero.id,w,h,mode:field.info().mode,center:[p.x,p.y],crop:[px,py,size],rendered:[canvas.width,canvas.height],span:field.span,pose:field.model.angle};
         // Read projected mesh vertices from the same assembled actor the renderer drew.
         const box={left:Infinity,top:Infinity,right:-Infinity,bottom:-Infinity};
         const a=field.model.root.position.clone();
         field.model.root.traverseVisible(m=>{
           if(!m.isMesh)return;
           const attr=m.geometry.attributes.position;
           for(let k=0;k<attr.count;k++){
             a.fromBufferAttribute(attr,k).applyMatrix4(m.matrixWorld);
             const pt=field.pixel(a,a.y);
             box.left=Math.min(box.left,pt.x-px);box.right=Math.max(box.right,pt.x-px);
             box.top=Math.min(box.top,pt.y-py);box.bottom=Math.max(box.bottom,pt.y-py);
           }
         });
         measure.bounds=Object.fromEntries(Object.entries(box).map(([k,v])=>[k,+v.toFixed(2)]));
         measure.margin=Math.min(box.left,box.top,size-box.right,size-box.bottom);
         results.push(measure);
       }
       text(hero.name,x+150,y+449,29,cream,740,'center');
     }
     return results;
   };
   text('上排大图    精细档   1920 × 839',43,1220,25,lead);
   text('下排小图    省电档   390 × 417',560,1220,25,lead);
   text('同一台电脑   /   训练场镜头',1596,1220,25,mint,630,'right');
   window.exportSheet=()=>dest.toDataURL('image/png').split(',')[1];
 });
 for(let i=0;i<5;i++){
   const data=await page.evaluate(n=>fillColumn(n),i);
   report.measures.push(...data);note('lane '+(i+1));
 }
 const file=Buffer.from(await page.evaluate(()=>exportSheet()),'base64');
 fs.writeFileSync(path.join(dir,'court.png'),file);
 assert.deepEqual(report.errors,[]);assert.equal(report.measures.length,20);
 for(const m of report.measures){
   assert.deepEqual(m.rendered,[m.w,m.h]);
   if(m.margin<0)console.log('insufficient crop',m.id,m.mode,m.bounds);
 }
 report.minimum=Math.min(...report.measures.map(x=>x.margin));
 assert(report.minimum>0,'clipped actor in camera study');
 fs.writeFileSync(path.join(dest,'Office99-court.png'),file);
 note('done');
}catch(e){
 report.errors.push(e.message);note('failure');console.error(e);process.exitCode=1;
 await page.screenshot({path:path.join(dir,'first-error.png')}).catch(()=>{});
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
