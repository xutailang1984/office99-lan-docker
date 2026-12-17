import fs from 'node:fs';
import path from 'node:path';
import {getCore,work,base,out} from './chrome.mjs';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8');
const esbuild=getCore('esbuild');
const home=import.meta.dirname;

// Expose the existing rig / simulation views to this isolated build without
// rewriting or publishing a second copy of any lineup file.
const helpers={name:'lineup-reuse',setup(b){
 b.onLoad({filter:/lineup\/(field|sparring)\.js$/},({path:p})=>{
  const combat=p.endsWith('field.js');
  let body=read(p);
  if(combat)body=body.replace('function holdLight(v,s){','function holdLight(v,s){ const field=s.extent||{w:11.8,h:6.8};');
  return {contents:body+'\nexport {'+(combat?'movePose,holdLight,cases,showEffect,windup':'rigidMesh')+'};',loader:'js'};
 });
}};
export async function compile(file,includeSound=true,film=false){
 const files=['heroes','tests','glyphs','pace','assets/models','assets/mobile'];
 if(includeSound)files.push('assets/sound','foley');
 const code=await esbuild.build({entryPoints:[path.join(home,file)],nodePaths:[work+'/core/node_modules'],minify:true,
  bundle:true,write:false,target:'es2021',platform:'browser',format:'iife',plugins:[helpers],legalComments:'inline'});
 const prefix=files.map(n=>read('docs/lineup/'+n+'.js')).join(';\n')+';\n'+read(work+'/campus-forms.js')+
  (file==='app.js'||file==='stress.js'?read(work+'/mini.js'):'');
 return prefix+';\n'+code.outputFiles[0].text;
}
export const root=path.resolve('docs/campus');
if(import.meta.filename===path.resolve(process.argv[1])){
 const script='globalThis.O99_FACES='+read(work+'/faces.json')+';'+await compile('app.js'),html=read(home+'/app.html').replace('href="data:,"','href="data:image/svg+xml;base64,'+fs.readFileSync('tools/icon.svg').toString('base64')+'"').replace('/*STYLES*/',()=>read(home+'/style.css')).replace('/*LICENSE*/',()=>read('docs/lineup/assets/THREE-LICENSE.txt')).replace('/*BUNDLE*/',()=>script.replace(/<\/script/gi,'<\\/script'));
 fs.mkdirSync(base+'/deliverables',{recursive:true});
 fs.writeFileSync(base+'/deliverables/Office99-campus.html',html);
 if(!process.env.CAMPUS_DIR){fs.mkdirSync(root,{recursive:true});fs.writeFileSync(root+'/index.html',html)}
 const hash=createHash('sha256').update(html).digest('hex');
 console.log(Buffer.byteLength(html),hash);
 fs.writeFileSync(out+'/bundle.json',JSON.stringify({bytes:Buffer.byteLength(html),hash},null,2));
}
