// Copy the Blender glTF mesh streams losslessly. Attach pivots and sample the same
// rigid-body animation as the WebGL review at 30 Hz, including the exact last pose.
import {readFileSync as read,writeFileSync as write,mkdirSync as mkdir} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Scene,Vector3,Quaternion,Box3} from 'three';
import {painter} from './paint.js';
import {storyboard,length} from './story.js';
import {actor} from './rig.js';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/assets/models.js';
import '../../docs/lineup/assets/mobile.js';
const base=process.env.LINEUP_GEOMETRY;
assert(base);
const profile={},fps=30,frames=1+Math.round(fps*length);
const d=painter(new Scene());
const meshes=new Map(),samples={};
function save(id,tier,src,data,model,folder,index){
 const title=O99_ROSTER.heroes[id].name;
 const gltf={asset:{version:'2.0',generator:'Office99 | Blender voxel mesh and rigid pose export'},scene:0,scenes:[{name:id,nodes:[0]}],nodes:[],meshes:[],materials:[{name:'OfficeInk',doubleSided:false,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.84,baseColorFactor:[1,1,1,1]}}],animations:[],accessors:[],bufferViews:[],buffers:[]};
 const chunks=[];
 let size=0;
 function add(buf,template={}){
  const view={...template,buffer:0,byteOffset:size,byteLength:buf.length};
  const pad=Buffer.alloc((4-buf.length%4)%4);
  chunks.push(buf,pad);size+=buf.length+pad.length;
  return gltf.bufferViews.push(view)-1;
 }
 function copy(i){
  const a=src.accessors[i],v=src.bufferViews[a.bufferView],start=v.byteOffset||0;
  return gltf.accessors.push({...a,bufferView:add(data.subarray(start,start+v.byteLength),v)})-1;
 }
 const lookup=new Map();
 for(const n of src.nodes.filter(x=>x.name.startsWith(id+'__'))){
  const old=src.meshes[n.mesh],prim=old.primitives.map(p=>({
    ...p,indices:copy(p.indices),material:0,
    attributes:Object.fromEntries(Object.entries(p.attributes).map(([k,v])=>[k,copy(v)]))
  }));
  const short=n.name.split('__')[1];
  lookup.set(short,gltf.meshes.push({name:short,primitives:prim})-1);
 }
 assert.equal(lookup.size,index[id].meshes);
 const root=model.root;
 const nodes=[];
 root.traverse(n=>{if(!n.isMesh)nodes.push(n)});
 for(const [i,n]of nodes.entries()){
  const child=n.children.filter(o=>!o.isMesh);
  const mesh=n.children.filter(o=>o.isMesh);
  assert(mesh.length<=1);
  const label=i===0?'Motion':i===1?'Body':i===2?'Squash':mesh[0]?.name||('Joint'+i);
  const node={name:label};
  if(mesh.length)node.mesh=lookup.get(label);
  if(child.length)node.children=child.map(c=>nodes.indexOf(c));
  assert(node.children?.every(x=>x>i)??true);
  gltf.nodes.push(node);
 }
 const streams=gltf.nodes.flatMap(el=>el.mesh===undefined?[]:[el.mesh]);
 assert.equal(new Set(streams).size,lookup.size);
 assert(streams.every(s=>Number.isInteger(s)));
 function floats(values,width){
  assert(values.every(Number.isFinite));
  const b=Buffer.from(Float32Array.from(values).buffer);
  const value={bufferView:add(b),componentType:5126,count:values.length/width,type:width===1?'SCALAR':'VEC'+width};
  if(width===1){value.min=[0];value.max=[Float32Array.from([length])[0]]}
  return gltf.accessors.push(value)-1;
 }
 const input=floats(Array.from({length:frames},(_,i)=>i/fps),1);
 const box=new Box3(),clips=[];
 for(const outcome of [false,true]){
  const anim={name:outcome?'Counter':'Combo',channels:[],samplers:[]};
  const expected={};
  const values=nodes.map(()=>({translation:[],rotation:[],scale:[]}));
  let initialX,initialZ;
  for(let i=0;i<frames;i++){
   const t=i/fps;
   d.starts();const p=storyboard(id,d,t,outcome,false);d.finish();
   if(!i){initialX=p.x;initialZ=p.z}
   p.x-=initialX;p.z-=initialZ;
   model.pose(p,p.clock);root.updateMatrixWorld(true);
   box.expandByObject(root);
   {
    const meshSet={};
    root.traverse(m=>{
      if(!m.isMesh)return;
      meshSet[m.name]=m.matrixWorld.elements.map(x=>+x.toFixed(6));
    });
    expected[i]=meshSet;
   }
   nodes.forEach((n,j)=>{
    const v=values[j];
    v.translation.push(...n.position.toArray());v.scale.push(...n.scale.toArray());
    const rot=n.quaternion.clone().normalize();
    if(i&&new Quaternion().fromArray(v.rotation,v.rotation.length-4).dot(rot)<0)rot.set(-rot.x,-rot.y,-rot.z,-rot.w);
    v.rotation.push(...rot.toArray());
   });
  }
  values.forEach((v,j)=>{
   for(const [key,arr] of Object.entries(v)){
    const width=key==='rotation'?4:3,first=arr.slice(0,width);
    if(!outcome)gltf.nodes[j][key]=first;
    const different=arr.some((n,i)=>Math.abs(n-gltf.nodes[j][key][i%width])>1e-6);
    // Even a fixed local value must reset the previous clip's pose.
    if(!different&&!outcome)continue;
    if(!different&&outcome&&!gltf.animations[0].channels.some(k=>k.target.node===j&&k.target.path===key))continue;
    const sampler=anim.samplers.push({input,output:floats(arr,width),interpolation:'LINEAR'})-1;
    anim.channels.push({sampler,target:{node:j,path:key}});
   }
  });
  assert(anim.channels.length>=10);
  gltf.animations.push(anim);
  samples[id+'-'+anim.name]=expected;
  clips.push({name:anim.name,tracks:anim.channels.length,frames,seconds:length});
 }
 gltf.buffers[0]={byteLength:size};
 const json=Buffer.from(JSON.stringify(gltf));
 const text=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
 const header=Buffer.alloc(20);
 header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(size+text.length+28,8);
 header.writeUInt32LE(text.length,12);header.write('JSON',16);
 const binary=Buffer.alloc(8);binary.writeUInt32LE(size,0);binary.write('BIN\0',4);
 const out=Buffer.concat([header,text,binary,...chunks]);
 assert.equal(out.length,header.readUInt32LE(8));
 const digest=createHash('sha256').update(out).digest('hex');
 write(join(folder,id+'.glb'),out);
 const span=box.getSize(new Vector3()).toArray();assert(span.every(x=>x>0&&x<28));
 return {title,tier,meshCount:lookup.size,nodes:nodes.length,clips,span:span.map(x=>+x.toFixed(3)),sha256:digest};
}
for(const tier of ['studio','light']){
 const dir=join(base,tier),folder=join(dir,'actors');
 mkdir(folder,{recursive:true});
 const blob=read(join(dir,'crew.glb')),end=20+blob.readUInt32LE(12),data=blob.subarray(end+8);
 const src=JSON.parse(blob.subarray(20,end)),index=JSON.parse(read(join(dir,'crew.json'),'utf8'));
 const table={};
 for(const id of Object.keys(O99_ROSTER.heroes)){
  const model=await actor(id,tier==='light');
  const meta=save(id,tier,src,data,model,folder,index);
  console.log(new Date().toISOString(),tier,id,meta.meshCount,meta.clips.map(c=>c.tracks),meta.span);
  if(meshes.has(id))assert.deepEqual(meta.clips,meshes.get(id));
  meshes.set(id,meta.clips);table[id]=meta;
 }
 profile[tier]=table;
 write(join(folder,'motions.json'),JSON.stringify(table,null,2)+'\n');
}
if(process.env.LINEUP_OUTPUT)write(join(process.env.LINEUP_OUTPUT,'motions.json'),JSON.stringify(profile,null,2)+'\n');
write(join(base,'poses.json'),JSON.stringify(samples));
console.log('DONE',Object.keys(profile).length,meshes.size);
