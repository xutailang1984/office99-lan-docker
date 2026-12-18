// Specific interactions for the design room. These are real actions on
// the 30 Hz host, including the projectile path, shield and interruption.
import assert from 'node:assert/strict';
import {MobaWorld} from '../../server/moba/world.mjs';
import {ROLE_HEROES} from '../../server/moba/catalog.mjs';
import {plan} from '../../server/moba/progression.mjs';
const team=(ids,team)=>Object.values(ROLE_HEROES).map((pair,i)=>({
 heroId:pair.find(k=>ids.includes(k))??pair[team],team,id:'p'+(team*5+i),connected:true
}));
function setup(own,other,level=4){
 const w=new MobaWorld({roster:[...team(own,0),...team(other,1)]});
 w.botAt=w.nextWave=99999;
 const hero=(id,x,z=0)=>{
  const u=w.heroes.find(h=>h.heroId===id&&h.team===Number(other.includes(id)));
  Object.assign(u,{x,z,level,skillRanks:plan(level),exitBoost:false});
  w.refreshStats(u);u.hp=u.maxHp;u.mana=u.maxMana;return u;
 };
 const go=n=>{while(n--)w.step()};
 const cast=(p,key,u)=>assert(w.input(p,{type:'cast',skill:key,x:u.x,z:u.z,target:u.id}).ok);
 return {w,hero,go,cast};
}
function beam(mode){
 const {w,hero,go,cast}=setup(['lecturer'],['printer','archer']);
 const h=hero('lecturer',0),p=hero('printer',7),a=hero('archer',6,-4);
 cast(h,'r',p);go(14);
 if(mode==='dodge')assert(w.input(p,{type:'move',x:7,z:9}).ok);
 if(mode==='break'){
  // Two teammates spend real spells to remove the lamp before the seal.
  cast(a,'e',h);cast(p,'q',h);
 }
 if(mode==='break'||mode==='stun'){
  go(24);cast(p,'e',h);
 }
 go(112-w.tick);
 const cracks=w.events.filter(e=>e.kind==='ability'&&e.shape==='lampBreak'&&e.source===h.id);
 assert.equal(cracks.length,mode==='break'?1:0,'shield fracture '+mode);
 const hits=w.events.filter(e=>e.kind==='hit'&&e.target===p.id&&e.style==='高亮放映');
 return {n:hits.length,hp:Math.ceil(p.hp),lost:Math.round(hits.reduce((s,q)=>s+q.amount,0))};
}
function purge(mode){
 const {w,hero,go,cast}=setup(['printer'],['archer','broadcaster']);
 const h=hero('printer',0),a=hero('archer',7),b=hero('broadcaster',7,mode==='far'?7:4);
 cast(h,'e',a);go(19);
 assert(a.stunUntil>w.time);
 if(mode!=='hold')cast(b,'r',a);
 go(5);
 return {stun:Math.max(0,Math.round((a.stunUntil-w.time)*30)),shield:a.shield};
}
function rage(purge){
 const {w,hero,go,cast}=setup(['printer'],['mechanic']);
 const h=hero('printer',0),p=hero('mechanic',5);
 if(!purge){cast(p,'e',h);go(12)}
 cast(h,'e',p);go(16);
 if(purge)cast(p,'e',h);
 go(10);
 return {layers:p.combat.gauge,range:+w.fighter(p.id).attackRange().toFixed(2),controlled:p.stunUntil>w.time};
}
function focus(withMinion){
 const {w,hero,go,cast}=setup(['printer'],['stapler']);
 const h=hero('printer',0),p=hero('stapler',5);
 if(withMinion){
  w.spawnWave();
  const m=w.units.find(v=>v.kind==='minion'&&v.team===p.team);
  Object.assign(m,{x:4,z:2,stunUntil:4});
 }
 cast(h,'r',p);go(53);
 const hits=w.events.filter(e=>e.kind==='hit'&&e.target===p.id&&e.style==='五枚终审');
 return {n:hits.length,lost:hits.reduce((s,e)=>s+e.amount,0)};
}
export function counters(){
 const [direct,dodge,stun,broken]=['still','dodge','stun','break'].map(beam);
 const [hold,near,far]=['hold','near','far'].map(purge);
 const [waste,clean]=[false,true].map(rage);
 const [solo,split]=[false,true].map(focus);
 const cases={beam:{direct,dodge,stun,broken},rescue:{hold,near,far},anger:{waste,clean},stamps:{solo,split}};
 assert(direct.n===12&&stun.n===direct.n&&broken.n<stun.n&&dodge.n<direct.n,JSON.stringify(cases));
 assert(near.shield===500&&near.stun===0&&far.stun===hold.stun&&hold.stun>0);
 assert(waste.controlled&&!clean.controlled&&clean.layers===2&&waste.layers===0&&clean.range>waste.range);
 assert.equal(solo.n,5);assert(split.n>0&&split.n<solo.n&&split.lost<solo.lost);
 return cases;
}

function dashSealed(silence){
 const {w,hero,go,cast}=setup(['guardian'],['courier']);
 const a=hero('guardian',0),b=hero('courier',1.8);
 if(silence){cast(a,'q',b);go(16);w.attack(a,b)}
 go(25);
 const issue=()=>w.input(b,{type:'cast',skill:'q',x:9,z:0});
 const m=issue();
 go(12);const here=+b.x.toFixed(2),left=b.silenceUntil-w.time;
 go(33);const again=issue();go(15);
 return {ok:m.ok,code:m.code,x:here,delay:left,ready:again.ok,final:+b.x.toFixed(2)};
}
function pressure(early){
 const {w,hero,go,cast}=setup(['courier'],['barista']);
 const a=hero('courier',0),b=hero('barista',2.5);
 cast(a,'e',b);go(early?3:29);
 cast(b,'e',a);go(42);
 return {hits:w.events.filter(e=>e.kind==='hit'&&e.style==='五联签收').length,hp:Math.round(b.hp),stun:Math.max(0,a.stunUntil-w.time)};
}
function slow(avoid){
 const {w,hero,go,cast}=setup(['custodian'],['archer']);
 const a=hero('custodian',-25.8),b=hero('archer',7);
 const f=w.fighter(a.id);w.input(a,{type:'move',x:7,z:0});
 while(!f.charged&&w.tick<120)go(1);
 const start=f.meter;
 cast(b,'e',{x:a.x+6.1,z:avoid?6:0,id:a.id});go(29);
 return {start,end:f.meter,rate:a.slowUntil>w.time?a.slow:0,arrival:a.x,slow:a.slowUntil-w.time,health:a.hp};
}
function shots(siege){
 const {w,hero,go,cast}=setup(['stapler'],['printer']);
 const a=hero('stapler',0),b=hero('printer',6);
 if(siege)cast(a,'r',b);
 go(20);cast(b,'q',a);go(35);
 return {deployed:!!w.fighter(a.id).marks.belt,damage:+b.damage.toFixed(2),armor:a.perks?.fortifyArmor};
}
export function timingCounters(){
 const [denied,free]=[true,false].map(dashSealed);
 const [early,late]=[true,false].map(pressure);
 const [hit,miss]=[false,true].map(slow);
 const [deployed,walking]=[true,false].map(shots);
 assert(!denied.ok&&denied.code==='SILENCED'&&denied.x===1.8&&denied.ready);
 assert(free.ok&&free.x===denied.final&&free.x>denied.x);
 assert(early.hits===2&&late.hits===5&&early.hp>late.hp);
 assert(hit.start===1&&miss.start===1&&miss.end===1&&hit.end<1&&hit.slow>0&&miss.slow<=0);
 assert(deployed.armor===200&&deployed.deployed&&!walking.deployed&&deployed.damage<walking.damage);
 return {denied,free,early,late,hit,miss,deployed,walking};
}
