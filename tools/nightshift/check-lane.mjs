/** Fixed time, ordinary player inputs on an empty, disposable local match.
 * Observe the visible mid lane until the first two waves meet. No speedup.
 * This complements the camera fixture. Concurrent clients make it unsuitable
 * as a standalone benchmark. */
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';
import {MAP} from '../../server/moba/map.mjs';
import {RULES} from '../../server/moba/catalog.mjs';

const [address,flag]=process.argv.slice(2);
const url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&
  url.port&&url.port!=='8080'&&url.port!=='8199'&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password);
const pkg=path.join(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser'),'package.json');
const {chromium}=createRequire(pkg)('playwright');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/nightshift-check/lane');
const metrics=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
const json=async route=>{
  const res=await fetch(new URL(route,url),{redirect:'error',signal:AbortSignal.timeout(5000)});
  assert(res.ok);
  return res.json();
};
const health=await json('/health'),pack=await json('/candidate.json');
assert(health.ready&&health.platform.ready&&health.moba.enabled&&!health.platform.rooms&&!health.platform.online&&
  !health.moba.rooms&&!health.moba.online&&!health.platform.storage.adventures&&pack.gamePacks.moba);
const viewport={width:1440,height:900};
const rows=[],images=[],errors=[],result={pack:pack.gamePacks.moba.sha256,started:new Date().toISOString(),viewport,rows,images,errors};
await Promise.all([out,metrics].map(d=>mkdir(d,{recursive:true})));
const save=()=>writeFile(path.join(metrics,'lane.json'),JSON.stringify(result,null,2)+'\n');
const log=data=>console.log(new Date().toISOString(),JSON.stringify(data));
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,
  args:['--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport});
page.on('pageerror',e=>errors.push(e.message.slice(0,180)));
page.on('console',m=>{if(/SHADER ERROR|SCRIPT ERROR|^ERROR:|WebGL: INVALID/.test(m.text()))errors.push(m.text().slice(0,180))});
const frame=page.locator('#game-frame'),map=page.locator('#minimap');
const shot=async (id,stats)=>{
  const file='lane-'+id;
  await page.screenshot({path:path.join(out,file+'.png')});
  images.push({file,at:stats.time});
  log([file,stats.time,stats.friendly,stats.enemy,stats.minions,stats.foes,stats.effects]);
};
const status=async()=>page.evaluate(()=>{
  const d=window.mobaDiagnostics(),v=window.mobaRenderDiagnostics,s=d.state,h=s.entities.find(e=>e.id===s.selfId);
  const [tl,,br]=v.viewCorners;
  const units=s.entities.filter(e=>e.hp>0&&(e.x-tl.x)*(e.x-br.x)<=0&&(e.z-tl.z)*(e.z-br.z)<=0);
  const heroes=units.filter(e=>e.kind==='hero'),minions=units.filter(e=>e.kind==='minion');
  const enemy=e=>e.team!==s.team;
  const lane=s.entities.filter(e=>e.kind==='minion'&&e.lane===1&&e.hp>0)
    .map(({id,team,x,z,hp})=>({id,team,x:+x.toFixed(2),z:+z.toFixed(2),hp:Math.ceil(hp)}));
  return {time:+s.time.toFixed(2),team:s.team,locked:v.cameraLocked,draws:v.drawCalls,fps:v.fps,hero:s.self.heroId,
    x:+h.x.toFixed(1),z:+h.z.toFixed(1),life:Math.ceil(h.hp),level:s.self.level,aim:v.aim,effects:v.effectCount,slots:d.room.slots,
    lane,mid:s.entities.filter(e=>e.kind==='minion'&&e.lane===1&&!enemy(e)&&e.hp>0).map(e=>e.id),
    visibleMid:minions.filter(e=>e.lane===1&&!enemy(e)).map(e=>e.id),
    camera:[v.cameraX,v.cameraZ],
    enemy:heroes.filter(enemy).length,friendly:heroes.filter(e=>!enemy(e)).length,
    minions:minions.length,foes:minions.filter(enemy).length,remaining:Math.max(0,Math.ceil(s.self.cooldowns.q-s.time))};
});
try{
  await page.goto(url.href);
  await page.locator('#night-profile').selectOption('studio');
  await page.click('#auth-toggle');
  await page.fill('#username','lane-'+randomBytes(6).toString('hex'));
  await page.fill('#password',randomBytes(24).toString('base64url'));
  await page.fill('#display-name','格子鱼');
  await page.click('#auth-submit');await page.click('#moba-open');
  await page.click('#create');
  await page.click('[data-hero="lecturer"]');
  await page.waitForSelector('[data-hero="lecturer"].selected');
  await page.click('#ready');await page.click('#begin');
  log('Loading real ten-seat match');
  await page.waitForFunction(()=>{
    const d=window.mobaDiagnostics?.();
    return d?.frameReady&&d.room?.status==='running'&&d.room.slots===10&&d.state?.self&&window.mobaRenderDiagnostics?.ready;
  },undefined,{timeout:90000});
  await page.click('.skill-cell:has(#skill-q) .learn');
  await page.waitForFunction(()=>window.mobaDiagnostics().state.self.skills.q>0);
  await frame.click({position:{x:720,y:410}});
  if(!(await status()).locked)await page.keyboard.press('y');
  await page.waitForFunction(()=>window.mobaRenderDiagnostics?.cameraLocked);
  const box=await map.boundingBox(),side=(await status()).team===0?1:-1;
  const move=async offset=>{
    const d=offset/MAP.size;
    await page.mouse.click(box.x+box.width*(.5-d),box.y+box.height*(.5+d),{button:'right'});
    await frame.hover({position:{x:730,y:423}});
  };
  // Walk with the first wave. Rushing from spawn would leave a level-one
  // mage soaking the opposing mid hero alone for 12s before the creeps.
  await page.waitForFunction(t=>window.mobaDiagnostics().state.time>=t,RULES.firstWave+2);
  await move(8);
  const origin=Date.now(),lastWave=RULES.firstWave+RULES.waveSeconds;
  let peak=0,hero=0,first=false,cast=false,reset=false,second=false,lastLog=-10,watching=false;
  const reinforcements=new Set(), health=new Map();
  let meeting=null,lastPan=-Infinity;
  const pan=async(x,z)=>{
    await page.mouse.click(box.x+box.width*(.5+side*x/MAP.size),box.y+box.height*(.5+side*z/MAP.size));
    await frame.hover({position:{x:730,y:423}});
  };
  while(Date.now()-origin<165000){
    const s=await status();rows.push(s);
    assert(!errors.length,errors.slice(0,3).join(' '));
    assert(s.slots===10&&s.hero==='lecturer');
    if(s.time-lastLog>9){log(s);lastLog=s.time;await save()}
    if(s.enemy>hero&&s.life>0){hero=s.enemy;await shot('rival-'+hero,s)}
    if(!reset&&s.time>=RULES.waveMeet-2&&s.life>0){
      await move(5);reset=true;
    }
    if(s.time>=lastWave&&s.time<lastWave+6){
      // Only the fresh wave is still in base. Earlier survivors can overlap it at mid.
      const justBorn=await page.evaluate(()=>{const s=window.mobaDiagnostics().state;
        return s.entities.filter(e=>e.kind==='minion'&&e.lane===1&&e.team===s.team&&e.hp>0&&Math.hypot(e.x,e.z)>115).map(e=>e.id);
      });
      justBorn.forEach(id=>reinforcements.add(id));
      for(const q of s.lane)if(reinforcements.has(q.id)&&!health.has(q.id))health.set(q.id,q.hp);
    }
    if(!first&&s.time>RULES.firstWave&&s.minions){
      first=true;await shot('arrival',s);
    }
    if(s.foes&&s.minions>s.foes&&s.minions>peak){
      peak=s.minions;await shot('wave-'+peak,s);
    }
    if(!cast&&s.foes&&s.minions>s.foes&&s.minions>=3&&s.life>0&&hero&&s.remaining===0){
      await page.click('#skill-q');
      await page.waitForFunction(()=>window.mobaRenderDiagnostics.aim==='q');
      const pos={x:720+102,y:450-83};
      await frame.hover({position:pos});await delay(140);
      const aiming=await status();
      assert(aiming.life>0&&aiming.aim==='q','Caster unavailable during placement');
      await shot('placement',aiming);
      await frame.click({position:pos});await delay(360);
      const effect=await status();await shot('cast',effect);
      cast=effect.remaining>0&&effect.aim==='';
      result.firstCast={at:aiming.time,hp:aiming.life,after:effect.time,remaining:effect.remaining};
      assert(cast,'First input did not confirm lens cast');
    }
    if(!watching&&cast&&s.time>lastWave+11){
      // A lost first wave can push the next meeting towards the outer tower.
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>!window.mobaDiagnostics().input.pointer.locked);
      if(s.locked)await page.keyboard.press('y');
      await page.waitForFunction(()=>!window.mobaRenderDiagnostics.cameraLocked);
      watching=true;
    }
    if(watching){
      const wave=s.lane.filter(q=>reinforcements.has(q.id));
      for(const q of wave)if(!health.has(q.id))health.set(q.id,q.hp);
      const front=wave.sort((a,b)=>side*((b.x-b.z)-(a.x-a.z)))[0];
      if(front&&s.time-lastPan>.8&&Math.hypot(front.x-s.camera[0],front.z-s.camera[1])>10){
        // Follow only IDs seen leaving base in wave two. Do not depend on a
        // particular hero surviving, or on both waves meeting at the origin.
        await pan(front.x,front.z);lastPan=s.time;
      }else{
        const engaged=wave.find(a=>s.visibleMid.includes(a.id)&&a.hp<health.get(a.id)&&
          s.lane.some(b=>b.team!==s.team&&Math.hypot(a.x-b.x,a.z-b.z)<14));
        if(engaged&&s.foes){
          meeting={...engaged,before:health.get(engaged.id),time:s.time};
          second=true;await shot('second',s);break;
        }
      }
    }
    if(s.time>=lastWave+55)break;
    await delay(watching?275:1020);
  }
  Object.assign(result,{peak,hero,first,second,cast,meeting,reinforcements:[...reinforcements],finished:new Date().toISOString()});
  await save();
  assert(first&&peak>0,'No visible opposition during waves');
  assert(cast,'No confirmed lens cast in lane');
  assert.equal(reinforcements.size,6);
  assert(second,'No confirmed contact during wave two in the middle lane');
  await page.click('#menu-open');await page.click('#exit-match');
  await page.waitForSelector('#create');
  assert(!errors.length);
  result.passed=true;await save();
  log(['LANE_OK',peak,hero,first,second,cast]);
}catch(e){
  result.passed=false;result.error=e.message.slice(0,240);
  await save();console.error(e.message,errors);
  await page.screenshot({path:path.join(out,'diagnostic.png')}).catch(()=>{});
  if(process.env.ART_PRESERVE==='1'){
    log('Evidence preserved. Send SIGUSR2 to release.');await new Promise(r=>process.once('SIGUSR2',r));
  }
  throw e;
}finally{await browser.close()}
