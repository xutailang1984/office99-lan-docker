// Deterministic tests for movement, team information and objective rules.
// Isolate timed interactions without changing the shared combat methods.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {smiteDamage,WORLD_POINTS} from '../../server/moba/progression.mjs';
import {at,HZ,dist,pos} from '../lineup/practice.js';
import {League} from './match.js';
import {Campus,ids,init} from './battle.js';
import {grass,sites,props,walls,jumps,water,hiding,safe,lanes} from './plan.js';
import {gates,approach,walkRoute,activeGate,cross} from './connections.js';
import {countdown,knownCamp} from './cartography.js';
import {openers} from './habitats.js';
import {route,trace} from './navigation.js';
import {out} from './chrome.mjs';

const rows={},record=(k,data)=>{
 rows[k]=data;
 console.log('PASS',k,JSON.stringify(data).slice(0,184));
 fs.writeFileSync(out+'/rules.json',JSON.stringify(rows,null,2)+'\n');
};
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const ticks=(s,n)=>{for(let i=0;i<n;i++)s.advance()};
const fixture=(seconds=0,id='mechanic')=>{
 const s=new League(id,{seed:8});
 s.captains=[];s.spawnNext=Infinity;
 if(seconds){s.t=seconds*HZ-1;s.advance()}
 return s;
};
const close=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' versus '+b);
const find=(s,key,side='ally')=>s.teamCamps[side].find(v=>v.site.code===key);
const clear=(s,q,p=s.p)=>{s.harm(q,99999,'true','普攻',p);assert.equal(q.hp,0,q.title)};
const sides=['ally','bot'];
{
 let strips=0,mids=0;
 for(let i=-16;i<=16;i++){
  const a=at(-60+i/8,-60-i/8),b=at(60+i/8,60-i/8);
  assert.equal(trace(a,b,.56),Infinity);strips++;
  for(let j=0;j<=960;j++){
   const q=at(a.x+j/8,a.z+j/8);
   assert(safe(q,.56)&&water(q));mids++;
  }
 }
 const paths=sites.map(q=>[q,approach(q)]);
 for(const [q,p]of paths){
  assert(safe(q,.56)&&safe(p,.56)&&trace(p,q)===Infinity,q.code);
  for(const a of q.nest?sites.filter(a=>a.owner===q.owner&&a.nest===q.nest):[q]){
   assert(dist(p,a)>1.25&&dist(p,a)+.23<2.4,q.code||q.kind);
   assert(safe(p,.79)&&trace(p,a,.23)===Infinity,q.code||q.kind);
  }
 }
 for(const side of sides){
  const h=sites.filter(q=>q.owner===side);
  assert.equal(h.length,10);
  assert.equal(new Set(h.map(q=>q.nest)).size,8);
  for(const q of h)assert(sites.some(t=>q.code===t.code&&q.owner!==t.owner&&q.x===-t.x&&q.z===-t.z&&t.xp===q.xp));
 }
 record('river',{strips,samples:mids,approaches:paths.length,grass:grass.length,solid:walls.length});
}
{
 const result=[];
 for(const s of [new Campus('printer',{bots:false}),fixture(0,'printer')]){
  const graph=()=>hash([walls,grass,lanes,props.map(q=>route(jumps[0][1],q))]);
  const start=graph(),p=s.p;
  const ledger=()=>[p.gold,p.xp,p.level,p.kills,p.farm,s.tally?.ally,s.tally?.bot];
  const facts=ledger();
  for(const q of s.stuff)clear(s,q);
  assert.equal(s.stuff.length,96);assert.equal(graph(),start);assert.deepEqual(ledger(),facts);
  ticks(s,7*HZ);assert(s.stuff.every(q=>!q.hp));s.advance();
  assert(s.stuff.every(q=>q.hp===q.max&&dist(q.home,q)<.01));
  assert.equal(graph(),start);
  result.push({mode:s.match?'match':'garden',restored:s.stuff.length,hash:start});
 }
 assert.equal(result[0].hash,result[1].hash);
 record('nonBlocking',result);
}
{
 const results=[];
 for(const g of gates){
  const s=fixture(60),p=s.teams[g.side][2],foe=s.teams[g.side==='ally'?'bot':'ally'][2],sg=g.sign;
  const place=(u,x)=>Object.assign(u,{x,z:g.entry.z});
  const to=at(g.exit.x+sg*3,g.exit.z);
  assert(trace(g.entry,g.exit,.56)<1);
  place(p,g.entry.x-2*sg);place(foe,p.x);
  const plan=walkRoute(s,p,to);
  assert.equal(plan[0].cross,g.side);assert(!walkRoute(s,foe,to).some(c=>c.cross));
  place(foe,g.entry.x);s.dir=at(sg,0);cross(s,foe,s);assert.equal(foe.x,g.entry.x);
  place(p,g.exit.x);s.dir=at(-sg,0);cross(s,p,s);assert.equal(p.x,g.exit.x);
  place(p,g.entry.x);p.root=s.t+21;s.dir=at(sg,0);cross(s,p,s);assert.equal(p.x,g.entry.x);
  p.root=0;cross(s,p,s);assert.equal(p.x,g.exit.x);
  s.t=240*HZ;place(p,g.entry.x);cross(s,p,s);assert.equal(p.x,g.entry.x);
  assert(!activeGate(s,p)&&!walkRoute(s,p,to).some(q=>q.cross));
  results.push({side:g.side,order:plan});
 }
 for(const [s,when] of [[fixture(60),60],[fixture(239),239],[new Campus('mechanic',{bots:false}),500]]){
  const g=gates[0],goal=at(40.34,g.exit.z);s.t=when*HZ;
  Object.assign(s.p,at(when===239?23:29,g.entry.z));s.go(goal);
  assert.equal(s.goal.cross,'ally');
  let jumps=0;
  for(let i=0;i<6*HZ;i++){
   const prev=pos(s.p);s.advance();
   if(dist(prev,s.p)>2)jumps++;
   assert(safe(s.p,.559));
  }
  assert.equal(jumps,when===239?0:1);assert(dist(s.p,goal)<.28,JSON.stringify(pos(s.p)));
  results.push({match:s.match,when,jumps});
 }
 record('turnstiles',results);
}
{
 const s=fixture(29),q=find(s,'frost'),a=find(s,'mail');
 ticks(s,HZ-1);assert(!q.hp&&!a.hp);
 assert.equal(countdown(s,q),1);s.advance();
 assert(q.hp===q.max&&a.hp===a.max&&!s.bell.hp&&!s.pit[0].hp);
 assert(s.coin.hp&&countdown(s,q)===0);
 assert.equal(knownCamp(s,q),'unknown');
 const invader=s.teams.bot[2];Object.assign(invader,approach(q.site));
 clear(s,q,invader);
 assert.equal(knownCamp(s,q),'unknown');assert.equal(countdown(s,q),0);
 assert.equal(s.forecast.bot.get(q.id)-s.t,90*HZ);
 const mate=s.teams.ally[3];Object.assign(mate,approach(q.site));ticks(s,12);
 assert.equal(countdown(s,q),90);
 assert.equal(knownCamp(s,q),'gone');
 const friend=s.teams.ally[4];Object.assign(friend,approach(a.site));
 s.harm(a,50,'true','试击',friend);
 assert(a.pack.every(x=>x.aggro===friend));Object.assign(friend,friend.home);s.advance();
 assert(a.back&&s.harm(a,20,'true','试击')===0);ticks(s,80);
 assert(!a.back&&a.hp===a.max);
 clear(s,a);assert(!a.resetAt&&!countdown(s,a));ticks(s,1);
 const small=a.pack.find(u=>u!==a);clear(s,small);
 assert.equal(a.resetAt,small.resetAt);assert.equal(countdown(s,a),70);
 ticks(s,70*HZ-1);assert(!a.hp&&!small.hp);s.advance();
 assert(a.hp===a.max&&small.hp===small.max);
 ticks(s,q.resetAt-s.t);assert(q.hp===q.max);
 record('campCycle',{remote:'unknown',blue:90,paired:70,release:!a.aggro});
}
{
 const s=fixture(60),p=s.p,v=s.teams.bot[1];
 const q=grass.find(a=>a.role==='river'&&a.x===-40.2);
 Object.assign(v,pos(q));v.hidden=hiding(v);Object.assign(p,at(q.x,-43.25));
 assert(v.hidden&&s.free(v,p)&&!s.known(v));assert.equal(s.visible(p,v),false);
 const observer=s.teams.ally[3];Object.assign(observer,pos(q));observer.hidden=hiding(observer);s.t++;
 assert(s.known(v)&&s.visible(p,v));Object.assign(observer,pos(observer.home));observer.hidden=null;s.t++;
 assert(!s.known(v));v.spotted=s.t+30;s.t++;assert(s.known(v));s.t+=30;assert(!s.known(v));
 Object.assign(p,at(q.x,q.z-2.2));s.t++;assert(s.known(v));
 const r=gates[0];Object.assign(p,r.entry);Object.assign(v,r.exit);v.hidden=null;
 assert(!s.free(p,v)&&!s.visible(p,v));
 record('concealment',{hidden:true,team:true,attack:true,close:true,wall:true});
}
{
 const results=[];
 for(const id of ['mechanic','courier']){
  const s=fixture(30,id),p=s.p,blue=find(s,'frost'),red=find(s,'ember');
  const cd=s.getCast(1).cd;
  Object.assign(p,approach(blue.site));assert(s.request(4,{target:blue.id}));
  close(s.cooldown(4),30);s.advance();
  close(blue.hp,blue.max-smiteDamage(p.level));clear(s,blue);close(s.getCast(1).cd,.8*cd);
  assert.equal(p.blueUntil,s.t+70*HZ);assert.equal(s.getCast(4).cd,30);
  s.mana=0;s.advance();assert(s.mana>.3);
  clear(s,red);assert.equal(p.redUntil,s.t+70*HZ);
  const victim=s.teams.bot[0],hurt=s.harm(victim,32,'true','普攻',p);
  assert(hurt>32&&victim.rate===.18&&victim.slow===s.t+48);
  const effects=[p.redUntil,p.blueUntil];
  clear(s,p,victim);assert.deepEqual([victim.redUntil,victim.blueUntil],effects);
  results.push({id,cd,boost:.8*cd,smite:smiteDamage(1),shared:effects});
 }
 record('buffs',results);
}
{
 const s=fixture(60),p=s.p,q=s.bell,team=s.teams.ally,initial=team.map(q=>q.gold);
 assert(!s.request(4,{target:q.id}));
 clear(s,s.coin);
 assert.equal(s.coin.resetAt,0);assert.deepEqual(team.map((a,i)=>a.gold-initial[i]),[25,25,70,25,25]);
 Object.assign(p,approach(q.site));
 assert(!s.request(4,{target:q.id}));
 clear(s,q);
 assert(s.canRide()&&!s.canRide(s.teams.bot[2]));
 assert.equal(q.resetAt,120*HZ);assert(s.ride()&&!s.ride());assert(dist(p,at(37,37))<1);
 const seen=[];
 for(const t of [120,180]){
  s.t=t*HZ-1;s.advance();assert(q.hp&&s.shuttle===null);
  clear(s,q);seen.push([t,q.resetAt/HZ,s.shuttle.end/HZ]);
 }
 assert.deepEqual(seen,[[120,180,180],[180,0,600]]);
 s.t=600*HZ-1;s.advance();assert(!s.canRide()&&!q.hp);
 record('flanks',{coin:125,refresh:seen,rides:s.scenes.filter(q=>q.what==='transit').length});
}
{
 const results=[];
 for(const so of sides){
  const s=fixture(210),p=s.teams[so][0],other=so==='ally'?'bot':'ally';
  const line=s.forts.filter(v=>v.l===0&&v.side===other).sort((a,b)=>b.j-a.j);
  const unit=s.troops.find(u=>u.side===so&&u.l===0),next=s.teams[so][1];
  const [first,second,high]=line;
  Object.assign(p,pos(first));
  close(s.shelter(p),.25);Object.assign(next,pos(first));close(s.shelter(p),.2875);
  assert(s.locked(second)&&s.locked(high)&&s.protected(first));
  init(unit,s.t);Object.assign(unit,pos(first));
  assert(!s.protected(first));s.harm(first,820*WORLD_POINTS,'true','普攻',p);
  assert(first.shield>0&&first.shields===1);
  const hp=first.hp,shield=first.shield;
  s.harm(first,55,'true','普攻',p);close(first.shield,shield-55);close(first.hp,hp);
  s.advance();assert(first.shield<shield-55);
  s.t=240*HZ-1;s.advance();assert(!first.shield);
  Object.assign(next,pos(first));close(s.shelter(p),.115);
  for(const fort of line){
   assert(!s.locked(fort));Object.assign(unit,pos(fort));clear(s,fort,p);
   assert.equal(unit.slow,s.t+3*HZ);close(unit.rate,[.9,.6,.3][fort.j]);
  }
  s.sendWave();
  assert(s.troops.some(u=>u.side===so&&u.siege&&u.l===0));
  assert(!s.locked(s.forts.find(f=>f.side===other&&f.kind==='core')));
  const bird=s.scouts.find(a=>a.hp&&a.side===other);
  assert(bird&&bird.hp===3&&bird.expires===s.t+90*HZ);
  const start=pos(bird);s.patrol(bird,s.t);assert(dist(start,bird)>0);
  assert(!s.harm(bird,100,'true','技能',p)&&bird.hp===3);
  for(let i=2;i>=0;i--){assert.equal(s.harm(bird,99,'ad','普攻',p),1);assert.equal(bird.hp,i)}
  assert.equal(bird.expires,s.t+10*HZ);
  Object.assign(p,pos(bird));const viewer=s.teams[other][2];
  assert(s.known(p,viewer));
  s.t=bird.expires;assert(!s.known(p,viewer));
  s.t=600*HZ;assert.equal(s.shelter(p),0);
  results.push({attacker:so,shield,scout:bird.zone,shots:3,armor:true});
 }
 record('towers',results);
}
{
 const s=fixture(239);assert(s.pit.every(v=>!v.hp));
 ticks(s,HZ);assert(s.pit.every(v=>v.hp===4780*WORLD_POINTS));
 const crab=s.pit.find(q=>q.art==='crab');
 clear(s,crab);assert.equal(crab.resetAt,360*HZ);assert.equal(s.buff.ally.pushThrough,s.wave+2);
 for(const n of [1,2,3]){
  for(const u of s.troops){u.hp=0;u.died=0}
  s.sendWave();
  assert.equal(s.troops.some(u=>u.side==='ally'&&u.hp&&u.escort),n<=2);
 }
 s.t=599*HZ;s.advance();clear(s,crab);assert.equal(crab.resetAt,600*HZ);
 ticks(s,HZ-1);assert(s.pit.every(q=>q.hp===7620*WORLD_POINTS));
 const boiler=s.pit.find(q=>q.art==='boiler');
 clear(s,boiler);assert.equal(boiler.resetAt,780*HZ);assert(s.buff.ally.boiler>s.t);
 s.t=1200*HZ-1;s.advance();
 const one=s.pit.filter(a=>a.hp);
 assert.equal(one.length,1);assert(one[0].final&&one[0].hp===10400*WORLD_POINTS);
 clear(s,one[0]);assert(s.buff.ally.storm===s.t+90*HZ);
 record('bosses',{stages:[240,600,1200],escort:2,storm:s.buff.ally.storm-s.t});
}
{
 const starts=[];
 for(const hero of ids()){
  for(const seed of [8,9]){
   const s=new League(hero,{autoplay:true,seed});
   const duo=s.captains.filter(c=>c.p.role===2);
   assert.equal(duo.length,2);ticks(s,HZ*30+7);
   for(const c of duo){
    assert.equal(c.stage,0);
    const name=c.opening;
    assert.equal(c.target?.site?.code,openers[name][0],hero+' '+name);
    assert.equal(c.target.site.owner,c.p.side);
    assert.deepEqual(c.startRoute.map(a=>a.site.code),openers[name]);
    assert(c.startRoute.every(q=>q.site.owner===c.p.side));
    const goal=c.startRoute.flatMap(a=>a.pack).reduce((total,v)=>total+v.site.xp,0);
    assert(goal>=O99_PACE.gates[3]);
    starts.push({hero,side:c.p.side,id:c.id,plan:name,first:c.target.site.code,xp:goal});
   }
  }
 }
 record('openings',starts);
}
// Simulate the same orders issued by the map. No jumps, hero skills, potions
// or combat shortcuts. In particular, do not move to the second monster.
{
 const rows=[];
 for(const id of ['mechanic','courier'])for(const [route,order]of Object.entries(openers)){
  const s=new League(id,{seed:11}),p=s.p,groups=[];
  for(const key of order){
   const u=find(s,key);
   s.go(approach(u.site));
   for(let j=0;j<1200&&(s.goal||s.paths.length||s.t<901);j++)s.advance();
   assert(!s.goal&&!s.paths.length&&p.hp&&u.hp,key);
   const start=pos(p),at=s.seconds;
   const distances=u.pack.map(q=>dist(p,q));assert(Math.max(...distances)<=p.stats.range,key);
   s.held=true;
   for(let j=0;j<720&&p.hp>0&&u.pack.some(a=>a.hp);j++){
    const a=u.pack.find(v=>v.hp);
    if(s.t%4===0&&a.hp<=smiteDamage(p.level)&&!s.cooldown(4))s.request(4);
    s.advance();
   }
   s.held=false;
   assert(u.pack.every(a=>!a.hp)&&dist(start,p)<.01&&p.hp>0,JSON.stringify([id,route,key]));
   groups.push({key,distances,at,end:s.seconds,xp:p.xp});
  }
  assert(p.level===4&&p.xp===846&&s.seconds<115,JSON.stringify({id,route,time:s.seconds,xp:p.xp,level:p.level,groups}));
  rows.push({id,route,groups,level:p.level,sec:s.seconds});
 }
 record('playerRoutes',rows);
}
