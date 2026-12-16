/** Blender production build and topology checks, no imports into the editor project. */
import path from 'node:path';
import {readFile, mkdir, writeFile, copyFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'../..');
const home=path.resolve(process.env.WATCH_ROOT);
assert(/^watch-[a-z0-9-]+$/.test(path.relative(path.join(root,'.runtime'),home)));
const blender=process.env.BLENDER||(process.platform==='darwin'?'/Applications/Blender.app/Contents/MacOS/Blender':'blender');
const sha=a=>createHash('sha256').update(a).digest('hex');
const info={};
let reference;
for(const t of ['studio','balanced','light']){
 const folder=path.join(home,'work/models',t);
 await mkdir(folder,{recursive:true});
 const r=spawnSync(blender,['--background','--factory-startup','--threads','5','--python-exit-code','2','--python','art/watch/build.py'],{cwd:root,env:{...process.env,OFFICE99_TIER:t},encoding:'utf8'});
 await writeFile(path.join(home,'logs','models-'+t+'.log'),r.stdout+r.stderr);
 assert.equal(r.status,0,(r.stdout+r.stderr).slice(-950));
 const meta=JSON.parse(await readFile(path.join(folder,'crew.json')));
 const glb=await readFile(path.join(folder,'crew.glb'));
 const entities=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)));
 const names=entities.nodes.map(n=>n.name).sort();
 assert.equal(names.length,new Set(names).size);
 assert.equal(names.length,Object.values(meta).reduce((s,v)=>s+v.meshes,0));
 if(reference)assert.deepEqual(names,reference);else reference=names;
 const aabbs={};
 for(const n of entities.nodes){
   const mesh=entities.meshes[n.mesh];assert.equal(mesh.primitives.length,1);
   const att=mesh.primitives[0].attributes;
   for(const key of ['POSITION','NORMAL','COLOR_0','TEXCOORD_0'])assert(att[key]!=null,key);
   const {min,max}=entities.accessors[att.POSITION];
   for(let i=0;i<3;i++)assert(Number.isFinite(min[i])&&max[i]>min[i],n.name);
   const unit=/_(intact|damaged|armed|open)$|__Store[012]$/.test(n.name);
   const size=unit?[1,1,1]:/__Desk_/.test(n.name)?[1.65,1.10,1]:/__(Paper|Pool)Desk$/.test(n.name)?[1.65,.955,1]:null;
   if(size)for(let i=0;i<3;i++){
     const a=(i===1?0:-.5)*size[i],b=a+size[i];
     assert(min[i]>=a-.0001&&max[i]<=b+.0001,n.name+' out of bounds');
   }
   aabbs[n.name]=[min,max];
 }
 const all=Object.values(meta).flatMap(m=>Object.values(m.voxel));
 assert(all.every(k=>k.flat&&k.quads>0&&k.cells>0));
 const sum=k=>all.reduce((n,d)=>n+d[k],0);
 const record={pieces:names.length,triangles:sum('quads')*2,cells:sum('cells'),beforeMerge:sum('exposed')*2,bytes:glb.length,sha256:sha(glb)};
 console.log(new Date().toISOString(),t,record);info[t]=record;
 await writeFile(path.join(home,'evidence','aabb-'+t+'.json'),JSON.stringify(aabbs,null,2));
 if(t==='studio'&&process.env.WATCH_UPDATE_EDITOR==='1')await copyFile(path.join(folder,'crew.glb'),path.join(root,'client/watch/watch.glb'));
}
assert(info.studio.triangles>info.balanced.triangles && info.balanced.triangles>info.light.triangles);
await writeFile(path.join(home,'evidence/models.json'),JSON.stringify(info,null,2)+'\n');
