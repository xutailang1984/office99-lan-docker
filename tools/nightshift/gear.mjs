// Prepare replacement pieces from the SAME grids as the visible model.
// No runtime booleans, generated faces on the GPU, or collision changes.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {scan,rankedCells,surface,detachable,courses} from '../campus/voxel-shells.mjs';

const root=path.resolve(import.meta.dirname,'../..');
const spec=path.join(root,'art/nightshift');
const guard={
 boss_crab:'ClawR',crab:'ClawR',boss_shredder:'MotorCoverL',boss_printer:'PrinterLid',
 boss_stamp_press:'ValveCover',boss_coffee_boiler:'ValveCover',paper_drone:'WingR',stamp_bat:'WingR',
 courier:'Parcel',shield_bug:'Shield',jammer:'AntennaL',medic_bug:'Medkit',breaker:'Helmet',
 broadcast_cart:'Speaker',paper_lobber:'PaperRolls',eraser_cart:'WorkArm',battery_mite:'WorkArm',
 archive_guard:'Lid',spore_slug:'Note0',bubble_puffer:'FinL',lantern_fish:'FinL',silverfish:'NoteR',
 seal_puffer:'Stamp',manager_koi:'FinL',receipt_ray:'FinL',clip_crab:'ClawR',spring_shrimp:'Tail',
 ink_cuttle:'Nozzle',staple_squid:'Tentacle1',eel:'Segment4'
};
const field=['tower','core','inhibitor','ward','runner','glider','carrier','chief'];
const atom=x=>{const b=Buffer.alloc(4);b.writeUInt32LE(x);return b};
const linear=x=>Math.round(65535*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4));

// Retain local pivots, flat normals, sRGB ink and material tags when
// converting the garden's packed quads into native importable surfaces.
function glb(parts,bytes,origins){
 const doc={asset:{version:'2.0'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],accessors:[],bufferViews:[],buffers:[]};
 const chunks=[];let offset=0;
 const put=(values,count,type,opts={})=>{
  const raw=Buffer.from(values.buffer,values.byteOffset,values.byteLength);
  const componentType=values instanceof Float32Array?5126:5123;
  const bufferView=doc.bufferViews.push({buffer:0,byteLength:raw.length,byteOffset:offset})-1;
  chunks.push(raw);offset+=raw.length;assert.equal(offset%4,0);
  return doc.accessors.push({componentType,count,bufferView,type,...opts})-1;
 };
 for(const [part,[name,n]] of parts.entries()){
  const raw=bytes[part],pos=new Float32Array(n*3),norm=new Float32Array(n*3),color=new Uint16Array(n*4),uv=new Float32Array(n*2),index=new Uint16Array(n*1.5);
  assert.equal(raw.length,n*13);
  const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x);
  for(let i=0;i<n;i++){
   for(let j=0;j<3;j++){
    const x=pos[i*3+j]=Math.fround(raw.readInt16LE(i*13+j*2)/5000);
    min[j]=Math.min(x,min[j]);max[j]=Math.max(x,max[j]);
    norm[i*3+j]=raw.readInt8(i*13+6+j)/127;
    color[i*4+j]=linear(raw[i*13+9+j]/255);
   }
   color[i*4+3]=65535;uv[i*2]=raw[i*13+12]/255;uv[i*2+1]=.5;
   if(i%4===0)index.set([i,i+1,i+2,i,i+2,i+3],i*1.5);
  }
  const attributes={POSITION:put(pos,n,'VEC3',{min,max}),NORMAL:put(norm,n,'VEC3'),
   COLOR_0:put(color,n,'VEC4',{normalized:true}),TEXCOORD_0:put(uv,n,'VEC2')};
  const indices=put(index,index.length,'SCALAR');
  doc.scenes[0].nodes.push(part);doc.nodes.push({mesh:part,name,...origins[part]});
  doc.meshes.push({name,primitives:[{attributes,indices}]});
 }
 doc.buffers.push({byteLength:offset});
 const json=JSON.stringify(doc),head=Buffer.from(json.padEnd(Math.ceil(json.length/4)*4));
 return Buffer.concat([Buffer.from('glTF'),atom(2),atom(28+head.length+offset),atom(head.length),Buffer.from('JSON'),head,atom(offset),atom(0x004e4942),...chunks]);
}

// The mesh is always mounted on the original joint. The otherwise unused
// catalog node origin marks a real detached cell, for spray and repair.
function socket(grid,scores,start,end){
 const xyz=[0,0,0];
 for(let i=start;i<end;i++)for(let axis=0;axis<3;axis++)xyz[axis]+=scores[i][axis+2]/(end-start);
 let best=Infinity,cell,ink;
 for(let i=start;i<end;i++){
  const [,,x,y,z]=scores[i];
  const score=(x-xyz[0])**2+(y-xyz[1])**2+(z-xyz[2])**2;
  if(score<best){
   for(const faces of grid.faces){
    const pigment=faces[scores[i][0]];
    if(pigment){cell=[x,y,z];best=score;ink=grid.ink[pigment];break}
   }
  }
 }
 if(!cell)cell=scores[start].slice(2);
 return {translation:cell.map((a,i)=>+((grid.lo[i]+a+.5)*grid.pitch).toFixed(6)),extras:{ink:ink??0xe7b980}};
}

export function gear(destination=path.join(root,'client'),meta=spec,check=false){
 const report={};
 for(const [file,inputs] of Object.entries({'moba/gear':['squad'],'nightshift/display':['crew'],'moba/masonry':['campus'],'survival/plates':['machines','field']})){
  const parts=[],bytes=[],origins=[];
  for(const src of inputs){
   const crew=src==='crew'||src==='squad',unit=src==='campus';
   const records=JSON.parse(readFileSync(path.join(meta,src+'.json')));
   const source=readFileSync(path.join(destination,'nightshift/assets/'+src+'.glb'));
   scan(source,key=>{
    const [id,slot]=key.split('__'),hero=id.replace(/^squad_/,'');
    const keep=crew?(slot==='ArmL'||slot===detachable[hero]):unit?(id==='league'&&field.includes(slot)):slot===guard[id.replace(/^wild_/,'')];
    if(keep)return records[id].voxel[slot].pitch;
   },(key,g)=>{
    const scores=rankedCells(g),[id,slot]=key.split('__');
    assert.equal(scores.length,records[id].voxel[slot].cells,key+' brick count');
    const [a,b]=courses(slot,crew).map(f=>Math.floor(scores.length*f));
    const rank=crew?[Math.round(a*.5),a,Math.round((a+b)*.5),b]:[a,b];
    const copy=g.cells.slice(),inner=g.ink.push(crew?0x40334a:0x283d53)-1;
    let removed=0;
    for(const [i,amount] of rank.entries()){
     const n=Math.min(scores.length-1,Math.max(removed+1,amount));
     assert(n>removed,key);
     origins.push(socket(g,scores,removed,n));
     for(;removed<n;removed++)copy[scores[removed][0]]=0;
     surface('Wear'+(i+1)+'__'+key,g,copy,inner,{parts},bytes);
    }
   },true);
  }
  const count=file==='moba/masonry'?field.length*2:file==='survival/plates'?Object.keys(guard).length*2:80;
  assert.equal(parts.length,count,file+' catalog');
  const output=glb(parts,bytes,origins);
  const dst=path.join(destination,file+'.glb');
  if(!existsSync(dst)||!readFileSync(dst).equals(output)){
   assert(!check,'Run node tools/nightshift/gear.mjs --write for '+file);
   writeFileSync(dst,output);
  }
  report[file]=[count,output.length];
 }
 return report;
}

if(process.argv[1]===fileURLToPath(import.meta.url))console.log('WEAR',gear(undefined,undefined,!process.argv.includes('--write')));
