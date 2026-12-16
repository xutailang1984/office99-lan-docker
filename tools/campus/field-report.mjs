// All diagrams, clips and coordinates here come from the two Office99 builds.
// The external links are reading only. Never include a third-party map or image.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {out,base} from './chrome.mjs';
import {wildlife,openers} from './habitats.js';
import {gates} from './connections.js';
import {drains} from './terrain.js';
import {sites,walls,turrets,props,grass} from './plan.js';
const read=f=>fs.readFileSync(f,'utf8');
const readJson=f=>JSON.parse(read(path.join(out,f+'.json')));
const bytes=f=>fs.readFileSync(f);
const prod=base+'/deliverables/',now=readJson('district');
const baseline=path.resolve(process.env.O99_COMPARE_DIR||base);
const historyFile=baseline+'/evidence/original.json',prior=baseline+'/original/Office99-map.jpg';
if(process.env.O99_COMPARE_DIR)assert(fs.existsSync(historyFile)&&fs.existsSync(prior),'Missing Office99 comparison data');
const before=fs.existsSync(historyFile)&&fs.existsSync(prior)?JSON.parse(read(historyFile)):null;
const picture=file=>'data:image/jpeg;base64,'+bytes(file).toString('base64');
const pack=(d,file)=>{
 const first=d.first.map(r=>({...r,steps:r.steps.map(q=>q.slice(1,5))}));
 return {...d,first,image:picture(file)};
};
const hash=f=>createHash('sha256').update(bytes(f)).digest('hex');
const bundle=readJson('bundle'),season=readJson('season').results,contracts=readJson('contracts').results;
assert.equal(hash(prod+'Office99-campus.html'),bundle.hash);
for(const [k,v]of Object.entries({sites,walls,turrets,props,grass}))assert.equal(JSON.stringify(now[k]),JSON.stringify(v));
assert.equal(season.length,32);assert.equal(contracts.games.count,season.length);
assert(now.first.length===16&&now.first.every(r=>r.steps.length===925&&r.first4&&r.plan));
if(before)assert(before.first.every((r,i)=>['hero','seed','side'].every(k=>r[k]===now.first[i][k])));
const screens=Object.fromEntries(['ford','gate','ferry','cold','door','coin','brush','ember','pool','play-chain-expanded'].map(k=>[k,picture(out+'/'+k+'.jpg')]));
// Simulation wall time varies by host and belongs only to the verification log.
const {seconds:wallTime,...games}=contracts.games;
const data={current:pack(now,out+'/all.jpg'),past:before&&pack(before,prior),screens,drains,gates,openers,
 inventory:wildlife,hash:bundle.hash,nav:contracts.navigation,games,tests:readJson('passages').plays,
 presence:Object.fromEntries(['ferry','transit','coin','boiler','crab','patrol'].map(k=>[k,season.filter(r=>r.scenes.some(e=>e.what===k)).length]))};
const src=k=>read(import.meta.dirname+'/field-report.'+k);
const html=src('html').replace('/*style*/',()=>src('css')).replace('/*body*/',()=>('const dataset='+JSON.stringify(data)+';\n'+src('js')).replace(/<\/script/gi,'<\\/script'));
fs.copyFileSync(out+'/all.jpg',prod+'Office99-map.jpg');
fs.writeFileSync(prod+'Office99-field.html',html);
console.log('FIELD',html.length,bundle.hash,!!before,JSON.stringify(data.presence));
