import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
export const base=path.resolve(process.env.CAMPUS_DIR||'.runtime/campus-20261214'),work=base+'/work',out=base+'/evidence';
export const playable=process.env.CAMPUS_DIR?base+'/deliverables/Office99-campus.html':path.resolve('docs/campus/index.html');
export const getCore=createRequire(work+'/core/package.json');
const {chromium}=createRequire(work+'/browser/package.json')('playwright');
export async function local(f,tag,{hasTouch=false}={}){
 const chrome=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:process.env.CAMPUS_SOFTWARE==='1'?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
 const ctx=await chrome.newContext({hasTouch,isMobile:hasTouch,viewport:{width:1440,height:1000},locale:'zh-CN',deviceScaleFactor:1,offline:true});
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',err=>errors.push((err.stack||String(err)).slice(0,1800)));
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
 p.setDefaultTimeout(20000);
 console.log(process.pid,chrome.version(),tag,new Date().toISOString());
 await p.goto(pathToFileURL(path.resolve('docs/lineup/assets/THREE-LICENSE.txt')).href);
 try{
  await f(p,ctx,errors);
  if(errors.length)throw new Error(errors.join(' / '));
 }catch(e){
  const leaf=base+'/logs/'+tag+'-error-'+process.pid;
  console.error(String(e).slice(0,2000),errors);
  fs.writeFileSync(leaf+'.json',JSON.stringify({errors,err:e.stack,time:new Date(),url:p.url()},null,2));
  await p.screenshot({path:leaf+'.png',timeout:5000}).catch(()=>{});
  if(process.env.ART_PRESERVE==='1'){ console.log('Inspecting',process.pid,leaf);await new Promise(resolve=>process.once('SIGUSR2',resolve)) }
  throw e;
 }finally{await chrome.close();console.log('Closed',new Date().toISOString())}
}
export const uri=path=>pathToFileURL(path).href;
