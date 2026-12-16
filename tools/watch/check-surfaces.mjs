/** Check imported static primitives and the assembled scene separately. AABB
 * overlap alone cannot distinguish contact from a shared visible plane. */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const identity=[1,0,0,0,1,0,0,0,1,0,0,0], eps=2e-6;
function triangles(data,mat=identity){
 const tris=[],min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(let i=0;i<data.length;i+=9){
  const p=[];
  for(let j=i;j<i+9;j+=3){
   const [x,y,z]=[data[j],data[j+1],data[j+2]];
   for(let axis=0;axis<3;axis++){
    const value=x*mat[axis]+y*mat[3+axis]+z*mat[6+axis]+mat[9+axis];
    min[axis]=Math.min(min[axis],value);max[axis]=Math.max(max[axis],value);
    p.push(value);
   }
  }
  const [a,b,c,d,e,f]=[p[3]-p[0],p[4]-p[1],p[5]-p[2],p[6]-p[0],p[7]-p[1],p[8]-p[2]];
  const n=[b*f-c*e,c*d-a*f,a*e-b*d],len=Math.hypot(...n);
  if(len<1e-11)continue;
  for(let k=0;k<3;k++)n[k]/=len;
  const axis=n.map(Math.abs).indexOf(Math.max(...n.map(Math.abs)));
  const x=(axis+1)%3,y=(axis+2)%3;
  const u=[p[x],p[y],p[x+3],p[y+3],p[x+6],p[y+6]];
  const dot=n[0]*p[0]+n[1]*p[1]+n[2]*p[2];
  tris.push({n,dot,u,p,key:axis*2+Number(n[axis]>0),lo:Math.min(u[0],u[2],u[4]),hi:Math.max(u[0],u[2],u[4]),top:Math.min(u[1],u[3],u[5]),bottom:Math.max(u[1],u[3],u[5])});
 }
 const obj={tris,min,max};for(const t of tris)t.owner=obj;return obj;
}
function gaps(a,b){
 for(let i=0;i<6;i+=2){
  const x=a[i+1]-a[(i+3)%6],y=a[(i+2)%6]-a[i],pad=eps*Math.hypot(x,y);
  const a0=x*a[i]+y*a[i+1],a1=x*a[(i+4)%6]+y*a[(i+5)%6],b0=x*b[0]+y*b[1],b1=x*b[2]+y*b[3],b2=x*b[4]+y*b[5];
  if(Math.min(a0,a1)+pad>=Math.max(b0,b1,b2)||Math.max(a0,a1)-pad<=Math.min(b0,b1,b2))return true;
 }
 return false;
}
function compare(a,b=a,tol=eps){
 const clip=(a,b)=>a.tris.filter(t=>{
  const k=t.key>>1,x=(k+1)%3,y=(k+2)%3;
  if(t.lo>b.max[x]+tol||t.hi<b.min[x]-tol||t.top>b.max[y]+tol||t.bottom<b.min[y]-tol)return false;
  return Math.min(t.p[k],t.p[k+3],t.p[k+6])<=b.max[k]+tol && Math.max(t.p[k],t.p[k+3],t.p[k+6])>=b.min[k]-tol;
 });
 const rows=a===b?a.tris:clip(a,b).concat(clip(b,a));
 if(a!==b)for(const t of rows)t.second=t.owner===b;
 rows.sort((x,y)=>x.key-y.key||x.lo-y.lo);
 let overlaps=0,sample=null;
 for(let i=0;i<rows.length;i++){
  const u=rows[i];
  for(let j=i+1;j<rows.length;j++){
   const v=rows[j];
   if(v.key!==u.key||v.lo>=u.hi-eps)break;
   if(a!==b&&!!u.second===!!v.second||v.top>=u.bottom-eps||u.top>=v.bottom-eps)continue;
   if(Math.abs(v.n[0]-u.n[0])+Math.abs(v.n[1]-u.n[1])+Math.abs(v.n[2]-u.n[2])>.0001)continue;
   const d=k=>Math.abs(u.n[0]*v.p[k]+u.n[1]*v.p[k+1]+u.n[2]*v.p[k+2]-u.dot);
   if(d(0)>tol||d(3)>tol||d(6)>tol||gaps(u.u,v.u)||gaps(v.u,u.u))continue;
   overlaps++;
   sample??={plane:u.key,point:u.p.slice(0,3),other:v.p.slice(0,3),gap:d(0)};
  }
 }

 return {overlaps,sample};
}
function sources(file){
 const content=fs.readFileSync(file),bin=file.endsWith('.glb'),offset=bin?20+content.readUInt32LE(12):0;
 const doc=JSON.parse(bin?content.subarray(20,offset):content);
 const buffers=doc.buffers.map(b=>b.uri?fs.readFileSync(path.join(path.dirname(file),b.uri)):content.subarray(offset+8));
 function fetch(id){
  const a=doc.accessors[id],b=doc.bufferViews[a.bufferView],bytes=buffers[b.buffer],n={VEC3:3,SCALAR:1}[a.type],Type={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
  assert(!a.sparse&&n&&Type&&(!b.byteStride||b.byteStride===Type.BYTES_PER_ELEMENT*n),file);
  return new Type(bytes.buffer,bytes.byteOffset+(b.byteOffset||0)+(a.byteOffset||0),a.count*n);
 }
 return doc.meshes.map(mesh=>{
  const values=[];
  for(const p of mesh.primitives){
   assert.equal(p.mode??4,4);
   const v=fetch(p.attributes.POSITION),index=p.indices==null?null:fetch(p.indices);
   if(index)for(const j of index)values.push(v[3*j],v[3*j+1],v[3*j+2]);else for(const f of v)values.push(f);
  }
  return [mesh.name,values];
 });
}
function assets(directory){
 const paths=fs.readdirSync(directory,{recursive:true}).filter(f=>!f.startsWith('.')&&/\.gl(b|tf)$/.test(f)).sort();
 let meshes=0,faces=0;
 const issues=[];
 for(const file of paths)for(const [name,data] of sources(path.join(directory,file))){
  meshes++;faces+=data.length/9;
  const result=compare(triangles(data));
  if(result.overlaps)issues.push({file,name,...result});
 }
 return {files:paths.length,meshes,faces,issues};
}
function instances(directory){
 const {meshes,groups}=JSON.parse(fs.readFileSync(path.join(directory,'scenes.json')));
 const buf=fs.readFileSync(path.join(directory,'faces.bin'));
 const get=id=>new Float32Array(buf.buffer,buf.byteOffset+meshes[id][0],meshes[id][1]/4);
 const audit=new Map(),report={groups:Object.keys(groups).length,meshes:Object.keys(meshes).length,instances:0,faces:0,issues:[]};
 for(const [scene,items] of Object.entries(groups)){
  if(items.length>1000)console.log('start',scene,items.length);
  const tol=['island','arena'].includes(scene)?.0001:.000035;
  const list=items.map(([name,id,transform])=>{
   const values=get(id);
   report.faces+=values.length/9;report.instances++;
   if(!audit.has(id)){
    const result=compare(triangles(values));
    if(result.overlaps)report.issues.push({scene,name,...result});
    audit.set(id,result);
   }
   // Lazy world-space triangles. Most pairs have disjoint bounds.
   const info=audit.get(id);
   if(!info.corners){
    const {min,max}=triangles(values);
    info.corners=Array.from({length:8},(_,i)=>[0,1,2].map(k=>(i&(1<<k)?max:min)[k]));
   }
   const points=info.corners.map(([x,y,z])=>[0,1,2].map(k=>transform[k]*x+transform[3+k]*y+transform[6+k]*z+transform[9+k]));
   return {min:[0,1,2].map(k=>Math.min(...points.map(p=>p[k]))),max:[0,1,2].map(k=>Math.max(...points.map(p=>p[k]))),name,id,transform};
  }).sort((a,b)=>a.min[0]-b.min[0]);
  const world=a=>a.geometry??=triangles(get(a.id),a.transform);
  for(let i=0;i<list.length;i++){
   if(i%300===0&&items.length>1000)console.log(scene,i,'/',items.length,new Date().toISOString());
   const a=list[i];
   for(let j=i+1;j<list.length;j++){
    const b=list[j];if(a.max[0]<b.min[0]-tol)break;
    if([1,2].some(k=>a.max[k]<b.min[k]-tol||b.max[k]<a.min[k]-tol))continue;
    const result=compare(world(a),world(b),tol);
    if(result.overlaps)report.issues.push({scene,name:a.name,second:b.name,...result});
   }
   delete a.geometry;
  }
  if(list.length>1000)console.log(scene,items.length,report.issues.length);
 }
 return report;
}
const sample=triangles([0,0,0,1,0,0,0,1,0]);
assert(compare(sample,triangles([0,1,0,1,0,0,1,1,0])).overlaps===0);
assert(compare(sample,triangles([0,.2,0,1,.2,0,0,1.2,0])).overlaps===1);
assert(compare(sample,triangles([0,.2,0,0,1.2,0,1,.2,0])).overlaps===0);
const [kind,source,dest]=process.argv.slice(2);
assert(['assets','instances'].includes(kind)&&source&&dest);
const result=kind==='assets'?assets(source):instances(source);
fs.writeFileSync(dest,JSON.stringify(result,null,2)+'\n');
console.log({...result,issues:result.issues.length},'overlapping triangle pairs',result.issues.reduce((n,v)=>n+v.overlaps,0));
if(!process.argv.includes('--report-only'))assert.equal(result.issues.length,0,'Inspect the overlapping planes in '+dest);
