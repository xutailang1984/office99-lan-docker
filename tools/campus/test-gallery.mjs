import {base,out,uri,local} from './chrome.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const notes={chapters:[],sizes:[],links:[],demos:[]};
await local(async (p,ctx,errors)=>{
 const file=uri(base+'/deliverables/index.html');
 const play=()=>p.evaluate(()=>{const f=document.querySelector('video');return {t:f.currentTime,w:f.videoWidth,h:f.videoHeight,duration:f.duration,src:f.getAttribute('src'),slug:location.hash,title:document.getElementById('title').textContent,ready:f.readyState,paused:f.paused,rate:f.playbackRate,chapter:Number(document.querySelector('[data-chapter][aria-pressed=true]').dataset.chapter)}});
 const shot=async (id,fullPage=false)=>p.screenshot({path:out+'/gallery-'+id+'.jpg',quality:91,fullPage});
 const show=async (i)=>{
  await p.locator('#choices button').nth(i).click();
  await p.waitForFunction(d=>document.querySelector('video').duration===d,[105,70,14,54,60][i],{timeout:4300});
 };
 const seek=async (i,j)=>{
  const t=j*(i===3||i===4?6:i?7:10.5);
  await p.locator('[data-chapter="'+j+'"]').click();
  await p.waitForFunction(t=>{const f=document.querySelector('video');return !f.paused&&!f.seeking&&f.currentTime>t+.048&&f.readyState>=2&&f.currentTime<t+1.75},t,{timeout:4000});
  await p.evaluate(()=>document.querySelector('video').pause());
  const state=await play();assert.equal(state.chapter,j);assert.equal(state.w,1920);assert.equal(state.h,1080);
  state.href=await p.locator('#try').getAttribute('href');
  return state;
 };
 const resize=async (w,h)=>{
  await p.setViewportSize({width:w,height:h});await p.waitForTimeout(55);
  const over=await p.evaluate(()=>{
   const caption=document.querySelector('figcaption').getBoundingClientRect();
   const field=document.querySelector('figure img').getBoundingClientRect();
   const pins=Array.from(document.querySelectorAll('#pins a')).map(a=>{
    const p=a.getBoundingClientRect();
    if(p.left<field.left||p.right>field.right||p.top<field.top||p.bottom>Math.min(field.bottom,caption.top))throw Error('Map label collision '+a.title+' @ '+innerWidth);
    return [a.offsetLeft,a.offsetTop,a.offsetWidth];
   });
   const archive=[...document.querySelectorAll('a[href$=".zip"]')].filter(a=>a.getBoundingClientRect().width>0);
   return {width:innerWidth,scroll:document.documentElement.scrollWidth,pins,archive:archive.length,errors:[...document.querySelectorAll('img')].filter(x=>!x.naturalWidth).length};
  });
  assert.equal(over.archive,1);
  assert.equal(over.scroll,w);assert.equal(over.errors,0);
  for(const [i,[x,y,d]] of over.pins.entries())for(const [j,[a,b,r]] of over.pins.entries())if(i<j)assert(Math.hypot(x-a,y-b)>=(d+r)/2,'pin overlap '+[w,i,j]);
  notes.sizes.push([w,h]);await shot(w,true);
 };
 await p.goto(file);
 await p.waitForFunction(()=>document.querySelector('video').duration===105);
 await shot('start');await resize(1440,1000);
 await p.locator('#watch').click();await p.waitForFunction(()=>document.querySelector('video').currentTime>.065);
 await p.evaluate(()=>document.querySelector('video').pause());
 await p.locator('#skills button').nth(2).click();
 assert((await p.locator('#about').innerText()).length>3);
 await p.locator('#skills button').nth(2).click();
 await p.locator('#rate').selectOption('0.5');
 assert.equal((await play()).rate,.5);
 await p.locator('#rate').selectOption('1');
 for(let i=0;i<5;i++){
  await show(i);
  const n=await p.locator('[data-chapter]').count();assert.equal(n,i===2?2:i===3?9:10);
  for(let j=0;j<n;j++){
   const state=await seek(i,j);notes.chapters.push(state);
   if(i===0||i===4){
    const skills=p.locator('[data-skill]');
    assert.equal(await skills.count(),4);
    for(let k=0;k<4;k++){
     const b=skills.nth(k);
     await b.click();
     assert.equal(await b.getAttribute('aria-expanded'),'true');
     assert(await p.locator('#about').isVisible());
     assert((await p.locator('#about').innerText()).length>3);
     await b.click();
    }
   }
   if(i===3)state.left=await p.locator('#zoom').getAttribute('href');
   console.log('film',i,j,state.title,state.t,state.href);
   if(i===1&&j===4||i===2&&j===1)await shot(i===1?'relay':'repair');
  }
 }
 await show(0);await seek(0,5);
 for(const [name,chapterTime]of [['live',30],['heroes',52.5]]){
  await p.locator('#rate').selectOption('0.5');
  await p.locator('#compare').click();
  await p.waitForFunction(t=>{const f=document.querySelector('video');return f.readyState>=2&&!f.paused&&!f.seeking&&f.currentTime>t+.045&&f.currentTime<t+2},chapterTime,{timeout:4200});
  await p.evaluate(()=>document.querySelector('video').pause());
  const played=await play();
  assert.equal(played.slug,'#'+name);assert.equal(played.rate,1);assert.equal(played.chapter,5);assert.equal(played.title,'检修斗士');
  if(name==='live')await shot('live');
 }
 await show(2);await seek(2,1);
 await p.locator('#repeat').click();
 await p.evaluate(()=>{const f=document.querySelector('video');f.currentTime=13.83;return f.play()});
 await p.waitForFunction(()=>{const f=document.querySelector('video');return !f.paused&&f.currentTime>7&&f.currentTime<8.2},null,{timeout:4600});
 await p.evaluate(()=>document.querySelector('video').pause());
 await p.locator('#repeat').click();
 notes.loop=await play();assert.equal(notes.loop.chapter,1);
 for(const [w,h,i] of [[1280,720,1],[1024,768,1],[844,390,1],[390,844,0],[375,812,4],[360,780,2],[320,568,3],[414,897,3]]){
  await show(i);await resize(w,h);
 }
 await p.setViewportSize({width:1366,height:880});
 const linked=await p.locator('a').evaluateAll(arr=>arr.map(a=>a.getAttribute('href')));
 for(const a of linked)if(!a.startsWith('#'))assert(fs.existsSync(base+'/deliverables/'+a.split('?')[0]),a);
 const markers=await p.locator('#pins a').evaluateAll(arr=>arr.map(a=>a.href));
 assert.equal(markers.length,12);
 const zones=await p.locator('#zones a').evaluateAll(arr=>arr.map(a=>a.href));
 assert.deepEqual(zones,markers);
 const demo=await ctx.newPage();demo.on('pageerror',e=>errors.push(e.message));
 const open=async url=>{
  await demo.goto(url);await demo.waitForFunction(()=>window.office99?.sim?.t>2,null,{timeout:5800});
  return await demo.evaluate(()=>{office99.freeze();return {...office99.snapshot(),match:office99.sim.match,zone:office99.sim.lastStop}});
 };
 for(const [index,url] of markers.entries()){
  const snap=await open(url);assert.equal(snap.zone,index);
  assert.equal(new URL(url).searchParams.get('hero'),snap.id);
  notes.links.push({index,id:snap.id,p:snap.p,selected:snap.selected??''});
 }
 for(const [k,c] of notes.chapters.entries()){
  if(c.left){
   for(const href of [c.left,c.href]){
    const link=new URL(href,file);
    await demo.goto(link.href);await demo.waitForFunction(()=>window.office99&&!office99.snapshot().busy);
    assert.equal(await demo.evaluate(()=>office99.snapshot().id),link.searchParams.get('subject'));
   }
   continue;
  }
  const scene=await open(new URL(c.href,file).href);
  assert.equal(scene.id,new URL(c.href,file).searchParams.get('hero'));assert.equal(scene.match,[18,19].includes(k));
  if([12,13,14].includes(k)){
   await demo.locator('[data-slot="'+(k===13?2:3)+'"]').click();
   const trial=await demo.evaluate(()=>{for(let n=0;n<13;n++)office99.step(4);
    const {damage,count,links,indirect,objects}=office99.sim.batch||{};
    return {damage,count,links,indirect,objects,log:office99.sim.log.slice(0,10)};
   });
   console.log('result',k,JSON.stringify(trial).slice(0,220));notes.demos.push(trial);
   if(k<=13){
    assert(await demo.locator('#report').isVisible());await demo.locator('#reset').click();
    assert.equal(await demo.evaluate(()=>office99.sim.selected?.art),k===12?'crate':'cart');
   }
   if(k===12)assert.equal(trial.objects,3);
   if(k===13)assert(trial.log.some(x=>JSON.stringify(x).includes('推移'))&&trial.log.some(x=>JSON.stringify(x).includes('固定')));
   if(k===14)assert.deepEqual([trial.objects,trial.links,trial.count,trial.indirect,trial.damage],[4,3,1,520,186]);
  }
  if(k===16||k===17)assert.equal(scene.selected,k===16?'审计巨蟹':'咖啡锅炉');
 }
 await demo.close();
 assert.equal(errors.length,0);
 fs.writeFileSync(out+'/gallery.json',JSON.stringify(notes,null,2));
 console.log('PASS',notes.chapters.length,notes.links.length);
},'gallery');
