// Fixed-input acceptance checks. No DOM, animation clock or physics randomness.
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/assets/sound.js';
import {Drill,ticks,dist,at,shift,unit,drills,field} from './practice.js';
import {combos} from './inputs.mjs';
const report={began:new Date(),probes:[],combos:{},sounds:[],stress:[],assertions:0};
const cues=new Set();
const check=(b,msg)=>{assert.ok(b,msg);report.assertions++};
const equal=(a,b)=>{assert.deepEqual(a,b);report.assertions++};
const near=(a,b,tol=.0001)=>check(Math.abs(a-b)<tol,[a,b,'expected near'].join(' '));
const wait=(x,n)=>{for(let i=0;i<n;i++)x.advance()};
const step=(x,slot,n,aim)=>{check(x.request(slot,aim),x.id+' '+slot+' '+x.t+' '+x.note);wait(x,n)};
const listen=e=>{assert(globalThis.O99_SOUND.index[e.name],'missing cue '+e.name);cues.add(e.name)};
function fresh(id,opt={}){return new Drill(id,{...opt,emit:listen})}
function free(x,slot,aim){
 const before=[x.mana,...x.ready,x.gauge];check(!x.request(slot,aim),'expected block '+x.id+slot);
 equal([x.mana,...x.ready,x.gauge],before);
}
const match=(id,what,fn)=>{
 const sim=fresh(id);fn(sim,sim.foes[0],sim.marks,sim.p);
 report.probes.push({id,what,ok:true});
};
for(const id of Object.keys(drills)){
 const run=()=>{
  const x=fresh(id),track=[];
  for(const [slot,n] of combos[id]){
   step(x,slot,n);track.push(x.snapshot());
  }
  check(x.stats.finished,'not finished '+id);
  return {id,frames:x.t,events:x.stats.events,digest:createHash('sha256').update(JSON.stringify(track)).digest('hex'),stats:x.snapshot().stats};
 };
 const a=run();equal(a,run());report.combos[id]=a;
 console.log(new Date().toISOString(),id,a.frames,a.stats.badges.join(' '));
}
match('printer','Ground and carbon together never double-count',(x,u,m)=>{
 step(x,1,12);check(m.copy&&m.copy.target===u.id);const before=u.hp;step(x,3,18);
 near(before-u.hp,(545+1.8*x.self.power)*.54/1.295);wait(x,6);
 near(before-u.hp,(545+1.8*x.self.power)*.81/1.295);wait(x,6);
 near(before-u.hp,(545+1.8*x.self.power)/1.295);equal(m.copy,null);
});
match('printer','The sixth step behind a wall severs the document',(x,u,m)=>{
 step(x,1,9);Object.assign(u,{x:3.62,z:-2.58});
 wait(x,5);check(m.copy);wait(x,1);equal(m.copy,null);
});
match('printer','Displacement gives 18 steps of distance protection only',(x,u,m)=>{
 step(x,1,12);step(x,2,6);check(m.copy);u.motion=null;u.x=6.99;
 wait(x,17);check(m.copy);wait(x,1);equal(m.copy,null);
});
match('printer','Windup interruption keeps mana and cooldown, deals no damage',(x,u,m,p)=>{
 step(x,3,16);const money=x.mana;x.lock(p,'stun',.3);
 wait(x,5);check(x.cooldown(3)>47&&x.mana-money<1&&x.stats.hurt===0);
});
match('lecturer','Movement after first projector row cancels four later pulses',(x,u,m)=>{
 step(x,1,15);step(x,3,15);check(u.root>x.t);const before=x.stats.hurt;
 x.dir=at(0,1);wait(x,43);near(x.stats.hurt,before);check(!m.show&&!m.screen);
});
match('lecturer','Rotate the near end across an occupied sector',(x,u,m)=>{
 step(x,1,14);Object.assign(u,{x:-1,z:2});step(x,2,8,at(.74,4));
 check(x.stats.landed.has('换片')&&m.screen.end>x.t+ticks(7));
});
match('lecturer','Unbuilt screen only sweeps once',(x,u,m)=>{
 u.x=-1;step(x,2,7,at(0,0));check(!m.screen&&!u.expose&&x.stats.landed.has('换片'));
});
match('stapler','Cannot start a belt away from desk',(x)=>free(x,3));
match('stapler','AA releases on tick six, charges on arrival and decays outside',(x,u,m,p)=>{
 step(x,0,5);near(u.hp,u.max);check(!x.combat.beats.length);
 wait(x,1);equal(x.combat.beats[0].type,'shot');near(u.hp,u.max);equal(x.gauge,0);
 const due=x.combat.beats[0].due;wait(x,due-x.t-1);equal(x.gauge,0);wait(x,1);equal(x.gauge,1);
 p.z=2.4;wait(x,1);equal(x.gauge,1);p.z=2.401;wait(x,1);equal(x.gauge,0);
});
match('stapler','Leaving desk ends the slot, lateral dodge avoids secondary',(x,u,m,p)=>{
 step(x,1,10);x.foes[1].z=2;x.foes[2].z=3;step(x,3,32);check(m.belt&&u.hp<u.max);
 equal(x.foes[1].hp,x.foes[1].max);p.z=2.51;wait(x,1);check(!m.belt);
});
match('stapler','Stop immediately and keep original cooldown',(x,u,m)=>{
 step(x,1,10);step(x,3,19);step(x,3,2);check(!m.belt);free(x,3);
});
match('archer','First arrow can miss and never generate false bounces',(x,u,m,p)=>{
 step(x,3,55,at(p.x-5,p.z));near(x.stats.hurt,0);check(!m.pin&&x.cooldown(3)>40);
});
match('archer','Real flight, then two bounces nine ticks apart without a clip',(x,u,m,p)=>{
 x.foes[1].x=1;x.foes[1].z=1.98;
 step(x,3,15,at(u.x,u.z));near(x.stats.hurt,0);
 wait(x,6);near(x.stats.hurt,0);wait(x,1);check(u.stun>x.t);
 const initial=x.stats.hurt;check(initial>0);wait(x,8);near(x.stats.hurt,initial);
 wait(x,1);const more=x.stats.hurt;check(more>initial);wait(x,9);check(x.stats.hurt>more);
});
match('archer','Every third basic splits and early clip can be broken',(x,u,m,p)=>{
 Object.assign(x.foes[1],{x:u.x,z:2});step(x,1,10);m.pin.hp=0;wait(x,1);
 for(let i=0;i<2;i++)step(x,0,29,{target:u.id});
 check(!x.stats.landed.has('分弹'));step(x,0,29,{target:u.id});
 check(x.stats.landed.has('分弹')&&!x.stats.landed.has('拉满'));
});
match('archer','Wall disconnects ribbon on step twelve',(x,u,m,p)=>{
 step(x,1,9);p.x=8;p.z=-2;wait(x,11);check(m.pin);wait(x,1);check(!m.pin);
});
match('courier','Return unavailable before minimum, blocked under control, available at step 90',(x,u,m,p)=>{
 step(x,1,12);free(x,1);wait(x,3);x.lock(p,'root',.73);free(x,1);
 wait(x,m.ticket.end-x.t);const before=x.mana;step(x,1,9);near(p.x,-5);
 check(x.mana>=before&&x.cooldown(1)>6);
});
match('courier','Leaving the window loses the ticket and original cooldown continues',(x,u,m)=>{
 step(x,1,95);check(!m.ticket);free(x,1);
});
match('courier','Allied hero within four disables the isolated bonus',(x,u)=>{
 x.foes[1].x=3.37;step(x,1,20);step(x,0,7);check(!x.stats.landed.has('专人专送'));
});
match('courier','Forced travel does not count, active travel unpacks once',(x,u)=>{
 step(x,1,14);step(x,2,10);x.divide(u,at(0,1),3,.21);wait(x,8);check(u.signed>x.t);
 x.moveUnit(u,at(u.x,u.z-2.51));check(!u.signed&&x.stats.landed.has('拆包'));
});
match('mechanic','No pressure and no second cast, first route stays valid',(x,u,m)=>{
 step(x,2,13);check(m.corner);free(x,2);x.p.x-=3.01;wait(x,1);check(!m.corner);
});
match('mechanic','Loose punch has no extension, charged second reaches 4.8',(x,u)=>{
 x.gauge=1;u.x=x.p.x+4.47;u.z=0;const hp=x.p.hp;
 step(x,1,12,at(0,0));near(u.hp,u.max);wait(x,4);check(u.hp<u.max&&x.p.hp>hp+40&&x.gauge===0);
});
match('mechanic','Slide away from wall has no second cast',(x,u,m)=>{
 step(x,2,14,at(-5,5));check(!m.corner);free(x,2);
});
match('barista','Transfer chain ends when all other units are too far away',(x,u,m,p)=>{
 const a=x.allies[1];Object.assign(x.allies[2],{x:6,z:3});x.allies[3].x=8;p.x=-9.68;
 step(x,3,40);check(!x.stats.finished&&a.hp>.24*a.max);
});
match('barista','Tea on one direct strike heals once, no recursion',(x,u,m,p)=>{
 p.hp=500;x.foes[0].x=0;step(x,1,15,{target:0});step(x,2,9,{target:0});step(x,0,16);
 check(x.stats.badges.includes('双饮')&&!p.hot);const value=x.stats.restored;wait(x,27);step(x,0,7);near(value,x.stats.restored);
});
match('barista','Cross 13 units before arrival and lose the cup',(x)=>{
 step(x,1,5,{target:1});x.allies[1].x=10;wait(x,11);near(x.stats.restored,0);
});
match('broadcaster','Pre-cleanse grants speed, no immunity or false break sound',(x)=>{
 const ally=x.allies[1];const events=[];x.emit=e=>events.push(e.name);
 step(x,2,5);check(ally.haste>x.t&&!events.includes('unlock'));wait(x,40);check(ally.stun>x.t);
});
match('broadcaster','No self echo, four-second fuse, no duplicate damage',(x)=>{
 free(x,3,{target:0});step(x,3,9);wait(x,101);const k=x.stats.damageBy.扩音;
 wait(x,133);check(k>0);near(k,x.stats.damageBy.扩音);
});
match('guardian','Front versus back stores the same damage once',(x,u,m,p)=>{
 step(x,2,4);const start=p.hp;
 x.harm(p,155,'ad','front',u);const y=x.meter;
 near(start-p.hp,.68*155/(1+p.stats.armor/100));Object.assign(u,{x:-9,z:0});
 const before=p.hp;x.harm(p,155,'ad','back',u);
 near(before-p.hp,155/(1+p.stats.armor/100));near(x.gauge*p.max*.08+x.meter,2*y);
});
match('guardian','Control cap and protection persist after cleansing',(x,u)=>{
 x.start();x.lock(u,'root',1.1);wait(x,28);u.root=0;x.lock(u,'stun',1.5);equal(u.stun,54);
 wait(x,26);check(u.immune>x.t);equal(x.lock(u,'stun',1),0);wait(x,23);check(x.lock(u,'root',1)>0);
});
match('custodian','Walk, forced move, one active dash, a second dash',(x,u,m,p)=>{
 step(x,2,7,at(1,0));const x0=m.board.a.x;
 x.moveUnit(u,at(x0-1,0));check(m.board);x.divide(u,at(1,0),2,.1);wait(x,4);check(m.board);
 x.divide(u,at(-1,0),2,.11,null,false);wait(x,4);check(!m.board&&u.root>x.t);
 const j=x.foes[1];Object.assign(j,{x:x0+1,z:.49});x.divide(j,at(-1,0),2,.11,null,false);wait(x,4);check(j.x<x0-.9&&!j.root);
});
match('custodian','Both halves push out, dry path passive heals and cleans slow',(x,u,m,p)=>{
 step(x,1,9);x.dir=at(1,0);wait(x,14);x.dir=at(0,0);check(m.wipe);
 x.lock(p,'slow',1,.23);const before=p.hp;step(x,0,9);check(!m.wipe&&!p.slow&&p.hp>=before+64);
 step(x,3,44,at(3,0));check(x.foes[0].z>2.5&&x.foes[1].z<-3);
});
match('courier','Smite requires a visible non-hero',(x,u)=>{
 const camp=x.foes[2];free(x,4,{target:u.id});step(x,4,1);
 near(camp.hp,0);near(u.hp,u.max*.49);check(x.cooldown(4)>74);
});
match('printer','Flash requires a walkable landing, can cross a wall',(x,u,m,p)=>{
 Object.assign(p,{x:1.06,z:-2.52});free(x,4,at(2.61,-2.47));step(x,4,1,at(4.21,-2.46));near(p.x,4.21);
});
match('lecturer','Opening silence does not allow a queued row',(x,u,m,p)=>{
 step(x,3,13);x.lock(p,'silence',.5);wait(x,48);check(!m.show&&!x.stats.hurt);
});
match('stapler','World-facing dash rules remain independent of graphics',(x,u,m,p)=>{
 x.lock(p,'root',.9);step(x,1,10);step(x,3,16);check(m.belt);x.lock(p,'stun',1.1);check(!m.belt);free(x,1);
});
match('printer','Return impact follows a confirmed hit only, once per cast',(x,u)=>{
 const heard=[];x.emit=e=>heard.push(e.name);
 x.printer({slot:2,a:x.p,b:at(-10,0),d:at(-1,0),n:9,w:5});
 check(!heard.includes('hit'));
 x.printer({slot:2,a:x.p,b:at(8,0),d:at(1,0),n:12,w:9});
 equal(heard.filter(n=>n==='hit').length,1);
});
for(const id of Object.keys(drills)){
 const mobile=fresh(id,{mobileEnemy:true});
 const foe=mobile.live.find(u=>u.kind==='hero'),home=at(foe.x,foe.z);
 mobile.start();wait(mobile,11);check(dist(foe,home)>.02,'stationary '+id);
}
let seed=41371;
const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(const id of Object.keys(drills)){
 let frames=0,attempts=0,ok=0;
 for(let i=0;i<8;i++){
  const sim=fresh(id,{assist:!!(i%2),mobileEnemy:!!(i%4)});
  sim.start();
  for(let j=0;j<1260;j++){
   if(sim.ended)break;
   if(j%23===0){
    const d=rng()<.35?at(0,0):unit(rng()*6.283);sim.dir=d;sim.held=rng()<.34;
   }
   if(j%11===0){attempts++;ok+=Number(sim.request(Math.floor(rng()*5),rng()<.5?null:at(rng()*26-13,rng()*16-8)))}
   if(j%223===100)sim.lock(sim.p,['root','stun','silence'][j%3],.37);
   sim.advance();frames++;
   for(const u of sim.everyone){
    check(Number.isFinite(u.x+u.z+u.hp+sim.mana)&&u.hp>=0&&u.hp<=u.max&&sim.mana>=0&&sim.mana<=sim.self.mana,'stats '+id);
    check(Math.abs(u.x)<=field.w&&Math.abs(u.z)<=field.h&&sim.free(u,u,.47),'illegal position '+id+' '+JSON.stringify([u.x,u.z,j]));
   }
   check(sim.aura.length<110&&sim.timer.length<32&&sim.gauge<=3&&sim.gauge>=0,'unbounded state');
  }
 }
 report.stress.push({id,frames,attempts,ok});
}
report.sounds=[...cues].sort();equal(report.sounds,Object.keys(O99_SOUND.index).sort());report.end=new Date();
if(process.env.LINEUP_OUTPUT){
 const dest=join(process.env.LINEUP_OUTPUT,'practice');mkdirSync(dest,{recursive:true});
 writeFileSync(join(dest,'rules.json'),JSON.stringify(report,null,2)+'\n');
}
console.log('Verified',report.probes.length,'boundaries,',Object.keys(report.combos).length,'drills,',report.assertions,'checks,',report.sounds.length,'cues,',report.stress.reduce((s,u)=>s+u.frames,0),'steps');
