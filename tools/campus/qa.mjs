// Gameplay contracts. Pure Node, no changes to the existing server or saved games.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {at,dist,pos,drills,HZ,shift,towards} from '../lineup/practice.js';
import {courtCombos as combos,input} from '../lineup/inputs.mjs';
import {Campus,ids,wound,unitHero,hpStage,solid} from './battle.js';
import {League,unlocked} from './match.js';
import {bases,grass,walls,jumps,lanes,lineAt,lengths,sites,turrets,props,safe,open,rotate,door,region} from './plan.js';
import {route,trace} from './navigation.js';
import {out,work} from './chrome.mjs';
const start=Date.now(),results={};
const save=(name,value)=>{
 results[name]=value;
 console.log(name,JSON.stringify(value).slice(0,165),new Date().toISOString());
 fs.writeFileSync(out+'/contracts.json',JSON.stringify({results,elapsed:Date.now()-start},null,2)+'\n');
};
const tick=(s,n)=>{for(let j=0;j<n;j++)s.advance()};
const hash=src=>createHash('sha256').update(src).digest('hex');
const R=()=>new League('printer');
{
 // Both the player and AI use the same recovery notches at their fountain.
 for(const id of ['courier','mechanic']){
  const s=new League(id),p=s.roles.courier.p;
  // Keep the AI in the fountain for the duration of this probe.
  if(p!==s.p)s.roles.courier.nextBrain=s.t+75;
  p.hp=p.max*.39;tick(s,5);
  assert(Math.abs(p.hp/p.max-.4)<1e-6&&p.perks.reserve>0);
  tick(s,30);
  assert(p.hp/p.max>.69&&p.hp/p.max<=.70001);
  tick(s,35);
  assert.equal(p.hp,p.max);assert.equal(p.perks.reserve,0);
 }
 save('courierFountain',{human:true,bot:true});
}
const fixed=()=>hash(JSON.stringify({lanes,bases,grass,walls,turrets}));
const layout=fixed();
assert.deepEqual([lanes.length,bases.length,sites.length,turrets.length,props.length,walls.length,grass.length],[3,2,24,18,96,104,68]);
for(const l of [0,1,2])for(const side of ['bot','ally']){
 const line=turrets.filter(a=>a.l===l&&a.side===side);
 assert.equal(line.length,3);assert.deepEqual(line.map(u=>u.j),[0,1,2]);
 assert(dist(line[2],bases[side==='bot'?1:0])>dist(line[0],bases[side==='bot'?1:0]));
 for(const u of line)assert(dist(u,lineAt(side,l,0))<lengths[l]*.5);
}
for(const set of [turrets,props,walls,grass,bases])for(const a of set){
 assert(set.some(b=>dist(b,rotate(a))<.002&&b.kind===a.kind));
}
let safety=0,legs=0,pairs=0,longest=0;
for(const side of ['ally','bot'])for(let l=0;l<3;l++)for(const offset of [-1.02,0,1.02]){
 for(let j=0;j<800;j++){
  const p=lineAt(side,l,lengths[l]*j/799,offset);
  assert(safe(p,.56),JSON.stringify({p,side,l,offset}));
  safety++;
 }
}
for(const [name,p]of jumps)assert.equal(region(p),name);
const doors=jumps.map(v=>v[1]),paths=()=>[R().p,...doors,...bases];
for(const a of paths())for(const b of [...doors,...sites,...bases,...props]){
 if(dist(a,b)<.05)continue;
 const stages=route(a,b);pairs++;
 assert(safe(b,.56)&&stages.length>0&&dist(stages.at(-1),b)<.05,JSON.stringify({a,b}));
 let last=a;for(const p of stages){
  assert.equal(trace(last,p,.56),Infinity);last=p;legs++;
 }
 longest=Math.max(longest,stages.length);
}
save('navigation',{pairs,legs,safety,longest,layout,props:Object.fromEntries(['crate','cup','cart','relay'].map(k=>[k,props.filter(p=>p.kind===k).length]))});
const rows=[];
for(const id of ids()){
 const s=new Campus(id),h=s.h;
 assert.equal(h.skills.length,4);
 for(const [slot,n] of combos[id]){
  if(id==='custodian'&&slot===3)assert(s.charged,'Charge the cart by moving');
  assert(input(s,slot),id+' '+s.note);tick(s,n);
 }
 assert(s.stats.badges.includes(drills[id][3]),id);
 assert(s.everyone.every((u,i)=>u.id===i&&u.hp>=0&&u.hp<=u.max));
 assert.equal(s.ended,false);
 rows.push({id,title:h.name,goal:drills[id][3],badges:s.stats.badges,casts:s.stats.acts,damage:s.batch?.damage,heal:s.batch?.healing,hits:s.batch?.count,controls:s.batch?.controls});
}
for(const route of ['blue','red']){
 const s=new Campus('printer',{place:10,bots:false});s.track=route;
 assert(s.request(2,null));tick(s,20);assert(s.stats.badges.includes('挂号'));assert.equal(s.track,route);
}
assert.equal(rows.length,10);assert.equal(new Set(rows.map(a=>a.goal)).size,10);save('lineup',rows);
const stations=[];
for(const place of [10,11]){
 const s=new Campus('lecturer',{place,bots:false}),pre=pos(s.p),compare=route(pre,bases[1]),q=s.stuff;
 const intact=s.everyone.filter(u=>u.kind!=='prop').map(u=>u.hp);
 for(let trial=1;trial<=2;trial++){
  assert.equal(s.selected?.art,'relay');assert(s.request(1,null));tick(s,46);
  const a=s.batch;
  assert.deepEqual([a.count,a.directTargets.size,a.damage,a.links,a.indirect,a.objects],[4,1,558,3,1560,4]);
  assert.deepEqual(s.everyone.filter(u=>u.kind!=='prop').map(u=>u.hp),intact);
  assert.equal(s.stats.knocks,0);
  assert.deepEqual(route(pre,bases[1]),compare);assert.equal(fixed(),layout);
  assert.equal(q.filter(u=>!u.hp).length,4);
  stations.push({place,trial,direct:a.damage,indirect:a.indirect,targets:a.directTargets.size,chain:a.links,broken:a.objects,challenge:s.scores.lecturer_practice.chain});
  if(trial===1){
   s.resetLocal();assert.deepEqual(pos(s.p),pre);assert.equal(s.selected?.art,'relay');
   assert(q.every(u=>u.hp===u.max));assert.equal(s.log.length,0);
  }
 }
 tick(s,211);assert(q.every(u=>u.hp===u.max));assert.equal(s.scores.lecturer_practice.retry,2);
 const m=new League('lecturer');Object.assign(m.p,pre);m.p.xp=1200;m.refresh(m.p);
 const mGold=m.p.gold;m.select(m.stuff.find(u=>u.art==='relay'&&dist(m.p,u)<3.9));
 assert(m.request(1,null));tick(m,47);
 assert.deepEqual([m.p.farm,m.p.xp,m.p.gold,m.batch?.objects,m.batch?.links,m.tally.ally,m.tally.bot],[0,1200,mGold+2,4,3,0,0]);
 const caster=new Campus('printer',{place,bots:false});
 assert(caster.request(2,null));tick(caster,15);
 assert(caster.request(1,null));tick(caster,50);
 assert.deepEqual([caster.batch.damage,caster.batch.links,caster.batch.objects],[558,3,4]);
}
save('relay',stations);
const sandbox=[];
for(const side of [1,-1]){
 const place=side===1?9:0;
 const s=new Campus('printer',{place,bots:false});
 assert(s.request(1,at(34.3*side,-5*side)));tick(s,46);
 const b=s.batch;
 assert.deepEqual([b.damage,b.count,b.direct.size,b.objects],side===1?[1905,3,3,0]:[2498,4,3,0]);
 assert(s.request(3,null));tick(s,45);
 if(side===1)assert(b.objects>0&&b.direct.size>=3);
 else{
  // Dummies share the northern workbench. Seals seek combatants, never
  // the broken boxes in the same area when an opponent is in range.
  assert.equal(b.objects,0);assert.equal(b.direct.size,3);
  assert.equal(s.log.filter(v=>v.reason==='五枚终审'&&v.kind!=='prop').length,5);
 }
 const other=new Campus('stapler',{place:at(37.32*side,-9.5*side),bots:false});
 const cart=other.stuff.find(u=>dist(u,at(33.5*side,-9.5*side))<.05),cup=other.stuff.find(u=>dist(u,at(36.3*side,-9.5*side))<.05);
 assert(other.request(2,pos(cart)));tick(other,37);
 const movement=other.log.find(e=>e.what==='位移'),cc=other.log.find(e=>e.what==='控制'&&e.reason==='推移');
 assert.equal(dist(cup,cup.home),0);assert.equal(movement.value,1.65);assert.equal(cc.value,.33);
 assert.equal(other.batch.cc,2);
 sandbox.push({place,damage:b.damage,hits:b.count,push:movement.value,cc:cc.value,stationary:cup.title,cartHp:cart.hp});
 tick(other,214);assert.equal(dist(cart,cart.home),0);assert.equal(cart.hp,cart.max);
 assert(other.request(2,pos(cart)));tick(other,33);assert.equal(other.batch.count,1);
 const probe=new Campus('printer',{place:at(37.32*side,-9.5*side),bots:false});
 assert(probe.request(2,pos(cup)));tick(probe,28);
 assert(probe.log.some(e=>e.what==='固定'&&e.id===cup.id));
}
save('props',sandbox);

const meter=[1,.85,.84,.70,.69,.52,.51,.35,.34,.01,0].map(p=>wound({hp:p*100,max:100}));
assert.deepEqual(meter,[0,0,1,1,2,2,3,3,4,4,4]);
const attacks=[];
for(const id of ids()){
 const s=new Campus(id,{place:1,bots:false}),p=s.p;
 s.rescue=0;
 const hitter=s.rivals.find(u=>u.side==='bot');
 Object.assign(hitter,at(p.x+2,p.z));
 const layers=[];
 for(let j=0;j<4;j++){
  s.harm(p,p.max*.17,'true','测试',hitter);layers.push(wound(p));
 }
 assert.deepEqual(layers,[1,2,3,4]);assert.equal(s.hits.filter(h=>h.crack).length,4);
 for(let j=0;j<4;j++){s.heal(p,p.max*.17,true);layers.push(wound(p))}
 // Courier repairs to 40%, stores the overflow, then crosses at 70%.
 assert.deepEqual(layers,id==='courier'?[1,2,3,4,3,3,1,0]:[1,2,3,4,3,2,1,0]);
 attacks.push({id,layers,restoredHP:p.hp});
}
save('heroDamage',attacks);
const samples=[];
for(const side of ['ally','bot','neutral']){
 const s=new Campus('printer',{bots:false});
 const source=side==='ally'?s.rivals.find(u=>u.side==='bot'):s.p;
 const subjects=side==='neutral'?s.wild:[...s.rivals,...s.troops.filter(u=>u.rank<3),...s.forts].filter(u=>u.side===side);
 assert.equal(subjects.filter(u=>u.boss).length,side==='neutral'?2:0);
 const categories=new Set();
 for(const u of subjects){
  if(categories.has(u.art))continue;
  categories.add(u.art);
  Object.assign(s.p,pos(u));s.hits=[];
  s.harm(u,u.max*.34,'true','测试',source);assert.equal(hpStage(u),1);
  s.harm(u,u.max*.34,'true','测试',source);assert.equal(hpStage(u),2);
  s.harm(u,u.max,'true','测试',source);assert.equal(hpStage(u),3);
  assert(s.hits.at(-1).down);
  samples.push({side,art:u.art,kind:u.kind,states:s.hits.map(h=>h.stage)});
 }
}
save('bothSides',samples);
const m=R();
assert.equal(m.captains.length,9);assert.equal(m.everyone.length,226);
assert.equal(m.forts.filter(u=>!m.locked(u)).length,6);
assert(!m.request(3,null));assert(!m.request(2,null));
const red=m.forts.filter(u=>u.side==='bot'&&u.l===1),core=m.forts.find(u=>u.kind==='core'&&u.side==='bot');
assert(m.locked(core));assert.equal(m.harm(core,1e5,'true','普攻'),0);
const outer=red.find(u=>u.j===2);
assert(m.protected(outer));
m.harm(outer,1e7,'true','普攻');assert(outer.hp>0);
tick(m,299);assert.equal(m.wave,0);
tick(m,1);assert.equal(m.wave,1);
const unit=m.troops.find(u=>u.side==='ally'&&u.l===1&&u.hp);
Object.assign(unit,pos(outer));
assert(!m.protected(outer));
m.harm(outer,1e6,'true','普攻');assert(!outer.hp);assert(!m.locked(red[1]));assert(m.locked(red[0])&&m.locked(core));
const version=m.t;m.recallHome();m.dir=at(1,0);m.advance();assert(!m.recall);
m.dir=at(0,0);m.recallHome();tick(m,151);assert.equal(dist(m.p,m.home),0);
const npc=m.teams.bot[1];let keptTimer=false,ownTimer=false;
m.after(.4,()=>keptTimer=true,npc);m.after(.32,()=>ownTimer=true,m.p);
m.harm(m.p,1e6,'true','测试',npc);
assert(!m.p.hp&&m.p.resetAt>m.t);
tick(m,13);assert(keptTimer&&!ownTimer);
tick(m,m.p.resetAt-m.t+1);assert(m.p.hp>0);
save('battle',{minions:m.troops.length,heroControllers:m.captains.length,firstTower:'ok',recall:true,revive:true,keptTimer,ownTimer});
const grid=JSON.parse(fs.readFileSync(out+'/surfaces.json'));
const pack=JSON.parse(fs.readFileSync(work+'/campus-forms.js','utf8').replace(/^globalThis\.O99_(FORMS|MINI)=/,'').slice(0,-1));
const bytes=gunzipSync(Buffer.from(pack.data,'base64'));
assert.equal(bytes.length,grid.bytes);assert.equal(hash(bytes),grid.hash);
assert.equal(bytes.length,pack.parts.reduce((n,v)=>n+v[1]*13,0));
const roster=new Set(),sizes=new Set();
for(const [key,a]of Object.entries(grid.inventory)){
 const [tier,id,part]=key.split('__');sizes.add(a.gridMm);
 if(['studio','light'].includes(tier)){
  assert(part==='ArmL'||part===pack.detachable[id]);roster.add(id);
  assert.deepEqual(a.states.map(v=>v.state),[3,1,4,2]);
  let alive=a.occupied;for(const state of a.states){assert(state.remaining<alive);alive=state.remaining}
  for(let j=1;j<=4;j++)assert(pack.restore[key+'@'+j].length);
 }
}
assert.equal(roster.size,10);assert.equal(Object.keys(pack.restore).length,160);
save('geometry',{count:Object.keys(grid.inventory).length,stagedMeshes:pack.parts.length,anchorGroups:Object.keys(pack.restore).length,availableMm:[...sizes],crc:grid.hash});
const thin=JSON.parse(fs.readFileSync(work+'/mini.js','utf8').replace(/^globalThis\.O99_(FORMS|MINI)=/,'').slice(0,-1));
const small=gunzipSync(Buffer.from(thin.data,'base64'));
assert.equal(small.length,thin.parts.reduce((n,v)=>n+v[1]*13,0));
const reduced=new Set();
for(const [name,vertices] of thin.parts){
 const [id,part]=name.split('__');
 assert(roster.has(id)&&part!=='Face'&&part!=='ArmL'&&part!==pack.detachable[id]);
 assert(vertices>0&&vertices%4===0&&!reduced.has(name));reduced.add(name);
}
for(const id of roster)assert(reduced.has(id+'__Torso'));
save('lightcast',{pieces:reduced.size,models:roster.size,bytes:small.length,crc:hash(small)});
const season=JSON.parse(fs.readFileSync(out+'/season.json'));
assert.equal(season.count,season.results.length);
const games=season.results.map(row=>row.sec).sort((a,b)=>a-b);
const median=(games[games.length/2-1]+games[games.length/2])/2,teams={ally:0,bot:0},level=n=>season.results.reduce((a,b)=>a+b.first.filter(q=>q[1]<=n).length,0);
for(const g of season.results){
 assert(g.result&&g.scenes.some(q=>q.what==='core'));teams[g.result]++;
}
const events=season.results.map(g=>g.scenes.filter(q=>q.t>=600&&q.t<1200&&(q.what==='crab'||q.what==='boiler')));
const river={games:events.filter(row=>row.length).length,crab:0,boiler:0};
for(const q of events.flat())river[q.what]++;
if(games.length>=32)assert(river.crab&&river.boiler,'No upgraded river contest for one pool');
save('games',{count:games.length,teams,river,range:[games.at(0),games.at(-1)],medianSec:median,seconds:season.total,first4:{total:games.length*10,at180:level(180),at240:level(240)}});
console.log('PASS',Date.now()-start,'ms');
