/** Check local playback and navigation with no web server or user data. */
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {once} from 'node:events';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const home=path.resolve(process.env.WATCH_ROOT),ev=path.join(home,'evidence'),folder=path.join(home,'deliverables');
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR,'package.json'))('playwright');
const browser=await chromium.launch({executablePath:process.env.OFFICE99_SMOKE_CHROMIUM,headless:true});
const results=[];
try{
for(const [width,height]of [[1440,900],[390,844],[320,675],[844,390]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<900});
 const check={width,height,errors:[]};results.push(check);
 page.setDefaultTimeout(9000);
 page.on('pageerror',e=>check.errors.push(e.message));
 page.on('requestfailed',r=>{if(!r.failure()?.errorText.includes('ABORTED'))check.errors.push(r.url()+r.failure()?.errorText)});
 page.on('request',r=>{if(!r.url().startsWith('file:'))check.errors.push(r.url())});
 const snap=n=>page.screenshot({path:path.join(ev,'gallery-'+width+'-'+n+'.png')});
 const at=(id,i)=>page.locator('#'+id+' button').nth(i);
 try{
 await page.goto(pathToFileURL(path.join(folder,'index.html')).href);
 await snap('entry');
 const content=await page.evaluate(async()=>{
  await Promise.all([...document.images].filter(t=>t.hasAttribute('src')).map(async img=>{img.loading='eager';await img.decode()}));
  return {overflow:document.documentElement.scrollWidth-innerWidth,images:document.images.length,
   urls:[...document.links].map(a=>a.href).filter(u=>!u.includes('#')),h1:document.querySelector('h1').textContent}
 });
 check.summary=content;
 assert(content.overflow<=0&&content.h1==='办公守夜');
 for(const href of content.urls){const p=fileURLToPath(href);assert(path.dirname(p).startsWith(folder)&&(await fs.stat(p)).size>0)}
 assert.equal(await page.locator('.card').count(),9);
 if(width===1440||width===390){
    const chapters=await page.locator('#chapters button').count();
    await at('chapters',chapters-1).click();
    await page.waitForFunction(()=>{const m=document.querySelector('video');return m.currentTime>75&&!m.paused&&m.readyState>=2});
    await page.locator('video').evaluate(m=>m.pause());
    await page.locator('#movie').evaluate(m=>m.scrollIntoView());
    await snap('night');
    await at('tabs',1).click();
    await page.waitForFunction(()=>{const m=document.querySelector('video');return m.currentTime>0&&Math.abs(m.duration-57.6)<.1});
    await at('chapters',4).click();
    await page.waitForFunction(()=>document.querySelector('video').currentTime>=38);
    await page.locator('video').evaluate(m=>m.pause());
    for(let i=2;i>=0;i--)await at('views',i).click();
    await page.locator('#contrast').evaluate(m=>m.scrollIntoView());await snap('contrast');
    await page.locator('.compare').click();
    await page.locator('dialog[open]').waitFor();await page.keyboard.press('Escape');
    await page.locator('.card').nth(6).click();await page.locator('#close').click();
    for(const [id,n]of [['songs',4],['foley',8]]){
     for(let i=0;i<n;i++){
       await at(id,i).click();
       await page.waitForFunction(id=>{
          const a=document.getElementById(id==='songs'?'music':'sound');
          return !a.error&&a.duration>.02&&a.currentTime>0&&document.querySelector('video').paused;
       },id);
     }
    }
    await page.locator('#mix').evaluate(m=>m.scrollIntoView());await snap('mix');
    check.played={cuts:2,sounds:8,songs:4,chapters};
 }
 assert.deepEqual(check.errors,[]);
 check.passed=true;
 console.log(width,content.overflow,content.images,check.played||'layout');
 }catch(e){
   await snap('failure');console.error('Review preserved',e.message,check,process.pid);
   await fs.writeFile(path.join(ev,'review-error.json'),JSON.stringify(results,null,2));
   if(process.env.ART_PRESERVE==='1')await once(process,'SIGUSR2');
   throw e;
 }
 await page.close();
}
await fs.writeFile(path.join(ev,'gallery.json'),JSON.stringify(results,null,2)+'\n');
}finally{await browser.close()}
