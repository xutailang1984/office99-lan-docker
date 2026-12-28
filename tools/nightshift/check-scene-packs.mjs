import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {zstdCompressSync} from 'node:zlib';
import {compactResource,decodeResource} from './compact-resource.mjs';
import {pack,splitScenes,unpack} from './scene-packs.mjs';

const digest=(bytes,algo='sha256')=>createHash(algo).update(bytes).digest();
const sha=bytes=>digest(bytes).toString('hex');
const font='.godot/imported/IslandSans.ttf-abc.fontdata';

// Small Godot-format fixtures keep these tests independent of the current release.
function resource(raw){
  const blocks=[];
  for(let i=0;i<=raw.length;i+=4096)blocks.push(zstdCompressSync(raw.subarray(i,i+4096)));
  const header=Buffer.alloc(16+4*blocks.length);
  header.write('RSCC');
  [2,4096,raw.length,...blocks.map(b=>b.length)].forEach((n,i)=>header.writeUInt32LE(n,4+4*i));
  return Buffer.concat([header,...blocks,Buffer.from('RSCC')]);
}
function entry(key,bytes){
  const length=Math.ceil((key.length+1)/4)*4,record=Buffer.alloc(length+40);
  record.writeUInt32LE(length);
  record.write(key,4);
  record.writeBigUInt64LE(BigInt(bytes.length),length+12);
  digest(bytes,'md5').copy(record,length+20);
  return {record,bytes};
}
function fixture(mode,glyph,tile=12){
  const header=Buffer.alloc(112);
  header.write('GDPC');
  for(const [p,n] of [[4,4],[8,4],[12,7],[20,2],[24,112]])header.writeUInt32LE(n,p);
  const files=new Map([[font,entry(font,glyph)]]);
  const models=['plates','machines','distance','field','gear','squad'];
  if(mode==='index')models.push('watch','district','details','kit','props');
  else models.push('flair');
  const terrace='.godot/imported/terrace.png-abc.ctex';
  files.set(terrace,entry(terrace,Buffer.of(tile)));
  for(const id of models){
    const name='.godot/imported/'+id+'.glb-abc.scn';
    files.set(name,entry(name,resource(Buffer.alloc(8201,id))));
  }
  return pack(header,files);
}

test('exact and partial final blocks preserve every serialized byte and its PCK checksum',()=>{
  for(const size of [1048576,1048597]){
    const plain=Buffer.alloc(size,'full font'),source=entry(font,resource(plain));
    const result=compactResource(source);
    assert(result.bytes.length<source.bytes.length);
    assert(decodeResource(result.bytes).equals(plain));
    assert.equal(result.record.readBigUInt64LE(result.record.length-28),BigInt(result.bytes.length));
    assert(result.record.subarray(-20,-4).equals(digest(result.bytes,'md5')));
    assert.equal(compactResource(result),result);
  }
});

test('reject stale PCK records and malformed Godot compressed streams',()=>{
  const bytes=resource(Buffer.alloc(5000)),original=entry(font,bytes);
  assert.throws(()=>decodeResource(bytes.subarray(0,-1)),/RSCC/);
  bytes.writeUInt32LE(bytes.length,16);
  assert.throws(()=>compactResource(original),/checksum/);
  assert.throws(()=>decodeResource(bytes),/resource block/);
});


async function setup(t,tile=12){
  const web=await mkdtemp(path.join(tmpdir(),'office99-scene-packs-'));
  t.after(()=>rm(web,{recursive:true}));
  const glyph=resource(Buffer.alloc(8367,'full font')),tier={};
  for(const mode of ['index','moba']){
    const data=fixture(mode,glyph,mode==='moba'?tile:12),file=mode+'.pck';
    tier[mode]={file,bytes:data.length,sha256:sha(data)};
    await writeFile(path.join(web,file),data);
  }
  return {web,tier,glyph};
}

test('gallery and match serve the same font, rigs, wildlife and shared models',async t=>{
  const {web,tier,glyph}=await setup(t);
  const {gallery,matches,files,sizes}=await splitScenes(web,{studio:tier});
  const parts=matches['moba.pck'];
  assert.deepEqual(Object.keys(parts).sort(),['font','rigs','shared','wild']);
  assert.equal(Object.keys(files).length,6);
  const expected={
    cast:['watch'],world:['district','details','kit','props'],font:['IslandSans'],
    rigs:['machines','plates'],wild:['distance','field'],shared:['gear','squad','terrace']
  };
  const main=unpack(await readFile(path.join(web,tier.moba.file)));
  assert.equal(main.size,1);
  for(const [group,{file,bytes}] of Object.entries(gallery['index.pck'])){
    const data=await readFile(path.join(web,file));
    assert.equal(files[file],sha(data));
    assert.equal(sizes[file],data.length);
    assert.equal(bytes,data.length);
    assert.equal(file,'gallery-'+group+'-'+sha(data).slice(0,20)+'.bin');
    const entries=unpack(data);
    assert.deepEqual([...entries.keys()].map(k=>path.basename(k).split('.')[0]),expected[group]);
    if(group==='cast'||group==='world')continue;
    assert.deepEqual(parts[group],{file,bytes});
    for(const [key,value] of entries){
      assert(!main.has(key));
      main.set(key,value);
    }
  }
  const original=unpack(fixture('moba',glyph));
  assert.equal(main.size,original.size);
  for(const [key,value] of original){
    const bytes=main.get(key).bytes;
    if(key.endsWith('.ctex'))assert(bytes.equals(value.bytes));
    else assert(decodeResource(bytes).equals(decodeResource(value.bytes)),key);
  }
});

test('matching names cannot substitute a different model or texture',async t=>{
  const {web,tier}=await setup(t,13);
  await assert.rejects(splitScenes(web,{studio:tier}),/Shared resource mismatch: .*terrace/);
});
