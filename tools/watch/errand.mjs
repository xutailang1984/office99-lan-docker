/** Test a real round trip using only browser inputs. Read the generated nodes
 * from this test's temporary save to choose a reachable route. No world edits. */
import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {ROCKS} from '../../server/survival/terrain-layout.mjs';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function corridor(a,b,v){
 const dx=b.x-a.x,dz=b.z-a.z;
 const f=Math.max(0,Math.min(1,((v.x-a.x)*dx+(v.z-a.z)*dz)/(dx*dx+dz*dz)));
 return Math.hypot(v.x-a.x-f*dx,v.z-a.z-f*dz);
}
async function route(delay,log){
 const work=path.join(process.env.WATCH_ROOT,'work');
 const folder=process.env.WATCH_TEST_DATA;
 assert(path.dirname(folder)===work&&/^save-[a-z0-9-]+-[A-Za-z0-9]{6}$/.test(path.basename(folder)));
 const dir=path.join(folder,'platform-p1/adventures');
 const start={x:1.5,z:10.};
 let w;
 for(let i=0;i<8;i++){
  const files=await readdir(dir,{recursive:true});
  for(const f of files.filter(f=>/snapshot-[01]\.json$/.test(f))){
   const v=JSON.parse(await readFile(path.join(dir,f))).value?.state;
   if(v?.phase==='DAY'&&Object.keys(v.nodes).length&&(!w||v.tick>w.tick))w=v;
  }
  if(w)break;
  if(!i)log('Waiting for completed dawn autosave');
  await delay(2500);
 }
 assert(w,'No temporary DAY snapshot');
 const walls=[...ROCKS.map(r=>({...r,r:Math.hypot(r.width,r.depth)*.5})),
    ...Object.values(w.destructibles).map(r=>({...r,r:Math.hypot(r.size.x,r.size.z)*.5}))];
 const actors=Object.values(w.enemies);
 const choices=[];
 for(const p of Object.values(w.nodes)){
  if(p.x<20||p.z<16||p.y<w.waterY-.4||p.state==='depleted')continue;
  const m=Math.min(...walls.map(r=>corridor(start,p,r)-r.r));
  if(m<.85)continue;
  const separation=Math.min(...actors.map(e=>corridor(start,p,e)));
  const key=dist(start,p)+Math.max(0,11-separation)*3.5-Math.min(m,4)-2*(p.kind==='treasure');
  choices.push({x:p.x,z:p.z,key,m,separation});
 }
 choices.sort((a,b)=>a.key-b.key);
 assert(choices.length,'No open direct route in the south-east');
 log('Route',choices[0]);
 return choices[0];
}
export async function errand({page,frame,state,step,turn,press,log,delay,begin}){
 const waitState=(expr,timeout)=>frame.waitForFunction(expr,null,{timeout,polling:32});
 const get=async()=>{const p=await state();assert.equal(p.life,'ALIVE');assert(!p.overlay);return p};
 async function tilt(want){
  const delta=want-(await get()).controls.pitch;
  if(Math.abs(delta)>.022)await press(delta<0?'ArrowDown':'ArrowUp',Math.abs(delta)*1000);
 }
 const heading=(p,q)=>Math.atan2(p.x-q.x,p.z-q.z);
 async function walk(q,gap,fast=true){
  let prev=999;
  for(let i=0;i<5;i++){
   const p=await get();
   const r=dist(p,q);
   // The authoritative snapshots and key releases are both quantized.
   // Reject persistent stalls, but never steer back over a waypoint just
   // crossed by one or two input ticks. Still require the real use target.
   if(r<=gap+.16 || (gap<=.12 && r<=.35))return p;
   // Gate approach is a turn in open space, not the final interaction.
   // A last sprint tick at 20 Hz can carry us well past this point.
   if(q===door&&r<=.52)return p;
   assert(r<prev-.04,'Route blocked at '+[p.x,p.z]);
   prev=r;
   await turn(heading(p,q));
   const v=await get();
   const length=r-gap;
   const duration=Math.min(4500,length/6.5*1000);
   const run=fast&&length>17;
   if(run)await page.keyboard.down('Shift');
   await page.keyboard.down('w');
   try{
    if(run){await delay(duration);await page.keyboard.up('Shift')}
    if(!run||length-duration*.0065>1.5){
     await frame.waitForFunction(({x,z,c,s,len})=>{
       const p=JSON.parse(document.body.dataset.gameState);
       return (p.x-x)*c+(p.z-z)*s>len;
     },{x:v.x,z:v.z,c:(q.x-v.x)/r,s:(q.z-v.z)/r,len:length-.16},{timeout:Math.ceil(1200+length/3*1000),polling:16});
    }
   }finally{await page.keyboard.up('w');if(run)await page.keyboard.up('Shift')}
   await delay(220);
  }
  assert.fail('Missed waypoint');
 }
 log('Await natural DAY through PREP');
 await waitState(()=>JSON.parse(document.body.dataset.gameState).phase==='DAY',82000);
 const target=await route(delay,log);
 await begin();
 await delay(1120);
 await turn(Math.PI);await step('gate');
 const door={x:1.5,z:10.};
 await walk(door,.03,false);await step('depart');
 const edge=await walk(target,1.85);
 await turn(heading(edge,target));await tilt(-.51);
 const pick=await step('searchable');
 assert.equal(pick.mix.byMaterial.land||0,0,'false landing on a continuous slope');
 assert.equal(pick.target,'node');
 // Release early; a cancelled interaction must not create a receipt.
 await press('e',275);await delay(415);
 const cancel=await step('early-release');
 assert.equal(cancel.backpack,pick.backpack);assert(!cancel.mix.byMaterial.collect);
 // Damage explicitly cancels work. Only a verified hit on the same live
 // target allows another interaction. Never repeat a credited search.
 let before=cancel;
 for(let i=0;i<4;i++){
   await page.keyboard.down('e');
   try{
     await delay(493);
     await step(i?'rummage-'+(i+1):'rummage');await delay(845);
   }finally{await page.keyboard.up('e')}
   await delay(205);
   const current=await get();
   if(current.backpack>pick.backpack||current.mix.byMaterial.collect)break;
   const interrupted=await step('interrupted-'+(i+1));
   assert(interrupted.hp<before.hp&&interrupted.target==='node'&&dist(interrupted,pick)<.25,
     'Search did not complete and no damage interruption was observed');
   assert.equal(interrupted.backpack,pick.backpack);
   assert(!interrupted.mix.byMaterial.collect);
   before=interrupted;
 }
 const success=await step('collected');
 assert(success.backpack>pick.backpack&&success.mix.byMaterial.collect===1&&success.mix.byMaterial.archive_rummage>=2,'no collection');
 await delay(920);await tilt(-.08);
 const returned=await walk(door,.12);
 assert(Math.abs(returned.x-door.x)<.54);
 await turn(0.);await step('approach');
 await tilt(0.);
 await walk({x:door.x,z:4.37},.12,false);
 await step('safe');await turn(Math.PI);
 const finish=await step('inside');
 assert(finish.z<5.2&&finish.target==='building');
 await press('e');await delay(675);
 assert((await step('latched')).mix.byMaterial.gate);
 await press('Tab');await step('stock');await delay(950);await press('Escape');
 await frame.waitForFunction(()=>!JSON.parse(document.body.dataset.gameState).overlay);
}
