/** Validate the final Blender GLB, independent of the native voxelizer.
 * Each independent grid layer has a known pitch, plus a rigid sublattice shift.
 * Verify integer corners, sorted axis-aligned triangle pairs, exposed area,
 * and the total occupied volume via the signed surface integral. */
import fs from 'node:fs';
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {fileURLToPath} from 'node:url';

const base=path.resolve(import.meta.dirname,'../..');
const primary=path.join(base,'client/nightshift/assets');
const metadata=path.join(base,'art/nightshift');
const sum=(a,b)=>a+b;
function verify(file,directory,art){
  const data=fs.readFileSync(path.join(directory,file+'.glb'));
  const meta=JSON.parse(fs.readFileSync(path.join(art,file+'.json')));
  assert.equal(data.subarray(0,4).toString(),'glTF');
  assert.equal(data.readUInt32LE(4),2);
  assert.equal(data.readUInt32LE(8),data.length);
  const end=20+data.readUInt32LE(12);
  const doc=JSON.parse(data.subarray(20,end));
  const view=(index,type)=>{
    const a=doc.accessors[index],entry=doc.bufferViews[a.bufferView],size={VEC2:2,VEC3:3,VEC4:4,SCALAR:1}[type];
    assert.equal(a.type,type);
    assert(!entry.byteStride&&!a.sparse);
    const cls={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
    assert(cls);
    return new cls(data.buffer,data.byteOffset+end+8+(entry.byteOffset||0)+(a.byteOffset||0),a.count*size);
  };
  let cells=0,exposed=0,quads=0,triangles=0,vertices=0,maxError=0;
  const seen=new Set();
  for(const mesh of doc.meshes){
    const [group,key]=mesh.name.split('__'),record=meta[group]?.voxel[key];
    assert(record&&!seen.has(mesh.name),mesh.name);
    seen.add(mesh.name);
    assert.equal(mesh.primitives.length,1);
    const p=mesh.primitives[0],attr=p.attributes;
    assert((p.mode??4)===4);
    const v=view(attr.POSITION,'VEC3'),u=view(attr.TEXCOORD_0,'VEC2'),idx=view(p.indices,'SCALAR');
    assert.equal(u.length/2,v.length/3);
    assert.equal(idx.length,record.quads*6);
    assert.equal(view(attr.NORMAL,'VEC3').length,v.length);
    assert.equal(view(attr.COLOR_0,'VEC4').length,v.length*4/3);
    let area2=0,volume6=0;
    const snapped=new Int32Array(v.length),levels=new Uint8Array(v.length/3);
    for(let i=0;i<v.length;i+=3){
      const tag=Math.round(u[i/3*2+1]*1000);
      const facial=([910,825,754].includes(tag)&&['crew','squad','staff'].includes(file));
      const shift=['crew','squad','staff','campus'].includes(file)?
        ({910:.091,825:-.145,754:.183,660:.069,280:-.081,892:.072,821:-.085}[tag]??0):0;
      const divisor=record.face_divisor||2;
      const step=record.pitch/(facial?divisor:1);
      levels[i/3]=facial?1:0;
      for(let a=0;a<3;a++){
        const val=v[i+a]/step-(a===2?-shift:shift)-(facial&&a===2?-.31-(divisor>2?1:0):0);
        snapped[i+a]=Math.round(val);
        const err=Math.abs(snapped[i+a]-val);
        assert(err<.002,mesh.name+' off grid by '+err);
        maxError=Math.max(maxError,err);
      }
    }
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
      assert(levels[a/3]===levels[b/3]&&levels[a/3]===levels[c/3]);
      const bx=snapped[b]-snapped[a],by=snapped[b+1]-snapped[a+1],bz=snapped[b+2]-snapped[a+2];
      const cx=snapped[c]-snapped[a],cy=snapped[c+1]-snapped[a+1],cz=snapped[c+2]-snapped[a+2];
      const nx=by*cz-bz*cy,ny=bz*cx-bx*cz,nz=bx*cy-by*cx;
      assert.equal(Number(nx!==0)+Number(ny!==0)+Number(nz!==0),1,mesh.name);
      area2+=Math.abs(nx+ny+nz);
      volume6+=nx*snapped[a]+ny*snapped[a+1]+nz*snapped[a+2];
    }
    assert.equal(area2,2*record.exposed,'Surface changed for '+mesh.name);
    assert.equal(volume6,6*record.cells,'Volume changed for '+mesh.name);
    triangles+=idx.length/3;
    vertices+=v.length/3;
    cells+=record.cells;exposed+=record.exposed;quads+=record.quads;
  }
  assert.equal(seen.size,Object.values(meta).map(g=>g.meshes).reduce(sum));
  assert.equal(triangles,Object.values(meta).map(g=>g.triangles).reduce(sum));
  return {name:file,meshes:seen.size,triangles,quads,cells,exposed,vertices,maxError};
}
export function audit(directory=primary,art=metadata){
  const sets=fs.readdirSync(directory).filter(n=>n.endsWith('.glb')).sort().map(f=>verify(path.parse(f).name,directory,art));
  const totals=Object.fromEntries(['meshes','triangles','quads','cells','exposed','vertices'].map(k=>[k,sets.map(s=>s[k]).reduce(sum)]));
  const hero=JSON.parse(fs.readFileSync(path.join(art,'crew.json'))).lecturer;
  const count=id=>sets.find(s=>s.name===id).triangles;
  return {sets,...totals,maxError:Math.max(...sets.map(s=>s.maxError)),portrait:count('crew'),overview:count('squad'),
    head:hero.voxel.Head.pitch,eye:hero.voxel.Head.pitch/(hero.voxel.Head.face_divisor||2),coat:hero.voxel.Torso.pitch};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const grid=process.argv[2]?audit(process.argv[2],process.argv[2]):audit();
  console.log(JSON.stringify(grid,null,2));
}
