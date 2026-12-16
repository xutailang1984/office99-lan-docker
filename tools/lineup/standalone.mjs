// Self-contained HTML. Convert the local Markdown to plain, accessible reading views.
import {readFileSync as read,writeFileSync as write,mkdirSync as mkdir} from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/glyphs.js';
const dir=new URL('../../docs/lineup/',import.meta.url);

const files=['SPEC.md','RULES.md','SOUND.md','RESEARCH.md','README.md','baseline.json','kpl.json','checks.json','geometry.json','assets/THREE-LICENSE.txt'];
const load=name=>read(new URL(name,dir),'utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function link(f,title){
 if(f.startsWith('https://'))return `<a target="_blank" rel="noopener noreferrer" href="${f}">${title} ↗</a>`;
 if(files.includes(f))return `<a href="#read" data-paper="${f}">${title}</a>`;
 if(f.startsWith('index.html'))return `<a href="${f.slice(10)||'#heroes'}" data-return>${title}</a>`;
 return title+' <small>（仓库文件）</small>';
}
function inline(s){
 return esc(s)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,name,url)=>link(url,name))
  .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
  .replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
}
function markdown(raw){
 let output='',table=false,mono=false;
 for(const row of raw.split('\n')){
  if(row.startsWith('```')){output+=mono?'</pre>':'<pre>';mono=!mono;continue}
  if(mono){output+=esc(row)+'\n';continue}
  if(row.startsWith('|')){
   if(/^\|\s*[-:]+\s*\|/.test(row))continue;
   const el=table?'td':'th';
   if(!table){table=true;output+='<div class="hscroll"><table>'}
   output+='<tr>'+row.slice(1,-1).split('|').map(s=>'<'+el+'>'+inline(s.trim())+'</'+el+'>').join('')+'</tr>';continue;
  }
  if(table){output+='</table></div>';table=false}
  if(!row.trim())continue;
  const heading=row.match(/^(#{1,4}) (.*)$/);
  if(heading){const tag='h'+heading[1].length;output+='<'+tag+'>'+inline(heading[2])+'</'+tag+'>';continue}
  output+='<p>'+inline(row.replace(/^> /,'').replace(/^- /,'• '))+'</p>';
 }
 if(table)output+='</table></div>';return output;
}
export function pack(){
let html=load('index.html');
html=html.replace(/<link rel="stylesheet" href="([\w.-]+)">/g,(_,f)=>'<style>'+load(f)+'</style>');
const templates=[];
for(const f of files){
 const raw=load(f),content=f.endsWith('.md')?markdown(raw):'<pre>'+esc(f.endsWith('.json')?JSON.stringify(JSON.parse(raw),null,2):raw)+'</pre>';
 const name=f.split('/').pop();
 templates.push(`<template id="doc-${name}">${content}</template>`);
}
const dialogue=`<dialog id="reading" aria-label="离线阅读"><header><b id="doc-name"></b><button>关闭　×</button></header><article></article></dialog>
<style>
#reading{border:0;border-radius:12px;padding:0;width:min(1040px,96vw);height:89dvh;max-height:92vh;color:#16283d;background:var(--paper)}
#reading::backdrop{background:#122337ac}
#reading header{z-index:3;position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;background:var(--deep);color:white;padding:7px 4%}
#reading button{padding:2px 12px}
#reading article{padding:15px 4% 42px;overflow-wrap:anywhere}
#reading h1,#reading h2,#reading h3{margin:26px 0 17px;line-height:1.5}
#reading h1{font-size:1.66rem}#reading h3{font-size:1.24rem;color:#0c637a}
#reading .hscroll{overflow:auto;padding-bottom:9px;margin:17px 0}
#reading table{border-collapse:collapse;font-size:14px;min-width:100%;width:max-content}
#reading table th,#reading table td{max-width:min(400px,64vw);min-width:58px;padding:9px;border:1px solid #ccd8dc;text-align:left;vertical-align:top}
#reading h4{margin:24px 0 5px}#reading th{background:#e6eaeb}
#reading p{margin:9px 0}#reading a{text-decoration:underline;color:#0e6888}
#reading pre{white-space:pre-wrap;word-break:break-word}
</style>
<script>
(()=>{const d=document.getElementById('reading');
function open(name){
 const stem=name.split('/').pop();
 d.querySelector('article').replaceChildren(document.getElementById('doc-'+stem).content.cloneNode(true));
 d.querySelector('b').textContent=stem;
 if(!d.open)d.showModal();
 d.scrollTo(0,0);d.querySelector('button').focus({preventScroll:true});
}
d.querySelector('button').onclick=()=>d.close();
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 const f=a.dataset.paper||a.getAttribute('href');
 if(${JSON.stringify(files)}.includes(f)){e.preventDefault();open(f)}
 else if(a.hasAttribute('data-return'))d.close();
});
window.addEventListener('hashchange',()=>{if(d.open)d.close()});
})();
</script>`;
let n=0;
html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>{
 n++;assert(!f.includes('..')&&!f.includes(':'));
 const code=load(f).replace(/<\/script/gi,'<\\/script');
 return '<script>\n'+code+'\n</script>';
});
html=html.replace('</body>',()=>templates.join('\n')+dialogue+'\n</body>');
assert(n>=10);assert(!html.includes('<script src='));
assert(!html.includes('/Users/'));
return {html,n,templates:templates.length};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
const target=path.resolve(process.env.LINEUP_DELIVERY||process.argv[2]);
mkdir(target,{recursive:true});
const {html,n,templates}=pack();
write(path.join(target,'Office99.html'),html);
const {heroes,roles}=O99_ROSTER,marks=O99_GLYPHS;
let chart='<svg xmlns="http://www.w3.org/2000/svg" width="1130" height="920" viewBox="0 0 1130 920" lang="zh-CN"><style>text{font-family:PingFang SC,system-ui,sans-serif;dominant-baseline:central;font-size:18px;font-weight:570;fill:#16263a}</style><rect width="1130" height="920" fill="#f5f5ef"/><rect width="1130" height="92" fill="#112337"/>';
const label=(s,x,y,style='')=>`<text x="${x}" y="${y}" style="${style}">${esc(s)}</text>`;
chart+=label('OFFICE99　/　十人技能图标',36,47,'font-size:26px;font-weight:820;fill:white');
for(const [j,h] of ['被动','一技能','二技能','大招'].entries())chart+=label(h,400+j*188,47,'font-size:19px;fill:#ffdb92');
for(const [i,r]of roles.entries()){
 const top=112+i*157;
 chart+=`<rect x="23" y="${top}" width="1084" height="147" rx="16" fill="white"/><rect x="23" y="${top}" width="98" height="147" rx="16" fill="#213b56"/>`;
 chart+=label(r.name,72,top+73,'fill:white;font-weight:680;text-anchor:middle');
 for(const [k,id]of r.pair.entries()){
  const h=heroes[id],y=top+37+k*73;
  chart+=`<rect x="144" y="${y-15}" width="7" height="30" rx="2" fill="${h.color}"/>`;
  chart+=label(h.name,164,y,'font-weight:690;font-size:20px');
  for(const [j,s]of h.skills.entries()){
   const x=364+j*188;
   chart+=`<rect x="${x}" y="${y-23}" width="46" height="46" rx="11" fill="#1b304a"/>
   <g transform="translate(${x+5} ${y-18}) scale(1.5)"><path stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" stroke="#fff5d7" d="${marks.shapes[id][j]}" fill="none"/></g>`;
   chart+=label(s.name,x+56,y);
  }
 }
}
chart+='</svg>';
write(path.join(target,'Office99-icons.svg'),chart);
console.log({scripts:n,embed:templates,bytes:Buffer.byteLength(html)});
}
