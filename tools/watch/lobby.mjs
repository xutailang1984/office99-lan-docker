/** Join the independent garden to the lobby without changing the offline build. */
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

export async function linkCampus(web){
 const campus=(await readFile(path.join(import.meta.dirname,'../../docs/campus/index.html'),'utf8'))
  .replace('<h1 id="title"></h1>','<h1 id="title"></h1><a class="action quiet" id="garden-back" href="/">返回大厅</a>')
  .replace('</body>',`<script>
document.getElementById('garden-back').onclick=()=>{
 const s=window.office99?.sim;
 return !s?.match||s.result||confirm("本局人机对战将结束，返回大厅吗？");
};
if(new URLSearchParams(location.search).get("choose")==="1"){
 const until=performance.now()+60000;
 requestAnimationFrame(function choose(){
   if(window.office99)document.getElementById("match").click();
   else if(performance.now()<until)requestAnimationFrame(choose);
 });
}
</script></body>`);
 assert(campus.includes('id="garden-back"')&&campus.includes('id="match"')&&campus.includes('function choose()'));
 await writeFile(path.join(web,'campus.html'),campus);
}
