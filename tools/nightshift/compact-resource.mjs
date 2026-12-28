/** Reblock the Zstandard streams emitted by Godot FileAccessCompressed.
 * Keep the entire serialized resource, including its offsets and metadata.
 * Only the Web build needs Node's Zstandard support. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import zlib from 'node:zlib';

const signature=Buffer.from('RSCC'),zstandard=2,blockSize=1024*1024;
// Godot writes an empty final block for exact multiples of the block size.
const blocks=(size,block)=>Math.floor(size/block)+1;
const checksum=bytes=>createHash('md5').update(bytes).digest(); // PCK directory field

export function decodeResource(bytes){
  assert(bytes.subarray(0,4).equals(signature)&&bytes.subarray(-4).equals(signature),'Expected Godot RSCC');
  assert.equal(bytes.readUInt32LE(4),zstandard,'Unknown resource compression');
  const block=bytes.readUInt32LE(8),size=bytes.readUInt32LE(12);
  assert(block>0&&block<=blockSize&&size>0&&size<=64*1024*1024,'Unexpected resource dimensions');
  const count=blocks(size,block);
  let offset=16+4*count;
  assert(offset<=bytes.length-4,'Truncated resource index');
  const plain=Buffer.alloc(size);
  for(let i=0;i<count;i++){
    const length=bytes.readUInt32LE(16+i*4);
    assert(length>0&&offset+length<=bytes.length-4,'Invalid resource block');
    const decoded=zlib.zstdDecompressSync(bytes.subarray(offset,offset+length),{maxOutputLength:block});
    assert.equal(decoded.length,Math.min(block,size-i*block));
    decoded.copy(plain,i*block);
    offset+=length;
  }
  assert.equal(offset,bytes.length-4,'Trailing resource bytes');
  return plain;
}

function encodeResource(plain){
  const count=blocks(plain.length,blockSize),index=Buffer.alloc(16+4*count);
  signature.copy(index);
  index.writeUInt32LE(zstandard,4);
  index.writeUInt32LE(blockSize,8);
  index.writeUInt32LE(plain.length,12);
  const parts=[index];
  for(let i=0;i<count;i++){
    const compressed=zlib.zstdCompressSync(plain.subarray(i*blockSize,(i+1)*blockSize),
      {params:{[zlib.constants.ZSTD_c_compressionLevel]:15}});
    index.writeUInt32LE(compressed.length,16+4*i);
    parts.push(compressed);
  }
  parts.push(signature);
  return Buffer.concat(parts);
}

export function compactResource(entry){
  assert(zlib.zstdCompressSync,'Use Node.js with Zstandard support to build Web packs');
  const record=Buffer.from(entry.record);
  assert(record.subarray(-20,-4).equals(checksum(entry.bytes)),'PCK resource checksum mismatch');
  const plain=decodeResource(entry.bytes);
  if(entry.bytes.readUInt32LE(8)===blockSize)return entry;
  const bytes=encodeResource(plain);
  if(bytes.length>=entry.bytes.length)return entry;
  assert(decodeResource(bytes).equals(plain),'Recompression changed a serialized resource');
  record.writeBigUInt64LE(BigInt(bytes.length),record.length-28);
  checksum(bytes).copy(record,record.length-20);
  return {record,bytes};
}
