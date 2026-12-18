// Adapter for the peer-hosted world. The world stores seconds, stable string
// ids and authority over collision, damage, visibility and tower protection.
// No view objects, callbacks or map references enter a checkpoint.
import {Combat,HZ,ticks,pos,at,dist,shift,towards,clamp,initialCombat,pace,immune} from './combat.mjs';
import {HEROES,KEYS,stats} from './catalog.mjs';
import {MAP,clearLine,blocked} from './map.mjs';

const tick=world=>Math.round(world.time*HZ);
class Unit{
 constructor(world,raw){this.world=world;this.raw=raw}
 get kind(){return this.raw.kind==='monster'?'camp':this.raw.kind}
 get d(){return at(-Math.sin(this.raw.angle),-Math.cos(this.raw.angle))}
 set d(v){this.raw.angle=Math.atan2(-v.x,-v.z)}
 get max(){return this.raw.maxHp}
 get rate(){return this.raw.slow}
 get stats(){return stats(this.raw)}
 get art(){return this.raw.heroId}
 get born(){return this.raw.deaths||0}
}
for(const key of ['x','z','id','level','radius','hp','motion','perks','shield','jammedUntil','liftUntil','liftTicks','cleanUntil','forcedUntil','skillRanks']){
 Object.defineProperty(Unit.prototype,key,{get(){return this.raw[key]},set(value){this.raw[key]=value}});
}
for(const key of ['slow','haste','stun','root','silence','attackT','spotted']){
 const field=key==='attackT'?'attackAt':key==='spotted'?'spottedUntil':key+'Until';
 Object.defineProperty(Unit.prototype,key,{
  get(){return ticks(this.raw[field]||0)},
  set(value){this.raw[field]=value/HZ}
 });
}
const cache=new WeakMap();
const view=(w,e)=>{
 if(!e)return null;
 if(!cache.has(e))cache.set(e,new Unit(w,e));
 return cache.get(e);
};
const bullets={stapler:'staple',archer:'arrow',printer:'stamp_bolt',lecturer:'light_bolt'};
// Sample the same clearance in host simulation and held landing preview.
// The client only has public structures. Dynamic interception still resolves
// in the authoritative world as the hero moves.
function lastClear(a,b,r,blockedByStructure){
 const n=dist(a,b),d=towards(a,b);
 let last=pos(a);
 for(let i=1;i<=Math.ceil(n/.22);i++){
  const next=shift(a,d,Math.min(n,i*.22));
  if(!clearLine(last,next,r)||r>=.5&&blockedByStructure(next))break;
  last=next;
 }
 return last;
}

const blockingStructure=(state,h,p)=>state.entities.some(e=>e.hp>0&&
 ['tower','core','inhibitor'].includes(e.kind)&&dist(e,p)<e.radius+h.radius&&dist(e,p)<dist(e,h)-.01);
function validLanding(a,r,solid){
 return !blocked(a.x,a.z,r)&&(r<.5||!solid(a));
}
// A thrown object or leap can clear a wall. Only the landing is tested.
// A charge or travelling shot instead checks the whole path below.
export function openGround(state,x,z,shape){
 const h=state?.entities.find(e=>e.id===state.selfId);
 return !!h&&Number.isFinite(x)&&Number.isFinite(z)&&
  validLanding(at(x,z),shape==='place'?.02:h.radius||.56,p=>blockingStructure(state,h,p));
}
export function landingDistance(state,x,z,arrow){
 const h=state?.entities.find(e=>e.id===state.selfId);
 if(!h||!Number.isFinite(x)||!Number.isFinite(z))return -1;
 const b=at(x,z);
 const solid=p=>blockingStructure(state,h,p);
 const first=lastClear(h,b,arrow ? .08 : .56,solid);
 return dist(h,arrow?first:lastClear(h,first,h.radius,solid));
}
export class NetworkCombat extends Combat{
 constructor(world,h){
  super();
  this.world=world;this.h=h;this.id=h.heroId;this.p=view(world,h);
  this.combat=h.combat??=initialCombat();
 }
 get t(){return tick(this.world)}
 entity(id){return view(this.world,this.world.entity(id))}
 get live(){
  const {h,world:w}=this;
  return w.all().filter(u=>w.active(u)&&!u.returning&&w.enemy(h,u)&&Math.abs(u.x-h.x)<24&&Math.abs(u.z-h.z)<24)
    .map(u=>view(w,u));
 }
 get distantTargets(){
  return this.world.heroes.filter(h=>h.team!==this.h.team&&h.hp>0).map(h=>view(this.world,h));
 }
 nearRemote(a){
  const w=this.world;
  return w.all().filter(u=>w.active(u)&&!u.returning&&w.enemy(this.h,u)&&dist(u,a)<=5).map(u=>view(w,u));
 }
 nearBrush(){return this.world.brush(this.h)>=0}
 refund(slot,ratio=1){
  const key=KEYS[slot-1];this.h.cooldowns[key]-=Math.max(0,this.h.cooldowns[key]-this.world.time)*ratio;
 }
 shield(u,raw,seconds){this.world.shield(this.h,u.raw,raw,seconds)}
 jam(u){
  super.jam(u);
  this.world.casts=this.world.casts.filter(c=>!(c.source===u.id&&c.auto));
 }
 get allies(){return this.world.heroes.filter(u=>u.team===this.h.team).map(u=>view(this.world,u))}
 free(a,b,r=.03){return clearLine(a,b,r)}
 visible(a,b){
  return !!a&&!!b&&this.free(a,b)&&(!b.raw||this.world.visible(this.h.team,b.raw));
 }
 auto(list,n){return list.filter(u=>dist(this.p,u)<=n&&this.visible(this.p,u)).sort((a,b)=>dist(a,this.p)-dist(b,this.p))[0]}
 limit(a,b,r=.56,blink=false){
  const w=this.world;
  if(blink)return validLanding(b,r,p=>w.structureBlocked(a.raw||this.h,p))?pos(b):null;
  return lastClear(a,b,r,p=>w.structureBlocked(a.raw||this.h,p));
 }
 nearWall(u,r){return MAP.walls.some(b=>Math.hypot(Math.max(0,Math.abs(u.x-b.x)-b.w/2),Math.max(0,Math.abs(u.z-b.z)-b.d/2))<=r)}
 info(){}
 win(){}
 sound(foley,at=this.p,gain=.84,pitch=1){
  // Material changes (e.g. an actual parry, return or cleanse) may happen
  // after the original cast. Reuse the visibility filter and event IDs.
  const w=this.world,prev=w.events.at(-1);
  if(prev?.kind==='material'&&prev.time===w.time&&prev.source===this.h.id&&prev.foley===foley)return;
  w.emit('material',{source:this.h.id,at:pos(at),foley,gain,pitch});
 }
 flightId(){return this.world.eventSeq+1}
 intercept(flight,at){
  this.world.emit('intercept',{source:this.h.id,flight,at});
 }
 fx(shape,seconds,data){
  if(shape==='skiff'&&Math.max(Math.abs(data.a.x),Math.abs(data.a.z))>MAP.boundary+2)return;
  const {a,b,c,d,j,small,paid,round,delta,n,style,radius,prev,heavy}=data;
  if(!a)return;
  this.world.emit('ability',{source:this.h.id,hero:this.id,shape,at:pos(a),duration:seconds,
    ...(b?{to:pos(b)}:{}),...(c?{corner:pos(c)}:{}),...(d?{dir:pos(d)}:{}),...(prev?{prev:pos(prev)}:{}),
    j,small,paid,round,delta,n,style,radius,heavy,flight:data.flight});
 }
 lock(u,kind,seconds,rate=0){
  const target=u.raw,w=this.world;
  if(!w.canControl(target)||immune(target,this.t))return 0;
  if(kind==='slow'){
   target.slow=target.slowUntil>w.time?Math.max(target.slow,rate):rate;
   target.slowUntil=Math.max(target.slowUntil||0,w.time+seconds);
   return ticks(seconds);
  }
  if(kind==='forced'){
   if(target.kind==='monster'&&['crab','archive'].includes(target.species))return 0;
   if(target.kind==='hero'){
    if(target.controlGuardUntil>w.time&&w.time>=target.controlDeadline)return 0;
    const previousEnd=Math.max(target.rootUntil,target.stunUntil,target.forcedUntil||0);
    if(!target.controlDeadline||w.time>=previousEnd+.35)target.controlDeadline=w.time+1.8;
    seconds=Math.min(seconds,target.controlDeadline-w.time);
    if(seconds<=0)return 0;
    target.forcedUntil=w.time+seconds;
    if(target.forcedUntil>=target.controlDeadline-1e-7)target.controlGuardUntil=target.controlDeadline+.75;
    w.stopTravel(target);
    w.recordControl(this.h,target,'knockback',seconds);
    w.cancelCast(target);w.fighter(target.id).stopMode();target.recallAt=0;
   }
   target.path=[];target.separationUntil=w.time+seconds+.05;
   return ticks(seconds);
  }
  return ticks(w.control(this.h,target,kind,seconds));
 }
 assistAlly(u){this.world.support(this.h,u.raw)}
 heal(u,raw){
  if(!u.hp)return 0;
  const hp=u.hp;
  this.world.heal(this.h,u.raw,raw);
  return u.hp-hp;
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  const hit=why==='普攻'||why==='同事普攻';
  const factor=hit&&source.raw.buffUntil>this.world.time?1.15:1;
  return this.world.damage(source.raw,u.raw,raw*factor,hit?'attack':why,type==='ap'?'magic':type==='true'?'true':'physical');
 }
 launchAttack(actor,u,shot,speed){
  if(dist(actor,u)<.01){this.land(actor,u,shot);return}
  this.world.projectile(actor.raw,u,{damage:shot.hit,speed,width:.26,kind:shot.belt?'shell':bullets[this.id],target:u.id,shot});
 }
 resolve(c){
  this.finish({...c.action,rank:c.rank,target:this.entity(c.target)});
 }
 step(){
  if(!this.p.hp)return;
  this.expire();this.persistent();this.pulse();
 }
}
export function advanceMotion(w,e){
 const r=e.motion;if(!r)return;
 const actor=w.fighter(r.owner);
 if(!actor||!actor.p.hp||!e.hp){e.motion=null;return}
 const t=tick(w),u=view(w,e),here=pos(u),k=clamp((t-r.start)/r.steps,0,1);
 const next=at(r.a.x+(r.b.x-r.a.x)*k,r.a.z+(r.b.z-r.a.z)*k);
 Object.assign(e,next);
 if(!r.forced)reportMotion(w,e,here);
 actor.advanceSlide(u,here,r,k>=1);
 if(!e.motion)e.separationUntil=w.time+.15;
}
export function reportMotion(w,e,from){
 if(e.heroId==='custodian')w.fighter(e.id).buildMomentum(from,e);
}
export function movementBonus(w,h){
 const goal=h.path?.[0];
 return pace(h,tick(w))*w.fighter(h.id).speedBonus(goal?towards(h,goal):null);
}
export function zoneState(w,team,ids){
 const zones=[];
 if(w.phase==='finished')return zones;
 for(const h of w.heroes){
  if(!h.hp)continue;
  const m=h.combat.marks;
  for(const kind of ['traps','seal','vortex','belt','show','orbit','spin','dream','fan','fleet','knock','redline']){
   if(!m[kind])continue;
   const group=Array.isArray(m[kind])?m[kind]:[m[kind]];
   for(const [i,v]of group.entries()){
    const a=v.a||h;
    if(v.end<=tick(w)||!ids.has(h.id)&&!(kind==='traps'&&h.team===team)||!w.visible(team,a))continue;
    if(kind==='traps'&&h.team!==team&&!w.heroes.some(u=>u.team===team&&u.hp&&dist(a,u)<2.15))continue;
    zones.push({id:h.id+'-'+kind+'-'+i+'-'+v.start,kind,source:h.id,x:a.x,z:a.z,team:h.team,
      ...kind==='belt'?{ammo:v.ammo}:kind==='show'?{guarding:h.perks?.lampHp>0}:{},
      radius:({seal:3.1,vortex:2.5,orbit:3.8,spin:4})[kind]||1.2,dir:v.d||w.fighter(h.id).p.d,startAt:v.start/HZ,endAt:v.end/HZ});
   }
  }
 }
 return zones;
}
export function hudState(w,h){
 const a=w.fighter(h.id);
 const recast=Object.fromEntries(KEYS.map((k,i)=>[k,a.reCast(i+1)]).filter(([,v])=>v));
 const shapes=Object.fromEntries(KEYS.map((k,i)=>[k,a.shape(i+1)]));
 return {recast,label:a.label(),lockUntil:a.combat.lockUntil/HZ,channel:!!a.marks.show,
    deployed:!!a.marks.belt,attackRange:a.attackRange(),shapes,charge:a.meter};
}
export function visibleState(w,e,ids){
 const t=tick(w),fighter=w.fighter(e.id),m=e.combat.marks,f=e.perks;
 return{stance:fighter.stance(),...e.combat.accent?{accent:true}:{},...m.spin||m.show?{stanceAt:(m.spin||m.show).start/HZ}:{},attackStacks:e.combat.gauge,combo:e.combat.combo,recovery:e.recovery,
  guarding:!!(m.belt||f?.lamp>t&&f.lampHp>0),ult:!!(m.fleet||m.belt||m.show||m.redline||m.spin),
  empowered:!!(m.knock||fighter.charged||m.fan||m.overdrive),inkStacks:f?.ink>t?f.inkN:0,
  steady:immune(e,t)||e.controlGuardUntil>w.time&&e.controlDeadline<=w.time,
  lift:e.liftUntil>t?Math.sin(clamp((e.liftUntil-t)/(e.liftTicks||13),0,1)*Math.PI)*.93:0,
  ...e.motion?{moveKind:e.motion.kind,progress:clamp((t-e.motion.start)/e.motion.steps,0,1)}:{}};
}

// Only the authority adapter restores delayed work. Keep slot, owner, timing,
// finite positions and short target lists valid before any client resumes it.
const marksByHero={
 stapler:['belt','traps','haste'],archer:['fan','haste'],printer:['edition'],lecturer:['show','focus','vortex','heat'],
 guardian:['knock','haste','orbit','seal'],mechanic:['haste','knock','overdrive','redline'],custodian:['haste','fleet'],
 courier:['knock','reserve'],broadcaster:['song','dream'],barista:['knock','haste','spin']
};
const flights={printer:['inkWave'],stapler:['clipMine'],lecturer:['lens','film'],archer:['skiff'],broadcaster:['petal'],custodian:['flotilla']};
const maxStacks={stapler:5,archer:3,mechanic:6,lecturer:10,courier:3};
const number=(n,max=1e9)=>Number.isFinite(n)&&n>=0&&n<=max;
const integer=(n,max)=>Number.isSafeInteger(n)&&number(n,max);
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.max(Math.abs(p.x),Math.abs(p.z))<=MAP.boundary+24;
const direction=d=>point(d)&&Math.hypot(d.x,d.z)<1.001;
const id=s=>typeof s==='string'&&s.length<=64;
const list=(a,max=260)=>Array.isArray(a)&&a.length<=max&&a.every(id);
const rank=(n,cap=6)=>integer(n,cap)&&n>0;
const record=o=>o&&typeof o==='object'&&!Array.isArray(o);

function validMark(k,m){
 if(m==null)return true;
 if(k==='traps')return Array.isArray(m)&&m.length<=2&&m.every(x=>validMark('mine',x));
 if(!record(m))return false;
 if(k==='reserve')return integer(m.start)&&m.end===m.start+4*HZ;
 if(!integer(m.end)||!integer(m.start)||m.end<m.start)return false;
 if(['mine','seal','vortex'].includes(k)&&!point(m.a))return false;
 if(['mine','show','vortex'].includes(k)&&!direction(m.d))return false;
 if(['mine','vortex','orbit','knock','overdrive','fan'].includes(k)&&!rank(m.rank))return false;
 if(['show','seal','spin','belt','redline'].includes(k)&&!rank(m.rank,3))return false;
 if(['edition','focus','song'].includes(k)&&!list(m.seen))return false;
 if(k==='show'&&(!integer(m.j,12)||!direction(m.goal)))return false;
 if(k==='belt'&&(!integer(m.ammo,5+m.rank)||!m.ammo))return false;
 if(k==='heat'&&!integer(m.n,10))return false;
 if(['overdrive','haste'].includes(k)&&!number(m.rate,2))return false;
 return true;
}
function validShot(hero,s){
 return record(s)&&s.art===hero&&point(s.a)&&direction(s.d)&&number(s.hit,2400)&&(s.rank==null||rank(s.rank))&&integer(s.combo,3)
  &&typeof s.primary==='boolean'&&(s.j==null||integer(s.j,2))&&(!s.belt||hero==='stapler');
}
function validBeat(hero,b){
 if(!record(b)||!rank(b.rank)||!integer(b.due)||b.j!=null&&!integer(b.j,4))return false;
 switch(b.type){
  case 'flight':
   return flights[hero]?.includes(b.key)&&(b.flight==null||integer(b.flight))&&point(b.a)&&direction(b.d)&&list(b.seen)&&
     (b.key==='skiff'?Number.isFinite(b.b?.x)&&Number.isFinite(b.b?.z)&&dist(b.a,b.b)<=416.001:point(b.b))&&
     integer(b.steps,400)&&b.steps>0&&integer(b.i,b.steps-1)&&number(b.radius,4.3);
  case 'rain':return hero==='archer'&&point(b.b);
  case 'nock':return hero==='archer'&&id(b.target)&&integer(b.born)&&validShot(hero,b.shot)&&number(b.speed,50);
  case 'seek':return hero==='printer'&&['writ','seal'].includes(b.key)&&integer(b.start)&&id(b.target)&&integer(b.born)&&point(b.a)&&point(b.b);
  case 'seal':return hero==='printer'&&integer(b.start);
  case 'thrust':return hero==='courier'&&direction(b.d)&&number(b.n,6);
  default:return false;
 }
}
export function validateCombat(s){
 const players=new Map(s.heroes.map(h=>[h.id,h]));
 for(const h of s.heroes){
  const m=h.combat,f=h.bufferedCast;
  if(!record(m)||!record(m.marks)||m.accent!=null&&typeof m.accent!=='boolean'||!integer(m.combo,3)||!integer(m.gauge,maxStacks[h.heroId]||0)||!number(m.meter,1)||
     !integer(m.lockUntil)||!integer(m.stockTime)||!Number.isSafeInteger(m.lastStrike)||
     !integer(m.seed,4294967295)||!integer(m.lastMove)||
     Object.entries(m.marks).some(([k,v])=>v!=null&&(!marksByHero[h.heroId].includes(k)||!validMark(k,v)))||
     !Array.isArray(m.beats)||m.beats.length>16||m.beats.some(b=>!validBeat(h.heroId,b)))throw Error('英雄连招状态无效');
  if(f!=null&&(!record(f)||!KEYS.includes(f.skill)||!number(f.expiresAt)||f.target!=null&&!id(f.target)||
    ('x'in f||'z'in f)&&!point(f)||Object.keys(f).some(k=>!['x','z','skill','target','expiresAt'].includes(k))))throw Error('连招输入无效');
 }
 for(const e of [...s.heroes,...s.units]){
  // Perks live on the target and can survive the source leaving the area.
  // Validate them on minions and structures too, before applying mitigation.
  const f=e.perks;
  if(f!=null){
   if(!record(f)||Object.keys(f).length>32)throw Error('附加状态无效');
   const caps={inkN:3,plateN:2,heatN:10,harmonyN:5,echoN:5};
   for(const [key,value] of Object.entries(f)){
    const valid=Object.hasOwn(caps,key)?integer(value,caps[key]):
      key==='fortifyArmor'?[200,300,400].includes(value):
      key==='inkAmount'?number(value,72)&&value>=36:
      key==='plateRate'?number(value,.2)&&value>=.1:
      key==='voltRank'?rank(value,3):
      ['voltBy','fileBy'].includes(key)?id(value)&&players.has(value):
      ['reserve','lampHp'].includes(key)?number(value,20000):
      ['ink','plate','heat','harmony','echo','dream','chase','file','volt','lamp','fortified'].includes(key)&&integer(value);
    if(!valid)throw Error('附加状态无效');
   }
   for(const k of ['ink','plate','heat','harmony','echo'])if(f[k]&&!f[k+'N'])throw Error('附加层数无效');
   if(f.ink&&!f.inkAmount||f.plate&&!f.plateRate||f.fortified&&!f.fortifyArmor||f.volt&&!f.voltRank)throw Error('附加数值无效');
   if(f.lamp&&!number(f.lampHp,20000))throw Error('投影护盾无效');
  }
  for(const key of ['liftUntil','jammedUntil','cleanUntil','liftTicks']){
   if(e[key]!=null&&!integer(e[key]))throw Error('受控时序无效');
  }
  const r=e.motion;
  if(r&&(!players.has(r.owner)||!point(r.a)||!point(r.b)||!direction(r.d)||!list(r.seen)||
    !integer(r.steps,30)||!r.steps||!integer(r.start)||!rank(r.rank)||typeof r.forced!=='boolean'||
    !['rush','deploy','blast','pounce','drop','hammer','verdict','plow','hurdle','plunge'].includes(r.kind)||
    r.kind==='pounce'&&(!id(r.target)||!validShot(players.get(r.owner).heroId,r.shot))||
    r.kind==='verdict'&&!id(r.target)))
    throw Error('技能位移无效');
 }
 for(const c of s.casts){
  if(!id(c.source)||!number(c.at)||c.target!=null&&!id(c.target))throw Error('出手状态无效');
  if(c.auto===true){if(!number(c.damage,20000)||players.has(c.source)&&!integer(c.comboBefore,3))throw Error('普攻状态无效');continue}
  const h=players.get(c.source),a=c.action,def=h&&HEROES[h.heroId].skills[c.key];
  if(!h||!KEYS.includes(c.key)||!rank(c.rank,h.skillRanks[c.key])||!record(a)||a.rank!==c.rank||c.hero!==h.heroId||
    a.id!==c.hero||KEYS[a.slot-1]!==c.key||!(a.type===def.shape||h.heroId==='custodian'&&a.type==='self'&&!a.charged)||!point(a.a)||!point(a.b)||!direction(a.d)||
    !number(a.w,18)||!number(a.n,18)||!integer(a.start)||!integer(a.until)||a.until<a.start||
    !integer(a.lock,10)||!integer(a.recovery,90)||a.paid!=null&&!integer(a.paid,3)||
    ['enemy','ally'].includes(def.target)&&!id(c.target))throw Error('施法状态无效');
 }
 for(const p of s.projectiles){
  const shot=p.shot;
  if(!id(p.source)||!point(p)||!list(p.hit)||!number(p.damage,20000)||
    shot&&(!players.has(p.source)||!validShot(players.get(p.source).heroId,shot)))throw Error('飞行物载荷无效');
 }
}
