import fs from 'node:fs';
import {local,work,out,base} from './chrome.mjs';
import {compile} from './build.mjs';
const script=await compile('studio.js',false);
await local(async p=>{
 await p.setContent('<!DOCTYPE html><html lang="zh"><meta charset=utf-8><style>*{margin:0}canvas{display:block;width:100vw;height:100vh}</style><canvas></canvas>');
 await p.addScriptTag({content:script});
 const meta=await p.evaluate(async()=>{
  const v=window.v=new CampusView(document.querySelector('canvas'),true);
  const s=window.s=new Campus('printer');
  await v.prepare(s,2);v.resize(1440,900,1);
  return [v.yard.n,s.everyone.length];
 });
 console.log('loaded',meta);
 const rows=[];
 for(const [key,place,shot,hero,tier,seq]of [
  ['garden',0],['river',1],['pool',2],['hot',3],['street',4],['post',7],['base',6],['lane',5],
  ['close',0,[-35.5,7.2,16.5,1.12,.25,.56,true],'guardian'],['mobile',0,null,'barista',0],
  ['hit',0,[-36.8,7.2,16.7,1.15,.12,.72,true],'printer',2,1],
  ...[['cold',-29,-6.5],['ember',6.7,32.8],['gate',-34.4,34.6],['door',30.4,48.91],
   ['ferry',-50.35,-46.3],['ford',-19,-15.4],['coin',45.6,49.7],['brush',-42,-37.8]].map(
    ([key,x,z])=>[key,{x,z},null,'mechanic']),
  ['all',0,[0,0,147,.3,0,1.536,true],'mechanic',1]]){
   if(process.env.SHOTS&&!process.env.SHOTS.split(',').includes(key))continue;
   const frame=await p.evaluate(async({place,shot,hero,tier,seq,key})=>{
    const s=window.s=new Campus(hero,{place});const v=window.v;
    await v.prepare(s,tier??2);
    v.resize(key==='all'?1824:1440,key==='all'?1824:900,1);
    if(seq){s.request(3,{x:-34.42,z:5});for(let j=0;j<23;j++){s.advance();if(j>14)v.draw(s,null,shot,true)}}
    v.draw(s,null,shot,true);
    return {metrics:v.inspect(),uri:v.canvas.toDataURL('image/jpeg',.94)};
   },{place,shot,hero,tier,seq,key});
   fs.writeFileSync(out+'/'+key+'.jpg',Buffer.from(frame.uri.split(',')[1],'base64'));
   console.log(key,frame.metrics.calls,frame.metrics.triangles,frame.metrics.chips,new Date().toISOString());
   rows.push({key,...frame.metrics});
 }
 fs.writeFileSync(out+'/plates.json',JSON.stringify(rows,null,2));
},'plates');
