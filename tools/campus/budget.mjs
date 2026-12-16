import {local,uri,playable,out} from './chrome.mjs';
import fs from 'node:fs';
const report=[];
await local(async p=>{
 await p.goto(uri(playable)+'?hero=printer&zone=10');
 await p.waitForFunction(()=>window.office99?.sim?.t>0);
 await p.evaluate(()=>office99.freeze());
 for(const [width,height]of [[844,390],[1280,720],[390,844]]){
  await p.setViewportSize({width,height});
  const row=await p.evaluate(async()=>{
   const api=office99,{view:v,sim:s}=api;
   await v.prepare(s,0);v.resize();v.draw(s,null,null,true);
   let active='',detail={},parts={},names={};
   const add=(group,n)=>detail[group]=(detail[group]||0)+n;
   const slab=new Set(v.yard.list.map(y=>y.o)),all=new Map();
   for(const a of s.everyone)v.rigs.get(a.id).root.traverse(m=>{if(m.isMesh)all.set(m,a)});
   const results=[];
   v.scene.traverse(m=>{
    if(!m.isMesh)return;
    const fn=m.onBeforeRender;
    m.onBeforeRender=function(...args){
     const u=all.get(m),stack=m.isInstancedMesh?m.count:1,g=m.geometry;
     const t=(g.index?g.index.count:g.attributes.position.count)/3*stack;
     let k=u?u===s.p?'self':u.kind:slab.has(m)?'scenery':'fx';add(k,t);
     if(u){parts[u.art]=(parts[u.art]||0)+t;names[u.id]??={art:u.art,x:Math.round(v.point(u).x),y:Math.round(v.point(u).y),tris:0};names[u.id].tris+=t}
     return fn.apply(m,args);
    };
   });
   for(const key of [10,0,1,2,6]){
    detail={};parts={};names={};s.jump(key);v.draw(s,null,null,true);
    const {triangles,calls}=v.inspect();results.push({key,triangles,calls,detail,parts,names});
   }
   return results;
  });
  for(const q of row)console.log(width+' '+q.key,q.triangles,q.calls,JSON.stringify(q.detail),q.key===10?JSON.stringify(q.parts):'');
  report.push({width,height,row});await p.reload();await p.waitForFunction(()=>window.office99?.sim.t>0);await p.evaluate(()=>office99.freeze());
 }
 fs.writeFileSync(out+'/budget'+(process.env.REV||'')+'.json',JSON.stringify(report,null,2));
},'budget');
