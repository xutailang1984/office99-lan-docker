// Compile two local actor sets against a single copy of Three. Keep every
// comparison-only dependency out of the field, story and game bundles.
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import path from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {lattice} from './lattice.mjs';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import {Drill} from './practice.js';
import {combos} from './inputs.mjs';
import '../../docs/lineup/assets/stills.js';
const {heroes,roles}=O99_ROSTER;
const work=path.resolve(process.env.LINEUP_DEPS),output=path.resolve(process.env.LINEUP_OUTPUT);
const old=path.resolve(process.env.LINEUP_REFERENCE||path.join(work,'ref'));
const delivery=path.resolve(process.env.LINEUP_DELIVERY);
const current=path.resolve('docs/lineup'),source=path.resolve('tools/lineup');
const previous=path.join(old,'docs/lineup');
const folder=path.join(old,'tools/lineup')+path.sep;
const geom=path.resolve(process.env.LINEUP_GEOMETRY);
const readText=(...f)=>read(path.join(...f),'utf8');
const load=(...f)=>JSON.parse(readText(...f));
const sha=data=>createHash('sha256').update(data).digest('hex');
const audio=load(output,'audio-current.json');
const audit=load(output,'geometry-audit.json');
const stats=load(current,'geometry.json');
const proofs=[],book={};
const {build}=createRequire(path.join(work,'package.json'))('esbuild');
const ids=roles.flatMap(r=>r.pair);
const abs=(env,defaultPath)=>path.resolve(process.env[env]||path.join(output,defaultPath));
const refs=[abs('LINEUP_BEFORE_FRAMES','before'),abs('LINEUP_AFTER_FRAMES','second-fx')];
assert.equal(readText(folder,'practice.js'),readText(source,'practice.js'));
assert.deepEqual(ids,audio.ids);assert.equal(audio.preroll,.16);assert.equal(audio.duration,6);
assert.equal(ids.length,10);
for(const tier of ['studio','light']){
 const crew=load(geom,tier,'crew.json');
 const plans=book[tier]=load(geom,tier,'studs.json');
 let checked=0,occupied=0;
 for(const [key,plan]of Object.entries(plans)){
   const [id,pivot]=key.split('__');
   const data=crew[id].voxel[pivot];
   const {lo,size,cells,pitch}=lattice(plan);
   assert.deepEqual(lo,data.gridOrigin);assert.deepEqual(size,data.gridSize);
   assert.equal(pitch,data.pitch);
   assert.equal(sha(cells),data.latticeSha256,key);
   const total=cells.reduce((n,v)=>n+!!v,0);
   assert.equal(total,data.cells,key);occupied+=total;checked++;
 }
 assert.equal(checked,stats[tier].parts);assert.equal(occupied,stats[tier].cells);
 proofs.push({tier,checked,occupied,plans:sha(read(path.join(geom,tier,'studs.json')))});
 console.log('verified against Blender grid',tier,checked,occupied);
}
const mp3=read(path.join(work,audio.file.name));
assert.equal(sha(mp3),audio.file.sha256);
const audioTake=mp3.toString('base64');
// Store just the six re-authored faces at 16 mm. Every other part matches
// the 8 mm edition bit for bit, including the hat, glasses and shoulders.
const control={},sample=readText(work,'control','assets','models.js');
const units=JSON.parse(sample.split('globalThis.O99_MESH=')[1].trim().slice(0,-1));
for(const id of ids){
 const parts=units[id].parts;
 const i=parts.findIndex(v=>v[0]==='Face');
 if(i<0)continue;
 const data=gunzipSync(Buffer.from(units[id].data,'base64'));
 const at=parts.slice(0,i).reduce((n,t)=>n+t[1]*13,0);
 const face=data.subarray(at,at+parts[i][1]*13);
 assert.equal(face.length/26,audit.tiers.studio.faces[id].sameDesign16.triangles);
 control[id]={parts:[parts[i]],data:gzipSync(face,{level:9}).toString('base64')};
}
assert.equal(Object.keys(control).length,6);
// The relay and the echo land well after cast time. Use the actual event
// stream of the level-four drill to locate the most legible frame.
const stops={
 printer:['carbon',1,5,'副本传伤'],lecturer:['slice',3,4,'第三排曝光'],
 stapler:['strike',2,3,'第二轮连印'],archer:['rebound',3,4,'第三次回弹'],
 courier:['burst',1,4,'包裹拆开'],mechanic:['break',1,2,'排气撞墙'],
 barista:['pass',3,5,'第三杯热茶'],broadcaster:['echo',1,5,'队友触发回声'],
 guardian:['crush',1,4,'两扇柜门合拢'],custodian:['split',1,12,'泡沫推开敌人']
};
function contact(id){
 const sim=new Drill(id);
 for(const [slot,n]of combos[id]){
   assert(sim.request(slot),id);
   if(slot===3)break;
   for(let i=0;i<n;i++)sim.advance();
 }
 const [effect,goal,delay,label]=stops[id];let seen=0;
 for(let tick=1;tick<=90;tick++){
   sim.advance();
   if(!sim.aura.some(e=>e.type===effect&&e.from===sim.t)||++seen!==goal)continue;
   for(let i=0;i<delay;i++)sim.advance();
   assert(sim.aura.some(e=>e.type===effect&&e.from===sim.t-delay),id+' missed event');
   return {tick:tick+delay,effect,goal,label};
 }
 throw Error('Missing contact '+id);
}
const rosters=ids.map((id,i)=>({
 id,index:i,contact:contact(id),name:heroes[id].name,short:heroes[id].short,color:heroes[id].color,
 role:heroes[id].role,lane:roles[i>>1].name,portrait:O99_PHOTOS[id],ultimate:heroes[id].skills[3].name
}));
// Still images are from the same camera and actor sets. Only the comparison
// page pays for these images. The game and phone packages stay unchanged.
const image=(d,name)=>'data:image/webp;base64,'+read(path.join(d,name+'.webp')).toString('base64');
const views=['old-views','lens'].map(s=>path.join(output,s));
for(const folder of [...views,...refs,path.join(output,'control')])assert(load(folder,'report.json').complete);
const backup=Object.fromEntries(ids.map(id=>{
  const take=(d,key)=>image(d,id+'-'+key);
  const frames={
   model:refs.map(d=>take(d,'model-angle')),
   film:refs.map(d=>take(d,'hit')),
   field:refs.map(d=>take(d,'aim')),
   shape:views.map(d=>take(d,'shape-front')),
   ink:views.map(d=>take(d,'ink-front')),
   portrait:views.map(d=>take(d,'portrait-angle'))
  };
  if(control[id]){
   frames.clay=views.map(d=>take(d,'clay-angle'));
   frames.bones=['bones-front','bones-angle'].map(k=>take(views[1],k));
   frames.coarse=take(path.join(output,'control'),'portrait-angle');
  }
  return [id,frames];
}));
const rename=s=>s.replaceAll('globalThis.O99_MESH','globalThis.O99_BEFORE_MESH')
  .replaceAll('globalThis.O99_LIGHT','globalThis.O99_BEFORE_LIGHT')
  .replaceAll('globalThis.O99={Theatre','globalThis.O99_BEFORE={Theatre');
const result=await build({
 stdin:{contents:`import ${JSON.stringify(path.join(folder,'stage.js'))};
 import './stage.js';import './assembly.js';import './compare.js';`,
   resolveDir:source,sourcefile:'compare-entry.js',loader:'js'},
 plugins:[{name:'isolate-reference',setup(b){
  b.onLoad({filter:/\.js$/},args=>{
    if(args.path.startsWith(folder))return {contents:rename(readText(args.path)),loader:'js'};
  });
 }}],
 nodePaths:[path.join(work,'node_modules')],bundle:true,target:'es2021',format:'iife',platform:'browser',
 minify:true,legalComments:'inline',write:false,metafile:true
});
assert.equal(Object.keys(result.metafile.inputs).filter(x=>x.endsWith('three.module.js')).length,1);
const payload={rosters,stats,audioTake,control,book,backup,span:audit.tiers};
const scripts=[readText(current,'heroes.js'),readText(current,'tests.js'),
  ...['models.js','mobile.js'].flatMap(file=>[rename(readText(previous,'assets',file)),readText(current,'assets',file)]),
  'globalThis.O99_COMPARE='+JSON.stringify(payload)+';',result.outputFiles[0].text];
const js=scripts.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'<\/script>').join('\n');
const template=readText(source,'compare.html');
const out=template.replace('<!-- THREE -->',()=>readText(current,'assets','THREE-LICENSE.txt')).replace('<!-- RUN -->',()=>js);
assert(!out.includes('<!-- RUN -->'));assert(!out.includes('<script src='));
mkdirSync(delivery,{recursive:true});
write(path.join(delivery,'Office99-compare.html'),out);
const report={proofs,audio:audio.file,controlFaces:Object.keys(control),contacts:Object.fromEntries(rosters.map(r=>[r.id,r.contact])),reference:sha(read(path.join(previous,'assets','stage.js'))),current:sha(read(path.join(current,'assets','stage.js'))),
 ...{bytes:Buffer.byteLength(out),sha256:sha(out)}};
write(path.join(output,'comparison.json'),JSON.stringify(report,null,2)+'\n');
console.log('portable comparison',report.bytes,report.sha256);
