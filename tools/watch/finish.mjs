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
 const classic=source.slice(start,end);
 assert(classic.includes('window.preloadTidalAudio')&&classic.includes('window.shutdownTidalAudio'));
 const enabled='if(config.args.includes("--nightshift")){\nconfig.args.push("--watch");\nwindow.islandAudioFallback=true;\n'+audio+
    '\n}else{\n'+classic.replace("config.args=['--audio-driver','Dummy',...(config.args||[])];",'')+'\n}';
 source=source.slice(0,start)+"config.args=['--audio-driver','Dummy',...(config.args||[])];\n"+source.slice(end);
 source=source.replace(marker,()=>marker+'\n'+enabled);
 await writeFile(game,source);
 const index=path.join(web,'index.html');
 const template=(await readFile(index,'utf8'))
    .replace('同事合作生存','办公守夜　/　第一人称合作生存')
    .replace('白天钓鱼寻宝，夜晚守护办公室。','白天搜物资，涨潮前撤回办公室。夜里，和同事守住协作灯。')
    .replace('英雄小队在协作灯前集合','四位同事在协作灯前集合')
    .replace('>合作大厅<','>办公守夜　/　合作大厅<')
    .replace('独立试玩存档 · 首次试玩请创建账号。','账号与进度保存在当前主机，首次进入请创建账号。');
 assert(template.includes('第一人称合作生存'));
 await writeFile(index,template);
 await copyFile(path.join(import.meta.dirname,'../../art/watch/cover.webp'),path.join(web,'cover.webp'));
}
