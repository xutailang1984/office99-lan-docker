/** Offline smoke check for the comparison and all underlying local media. */
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const repo=path.resolve(import.meta.dirname,'../..');
const pkg=path.join(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser'),'package.json');
const {chromium}=createRequire(pkg)('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/nightshift-check/review');
const metrics=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
await mkdir(out,{recursive:true});await mkdir(metrics,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined});
const context=await browser.newContext({offline:true,reducedMotion:'reduce',viewport:{width:1440,height:900}});
const page=await context.newPage(),errors=[],requests=new Set();
page.setDefaultTimeout(15000);
page.on('pageerror',e=>errors.push(e.message.slice(0,160)));
page.on('request',r=>{if(r.url().startsWith('http'))requests.add(r.url())});
page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,170))});
const shot=name=>page.screenshot({path:path.join(out,name+'.png')});
const onSection=id=>page.evaluate(id=>document.getElementById(id).scrollIntoView({block:'start',behavior:'instant'}),id);
const decode=sel=>page.evaluate(async s=>{await Promise.all([...document.querySelectorAll(s)].map(i=>i.decode()));},sel);
const report={video:0,shots:0,grain:0,live:0,tables:0,screen:[]};
const checkLayout=async()=>{
  const state=await page.evaluate(()=>{
    const clip=['.logo','.try','nav','#adaptive','.grades','#load-image','#load-facts','#grain-grade','.phone-invite','.model','.model-row','.model-info','#grain-shot','#grain-angles','#mode','#stage-main','#viewer','#shots','#live-options','.line','.bar','.shelf','.chapters','.feature','.cost','.live','.budget','.launch','.raw','.description'];
    const bad=clip.filter(s=>[...document.querySelectorAll(s)].some(el=>{const r=el.getBoundingClientRect();return r.left<-.1||r.right>innerWidth+.1}));
    return [innerWidth,innerHeight,document.documentElement.scrollWidth,bad];
  });
  assert.equal(state[2],state[0]);assert.deepEqual(state[3],[]);return state.slice(0,2);
};
try{
  await page.goto(pathToFileURL(path.join(repo,'docs/nightshift/index.html')).href);
  await page.waitForFunction(()=>document.querySelectorAll('#shelf button').length===6);
  await page.waitForFunction(()=>document.getElementById('movie').readyState>=1);
  await decode('#shots img,.viewer img');
  await shot('welcome');
  await page.click('#play');
  await page.waitForFunction(()=>document.getElementById('movie').currentTime>.1);
  await page.evaluate(()=>document.getElementById('movie').pause());
  for (let b of await page.locator('[data-sec]').all()){
    const seconds=Number(await b.getAttribute('data-sec'));await b.click();
    await page.waitForFunction(n=>{const v=document.getElementById('movie');return !v.seeking&&!v.paused&&v.readyState>=2&&v.currentTime>=n&&v.currentTime<n+2},seconds);
    await page.evaluate(()=>document.getElementById('movie').pause());
    report.video++;
  }
  assert.equal(report.video,7);
  console.log('VIDEO',report.video);
  await onSection('grain');
  await decode('#grain-shot');await shot('grain');
  await page.click('#grain-zoom');await decode('#expanded');
  assert(await page.locator('#lightbox').isVisible());await page.keyboard.press('Escape');
  report.grain=await page.evaluate(async()=>{
    const images=new Set(),image=document.getElementById('grain-shot');
    async function add(){
      await image.decode();
      if(image.naturalWidth!==1600||image.naturalHeight!==900)throw Error(image.alt);
      images.add(image.src);
    }
    const angles=[...document.querySelectorAll('#grain-angles button')];
    for(const grade of document.querySelectorAll('#grain-grade button')){
      grade.click();
      for(const role of document.querySelectorAll('#grain-roles button')){
        role.click();
        for(const a of angles){a.click();await add()}
        if(grade.getAttribute('aria-pressed')!=='true')throw Error('Changed profile on pose switch');
      }
    }
    for(const b of document.querySelectorAll('#grain-scale button')){
      b.click();angles[0].click();await add();angles[1].click();await add();
    }
    document.querySelector('#grain-roles button').click();
    document.querySelector('#grain-grade button').click();
    angles[0].click();await add();
    return images.size;
  });
  assert.equal(report.grain,106);console.log('GRAIN',report.grain);
  await onSection('adaptive');
  for(const tier of await page.locator('#load-grade button').all()){
    await tier.click();await decode('#load-image');
    assert(!/NaN|undefined/.test(await page.locator('#load-facts').textContent()));
    await page.click('#load-zoom');await decode('#expanded');await page.keyboard.press('Escape');
  }
  await page.click('#load-grade button:first-child');await decode('#load-image');
  await onSection('adaptive');await shot('adaptive');
  await page.click('#isolate summary');
  for(const test of await page.locator('#isolate-options button').all()){
    await test.click();
    assert.match(await page.locator('#isolate-facts').textContent(),/三角形/);
  }
  await page.click('#isolate summary');
  await onSection('compare');
  await shot('compare');
  const slider=page.locator('#divide'),r=await slider.boundingBox();
  await page.mouse.move(r.x+r.width*.37,r.y+r.height/2);
  await page.mouse.down();await page.mouse.move(r.x+r.width*.72,r.y+r.height/2,{steps:10});await page.mouse.up();
  assert(Math.abs(Number(await slider.inputValue())-72)<.5);
  for(let [id,value] of [['before',100],['after',0],['split',50]]){
    await page.click('#'+id);assert.equal(Number(await slider.inputValue()),value);
  }
  await page.click('#zoom');await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#scene').textContent(),'夜班营地');
  await decode('.viewer img');await shot('expanded');await page.keyboard.press('Escape');
  assert(!await page.locator('.enlarged').count());
  const records=await page.evaluate(async()=>{
    const seen=new Set(),images=new Set();
    for(const cat of document.querySelectorAll('#shelf button')){
      cat.click();
      const rows=Array.from(document.querySelectorAll('#shots button'));
      await Promise.all(rows.map(row=>row.querySelector('img').decode()));
      for(const el of rows){
        el.click();
        const mode=document.getElementById('mode');
        for(const option of mode.options){
          mode.value=option.value;mode.dispatchEvent(new Event('change'));
          for(const id of ['left','right']){
            const im=document.getElementById(id+'-shot');await im.decode();
            if(im.naturalWidth!==1600||im.naturalHeight!==900||im.src!==document.getElementById('open-'+id).href)throw Error(im.alt);
            images.add(im.src);seen.add(im.src.split('/').at(-1));
          }
        }
      }
    }
    return [seen.size,images.size];
  });
  assert.deepEqual(records,[49,294]);report.shots=records[1];
  console.log('SHOTS',report.shots);
  await page.click('#next');assert.equal(await page.locator('#scene').textContent(),'投影讲师');
  await page.selectOption('#mode','0-1');
  await onSection('actual');
  await decode('.live img');await shot('live');
  for(const item of await page.locator('#live-options button').all()){
    await item.click();await decode('.live img');
    for(const id of [0,1]){
      await page.click('[data-full="'+id+'"]');
      await decode('#expanded');
      assert(await page.locator('#lightbox').isVisible());
      await page.keyboard.press('Escape');assert(!await page.locator('#lightbox').isVisible());
      report.live++;
    }
  }
  await onSection('performance');
  await decode('.cost img');await shot('cost');
  for (const test of await page.locator('#test-options button').all()){
    await test.click();assert.equal(await page.locator('tbody tr').count(),[4,5,5,2][report.tables]);report.tables++;
    assert(!/undefined|NaN/.test(await page.locator('tbody').textContent()));
  }
  assert.deepEqual([report.live,report.tables],[52,4]);
  await page.click('#test-options button:first-child');await page.click('#live-options button:first-child');
  await page.click('#shelf button:first-child');
  for(const [width,height] of [[1440,900],[1280,720],[1024,768],[820,1050],[390,844],[360,780],[320,670],[844,390]]){
    await page.setViewportSize({width,height});await page.evaluate(()=>window.scrollTo(0,0));await decode('#shots img,.viewer img');
    report.screen.push(await checkLayout());
    if([1280,390,320].includes(width))await shot('start-'+width);
    await onSection('compare');
    await checkLayout();
    if([1440,1280,1024,390,320].includes(width))await shot('compare-'+width);
    await page.click('#zoom');
    const visible=await page.locator('#zoom').evaluate(el=>{const r=el.getBoundingClientRect();return r.bottom<=innerHeight&&r.top>=0});
    assert(visible,'Zoom exit '+width);await page.click('#zoom');
    if(width===390){
      await onSection('grain');await shot('grain-phone');
      await onSection('adaptive');await shot('adaptive-phone');
      await onSection('performance');await shot('cost-phone');
      await onSection('start');await shot('launch-phone');
    }
  }
  assert.deepEqual(errors,[]);assert.equal(requests.size,0);
  Object.assign(report,{errors,externalRequests:[...requests],passed:true});
  await writeFile(path.join(metrics,'review.json'),JSON.stringify(report,null,2)+'\n');console.log('REVIEW_OK',JSON.stringify(report));
}catch(err){
  console.error(err,errors);
  await shot('diagnostic').catch(()=>{});
  if(process.env.ART_PRESERVE==='1'){
    console.log('Evidence preserved. Send SIGUSR2 to release.');await new Promise(r=>process.once('SIGUSR2',r));
  }
  throw err;
}finally{await browser.close();}
