/** Public-entry smoke. No accounts, writes to servers or simulated gameplay hooks. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const url=new URL(process.argv[2]);
assert(url.protocol==='http:'&&/^(127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(url.hostname));
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser','package.json'))('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/garden-lobby');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
const errors=[],results=[];
let p,step='entry';
try {
 for(const [width,height]of [[1440,900],[1280,720],[320,640],[390,844],[844,390]]){
  const touch=width<900;
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,locale:'zh-CN'});
  p=await ctx.newPage();
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('response',r=>{
    const name=new URL(r.url()).pathname;
    if(r.status()===401&&name==='/api/platform/me')return; // anonymous entry
    if(r.status()>=400)errors.push([r.status(),name]);
  });
  const shot=async label=>p.screenshot({path:path.join(out,width+'-'+label+'.png'),fullPage:true});
  const click=sel=>p.locator(sel)[touch?'tap':'click']();
  step='login '+width;
  await p.goto(url.origin+'/');
  await p.waitForFunction(()=>document.querySelector('#pve-version')?.textContent.includes('0.24.0'));
  await shot('login');
  const layout=await p.evaluate(()=>{
    const keys=['#auth-submit','#auth-toggle','#auth-view .garden-gate a:first-of-type','#auth-view .garden-gate a:last-child','#night-profile','.studio-link'];
    return {width:document.documentElement.scrollWidth,inner:innerWidth,boxes:keys.map(k=>{
      const {left,right,top,bottom,width,height}=document.querySelector(k).getBoundingClientRect();
      return {k,left,right,top,bottom,width,height};
    })};
  });
  assert(layout.width<=width+1&&layout.inner===width,JSON.stringify(layout));
  for(const b of layout.boxes){
    assert(b.width>0&&b.height>0&&b.left>=-1&&b.right<=width+1,JSON.stringify(b));
    for(const c of layout.boxes)assert(b===c||b.bottom<=c.top||b.top>=c.bottom||b.left>=c.right||b.right<=c.left,JSON.stringify([b,c]));
  }
  const record={width,height,touch,layout};
  results.push(record);
  for(const kind of width===1440||width===844?['practice','match']:[]){
    step=kind+' '+width;
    const match=kind==='match';
    await click('#auth-view .garden-gate a:'+(match?'last-child':'first-of-type'));
    await p.waitForFunction(()=>window.office99&&!office99.app.busy);
    if(match){
      await p.waitForSelector('[data-enter="printer"]');
      assert.equal(await p.locator('[data-enter]').count(),10);
      await shot('roster');
      await click('[data-enter="printer"]');
    }
    await p.waitForFunction(m=>!!office99.sim.match===m&&!office99.app.busy&&office99.sim.t>8&&!office99.app.menu,match);
    await shot(kind);
    const start=await p.evaluate(()=>({x:office99.sim.p.x,z:office99.sim.p.z,t:office99.sim.t}));
    const cdp=touch?await ctx.newCDPSession(p):null;
    if(touch){
      const box=await p.locator('#stick').boundingBox();
      const finger={x:box.x+box.width/2,y:box.y+box.height/2,id:1};
      await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]});
      await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...finger,y:finger.y-30}]});
    }else await p.keyboard.down('w');
    await p.waitForFunction(a=>Math.hypot(office99.sim.p.x-a.x,office99.sim.p.z-a.z)>.18,start,{timeout:5000});
    if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    else await p.keyboard.up('w');
    const state=await p.evaluate(()=>{
      const {sim:s,app,view}=office99;
      return {x:s.p.x,z:s.p.z,t:s.t,id:s.id,bots:s.positionBots?.size,errors:app.errors,gl:view.renderer.getContext().getError()};
    });
    if(match)assert.equal(state.bots,9);
    assert.equal(state.gl,0);assert.deepEqual(state.errors,[]);
    record[kind]={start,state};
    await click('#settings');
    if(match)p.once('dialog',async d=>{await d.accept()});
    await click('#garden-back');
    await p.waitForSelector('#auth-submit');
    assert.equal(new URL(p.url()).pathname,'/');
  }
  console.log(new Date().toISOString(),step,'ok');
  await ctx.close();
 }
 assert.deepEqual(errors,[]);
 await writeFile(path.join(out,'garden.json'),JSON.stringify({results,errors,passed:true},null,2));
} catch(e){
 console.error(step,e,errors,process.pid);
 await p?.screenshot({path:path.join(out,'failure.png'),fullPage:true}).catch(()=>{});
 await writeFile(path.join(out,'failure.json'),JSON.stringify({step,errors,error:e.stack,results},null,2));
 if(process.env.ART_PRESERVE==='1')await new Promise(r=>process.once('SIGUSR2',r));
 throw e;
} finally {await browser.close()}
