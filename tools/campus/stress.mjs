// Time a real cohort at the high ground. No advancement or draw calls outside
// of requestAnimationFrame after the warm-up. Fixed seed and tick count per tier.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {compile} from './build.mjs';
import {local,out} from './chrome.mjs';
const film=JSON.parse(fs.readFileSync(out+'/siege.json'));
const code=await compile('stress.js',false),rows=[];
const rate=Number(process.env.CAMPUS_CPU||1);
assert([1,4].includes(rate));
const report=rate===1?'siege-benchmark':'cpu-slowdown';
const sizes=rate===1?[[1440,900,1,2],[1440,900,1,1],[1440,900,1,0],[844,390,3,1],[390,844,3,0]]:[[1280,720,1,1],[844,390,2,0]];
const reference=rate===1?null:JSON.parse(fs.readFileSync(out+'/siege-benchmark.json'))[0];
await local(async(p,ctx,errors)=>{
 await p.setContent('<!DOCTYPE html><meta charset="utf-8"><style>*{margin:0}canvas{position:fixed;inset:0;width:100vw;height:100vh}</style><canvas id="world"></canvas><canvas id="hud"></canvas>');
 await p.addScriptTag({content:code});
 const cdp=rate===1?null:await ctx.newCDPSession(p);
 if(cdp)await cdp.send('Emulation.setCPUThrottlingRate',{rate});
 for(const [width,height,dpr,tier] of sizes){
  await p.setViewportSize({width,height});
  const start=Date.now();
  const row=await p.evaluate(({dpr,tier,frame,seed,hero})=>runSiege(tier,dpr,frame,seed,hero),
   {dpr,tier,frame:film.tower,seed:film.seed,hero:film.hero});
  const full={width,height,dpr,tier,rate,elapsed:Date.now()-start,...row};
  rows.push(full);
  fs.writeFileSync(out+'/'+report+'.json',JSON.stringify(rows,null,2));
  console.log(new Date().toISOString(),rows.length,sizes.length,tier,width,height,row.fps,row.p95,row.maxActors,row.maxChips,row.maxDraws,row.hp,row.down);
  assert.equal(row.steps,178);
  if(reference)assert.deepEqual(row.hp,reference.hp);
  assert.equal(row.down,film.tower);assert(row.maxChips>0&&row.maxActors>=5);
  assert(row.maxChips<=[42,92,178][tier]);assert.equal(row.error,0);assert.equal(errors.length,0);
 }
 assert(rows.every(row=>JSON.stringify(row.hp)===JSON.stringify(rows[0].hp)));
 if(cdp){await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});await cdp.detach()}
},rate===1?'stress':'cpu-slowdown');
