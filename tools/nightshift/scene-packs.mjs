/** Split unencrypted Godot 4.7 Web exports without resampling assets.
 * The importer and serializer remain Godot's. Only the file offsets and
 * directory change. Reject unknown layouts instead of guessing at them. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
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
function group(name){
  if(!name.startsWith('.godot/imported/'))return;
  if(/\/IslandSans\.ttf-/.test(name))return 'font';
  if(/\/(watch|plates|machines)\.glb-/.test(name))return 'cast';
  if(/\/(?:terrace\.png|(?:distance|district|field|details|gear|kit|props|squad)\.glb)-/.test(name))return 'world';
}
export async function splitScenes(web,catalog){
  const gallery={},files={},sizes={};
  for(const {index,moba} of Object.values(catalog)){
    for(const [mode,info] of Object.entries({index,moba})){
      const location=path.join(web,info.file),source=await readFile(location);
      assert.equal(hash(source),info.sha256);
      const main=unpack(source),parts={cast:new Map(),world:new Map(),font:new Map()};
      for(const [key,entry] of main){
        if(redundant(key,mode)){main.delete(key);continue}
        const part=mode==='index'&&group(key);
        if(part){parts[part].set(key,entry);main.delete(key)}
      }
      if(mode==='index'){
        const extra=gallery[info.file]={};
        for(const [key,items] of Object.entries(parts)){
          assert.equal(items.size,{cast:3,world:9,font:1}[key]);
          const data=pack(source,items),sha=hash(data),file='gallery-'+key+'-'+sha.slice(0,20)+'.bin';
          await writeFile(path.join(web,file),data);
          files[file]=sha;sizes[file]=data.length;
          extra[key]={file,bytes:data.length};
        }
      }
      const data=pack(source,main);
      await writeFile(location,data);
      info.bytes=data.length;info.sha256=hash(data);
    }
  }
  return {gallery,files,sizes};
}
