/** Exercise an empty loopback-only room. Reuse the standard input test. */
import {verifyPortableBrowser} from '../smoke-portable-browser.mjs';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';
import fs from 'node:fs';
import {strict as assert} from 'node:assert';
const [address,flag]=process.argv.slice(2);
const repo=path.resolve(import.meta.dirname,'../..');
const quality=process.env.ART_PROFILE;
const mode=process.env.ART_CHANNEL||quality||'original';
assert(/^[a-zA-Z0-9_-]{1,48}$/.test(mode));
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||path.join(repo,'.runtime/nightshift-check',mode));
const metric=path.resolve(process.env.OFFICE_STUDIO_METRICS||out);
fs.mkdirSync(out,{recursive:true});
fs.mkdirSync(metric,{recursive:true});
let proof;
const shot = async(page,name)=>{await page.screenshot({path:path.join(out,name+'.png')});console.log(Date.now(),name)}
const sample=async(page,name)=>{

 const frame=page.frames().find(f=>new URL(f.url()).pathname===(name==='moba'?'/moba-play.html':'/play.html'));
 if(!frame)throw Error('missing '+name+' frame');
 const stats=await frame.evaluate(async({name,length})=>{
  const g=document.querySelector('canvas')?.getContext('webgl2');
  const renderer=g?.getExtension("WEBGL_debug_renderer_info");
  const req=()=>name==='moba'?window.parent.mobaRenderDiagnostics:JSON.parse(document.body.dataset.gameState||'{}');
  let t=performance.now(),a=t,next=t;
  let times=[],engine=[];
  while(a-t<length&&times.length<1800){
    await new Promise(r=>requestAnimationFrame(r));let b=performance.now();times.push(b-a);a=b;
    if(a>=next){
      let d=req()||{};engine.push({at:a-t,fps:d.fps,draws:d.drawCalls,memory:d.staticMemoryBytes,entities:d.entities,playerX:d.x,playerZ:d.z,phase:d.phase,loaded:d.ready,look:d.look,lite:d.lite,renderScale:d.renderScale,msaa:d.msaa,gridMm:d.gridMm,modelTier:d.modelTier,relief:d.relief});
      next+=250;
    }
  }
  const downloads=performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.pck')).map(r=>({file:new URL(r.name).pathname.slice(1),bytes:r.decodedBodySize,ms:r.duration}));
  return {name,times,engine,downloads,screen:[innerWidth,innerHeight],canvas:g&&[g.drawingBufferWidth,g.drawingBufferHeight],graphics:renderer?g.getParameter(renderer.UNMASKED_RENDERER_WEBGL):'WebGL2',profile:document.documentElement.dataset.look};
 },{name,length:Number(process.env.ART_TIME||12200)});
 stats.webPack=proof?.sha256;
 if(quality){
   assert.equal(stats.profile,quality);
   const id=quality;
   const game=proof.catalog[id][name];
   assert.deepEqual(stats.downloads.map(d=>d.file),[game.file],'A match should load exactly its own model pack');
   assert.equal(stats.downloads[0].bytes,game.bytes);
   stats.packHash=game.sha256;
   const last=stats.engine.at(-1);
   assert.equal(last.look,true);
   assert.equal(last.lite,quality==='light');
   assert.equal(last.msaa,quality==='studio'?1:0);
   assert(Math.abs(last.renderScale-proof.tiers[id].scale)<.005);
   assert.equal(last.gridMm,proof.tiers[id].head);
   assert.equal(last.modelTier,id);
   assert.equal(last.relief,0);
 }
 fs.writeFileSync(path.join(metric,mode+'-'+name+'.json'),JSON.stringify(stats));
 console.log('Profile',stats.profile,'Renderer',stats.graphics,'Engine',stats.engine.map(e=>e.fps).join('/'));
};



async function observeStage(stage,page){
  if(stage==='entry'){
    if(quality){
      proof=await (await fetch(new URL('/candidate.json',address))).json();
      assert(proof.profiles.includes(quality));
      await page.locator('#night-profile').selectOption(quality);
      assert.equal(await page.evaluate(()=>localStorage.getItem('office99.art')),quality);
    }
    await delay(350);
    await shot(page,'entry');
  }else if(stage==='lobby'){
    await shot(page,'lobby');
  }else if(stage==='roster'){
    await page.locator('[data-hero="lecturer"]').click();
    await page.locator('[data-hero="lecturer"].selected').waitFor();
    await delay(300);
    await shot(page,'roster');
    if(quality){
      const room=await page.evaluate(()=>{
        const rows=[...document.querySelectorAll('#heroes .hero-choice')].map(el=>el.getBoundingClientRect());
        const dock=document.querySelector('.room-actions').getBoundingClientRect();
        const image=(el,pseudo)=>getComputedStyle(el,pseudo).backgroundImage.includes('/portraits/'+(el.dataset.hero||el.dataset.portrait)+'.webp');
        const roster=[...document.querySelectorAll('#heroes .hero-choice')];
        const seats=[...document.querySelectorAll('.seat .mini[data-portrait]')];
        return {portraits:roster.every(el=>image(el,'::before'))&&seats.length>0&&seats.every(el=>image(el)),heroes:rows.length,gap:dock.top-Math.max(...rows.map(r=>r.bottom)),bottom:dock.bottom};
      });
      console.log('Roster',room);
      assert(room.portraits,'Hero cards or seats use the wrong portraits');
      assert(room.heroes===10&&room.gap>=0,'The ready action covers a hero');
    }
  }else if(stage==='moba'||stage==='pve'){
    await delay(stage==='moba'?2300:1200);
    await shot(page,stage);
    await sample(page,stage);
    if(stage==='pve'&&quality){
      const frame=page.frames().find(f=>new URL(f.url()).pathname==='/play.html');
      const current=()=>frame.evaluate(()=>JSON.parse(document.body.dataset.gameState||'{}').overlay);
      const audit=()=>frame.evaluate(()=>JSON.parse(document.body.dataset.uiAudit));
      const overlay=key=>frame.waitForFunction(k=>JSON.parse(document.body.dataset.gameState||'{}').overlay===k,key,{timeout:5500});
      const click=async(control,viewport)=>{
        const rect=await (await frame.frameElement()).boundingBox();
        await page.mouse.click(rect.x+(control.x+control.w/2)*rect.width/viewport.w,rect.y+(control.y+control.h/2)*rect.height/viewport.h);
      };
      assert.equal(await frame.evaluate(()=>window.office99Graphics.menuKeys()),'auto,studio,balanced,light');
      assert(await frame.evaluate(()=>JSON.parse(document.body.dataset.gameState).watch));
      await page.keyboard.press('Tab');await overlay('inventory');await delay(440);
      await shot(page,'inventory');
      await page.keyboard.press('Escape');await delay(360);
      if(!['pause','mission','settings'].includes(await current()))await page.keyboard.press('Escape');
      await frame.waitForFunction(()=>JSON.parse(document.body.dataset.uiAudit||'{}').tabs?.some(tab=>tab.text==='设置'),null,{timeout:5500});
      await delay(370);
      const pause=await audit(),settings=pause.tabs.find(t=>t.text==='设置');
      assert(settings,JSON.stringify(pause.tabs));
      await click(settings,pause.viewport);await overlay('settings');await delay(340);
      const menu=await audit(),qualityButton=menu.buttons.find(b=>b.text.includes('mm'));
      assert(qualityButton,JSON.stringify(menu.buttons.map(b=>b.text)));
      await click(qualityButton,menu.viewport);
      await delay(380);await shot(page,'settings');
      console.log('SETTINGS_OK',qualityButton.text);
    }
    if(stage==='moba'){
      await shot(page,'moba-hud');
      if(quality){
        const emblems=await page.evaluate(async()=>{
          const buttons=[...document.querySelectorAll('.skill-dock .skill')];
          const samples=buttons.map(b=>{
            const tile=b.querySelector('.skill-symbol'),style=getComputedStyle(tile);
            const key=b.querySelector('.key').getBoundingClientRect(),icon=tile.getBoundingClientRect(),name=b.querySelector('b').getBoundingClientRect();
            const position=style.backgroundPosition;
            return {id:b.id,position,pixel:style.backgroundImage.startsWith('url("data:image/png;base64,'),
              visible:icon.width===32&&icon.height===32&&name.top>=icon.bottom-.1&&key.bottom<=icon.top+1};
          });
          const hero=document.getElementById('skill-buttons').dataset.presenting;
          const img=new Image();
          img.src=getComputedStyle(buttons[0].querySelector('.skill-symbol')).backgroundImage.slice(5,-2);
          await img.decode();
          return {hero,samples,sheet:[img.naturalWidth,img.naturalHeight]};
        });
        console.log('HUD',JSON.stringify(emblems));
        assert.equal(emblems.hero,'lecturer');
        assert(await page.locator('#self-icon').evaluate(el=>getComputedStyle(el).backgroundImage.includes('/portraits/lecturer.webp')));
        assert.deepEqual(emblems.sheet,[128,384]);
        assert.equal(emblems.samples.length,8);
        assert.equal(new Set(emblems.samples.map(s=>s.position)).size,8);
        assert(emblems.samples.every(s=>s.visible&&s.pixel));
        fs.writeFileSync(path.join(metric,mode+'-emblems.json'),JSON.stringify(emblems,null,2));
      }
    }
    if(stage==='moba'&&process.env.ART_EFFECTS==='1'){
      const cast=async()=>{
        const log=await page.evaluate(()=>{
          const s=window.mobaDiagnostics().state;
          return {time:s.time,hero:s.self.heroId,rank:s.self.skills.q,remaining:s.self.cooldowns.q-s.time,aim:window.mobaRenderDiagnostics.aim,guide:window.mobaRenderDiagnostics.guide,mana:s.self.mana};
        });
        assert.equal(log.hero,'lecturer');
        return log;
      };
      const before=await cast();
      await page.locator('.skill-cell:has(#skill-q) .learn').click();
      await page.waitForFunction(()=>window.mobaDiagnostics()?.state.self.skills.q>0);
      await page.locator('#skill-q').click();
      await page.waitForFunction(()=>window.mobaRenderDiagnostics?.aim==='q');
      const frame=page.locator('#game-frame'),position={x:617,y:355};
      await frame.hover({position});
      assert.equal((await cast()).guide,false,'A click should arm without painting a guide');
      assert.deepEqual(await page.locator('#skill-buttons .skill-cell button[id]').evaluateAll(bs=>bs.map(b=>b.id)),['skill-q','skill-e','skill-r']);
      await page.keyboard.down('q');
      await page.waitForFunction(()=>mobaRenderDiagnostics.aim==='q'&&mobaRenderDiagnostics.guide);
      const holding=await cast();
      await shot(page,'actual-aim');
      await page.keyboard.up('q');
      await page.waitForFunction(()=>!mobaRenderDiagnostics.guide&&mobaRenderDiagnostics.aim==='q');
      const aiming=await cast();
      await shot(page,'actual-released');
      assert(aiming.remaining<=0);
      await frame.click({position});
      await page.waitForFunction(()=>{
        const s=window.mobaDiagnostics()?.state;
        return s?.self.cooldowns.q>s.time;
      });
      await delay(265);
      await shot(page,'actual-cast');
      const effect=await cast();
      assert.equal(before.rank,0);
      assert.equal(aiming.rank,1);
      assert.equal(aiming.aim,'q');
      assert(effect.remaining>0 && effect.aim!=='q');
      assert(!effect.guide);
      await page.waitForFunction(()=>window.officeFoley?.inspect().played>=2);
      const audio=await page.evaluate(()=>officeFoley.inspect());
      assert(audio.fx>30&&audio.state==='running'&&!audio.err);
      const feedback={before,holding,aiming,effect,audio};
      fs.writeFileSync(path.join(metric,mode+'-effect.json'),JSON.stringify(feedback,null,2));
      console.log('SPELL_CAST_OK',JSON.stringify(feedback));
    }
  }else if(stage==='failure'){
    await shot(page,'diagnostic').catch(()=>{});
    if(process.env.ART_PRESERVE==='1'){
      console.error('Inspection window open pending review',process.pid);
      await new Promise(resolve=>process.once('SIGUSR2',resolve));
    }
  }
}
const receipt=await verifyPortableBrowser(address,{isolated:flag==='--isolated',observeStage});
console.log(JSON.stringify(receipt));
