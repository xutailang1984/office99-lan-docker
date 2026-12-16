// Repackage Office99's authored Blender meshes as independent, offline-ready previews.
// The source uses axis-aligned quads and flat vertex colors. Validate before packing.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import path from 'node:path';
const input=process.env.LINEUP_GEOMETRY;
assert(input, 'Set LINEUP_GEOMETRY to the output root of tools/lineup/blender.py');
const control=process.env.OFFICE99_FACE_CONTROL==='1';
if(control)assert.equal(path.basename(input),'control');
const dir=control?path.join(input,'assets')+path.sep:'docs/lineup/assets/';
mkdirSync(dir,{recursive:true});
const counts={},pivots={};
for(const tier of (control?['studio']:['studio','light'])){
const b=readFileSync(path.join(input,tier,'crew.glb'));
const end=20+b.readUInt32LE(12),g=JSON.parse(b.subarray(20,end));
assert.equal(b.subarray(0,4).toString(),'glTF');
assert.equal(b.readUInt32LE(4),2);
function get(i,dim,t=Float32Array){
  const a=g.accessors[i],v=g.bufferViews[a.bufferView];
  assert(!v.byteStride&&!a.sparse&&a.componentType===(t===Float32Array?5126:5123));
  return new t(b.buffer,b.byteOffset+end+8+(a.byteOffset||0)+(v.byteOffset||0),a.count*dim);
}
const toByte=x=>Math.round((x<=.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055)*255);
const records={};
let total=0,validated=0;
const pitch=tier==='studio'?160:320;
const source=JSON.parse(readFileSync(path.join(input,tier,'crew.json'),'utf8'));
const plans=JSON.parse(readFileSync(path.join(input,tier,'studs.json'),'utf8'));
for(const node of g.nodes){
  const m=g.meshes[node.mesh];
  assert(!node.matrix&&!node.scale&&!node.rotation&&!node.translation&&m&&m.primitives.length===1);
  const [id,key]=node.name.split('__');
  const unit=key==='Face'&&!control?pitch/2:pitch;
  assert.equal(source[id].voxel[key].pitch,unit/10000);
  assert.equal(plans[node.name].scale,320/unit);
  const p=m.primitives[0],a=p.attributes,x=get(a.POSITION,3),n=get(a.NORMAL,3),c=get(a.COLOR_0,4,Uint16Array),idx=get(p.indices,1,Uint16Array),uv=get(a.TEXCOORD_0,2);
  const count=x.length/3;assert.equal(count%4,0);
  assert.equal(idx.length,1.5*count);assert.equal(c.length,4*count);assert.equal(n.length,x.length);
  const out=Buffer.alloc(count*13);
  for(let i=0;i<idx.length;i++)assert.equal(idx[i],Math.floor(i/6)*4+[0,1,2,0,2,3][i%6]);
  for(let i=0;i<count;i++){
    const base=i*13;
    let norm=0;
    for(let k=0;k<3;k++){
      const units=x[i*3+k]*10000/unit,val=n[i*3+k];
      assert(Math.abs(units-Math.round(units))<1e-4,node.name+' off lattice');
      assert(Math.abs(val-Math.round(val))<1e-5,node.name+' smooth normal');
      assert(Math.abs(val-n[3*(i-i%4)+k])<1e-5,node.name+' non-planar face');
      norm+=Math.abs(val);
    }
    assert(Math.abs(norm-1)<1e-5,node.name+' invalid facet');
    validated++;
    out[base+12]=Math.round(uv[2*i]*255);
    for(let k=0;k<3;k++){
      out.writeInt16LE(Math.round(x[i*3+k]*10000),base+k*2);
      out.writeInt8(Math.round(n[i*3+k]*127),base+6+k);
      out[base+9+k]=toByte(c[i*4+k]/65535);
    }
  }
  const h=records[id]??={parts:[],blocks:[],anchors:{}};
  h.anchors[key]=plans[node.name].anchor;
  h.parts.push([key,count]);h.blocks.push(out);total+=count;
}
assert.equal(Object.keys(records).length,10);
for(const h of Object.values(records)){
  h.data=gzipSync(Buffer.concat(h.blocks),{level:9}).toString('base64');delete h.blocks;
}
const all=Object.entries(records).flatMap(([id,r])=>r.parts.map(([k])=>id+'__'+k)).sort();
if(tier==='light')assert.deepEqual(all,pivots.studio);
pivots[tier]=all;
const file='/* Blender crew.glb · SHA-256 '+createHash('sha256').update(b).digest('hex')+' */\nglobalThis.'+(tier==='studio'?'O99_MESH':'O99_LIGHT')+'='+JSON.stringify(records)+';\n';
writeFileSync(dir+(tier==='studio'?'models':'mobile')+'.js',file);
const stats=Object.values(source).flatMap(v=>Object.values(v.voxel));
assert.equal(stats.length,g.nodes.length);
assert(stats.every(v=>[pitch/1e4,pitch/2e4].includes(v.pitch)&&v.flat&&v.cells>0&&v.exposed>=v.quads));
assert.equal(stats.reduce((n,s)=>n+s.quads*4,0),validated);
const sum=k=>stats.reduce((n,s)=>n+s[k],0);
assert.equal(stats.filter(v=>v.pitch===pitch/20000).length,control?0:6);
counts[tier]={gridMM:pitch/10,faceMM:pitch/(control?10:20),cells:sum('cells'),exposed:sum('exposed'),operations:sum('operations'),verifiedVertices:validated,sha256:createHash('sha256').update(b).digest('hex'),heroes:Object.keys(records).length,parts:g.nodes.length,vertices:total,triangles:total/2,bytes:Buffer.byteLength(file),headMM:Math.round(source.printer.voxel.Head.pitch*1000),
 byId:Object.fromEntries(Object.entries(source).map(([id,s])=>[id,{parts:s.meshes,triangles:s.triangles,cells:Object.values(s.voxel).reduce((n,p)=>n+p.cells,0)}]))};
console.log({tier,heroes:counts[tier].heroes,parts:g.nodes.length,triangles:total/2,bytes:file.length});
}
writeFileSync(control?path.join(input,'geometry.json'):'docs/lineup/geometry.json',JSON.stringify(counts,null,2)+'\n');
