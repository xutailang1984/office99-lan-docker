/** Join the independent garden to the lobby without changing the offline build. */
import {readFile,writeFile,appendFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const shortcuts=`<nav class="garden-gate" aria-label="天台花园">
  <div><span class="training-mark" aria-hidden="true"></span><div><b>天台花园</b><small>自由练习</small></div><a class="action tool" href="/campus.html">练习花园</a></div>
  <div><span class="training-mark" aria-hidden="true"></span><div><b>5V5 人机</b><small>与电脑对战</small></div><a class="action tool" href="/campus.html?choose=1">人机对战</a></div>
</nav>`;
const garden=`<nav class="garden-gate" aria-label="天台花园">
  <strong><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path fill="#338884" d="M2 14h28v8h-5v5H7v-5H2z"/><path fill="#a7f4b8" d="M2 13h6V8h16v5h6v5H2z"/><path fill="#49cca8" d="M8 4h9v4h6V2h6v10H16v4h-4V9H8z"/></svg>天台花园</strong>
  <a class="action tool" href="/campus.html">练习花园</a><a class="action tool" href="/campus.html?choose=1">5V5 人机</a>
</nav>`;

export async function linkCampus(web){
 const index=path.join(web,'index.html');
 const page=(await readFile(index,'utf8'))
   .replace(/<div class="feature-strip">.*?<\/div>/,garden)
   .replace('<section id="moba-entry"',shortcuts+'\n  <section id="moba-entry"')
   .replace('选英雄，推三路。每局重新成长。','5V5 · 电脑补位');
 assert.equal(page.split('class="garden-gate"').length,3);
 await writeFile(index,page);
 await appendFile(path.join(web,'nightshift.css'),await readFile(path.join(import.meta.dirname,'lobby.css')));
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
