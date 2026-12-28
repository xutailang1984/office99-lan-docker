/** Split unencrypted Godot 4.7 Web exports without resampling assets.
 * Godot's serialized resources stay intact across lossless compression,
 * directory rewrites and lazy loading. Reject unknown layouts. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {compactResource} from './compact-resource.mjs';
const hash=data=>createHash('sha256').update(data).digest('hex');
const base=112;
export function unpack(data){
  assert.equal(data.toString('ascii',0,4),'GDPC');
  assert.deepEqual([4,8,12,20].map(p=>data.readUInt32LE(p)),[4,4,7,2]);
  assert.equal(data.readBigUInt64LE(24),BigInt(base));
  const directory=Number(data.readBigUInt64LE(32));
  assert(directory>=base&&directory<data.length);
  let pos=directory+4;
  const entries=new Map(),count=data.readUInt32LE(directory);
  for(let i=0;i<count;i++){
    const start=pos,n=data.readUInt32LE(pos);
    assert(n>0&&n%4===0&&pos+n+40<=data.length);
    pos+=4;
    const name=data.toString('utf8',pos,pos+n).replace(/\0+$/,'');
    assert(name&&!entries.has(name));
    pos+=n;
    const offset=base+Number(data.readBigUInt64LE(pos)),size=Number(data.readBigUInt64LE(pos+8));
    assert(offset+size<=directory);
    assert.equal(data.readUInt32LE(pos+32),0);
    pos+=36;
    entries.set(name,{record:data.subarray(start,pos),bytes:data.subarray(offset,offset+size)});
  }
  assert.equal(pos,data.length);
  return entries;
}
export function pack(source,entries){
  const header=Buffer.from(source.subarray(0,base)),count=Buffer.alloc(4);
  count.writeUInt32LE(entries.size);
  const body=[],directory=[count];
  let offset=0;
  for(const {bytes,record} of entries.values()){
    const row=Buffer.from(record),pad=Buffer.alloc((16-bytes.length%16)%16);
    row.writeBigUInt64LE(BigInt(offset),row.length-36);
    directory.push(row);
    body.push(bytes,pad);
    offset+=bytes.length+pad.length;
  }
  header.writeBigUInt64LE(BigInt(base+offset),32);
  const output=Buffer.concat([header,...body,...directory]);
  const check=unpack(output);
  for(const [name,{bytes}] of entries)assert(bytes.equals(check.get(name).bytes),name);
  return output;
}
// Web lobby art and the PVE inventory icon don't participate in either 3D
// scene. MOBA uses the browser's sample bank. Keep its cue manifest intact.
function redundant(name,mode){
  if(/(?:^|\/)(?:(?:formation|garden|match)\.webp|inventory\.png)(?:\.import|-[\da-f]+\.ctex)$/.test(name))return true;
  return mode==='moba'&&(/\.(?:sample|oggvorbisstr)$/.test(name)||/^audio\/sfx\/.+\.(wav|ogg)\.import$/.test(name));
}
// Match loading defers rigs and wild. The gallery needs rigs for the cast
// but loads wild, shared and the complete font only for world scenes.
const common={
  font:['IslandSans.ttf'],
  rigs:['machines.glb','plates.glb'],
  wild:['distance.glb','field.glb'],
  shared:['gear.glb','squad.glb','terrace.png']
};
const exhibits={cast:['watch.glb'],world:['district.glb','details.glb','kit.glb','props.glb'],...common};

export async function splitScenes(web,catalog){
  const gallery={},matches={},files={},sizes={};
  let font;
  for(const {index,moba} of Object.values(catalog)){
    const imports=new Map();
    for(const [mode,info] of Object.entries({index,moba})){
      const location=path.join(web,info.file),source=await readFile(location);
      assert.equal(hash(source),info.sha256);
      const main=unpack(source),groups=mode==='index'?exhibits:common;
      const extra=(mode==='index'?gallery:matches)[info.file]={};
      for(const [group,names] of Object.entries(groups)){
        const items=new Map();
        for(const name of names){
          const found=[...main.keys()].filter(k=>k.startsWith('.godot/imported/'+name+'-'));
          assert.equal(found.length,1,info.file+' '+name);
          const key=found[0],entry=main.get(key);
          main.delete(key);
          if(mode==='moba'){
            // Do not silently substitute a gallery model from another tier.
            assert.equal(hash(entry.bytes),imports.get(key),'Shared resource mismatch: '+key);
            continue;
          }
          if(common[group])imports.set(key,hash(entry.bytes));
          let stored=entry;
          if(group==='font'){
            font??={key,digest:imports.get(key),entry:compactResource(entry)};
            assert(font.key===key&&font.digest===imports.get(key),'Unexpected font variant in '+info.file);
            stored=font.entry;
          }else if(common[group]&&name.endsWith('.glb')){
            stored=compactResource(entry);
          }
          items.set(key,stored);
        }
        if(mode==='moba'){
          extra[group]=gallery[index.file][group];
          continue;
        }
        const data=pack(source,items),sha=hash(data),file='gallery-'+group+'-'+sha.slice(0,20)+'.bin';
        if(!files[file]){
          await writeFile(path.join(web,file),data);
          files[file]=sha;sizes[file]=data.length;
        }else assert.equal(files[file],sha);
        extra[group]={file,bytes:data.length};
      }
      for(const [key,entry] of main){
        if(redundant(key,mode))main.delete(key);
        else if(mode==='moba'&&/^\.godot\/imported\/[^/]+\.glb-.*\.scn$/.test(key)){
          main.set(key,compactResource(entry));
        }
      }
      const data=pack(source,main);
      await writeFile(location,data);
      info.bytes=data.length;info.sha256=hash(data);
    }
  }
  return {gallery,matches,files,sizes};
}
