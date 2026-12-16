// Independently compare the offline atlas with the simulation and actually open every launch link.
import {base,out,local,uri} from './chrome.mjs';
import {safe,jumps,sites} from './plan.js';
import {dist} from '../lineup/practice.js';
import {sightPoint} from './visits.js';
import {approach} from './connections.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const notes={layers:[],sizes:[],probes:[],rides:[],links:[],external:[]};
const save=()=>fs.writeFileSync(out+'/field.json',JSON.stringify(notes,null,2)+'\n');
await local(async(p,ctx,errors)=>{
 const file=uri(base+'/deliverables/Office99-field.html');
 ctx.on('request',r=>{if(/^https?:/.test(r.url()))notes.external.push(r.url())});
 await p.goto(file);await p.waitForFunction(()=>document.body.dataset.ready==='1');
 await p.addStyleTag({content:'html{scroll-behavior:auto}'});
 const pic=async(selector,k)=>p.locator(selector).screenshot({path:out+'/field-'+k+'.jpg',quality:90});
 const find=async q=>p.locator(q).evaluateAll(arr=>arr.map(x=>x.href));
 const links=new Set(await find('a[href*="Office99-campus.html"]'));
 const old=await p.locator('#edition').isVisible();
 notes.history=old;
 const games=JSON.parse(fs.readFileSync(out+'/season.json')).results;
 const crops=games.map(q=>q.scenes.filter(r=>r.t>=600&&r.t<1200&&['crab','boiler'].includes(r.what)));
 const count=key=>crops.flat().filter(r=>r.what===key).length;
 const text=await p.locator('#sample').innerText();
 assert(text.includes(`${crops.filter(r=>r.length).length} 局拿下过强化首领，巨蟹共 ${count('crab')} 次，锅炉共 ${count('boiler')} 次`));
 notes.summary=text;
 assert.equal(await p.locator('tbody tr').count(),14);
 assert.equal(await p.locator('#compare .row').count(),15);
 const field=p.locator('#field');
 const spot=async(x,z,name)=>{
  const size=await field.boundingBox();
  await field.click({position:{x:size.width*(.5+x/147),y:size.height*(.5+z*Math.sin(1.536)/147)}});
  const label=await p.locator('#readout').innerText();notes.probes.push(label);
  assert(label.includes(name),[x,z,name,label].join(' / '));
 };
 for(let i=0;i<8;i++){
  const b=p.locator('#tabs button').nth(i);await b.click();
  await p.locator('#near').evaluate(v=>v.decode());
  assert.equal(await b.getAttribute('aria-pressed'),'true');
  for(const q of await find('#try a'))links.add(q);
  notes.layers.push(await b.innerText());
  await pic('.spread','layer-'+i);
  if(i===1){
   await spot(-35.5,-9.65,'不可走 · 实墙');await spot(-46,26.95,'贴墙余量');
   await field.press('ArrowUp');await field.press('ArrowUp');
   assert((await p.locator('#readout').innerText()).startsWith('可走'));
   await spot(-40.2,-35.8,'河道草丛');await spot(0,0,'可走 · 中路');
  }
  if(old){
   await p.locator('[data-version=past]').click();
   if(i===2){
    const x=await p.evaluate(()=>{
     for(let x=-60;x<60;x++)if([-1,0,1].every(t=>!geo({x:x+t/2,z:x+t/2},past)[0]))return x;
    });
    assert(Number.isFinite(x));
    await spot(x,x,'不可走');
    await pic('.spread','former');
    await p.locator('[data-version=current]').click();
    assert((await p.locator('#readout').innerText()).startsWith('可走'));
   }
   await p.locator('#reset').click();
  }
 }
 const data=await p.evaluate(()=>{
  const results=[];
  for(let x=-65;x<=65;x+=1)for(let z=-65;z<=65;z+=1)results.push(geo({x,z},current)[0]);
  return results;
 });
 let n=0;
 for(let x=-65;x<=65;x++)for(let z=-65;z<=65;z++)assert.equal(data[n++],safe({x,z},.56));
 notes.grid=n;
 for(let i=0;i<16;i++){
  await p.locator('#take').selectOption(String(i));
  const event=p.locator('#events button').filter({hasText:'升四级'});
  await event.click();await p.locator('#time').press('End');
  const state=await p.evaluate(()=>[by('take').selectedIndex,by('clock').textContent,by('new').innerText]);
  assert.equal(state[0],i);assert.equal(state[1],'03∶05');assert(state[2].includes('升四'));
  notes.rides.push(state);
 }
 for(const k of ['blue','red','blue']){
  await p.locator('[data-plan='+k+']').click();
  assert.equal(await p.locator('[data-plan='+k+']').getAttribute('aria-pressed'),'true');
  assert((await p.locator('#route').innerText()).startsWith(k==='blue'?'冷萃机':'烘焙炉'));
 }
 await p.locator('#play').click();await p.waitForFunction(()=>+document.querySelector('#time').value>90.2);
 await p.locator('#play').click();assert.equal(await p.locator('#play').getAttribute('aria-label'),'播放回放');
 await p.locator('#events button').first().click();assert.equal(await p.locator('#time').inputValue(),'0.2');
 await p.locator('#take').selectOption('2');
 await pic('#tape','replay');await pic('#camps','stats');
 for(const [width,height]of [[1440,900],[1024,768],[844,390],[768,1024],[390,844],[360,780],[320,568]]){
  await p.setViewportSize({width,height});await p.locator('#tabs button').nth(3).click();
  const size=await p.evaluate(()=>({
   w:innerWidth,total:document.documentElement.scrollWidth,
   overlap:all('.replay').filter(a=>a.offsetWidth).some(a=>a.querySelector('b').getBoundingClientRect().right>a.querySelector('.stat').getBoundingClientRect().left),
   tab:by('table').scrollWidth>by('table').clientWidth,
   height:document.documentElement.scrollHeight
  }));
  notes.sizes.push(size);assert.equal(size.total,width);assert(!size.overlap);
  if([1440,390,320].includes(width))await pic('#layers','opening-'+width);
  if(width===390)await pic('#tape','tape-phone');
 }
 console.log('layers',notes.layers.length,'samples',notes.rides.length,'probes',notes.probes,'destinations',links.size);save();
 const demo=await ctx.newPage();demo.on('pageerror',e=>errors.push(e.message));
 demo.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
 for(const url of links){
  const args=new URL(url).searchParams;
  await demo.goto(url);await demo.waitForFunction(()=>window.office99&&!office99.app.busy,null,{timeout:9200});
  const row=await demo.evaluate(()=>{
   const g=window.office99,s=g.sim;g.freeze();
   return {id:s.id,match:s.match,point:{x:s.p.x,z:s.p.z},target:s.selected?.art,code:s.selected?.site?.code,
    name:s.selected?.title,zone:s.lastStop,layer:s.mapLayer,route:s.track,menu:g.app.menu,errors:g.app.errors};
  });
  notes.links.push({url:args.toString(),...row});console.log('OPEN',args.toString(),row.name||row.menu||row.zone);
  assert.equal(row.id,args.get('hero'));assert.equal(row.match,args.get('mode')==='match');assert.equal(row.errors.length,0);
  if(args.has('layer')){assert.equal(row.menu,'map');assert.equal(row.layer,args.get('layer'))}
  if(args.has('route'))assert.equal(row.route,args.get('route'));
  if(args.has('zone')){const i=+args.get('zone');assert.equal(row.zone,i);assert(dist(row.point,jumps[i][1])<.45)}
  if(args.has('camp')){
   const key=args.get('camp'),site=sites.find(q=>q.code===key&&q.owner!=='bot');
   assert.equal(row.code,key);assert.equal(row.name,site.title);assert(dist(row.point,approach(site))<.45);
  }
  if(args.has('shot')){
   const shot=args.get('shot'),where=sightPoint(shot);
   if(where)assert(dist(row.point,where)<.45);else assert.equal(row.target,shot);
  }
 }
 await demo.close();save();assert.equal(notes.external.length,0);assert.equal(errors.length,0);
 console.log('PASS',notes.grid,notes.links.length,notes.sizes.length,notes.history);
},'field');
