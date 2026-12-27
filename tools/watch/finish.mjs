import {readFile,writeFile,copyFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
const sourceDir=path.join(import.meta.dirname,'../../art/watch/sound');
export async function finish(web,home){
 const game=path.join(web,'play.html'),out=path.join(web,'watch');
 let source=await readFile(game,'utf8');
 const marker='window.office99Graphics.configure("pve",config);';
 assert.equal(source.split(marker).length,2);
 await mkdir(out,{recursive:true});
 const manifest=JSON.parse(await readFile(path.join(sourceDir,'bank.json')));
 const bank=await readFile(path.join(sourceDir,'desk.bin'));
 assert.equal(createHash('sha256').update(bank).digest('hex'),manifest.sha256);
 const checked=new Set();
 let total=0;
 for(const cue of Object.values(manifest.cues)){
   for(const file of [...cue.near,...cue.far]){
     assert(/^desk\/[a-z0-9_-]+\.wav$/.test(file));
     if(checked.has(file))continue;
     const [start,length]=manifest.files[file];
     assert.equal(start,total);
     assert.equal(bank.toString('ascii',start,start+4),'RIFF');
     checked.add(file);total+=length;
   }
 }
 assert.equal(total,bank.length);
 await copyFile(path.join(sourceDir,'bank.json'),path.join(out,'bank.json'));
 await writeFile(path.join(out,'desk.bin'),bank);
 const {stems}=JSON.parse(await readFile(path.join(sourceDir,'score.json')));
 await mkdir(path.join(out,'music'),{recursive:true});
 for(const key of ['day','return','night','rush']){
   const track=await readFile(path.join(sourceDir,key+'.mp3'));
   assert.equal(createHash('sha256').update(track).digest('hex'),stems[key].sha);
   await writeFile(path.join(out,'music',key+'.mp3'),track);
 }
 const audio=await readFile(path.join(import.meta.dirname,'mix.js'),'utf8');
 const start=source.indexOf('const sharedAudio='),end=source.indexOf('let engineExited=');
 assert(start>0&&end>start);
 const enabled='config.args.push("--watch");\nwindow.islandAudioFallback=true;\n{\n'+audio+'\n}';
 source=source.slice(0,start)+"config.args=['--audio-driver','Dummy',...(config.args||[])];\n"+source.slice(end);
 source=source.replace(marker,()=>marker+'\n'+enabled);
 await writeFile(game,source);
 const template=await readFile(path.join(web,'index.html'),'utf8');
 assert(template.includes('第一人称合作生存')&&template.includes('/platform/reel.mjs'));
}
