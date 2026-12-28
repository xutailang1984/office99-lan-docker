/** Join the independent garden to the lobby without changing the offline build. */
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import '../../docs/lineup/assets/sound.js';

// The offline garden owns its complete score and effects. The hosted garden
// and showroom share the original MP3 bytes and request them only on opt-in.
export const guestTracks={fx:'campus-fx.mp3',score:'campus-score.mp3'};
const read=file=>readFile(path.resolve(import.meta.dirname,'../..',file),'utf8');
export async function guestMixers(){
 const {index,events,cues}=globalThis.O99_SOUND;
 const player=await read('docs/lineup/foley.js');
 const mixer=metadata=>'globalThis.O99_SOUND='+JSON.stringify(metadata)+';\n'+player;
 return {
  campus:mixer({index,events,cues,tracks:guestTracks}),
  studio:mixer({index,tracks:{fx:guestTracks.fx}})+'\n'+await read('tools/moba/sound-controls.js')
 };
}

export async function linkCampus(web){
 const offline=await read('docs/campus/index.html');
 const bank=await read('docs/lineup/assets/sound.js');
 const start=offline.indexOf(bank);
 const end=offline.indexOf('globalThis.O99_FORMS=',start+bank.length);
 assert(start>=0&&end>start&&offline.slice(start+bank.length,end).includes('globalThis.O99_AUDIO='),'Expected offline garden sound bank and player');
 const mixers=await guestMixers();
 const campus=(offline.slice(0,start)+mixers.campus+';\n'+offline.slice(end))
  .replace('<h1 id="title"></h1>','<h1 id="title"></h1><a class="action quiet" id="garden-back" href="/">返回大厅</a>')
  .replace('</body>',`<script>
document.getElementById('garden-back').onclick=()=>{
 const s=window.office99?.sim;
 return !s?.match||s.result||confirm("本局人机对战将结束，返回大厅吗？");
};
// A fragment-only navigation reuses the open document as well as its cache.
window.addEventListener("hashchange",()=>{
 if(location.hash==="#choose"&&window.office99&&!window.office99.sim.match)document.getElementById("match").click();
});
if(location.hash==="#choose"||new URLSearchParams(location.search).get("choose")==="1"){
 const until=performance.now()+60000;
 requestAnimationFrame(function choose(){
   if(window.office99)document.getElementById("match").click();
   else if(performance.now()<until)requestAnimationFrame(choose);
 });
}
</script></body>`);
 assert(campus.includes('id="garden-back"')&&campus.includes('id="match"')&&campus.includes('function choose()'));
 for(const [key,file] of Object.entries(guestTracks)){
  await writeFile(path.join(web,file),Buffer.from(globalThis.O99_SOUND[key],'base64'));
 }
 await writeFile(path.join(web,'studio-sound.js'),mixers.studio);
 await writeFile(path.join(web,'campus.html'),campus);
}
