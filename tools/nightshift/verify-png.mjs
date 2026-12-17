// Our two PNG writers emit one unfiltered RGB(A) stream and no metadata.
// Node distributions link different zlib versions, so compare the content
// of that stream. The frozen manifest still verifies the original file bytes.
import assert from 'node:assert/strict';
import {crc32,inflateSync} from 'node:zlib';

const prefix='data:image/png;base64,';
function decode(src){
  if(Buffer.isBuffer(src))return src;
  assert(typeof src==='string'&&src.startsWith(prefix),'Expected inline PNG');
  const buffer=Buffer.from(src.slice(prefix.length),'base64');
  assert(prefix+buffer.toString('base64')===src,'Malformed inline PNG');
  return buffer;
}

function scanlines(b,n,label){
  assert(b.subarray(0,8).toString('hex')==='89504e470d0a1a0a',label);
  let pos=8;
  function chunk(tag){
    const len=b.readUInt32BE(pos);
    const end=pos+8+len;
    assert(end+4<=b.length&&b.toString('latin1',pos+4,pos+8)===tag,label+' '+tag);
    assert.equal(crc32(b.subarray(pos+4,end)),b.readUInt32BE(end),label+' '+tag+' CRC');
    const data=b.subarray(pos+8,end);
    pos=end+4;
    return data;
  }
  assert.equal(chunk('IHDR').length,13,label);
  const data=chunk('IDAT');
  assert.equal(chunk('IEND').length,0,label);
  assert.equal(pos,b.length,label);
  const {buffer,engine}=inflateSync(data,{maxOutputLength:n,info:true});
  assert.equal(engine.bytesWritten,data.length,label);
  assert.equal(buffer.length,n,label);
  return buffer;
}

export function verifyPng(actual,expected,label){
  const a=decode(actual),b=decode(expected);
  assert(a.subarray(0,33).equals(b.subarray(0,33)),label+' header');
  const n=(b.readUInt32BE(16)*(b[25]===6?4:3)+1)*b.readUInt32BE(20);
  assert(scanlines(a,n,label).equals(scanlines(b,n,label)),label+' pixels');
}

export function verifyGlyphs(actual,expected){
  assert.deepEqual(Object.keys(actual).sort(),Object.keys(expected).sort());
  for(const [id,slots] of Object.entries(expected)){
    assert(Array.isArray(actual[id])&&actual[id].length===slots.length,id);
    slots.forEach((src,i)=>verifyPng(actual[id][i],src,id+' glyph '+i));
  }
}

// Match only the generated literal. Comparing by hero and slot also catches
// misplaced tiles that are still present elsewhere in the same document.
export function readGlyphs(page){
  const literals=[...page.matchAll(/\bconst shapes=(\{[^}]+\});/g)];
  assert.equal(literals.length,1,'Expected one skill icon table');
  return JSON.parse(literals[0][1]);
}
