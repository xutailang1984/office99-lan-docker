// Adapter for the peer-hosted world. The world stores seconds, stable string
// ids and authority over collision, damage, visibility and tower protection.
// No view objects, callbacks or map references enter a checkpoint.
import {Combat,HZ,ticks,pos,at,dist,shift,depth,side,towards,dot,clamp,initialCombat} from './combat.mjs';
import {HEROES,KEYS,stats} from './catalog.mjs';
import {MAP,clearLine,blocked} from './map.mjs';

const tick=world=>Math.round(world.time*HZ);
class Unit{
 constructor(world,raw){this.world=world;this.raw=raw}
 get kind(){return this.raw.kind==='monster'?'camp':this.raw.kind}
 get d(){return at(-Math.sin(this.raw.angle),-Math.cos(this.raw.angle))}
 get max(){return this.raw.maxHp}
 get stats(){return stats(this.raw)}
 get art(){return this.raw.heroId}
 get born(){return this.raw.deaths||0}
}
for(const key of ['x','z','id','level','radius','hp','motion','hot','coffee','coffeeEnd','enhanced','expose',
 'freeze','signed','walked','signedBy','cool','cupPower','radioPower','radioOwner','jammedUntil','liftUntil','cleanUntil']){
 Object.defineProperty(Unit.prototype,key,{get(){return this.raw[key]},set(value){this.raw[key]=value}});
}
for(const key of ['slow','haste','stun','root','silence','attackT']){
 const field=key==='attackT'?'attackAt':key+'Until';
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
const bullets={stapler:'staple',archer:'arrow',printer:'stamp_bolt',lecturer:'light_bolt',barista:'coffee_bolt',broadcaster:'sound'};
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

export function landingDistance(state,x,z,arrow){
 const h=state?.entities.find(e=>e.id===state.selfId);
 if(!h||!Number.isFinite(x)||!Number.isFinite(z))return -1;
 const b=at(x,z);
 const units=state.entities.filter(e=>e.hp>0&&['tower','core','inhibitor'].includes(e.kind));
 const solid=p=>units.some(e=>dist(e,p)<e.radius+h.radius&&dist(e,p)<dist(e,h)-.01);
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
 get allies(){return this.world.heroes.filter(u=>u.team===this.h.team).map(u=>view(this.world,u))}
 free(a,b,r=.03){return clearLine(a,b,r)}
 visible(a,b){
  return !!a&&!!b&&this.free(a,b)&&(!b.raw||this.world.visible(this.h.team,b.raw));
 }
 auto(list,n){return list.filter(u=>dist(this.p,u)<=n&&this.visible(this.p,u)).sort((a,b)=>dist(a,this.p)-dist(b,this.p))[0]}
 limit(a,b,r=.56,blink=false){
  const w=this.world;
  if(blink)return blocked(b.x,b.z,r)?null:pos(b);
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
 fx(shape,seconds,data){
  // Send one launch for a travelling arrow, never one packet per tip.
  if(shape==='fletch')return;
  const {a,b,c,d,j,small,paid,round,delta,n,style,radius,prev,heavy}=data;
  if(!a)return;
  this.world.emit('ability',{source:this.h.id,hero:this.id,shape,at:pos(a),duration:seconds,
    ...(b?{to:pos(b)}:{}),...(c?{corner:pos(c)}:{}),...(d?{dir:pos(d)}:{}),...(prev?{prev:pos(prev)}:{}),
    j,small,paid,round,delta,n,style,radius,heavy});
 }
 lock(u,kind,seconds,rate=0){
  const target=u.raw,w=this.world;
  if(!w.canControl(target)||target.cleanUntil>this.t)return 0;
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
    w.recordControl(this.h,target,'knockback',seconds);
    w.cancelCast(target);target.combat.marks.belt=null;target.recallAt=0;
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
  this.world.heal(this.h,u.raw,raw*this.multiplier());
  return u.hp-hp;
 }
 multiplier(){return 1+.055*Math.max(0,(this.rank||1)-1)}
 beat(type,delay,data){super.beat(type,delay,{...data,rank:this.rank||1})}
 resolveBeat(data){
  const rank=this.rank;this.rank=data.rank;
  super.resolveBeat(data);this.rank=rank;
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  const hit=why==='普攻'||why==='同事普攻';
  const factor=hit?(source.raw.buffUntil>this.world.time?1.15:1):this.multiplier();
  return this.world.damage(source.raw,u.raw,raw*factor,hit?'attack':why,type==='ap'?'magic':'physical');
 }
 launchAttack(actor,u,shot,speed){
  if(dist(actor,u)<.01){this.land(actor,u,shot);return}
  this.world.projectile(actor.raw,u,{damage:shot.hit,speed,width:.26,kind:bullets[this.id],target:u.id,shot});
 }
 resolve(c){
  this.rank=c.rank;
  const action={...c.action,target:this.entity(c.target)};
  if(action.slot===3&&this.id==='archer')this.fx('arrow',Math.max(.09,dist(action.a,action.b)/24.6),action);
  this.finish(action);this.rank=0;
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
 if(e.kind==='hero'&&!r.forced){
  for(const cleaner of w.heroes){
   const board=cleaner.combat.marks.board;
   if(!board||board.end<=t||!cleaner.hp||cleaner.team===e.team)continue;
   const left=depth(board.a,board.d,here),right=depth(board.a,board.d,next);
   if(left*right>1e-6||Math.abs(left-right)<1e-6)continue;
   const f=clamp(left/(left-right),0,1),p=at(here.x+(next.x-here.x)*f,here.z+(next.z-here.z)*f);
   if(Math.abs(side(board.a,board.d,p))>2.5)continue;
   const guard=w.fighter(cleaner.id);
   Object.assign(e,p);e.motion=null;guard.marks.board=null;
   guard.harm(u,65+.25*guard.self.attack,'ad','暂停通行');guard.lock(u,'root',.65);
   guard.fx('break',.58,{a:p,d:board.d});return;
  }
 }
 Object.assign(e,next);
 if(!r.forced)reportMotion(w,e,here);
 actor.rank=r.rank;actor.advanceSlide(u,here,r,k>=1);actor.rank=0;
 if(!e.motion)e.separationUntil=w.time+.15;
}
export function reportMotion(w,e,from){
 if(e.signed>tick(w)){
  const owner=w.fighter(e.signedBy);
  e.walked+=dist(from,e);
  if(e.walked>=2.5&&owner?.p.hp)owner.openBox(view(w,e));
 }
 if(e.heroId==='custodian')w.fighter(e.id).buildMomentum(from,e);
}
export function movementBonus(w,h){
 let k=1;
 const {marks:m}=h.combat,goal=h.path?.[0],dir=goal?towards(h,goal):null;
 if(m.guard)k*=.85;
 if(m.road&&stripIn(h,m.road)&&dir&&dot(dir,m.road.d)>.37)k*=1.25;
 for(const ally of w.heroes){
  if(ally.team!==h.team||!ally.hp)continue;
  const {dry,call}=ally.combat.marks;
  if(dry?.some(r=>stripIn(h,r)))k*=1.15;
  if(dir&&call){const foe=w.entity(call.target);if(foe?.hp&&dist(h,foe)<=8&&w.visible(h.team,foe)&&dot(dir,towards(h,foe))>.5)k*=1.12}
 }
 const link=m.link&&w.entity(m.link.target);
 if(link?.hp&&dir&&dist(h,link)>=5&&dist(h,link)<=14&&dot(dir,towards(h,link))>.5)k*=1.12;
 return k;
}
const stripIn=(h,r)=>depth(r.a,r.d,h)>=0&&depth(r.a,r.d,h)<=r.n&&Math.abs(side(r.a,r.d,h))<=r.w/2;

export function zoneState(w,team,ids){
 const zones=[];
 for(const h of w.heroes){
  if(!h.hp||!ids.has(h.id))continue;
  const {marks:m}=h.combat;
  for(const kind of ['desk','pin','screen','copy','ticket','board','road','corner','guard','dry']){
   const mark=m[kind];
   if(!mark)continue;
   for(const [i,v]of (Array.isArray(mark)?mark:[mark]).entries()){
    if(v.end<=tick(w)||!v.a||!w.visible(team,v.a))continue;
    const radius=({desk:2.5,pin:1.6,screen:4,board:2.5,road:2,split:3.5,dry:2})[kind]||1.2;
    const a=kind==='guard'?h:v.a;
    zones.push({id:h.id+'-'+kind+'-'+i+'-'+v.end,kind,source:h.id,x:a.x,z:a.z,team:h.team,radius,
      dir:v.d,n:v.n,w:v.w,endAt:v.end/HZ,high:v.high});
   }
  }
 }
 return zones;
}
export function hudState(w,h){
 const a=w.fighter(h.id),{marks:m}=a,t=tick(w);
 const recast=Object.fromEntries(KEYS.map((k,i)=>[k,a.reCast(i+1)]).filter(([,v])=>v));
 const badge=Object.entries(m).find(([k,v])=>v?.end>t&&['belt','copy','ticket','guard','corner','overdrive','pin','screen','wipe','board','show','link'].includes(k))
  ||(m.desk?.end>t&&a.atDesk()?['desk',m.desk]:null);
 const names={desk:'工位',belt:'连印',pin:'燕尾夹',screen:'架幕',copy:'副本',ticket:'票根',board:'竖板',corner:'折出',guard:'举柜',wipe:'蓄势',overdrive:'过载',show:'放映',link:'同频'};
 const stacks=({guardian:'抽屉',archer:'连射',stapler:'进纸',mechanic:'气压'})[h.heroId];
 const label=[stacks?stacks+' '+a.gauge+'/3':'',badge?names[badge[0]]+' '+((badge[1].end-t)/HZ).toFixed(1)+' 秒':'',
  h.hot>t?'热茶':'',h.enhanced>t?'扩音':'',h.coffeeEnd>t&&h.coffee>0?'浓缩 ×'+h.coffee:''].filter(Boolean).join(' · ');
 return{recast,label,lockUntil:a.combat.lockUntil/HZ,channel:!!m.show};
}
function stanceFor(m){
 return m.belt?'belt':m.guard?'guard':m.overdrive?'overdrive':m.board?'board':m.split?'split':m.wipe?'wipe':m.pin?.high?'pin':'';
}
export function visibleState(w,e,ids){
 const t=tick(w),m=e.combat.marks;
 return{stance:stanceFor(m)||((m.desk&&w.fighter(e.id).atDesk())?'desk':''),attackStacks:e.combat.gauge,combo:e.combat.combo,recovery:e.recovery,
  guarding:!!(m.board||m.guard),ult:!!(m.split||m.belt||m.show||m.overdrive),
  empowered:!!(m.knife||m.pin?.high||m.wipe||e.enhanced>t||e.coffeeEnd>t&&e.coffee),
  inkStacks:w.heroes.some(h=>h.combat.marks.copy?.target===e.id&&ids.has(h.id))?1:0,
  steady:e.cleanUntil>t||e.controlGuardUntil>w.time&&e.controlDeadline<=w.time,
  lift:e.liftUntil>t?Math.sin(clamp((e.liftUntil-t)/ticks(.44),0,1)*Math.PI)*.83:0,
  ...e.motion?{moveKind:e.motion.kind,progress:clamp((t-e.motion.start)/e.motion.steps,0,1)}:{}};
}

// Only the authority adapter restores delayed work. Keep slot, owner, timing,
// finite positions and short target lists valid before any client resumes it.
const marksByHero={
 stapler:['anchor','desk','belt','road'],archer:['pin'],printer:['copy'],lecturer:['show','screen'],
 guardian:['guard'],mechanic:['corner','overdrive'],custodian:['dry','wipe','split','board'],
 courier:['knife','ticket'],broadcaster:['call','link'],barista:[]
};
const beatsByHero={printer:['carbon'],archer:['arrow','returnArrow'],mechanic:['torque'],courier:['parcel'],
 lecturer:['reel'],custodian:['mop'],broadcaster:['radio'],barista:['pass','cup']};
const number=(n,max=1e9)=>Number.isFinite(n)&&n>=0&&n<=max;
const integer=(n,max)=>Number.isSafeInteger(n)&&number(n,max);
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.max(Math.abs(p.x),Math.abs(p.z))<=MAP.boundary+24;
const direction=d=>point(d)&&Math.hypot(d.x,d.z)<1.001;
const id=s=>typeof s==='string'&&s.length<=64;
const list=(a,max=260)=>Array.isArray(a)&&a.length<=max&&a.every(id);
const rank=n=>integer(n,8)&&n>0;
const record=o=>o&&typeof o==='object'&&!Array.isArray(o);

function validMark(k,m){
 if(m==null)return true;
 if(!record(m)&&k!=='dry')return false;
 if(k==='anchor')return point(m);
 if(k==='dry')return Array.isArray(m)&&m.length<=4&&m.every(r=>validMark('strip',r));
 if(!integer(m.end)||m.start!=null&&!integer(m.start))return false;
 if(!['belt','knife','show','wipe','call','link','overdrive'].includes(k)&&!point(m.a))return false;
 if(['strip','road','belt','screen','guard','board','split'].includes(k)&&!direction(m.d))return false;
 if(['strip','road'].includes(k)&&(!number(m.n,12)||!number(m.w,6)))return false;
 if(['call','copy','link'].includes(k)&&!id(m.target))return false;
 if(['copy','pin'].includes(k)&&!integer(m.blocked,60))return false;
 if(k==='road'&&(!list(m.caught)||!integer(m.paid,3))||k==='split'&&(!list(m.hit)||!integer(m.start)))return false;
 if(k==='ticket'&&!integer(m.ready)||k==='copy'&&!integer(m.grace)||k==='show'&&!integer(m.start))return false;
 return k!=='pin'||integer(m.hp,2)&&typeof m.high==='boolean'&&typeof m.reset==='boolean';
}
function validBeat(hero,b){
 if(!record(b)||!beatsByHero[hero]?.includes(b.type)||!rank(b.rank)||!integer(b.due))return false;
 if(b.j!=null&&!integer(b.j,4))return false;
 if(['pass','cup','radio','carbon','parcel','returnArrow'].includes(b.type)&&!id(b.target))return false;
 if(['mop','reel','arrow','cup','carbon','returnArrow'].includes(b.type)&&!point(b.a))return false;
 if(['mop','reel','arrow','torque'].includes(b.type)&&!direction(b.d))return false;
 switch(b.type){
  case 'mop':return point(b.b)&&list(b.wet);
  case 'returnArrow':return list(b.seen,3)&&number(b.raw,2000);
  case 'carbon':return number(b.raw,2000);
  case 'arrow':return point(b.b)&&number(b.travel,18);
  case 'torque':return integer(b.paid,1);
  case 'pass':return list(b.used,3);
  case 'reel':return integer(b.start);
  default:return true;
 }
}
export function validateCombat(s){
 const players=new Map(s.heroes.map(h=>[h.id,h]));
 for(const h of s.heroes){
  const m=h.combat,f=h.bufferedCast;
  if(!record(m)||!record(m.marks)||!integer(m.combo,3)||!integer(m.gauge,3)||!number(m.meter,20000)||
     !integer(m.lockUntil)||!integer(m.readyDry)||!integer(m.stockTime)||!Number.isSafeInteger(m.lastStrike)||
     !integer(m.campCount)||m.campTarget!=null&&!id(m.campTarget)||m.arrowAt!=null&&!integer(m.arrowAt)||
     Object.entries(m.marks).some(([k,v])=>v!=null&&(!marksByHero[h.heroId].includes(k)||!validMark(k,v)))||
     !Array.isArray(m.beats)||m.beats.length>16||m.beats.some(b=>!validBeat(h.heroId,b)))throw Error('英雄连招状态无效');
  if(f!=null&&(!record(f)||!KEYS.includes(f.skill)||!number(f.expiresAt)||f.target!=null&&!id(f.target)||
    ('x'in f||'z'in f)&&!point(f)||Object.keys(f).some(k=>!['x','z','skill','target','expiresAt'].includes(k))))throw Error('连招输入无效');
 }
 for(const e of [...s.heroes,...s.units]){
  const r=e.motion;
  if(r&&(!players.has(r.owner)||!point(r.a)||!point(r.b)||!direction(r.d)||!list(r.seen)||
    !integer(r.steps,30)||!r.steps||!integer(r.start)||!rank(r.rank)||typeof r.forced!=='boolean'||
    !['rush','back','slide','recoil','leap','urgent','ram','plow','fold','reject','exhaust','split'].includes(r.kind)))
    throw Error('技能位移无效');
 }
 for(const c of s.casts){
  if(!id(c.source)||!number(c.at)||c.target!=null&&!id(c.target))throw Error('出手状态无效');
  if(c.auto===true){if(!number(c.damage,20000)||players.has(c.source)&&!integer(c.comboBefore,3))throw Error('普攻状态无效');continue}
  const h=players.get(c.source),a=c.action,def=h&&HEROES[h.heroId].skills[c.key];
  if(!h||!KEYS.includes(c.key)||!rank(c.rank)||!record(a)||c.hero!==h.heroId||
    a.id!==c.hero||KEYS[a.slot-1]!==c.key||a.type!==def.shape||!point(a.a)||!point(a.b)||!direction(a.d)||
    !number(a.w,12)||!number(a.n,18)||!integer(a.start)||!integer(a.until)||a.until<a.start||
    !integer(a.lock,10)||!integer(a.recovery,90)||a.paid!=null&&!integer(a.paid,3)||
    ['enemy','ally'].includes(def.target)&&!id(c.target))throw Error('施法状态无效');
 }
 for(const p of s.projectiles){
  const shot=p.shot;
  if(!id(p.source)||!point(p)||!list(p.hit)||!number(p.damage,20000)||
    shot&&(!players.has(p.source)||players.get(p.source).heroId!==shot.art||!point(shot.a)||!direction(shot.d)||
    !number(shot.hit,2000)||!number(shot.power,2000)||!number(shot.extra,2000)||!integer(shot.combo,3)||
    shot.echo&&(!players.has(shot.radioOwner)||players.get(shot.radioOwner).heroId!=='broadcaster'||
     players.get(shot.radioOwner).team!==players.get(p.source).team||shot.radioOwner===p.source)||
    !integer(shot.full,2)||shot.pin&&!point(shot.pin)||shot.belt&&!direction(shot.belt)))throw Error('飞行物载荷无效');
 }
}
