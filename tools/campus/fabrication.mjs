import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {compile} from './build.mjs';
import {local,work,out,base} from './chrome.mjs';
import '../../docs/lineup/assets/models.js';
import '../../docs/lineup/assets/mobile.js';
const code=await compile('fabrication.js',false);
export const destination=work+'/sources',godot=destination+'/Godot',blender=destination+'/Blender';
fs.mkdirSync(godot,{recursive:true});fs.mkdirSync(blender,{recursive:true});
const store=(file,data)=>fs.writeFileSync(godot+'/'+file,data);
const copy=(a,b)=>fs.copyFileSync(a,b);
const rolled=JSON.parse(fs.readFileSync(work+'/campus-forms.js','utf8').replace(/^globalThis\.O99_FORMS=/,'').slice(0,-1));
await local(async p=>{
 await p.setContent('<html lang="zh"><head><meta charset="utf-8"></head></html>');
 await p.addScriptTag({content:code});
 const data=await p.evaluate(()=>fabricate());
 assert.equal(data.units.length,189);assert.equal(data.blocks.length,41463);
 assert.equal(data.units.filter(u=>u.site).length,24);assert.equal(data.walls.length,104);
 assert.equal(data.grass.length,68);
 const parts=[],bytes=[];
 let offset=0;
 const add=(bundle,unit,tag='')=>{
  const raw=gunzipSync(Buffer.from(bundle.data,'base64'));
  const before=offset;
  for(const [name,n] of bundle.parts){
   parts.push([tag+name,n,offset,unit]);
   offset+=n*13;
  }
  assert.equal(offset-before,raw.length);bytes.push(raw);
 };
 add(rolled,5000);
 for(const [id,name]of data.catalog){
  assert(data.actors[id].length===O99_MESH[id].parts.length,id);
  add(O99_MESH[id],10000,'studio__'+id+'__');
  add(O99_LIGHT[id],10000,'light__'+id+'__');
 }
 const labels=new Set(parts.map(r=>r[0]));assert.equal(labels.size,parts.length);
 for(const u of data.units)for(const [code]of u.parts)assert(labels.has(code+'@0'));
 for(const [id,list]of Object.entries(data.actors))for(const [node,mat]of list){
  for(const tier of ['studio','light'])assert(labels.has(tier+'__'+id+'__'+node));
  assert(mat.every(Number.isFinite));
 }
 const metadata={...data,parts,detachable:rolled.detachable,restore:rolled.restore,grid:JSON.parse(fs.readFileSync(out+'/surfaces.json')).inventory};
 store('garden.json',JSON.stringify(metadata));store('surfaces.bin',Buffer.concat(bytes));
 const report={units:data.units.length,blocks:data.blocks.length,heroes:data.catalog.length,parts:parts.length,bytes:offset,shells:rolled.parts.length};
 fs.writeFileSync(out+'/editable.json',JSON.stringify(report,null,2));
 console.log('Studio',report);
},'fabrication');
for(const f of ['crew.blend','crew.glb','crew.json','studs.json'])copy(work+'/workshop/'+f,blender+'/'+f);
for(const f of ['project.godot','gallery.tscn','gallery.gd'])if(fs.existsSync(import.meta.dirname+'/inspection/'+f))copy(import.meta.dirname+'/inspection/'+f,godot+'/'+f);
copy('docs/lineup/assets/THREE-LICENSE.txt',destination+'/THREE-LICENSE.txt');
