// Fixed-input acceptance checks. No DOM, animation clock or physics randomness.
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/assets/sound.js';
import {Drill,ticks,dist,at,shift,unit,drills,field} from './practice.js';
import {airborne} from '../../server/moba/combat.mjs';
import {combos,input} from './inputs.mjs';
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
   check(input(x,slot),id+' refused input '+slot+' at '+x.t+' '+x.note);wait(x,n);track.push(x.snapshot());
  }
  check(x.stats.finished,'not finished '+id);
  return {id,frames:x.t,events:x.stats.events,digest:createHash('sha256').update(JSON.stringify(track)).digest('hex'),stats:x.snapshot().stats};
 };
 const a=run();equal(a,run());report.combos[id]=a;
 console.log(new Date().toISOString(),id,a.frames,a.stats.badges.join(' '));
}
match('printer','Five homing impacts stack three marks at most',(x,u,m)=>{
 step(x,3,42);equal(m.edition.seen,[1,1,1,1,1]);equal(u.perks.inkN,3);
});
match('printer','Moving after the launch still lets a writ follow the target',(x,u)=>{
 step(x,2,9);x.moveUnit(u,at(-1.1,3.6));wait(x,21);check(u.stun>x.t);
});
match('printer','A dead target cannot take a delayed stun in the next life',(x,u)=>{
 step(x,2,9);u.born++;wait(x,24);check(!u.stun);
});
match('lecturer','Windup silence leaves neither shield nor beam',(x,u,m,p)=>{
 step(x,3,12);x.lock(p,'silence',.5);wait(x,48);check(!m.show&&!x.stats.hurt&&!p.perks.lamp);
});
match('lecturer','A shield absorbs CC but a broken lamp can be silenced',(x,u,m,p)=>{
 step(x,3,17);equal(x.lock(p,'stun',.6),0);check(m.show);x.harm(p,849,'true','counter',u);
 equal(p.perks.lampHp,1);equal(x.lock(p,'silence',.6),0);x.harm(p,1,'true','counter',u);
 check(x.lock(p,'silence',.6)>0);check(!m.show);
});
match('lecturer','Steering rotates instead of walking; stopping is free',(x,u,m,p)=>{
 step(x,3,15);const start=at(p.x,p.z),mana=x.mana;x.dir=at(0,1);wait(x,14);
 check(m.show.d.z>.05&&m.show.d.z<1);near(dist(p,start),0);
 check(x.request(3));check(!m.show&&x.mana>=mana&&x.cooldown(3)>19);
});
match('stapler','Attacks switch targets and the sixth shell packs up',(x,u,m,p)=>{
 step(x,1,10);step(x,3,25);check(x.cooldown(1)===0&&m.belt.ammo===6);const base=at(p.x,p.z);
 x.dir=at(0,1);
 for(let j=0;j<6;j++){
  step(x,0,j===5?10:30,{target:x.foes[j%3].id});
  equal(m.belt?.ammo??0,5-j);
 }
 near(dist(p,base),0);check(!m.belt&&x.gauge===5);
 wait(x,51);equal(x.gauge,0);check(dist(p,base)>.5);
});
match('stapler','Recast and quick disassembly both leave a cooldown',(x,u,m)=>{
 step(x,3,20);step(x,3,1);check(!m.belt&&x.cooldown(3)>14);free(x,3);
});
match('stapler','Remote clips never exceed two and expire',(x,u,m)=>{
 x.assist=true;
 for(let i=0;i<3;i++)step(x,2,104,at(-6+i,4));
 equal(m.traps.length,2);wait(x,1350);equal(m.traps.length,0);
});
match('archer','Nine shots from one press count as a single attack',(x,u,m,p)=>{
 for(let j=0;j<3;j++)step(x,0,30);
 equal(x.gauge,3);step(x,1,7);
 const fire=x.launchAttack.bind(x),targets=[];
 x.launchAttack=(actor,v,...rest)=>{targets.push(v.id);return fire(actor,v,...rest)};
 step(x,0,25);equal(targets.sort(),[1,1,1,2,2,2,3,3,3]);equal(x.stats.acts[0],4);
 wait(x,96);equal(x.gauge,0);
});
match('archer','Rain reveals before it damages',(x,u)=>{
 step(x,2,8);check(u.spotted>x.t);near(u.hp,u.max);wait(x,18);check(u.slow>x.t&&u.hp<u.max);
});
match('courier','Strike lands exactly at the declared forward edge',(x,u,m,p)=>{
 const n=x.shape(2)[1];x.moveUnit(u,at(p.x+n,0));step(x,2,30,at(4,0));check(x.stats.finished);
});
match('courier','A control after the first stab ends the sequence',(x,u,m,p)=>{
 x.moveUnit(u,at(p.x+4,0));step(x,2,8);const before=u.hp;check(u.hp<u.max);
 x.lock(p,'stun',.14);wait(x,26);near(before,u.hp);check(!x.stats.finished);
});
match('courier','Health notches bank a shield and exactly one dash',(x,u,m,p)=>{
 x.start();wait(x,3);x.harm(p,p.max*.68,'true','counter',u);wait(x,2);
 equal(x.tier,3);check(m.reserve);x.heal(p,p.max*.13);near(p.hp,p.max*.4);check(p.perks.reserve>0);
 step(x,1,19);check(!m.reserve&&x.cooldown(1)===0);
});
match('mechanic','Purging a root extends reach by two stacks',(x,u,m,p)=>{
 const base=x.attackRange();x.lock(p,'root',1);step(x,2,9);
 equal(x.gauge,2);check(p.root<=x.t&&x.attackRange()>base);equal(m.overdrive.rate,1);
});
match('mechanic','A stomp next to the enemy grants full overdrive',(x,u,m,p)=>{
 x.moveUnit(u,at(p.x+2,0));step(x,2,12);equal(m.overdrive.rate,2);
 const before=p.hp;step(x,0,9);check(p.hp>before+10);
});
match('guardian','A basic after acceleration closes and silences',(x,u,m,p)=>{
 step(x,1,10);near(u.silence,0);step(x,0,16);check(u.silence>x.t&&u.perks.file>x.t&&p.x>-4);
});
match('guardian','Verdict may not target a minion',(x,u)=>{
 u.kind='minion';free(x,3,{target:u.id});
});
match('barista','Clamp endpoint interferes with a tower and repairs self',(x,u,m,p)=>{
 p.hp-=110;u.kind='tower';x.moveUnit(u,at(p.x+4,0));step(x,2,8,at(2,0));
 equal(u.jammedUntil-x.t,36);check(x.stats.restored>0);
});
match('barista','Clamping and moving do not stop the spinning tray',(x,u,m,p)=>{
 step(x,3,18);x.dir=at(1,0);wait(x,9);check(p.x>-4);step(x,2,12);
 check(m.spin&&u.stun>x.t);wait(x,75);check(!m.spin);
});
match('broadcaster','The short wave removes only the owner’s control',(x,u,m,p)=>{
 const friend=x.allies[1];x.lock(p,'root',1);x.lock(friend,'stun',1);step(x,1,8);
 check(friend.stun>x.t&&p.root<=x.t&&p.cleanUntil>x.t);
});
match('broadcaster','Area rescue frees an ally but never an enemy',(x,u,m)=>{
 const friend=x.allies[1];x.lock(friend,'stun',1);x.lock(u,'stun',1);step(x,3,10);
 check(friend.stun<=x.t&&friend.shield&&u.stun>x.t);equal(x.lock(friend,'root',.5),0);
});
match('custodian','Stopping or being slowed empties momentum',(x,u,m,p)=>{
 input(x,-1);wait(x,41);check(x.charged);x.dir=at(0,0);wait(x,12);check(!x.charged);
 x.charge(1);x.lock(p,'slow',.45,.3);wait(x,3);check(!x.charged);
});
match('custodian','A charge changes all three aim shapes',(x,u,m,p)=>{
 const shapes=()=>[1,2,3].map(i=>x.shape(i)[0]);
 equal(shapes(),['self','self','self']);input(x,-1);wait(x,41);
 check(shapes().every(v=>v!=='self'));step(x,3,15);check(!x.charged&&m.fleet);
});
match('guardian','Control cap and protection persist after cleansing',(x,u)=>{
 x.start();x.lock(u,'root',1.1);wait(x,28);u.root=0;x.lock(u,'stun',1.5);equal(u.stun,54);
 wait(x,26);check(u.immune>x.t);equal(x.lock(u,'stun',1),0);wait(x,23);check(x.lock(u,'root',1)>0);
});
for(const id of ['courier','custodian'])for(const cc of ['root','stun','forced']){
 match(id,'An interrupted leap stops on traversed ground ('+cc+')',(x,u,m,p)=>{
  x.walls=[{x:1,z:0,w:1.6,h:4}];Object.assign(p,{x:-1,z:0});x.foeActs=()=>{};
  if(id==='custodian')x.charge(1);
  const slot=id==='courier'?3:2;
  free(x,slot,at(1,0));
  step(x,slot,ticks(x.getCast(slot).wind)+5,at(3,0));
  check(airborne(p.motion)&&!x.free(p,p,.56));
  if(cc==='forced'){
   const attacker=Object.create(x);attacker.p=u;attacker.lock=x.lock.bind(x);
   attacker.slide(p,at(0,1),1,.2,'plow');
  }
  else x.lock(p,cc,.5);
  check(x.free(p,p,.56)&&p.x<0&&!airborne(p.motion));
  wait(x,11);check(x.free(p,p,.56)&&p.x<0&&!x.stats.hurt);
 });
}
match('courier','Smite requires a visible non-hero',(x,u)=>{
 const camp=x.foes[2];free(x,4,{target:u.id});step(x,4,1);
 near(camp.hp,0);near(u.hp,u.max);check(x.cooldown(4)>74);
});
match('printer','Flash requires a walkable landing, can cross a wall',(x,u,m,p)=>{
 Object.assign(p,{x:1.06,z:-2.52});free(x,4,at(2.61,-2.47));step(x,4,1,at(4.21,-2.46));near(p.x,4.21);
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
    check(Math.abs(u.x)<=field.w&&Math.abs(u.z)<=field.h&&(airborne(u.motion)?sim.free(u.motion.b,u.motion.b,.56):sim.free(u,u,.47)),'illegal position '+id+' '+JSON.stringify([i,u.id,u.x,u.z,j,u.motion,sim.active?.slot]));
   }
   check(sim.aura.length<110&&sim.timer.length<32&&sim.combat.beats.length<45&&sim.gauge<=({lecturer:10,archer:3,stapler:5,courier:3,mechanic:6}[id]||0)&&sim.gauge>=0&&sim.meter<=1&&sim.meter>=0,'unbounded state '+id);
  }
 }
 report.stress.push({id,frames,attempts,ok});
}
report.sounds=[...cues].sort();check(report.sounds.length>=40,'too few distinct sound cues');
for(const [key,clip] of Object.entries(O99_SOUND.index))check(!!clip,'invalid sample '+key);
report.end=new Date();
if(process.env.LINEUP_OUTPUT){
 const dest=join(process.env.LINEUP_OUTPUT,'practice');mkdirSync(dest,{recursive:true});
 writeFileSync(join(dest,'rules.json'),JSON.stringify(report,null,2)+'\n');
}
console.log('Verified',report.probes.length,'boundaries,',Object.keys(report.combos).length,'drills,',report.assertions,'checks,',report.sounds.length,'cues,',report.stress.reduce((s,u)=>s+u.frames,0),'steps');
