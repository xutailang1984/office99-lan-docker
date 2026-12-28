// Refresh the startup code in a previously exported three-tier web directory
// without rebuilding or modifying any engine, model, input or audio assets.
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';

const web=process.argv[2];
assert(web,'Pass a staged web directory');
const shell=await readFile(new URL('../client/web_shell.html',import.meta.url),'utf8');
const marker='const engine=new Engine(config);';
const progress='config.onProgress=downloadProgress;\n';
const start='// Graphics acceleration is optional:';
assert(shell.includes(progress+marker));
const startup=shell.slice(shell.indexOf(start),shell.indexOf('</script>',shell.indexOf(start)));
assert(startup.includes('async function bootScene()'));
for(const [name,mode] of [['play.html','pve'],['moba-play.html','moba']]){
 const file=path.join(web,name);
 const input=await readFile(file,'utf8');
 const position=input.indexOf(start);
 const end=input.indexOf('</script>',position);
 assert(input.includes('window.office99Graphics.configure("'+mode+'",config);'),name);
 assert(input.split(marker).length===2&&position>input.indexOf(marker)&&end>position,name);
 let before=input.slice(0,position).replace(progress+marker,marker).replace(marker,progress+marker)
  .replace('  window.preloadTidalAudio();\n  const unlockAudio','  const unlockAudio')
  .replace('\n preload();\n})();','\n // The game shell schedules the bank alongside scene initialization.\n})();');
 assert(before.includes('window.preloadTidalAudio='),name);
 if(mode==='moba'){
  const audio='  const loadManifest=',endAudio="}else{document.body.dataset.audioMode='godot';}";
  for(const text of [before,shell])assert(text.indexOf(audio)>0&&text.indexOf(endAudio)>text.indexOf(audio));
  before=before.slice(0,before.indexOf(audio))+shell.slice(shell.indexOf(audio),shell.indexOf(endAudio))+before.slice(before.indexOf(endAudio));
 }
 const code=mode==='pve'?startup:startup.replaceAll('window.tidalTransport','window.mobaTransport');
 const text=before+code+input.slice(end);
 if(input!==text)await writeFile(file,text);
}
