// Persist a checked browser bank so clean builds do not need the sample archives.
import {readFile,writeFile,copyFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
const root=path.resolve(process.env.WATCH_ROOT);
const mix=path.join(root,'work/mix'),dest=path.resolve(import.meta.dirname,'../../art/watch/sound');
const manifest=JSON.parse(await readFile(path.join(mix,'sfx/manifest.json')));
const audit=path.join(root,'evidence/sound');
const foley=JSON.parse(await readFile(path.join(audit,'foley.json')));
const score=JSON.parse(await readFile(path.join(audit,'score.json')));
await mkdir(dest,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
const files={},blocks=[];
let offset=0;
for(const cue of Object.values(manifest.cues)){
  assert(cue.near.length>0);
  for(const name of [...cue.near,...cue.far]){
    assert(/^desk\/[a-z0-9_-]+\.wav$/.test(name));
    if(files[name])continue;
    const raw=await readFile(path.join(mix,'sfx',name));
    assert.equal(raw.toString('ascii',0,4),'RIFF');
    files[name]=[offset,raw.length];offset+=raw.length;blocks.push(raw);
  }
}
const bank=Buffer.concat(blocks);
assert.equal(blocks.length,foley.variations);
assert.equal(offset,foley.bytes);
for(const key of ['day','return','night','rush']){
  const mp3=await readFile(path.join(mix,'music',key+'.mp3'));
  assert.equal(hash(mp3),score.stems[key].sha);
  await writeFile(path.join(dest,key+'.mp3'),mp3);
  await copyFile(path.join(root,'work/master',key+'.mid'),path.join(dest,key+'.mid'));
}
for(const key of ['score.json','foley-pins.json'])await copyFile(path.join(audit,key),path.join(dest,key));
await copyFile(path.join(mix,'sfx/manifest.json'),path.join(dest,'manifest.json'));
await writeFile(path.join(dest,'desk.bin'),bank);
await writeFile(path.join(dest,'bank.json'),JSON.stringify({...manifest,files,sha256:hash(bank)})+'\n');
console.log('Printed',Object.keys(manifest.cues).length,blocks.length,bank.length,hash(bank));
