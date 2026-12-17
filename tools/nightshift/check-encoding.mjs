import assert from 'node:assert/strict';
import {test} from 'node:test';
import {crc32,deflateSync,inflateSync} from 'node:zlib';
import {symbols,png} from './emblems.mjs';
import {verifyPng,verifyGlyphs} from './verify-png.mjs';
import {bakeMotifs,verifyMotifs} from '../moba/motifs.mjs';

function repack(bytes,offset,change=false){
  const raw=inflateSync(bytes.subarray(offset));
  if(change)raw[1]^=1;
  return deflateSync(raw,{level:0});
}

function reencodePng(change){
  const data=repack(png.subarray(0,-16),41,change);
  const block=Buffer.concat([Buffer.from('IDAT'),data]);
  const length=Buffer.alloc(4),checksum=Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  checksum.writeUInt32BE(crc32(block));
  return Buffer.concat([png.subarray(0,33),length,block,checksum,png.subarray(-12)]);
}

test('accept equivalent PNGs, reject a single changed channel, bad CRC or trailing bytes',()=>{
  const encoded=reencodePng(false);
  assert(!encoded.equals(png));
  verifyPng(encoded,png,'tiles');
  assert.throws(()=>verifyPng(reencodePng(true),png,'tiles'),/pixels/);
  assert.throws(()=>verifyPng(Buffer.concat([encoded,Buffer.of(0)]),png,'tiles'));
  encoded[41]^=1;
  assert.throws(()=>verifyPng(encoded,png,'tiles'),/CRC/);
});

test('swapping two valid icons fails the hero and slot check',()=>{
  const shapes=symbols(['lecturer','stapler']);
  const swapped=structuredClone(shapes);
  [swapped.stapler[1],swapped.lecturer[3]]=[shapes.lecturer[3],shapes.stapler[1]];
  assert.throws(()=>verifyGlyphs(swapped,shapes),/lecturer glyph 3/);
});

test('equivalent motion streams pass, changed frame or clip index fails',()=>{
  const {bytes}=bakeMotifs(true);
  const offset=bytes.readUInt32LE(0)+8;
  const encode=change=>Buffer.concat([bytes.subarray(0,offset),repack(bytes,offset,change)]);
  const alternate=encode(false);
  assert(!alternate.equals(bytes));
  verifyMotifs(alternate,bytes);
  assert.throws(()=>verifyMotifs(encode(true),bytes),/spell clips/);
  alternate[5]^=1;
  assert.throws(()=>verifyMotifs(alternate,bytes),/spell clips/);
});
