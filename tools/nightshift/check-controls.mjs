/** Measure the frozen web UI in a private, disposable lobby. No external server input. */
import assert from 'node:assert/strict';
import {randomBytes, createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {createGameServer} from '../../server/server.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const webRoot = path.join(root, 'release/web');
const candidate = createHash('sha256').update(await readFile(path.join(webRoot, 'candidate.json'))).digest('hex');
const browserPath = process.env.OFFICE99_SMOKE_BROWSER_DIR || root;
const {chromium} = createRequire(path.resolve(browserPath, 'package.json'))('playwright');
const runtime = path.join(root, '.runtime');
await mkdir(runtime, {recursive:true});
const dir = await mkdtemp(path.join(runtime, 'ui-check-'));
const sizes = [[1440,800], [960,540], [844,390], [740,650], [390,844], [360,740], [320,640]];
const report = {candidate, sizes, buttons:0, segments:[], cards:[], errors:[]};
let browser, server;

// Measure the actual text range against its visual track, independent of the hidden radio.
const measure = el => {
  const r = el.getBoundingClientRect(), range = document.createRange();
  range.selectNodeContents(el);
  const t = range.getBoundingClientRect();
  return {
    label: el.innerText, width:r.width, height:r.height,
    dx:(t.left+t.right-r.left-r.right)/2, dy:(t.top+t.bottom-r.top-r.bottom)/2,
    room:Math.min(t.left-r.left, r.right-t.right), lines:range.getClientRects().length,
    clipped:el.scrollWidth>el.clientWidth || el.scrollHeight>el.clientHeight
  };
};
function checkText(b) {
  assert(b.label.trim() && b.lines === 1 && !b.clipped && b.room >= 7 &&
    Math.abs(b.dx)<=1 && Math.abs(b.dy)<=2, JSON.stringify(b));
}
try {
  server = await createGameServer({port:0, host:'127.0.0.1', platform:true, moba:true,
    economyVersion:1, webRoot, saveFile:path.join(dir, 'save.json')});
  browser = await chromium.launch({headless:true, executablePath:process.env.OFFICE99_SMOKE_CHROMIUM || undefined});
  report.browser = browser.version();
  const page = await browser.newPage();
  page.setDefaultTimeout(12000);
  page.on('pageerror', e => report.errors.push(e.message));
  const viewport = async ([width,height]) => {
    await page.setViewportSize({width,height});
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  };
  const button = async (selector,width,{plain=true}={}) => {
    const target = page.locator(selector);
    await target.waitFor({state:'visible'});
    const b = await target.evaluate(measure);
    assert.deepEqual([b.width,b.height], [width,40], selector);
    if (plain) checkText(b);
    else assert(!b.clipped, selector);
    report.buttons++;
  };
  const modes = async (heading, id1, id2) => {
    const group = page.getByRole('dialog', {name:heading, exact:true});
    await group.waitFor({state:'visible'});
    const row = group.locator('.segments');
    const multi = row.locator('#'+id1), solo = row.locator('#'+id2);
    for (const size of sizes) {
      await viewport(size);
      assert.equal((await row.boundingBox()).height, 40);
      assert(await multi.isChecked());
      for (const state of ['solo','multi']) {
        if (state==='solo') await solo.click();
        else await page.keyboard.press('ArrowLeft');
        const active = state==='multi' ? multi : solo;
        assert(await active.isChecked() && await active.evaluate(el => document.activeElement === el));
        assert.equal(await row.locator('input:checked').count(), 1);
        const labels = await row.locator('input+span').evaluateAll(nodes=>nodes.map(n=>n.innerText));
        const suffix = id1==='multi-mode' ? '冒险' : '试用';
        assert.deepEqual(labels, ['多人'+suffix,'单人'+suffix]);
        const pair = await Promise.all([id1,id2].map(id=>row.locator('#'+id+'+span').evaluate(measure)));
        assert(Math.abs(pair[0].width-pair[1].width)<=0.1);
        for (const b of pair) {
          assert.deepEqual([b.width,b.height],[148,40]);
          checkText(b);
        }
        report.segments.push({heading,width:size[0],state,pair});
      }
    }
  };
  // Object names are part of the selection target, not short command labels.
  const portraits = async (selector,count) => {
    const cards=page.locator(selector);
    await cards.first().waitFor({state:'visible'});
    for (const size of sizes) {
      await viewport(size);
      const result=await cards.evaluateAll(list=>list.map(card=>{
        const caption=card.querySelector('b');
        const rect=card.getBoundingClientRect();
        const inside=[...card.querySelectorAll('b,small,img')].every(el=>{
          const r=el.getBoundingClientRect();
          return r.width>0 && r.height>0 && el.scrollWidth<=el.clientWidth+1 &&
            r.left>=rect.left-.5 && r.right<=rect.right+.5 && r.bottom<=rect.bottom+.5;
        });
        return card.dataset.uiKind==='choice-card' && rect.width===96 && rect.height===96 &&
          !!caption?.innerText.trim() && inside && !card.querySelector('button,a,input');
      }));
      assert.equal(result.length,count,selector);
      assert(result.every(Boolean),selector+' '+size);
      report.cards.push({selector,size,count});
    }
  };
  const origin='http://127.0.0.1:'+server.port;
  const media=[];
  page.on('request',request=>{
    const url=new URL(request.url());
    if(/\/reel-\d+\.mp4$|\/combat-sound\.js$/.test(url.pathname))media.push(url.pathname);
  });
  await page.goto(origin+'/');
  await page.waitForSelector('#moba-version:not(:empty)');
  await page.waitForFunction(()=>document.querySelector('video').currentTime>0);
  assert(media.includes('/platform/reel-960.mp4'));
  for (const size of sizes) {
    await viewport(size);
    await button('#auth-toggle',148);
    await button('#auth-submit',148);
    await button('#show-password',40,{plain:false});
    for(const link of ['.studio-link','.practice-link','.bots-link'])await button(link,96);
    const [selector,field,pair,guests]=await Promise.all(['#night-profile','#username','#auth-submit','.guests'].map(sel=>page.locator(sel).boundingBox()));
    assert.equal(selector.width,148);
    assert.equal(field.width,304);
    assert.equal(guests.width,304);
    assert.equal(field.x,guests.x);
    assert.equal(pair.x+pair.width,field.x+field.width);
    assert.equal(selector.x,pair.x);
  }
  await viewport([1440,800]);
  await page.click('#username');
  assert(await page.locator('video').evaluate(v=>v.paused));
  await page.click('#auth-toggle');
  await page.fill('#username','ui'+randomBytes(6).toString('hex'));
  await page.fill('#password',randomBytes(18).toString('hex'));
  await page.fill('#display-name','夜班观察员');
  await page.click('#auth-submit');
  await page.waitForSelector('#career-open');
  assert.equal(await page.locator('video').getAttribute('src'),null);
  // A returning player must not race a slow cookie check against video preload.
  media.length=0;
  await page.route('**/api/platform/me',async route=>{
    await new Promise(resolve=>setTimeout(resolve,800));
    await route.continue();
  },{times:1});
  await page.reload();
  await page.waitForSelector('#career-open');
  assert.deepEqual(media,[]);
  for (const size of sizes) {
    await viewport(size);
    await button('#new-adventure',96,{plain:false});
    await button('#mission-entry-primary',148);
    await button(size[0]<=700?'#moba-nav':'#moba-open',96);
  }
  await page.click('#identity summary');
  assert(await page.locator('#logout').evaluate(b=>b.getBoundingClientRect().right<=innerWidth));
  await page.click('#identity summary');
  await page.click('#mission-entry-secondary');
  await page.getByRole('button',{name:'自由试用',exact:true}).click();
  await modes('自由试用','practice-multi','practice-solo');
  await page.click('#practice-cancel');
  await page.click('#new-adventure');
  await modes('新建冒险','multi-mode','single-mode');
  await page.fill('#adventure-title','设计部的雨天夜班计划');
  await page.click('#create-submit');
  await page.waitForSelector('#room-view');
  await page.waitForFunction(()=>document.querySelector('#connection-state').textContent.includes('就绪'));
  const input=await page.locator('#chat-input').boundingBox();
  assert.deepEqual([input.width,input.height],[304,40]);
  await page.click('#leave-room');
  await page.click('#adventure-list button[data-action=open]');
  await modes('继续冒险','multi-mode','single-mode');
  await page.click('#create-cancel');
  assert.equal(await page.locator('#adventure-list button[data-action=open]').count(),1);
  await viewport(sizes[0]);
  await page.click('#moba-open');
  await page.waitForSelector('#create:enabled');
  assert.deepEqual(media,[]);
  await page.click('#create');
  await page.waitForFunction(()=>!!window.officeFoley);
  assert.deepEqual(media,['/combat-sound.js']);
  await portraits('#heroes [data-hero]',10);
  await page.click('[data-hero="lecturer"] b');
  await page.waitForSelector('[data-hero="lecturer"].selected');
  await page.click('#leave');
  await page.waitForSelector('#create');

  await page.goto(origin+'/campus.html');
  await page.click('#pick');
  await portraits('.heroes [data-hero]',10);
  await page.click('.heroes [data-hero="archer"] b');
  await page.waitForFunction(()=>window.office99?.sim.id==='archer');
  await page.goto(origin+'/campus.html?choose=1');
  await portraits('.heroes [data-enter]',10);
  await page.click('.heroes [data-enter="lecturer"] small');
  await page.waitForFunction(()=>window.office99?.sim.id==='lecturer' && !!window.office99.sim.match);

  await page.goto(origin+'/studio.html');
  await page.waitForFunction(()=>window.lastStudio?.view==='heroes',null,{timeout:30000});
  await portraits('#actors [data-actor]',10);
  await page.click('#actors [data-actor="lecturer"] b');
  for (const key of ['ArrowRight','ArrowLeft']) {
    for (let i=0;i<10;i++) {
      await page.keyboard.press(key);
      assert(await page.locator('#actors [aria-pressed=true]').evaluate(el=>{
        const rail=el.parentElement.getBoundingClientRect(),card=el.getBoundingClientRect();
        return document.activeElement===el && card.left>=rail.left-.5 && card.right<=rail.right+.5;
      }));
    }
    assert.equal(await page.locator('#actors [aria-pressed=true]').getAttribute('data-actor'),'lecturer');
  }
  await page.click('[data-move="q"] span');
  await page.waitForFunction(()=>window.lastStudio?.action==='q');
  for (const [scene,count] of [['staff',4],['bosses',7]]) {
    await page.click('nav [data-scene="'+scene+'"]');
    await portraits('#actors [data-actor]',count);
  }
  assert.deepEqual(report.errors,[]);
  console.log(JSON.stringify({...report,passed:true},null,2));
} finally {
  try { await browser?.close(); }
  finally {
    await server?.stop();
    await rm(dir,{recursive:true,force:true});
  }
}
