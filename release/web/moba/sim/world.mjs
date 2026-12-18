import {mitigation,WORLD_POINTS,smiteDamage,DEFENSE} from './progression.mjs';
import {KEYS,slotFor} from './kits.mjs';
import {NetworkCombat,validateCombat,advanceMotion,reportMotion,movementBonus,hudState,visibleState,zoneState} from './network-combat.mjs';
import {initialCombat,interruptMotion,windSound,mobileCast,pos,shift,ticks,canPurge,immune,barrier,absorb,resistance,reduceHit,bankHeal} from './combat.mjs';
import {VERSION,RULES,HEROES,HERO_IDS,ITEMS,equipmentOrder,stats,skillRank,upgradePrice,skillPoints,canLearn,rankLimit,xpForNext,damageTypeFor,MINION_REWARDS,SUPPORT_INCOME} from './catalog.mjs';
import {defend,drift,formation,helpSeconds,priority,towerScale,towerSlow} from './lanes.mjs';
import {MAP,distance,clamp,pathPoint,blocked,clearLine,findPath,nearestOpen} from './map.mjs';

const copy=x=>structuredClone(x),finite=n=>typeof n==='number'&&Number.isFinite(n),point=p=>p&&finite(p.x)&&finite(p.z)&&Math.abs(p.x)<=MAP.boundary&&Math.abs(p.z)<=MAP.boundary;
const vector=(a,b)=>{const d=distance(a,b)||1;return{x:(b.x-a.x)/d,z:(b.z-a.z)/d};};
const segmentDistance=(p,a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,t=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return distance(p,{x:a.x+dx*t,z:a.z+dz*t});};
const alive=e=>e&&e.hp>0;
// Much smaller than any collision radius or displacement on this map.
// A restored shot may have a few ulps of range left at its last position.
const RANGE_EPSILON=1e-8;
// Heroes aim at moving targets by centre and at immovable buildings by facade.
const swingReach=(actor,target)=>actor.attackRange()+(['tower','core','inhibitor'].includes(target.kind)?target.radius:0)+1e-6;
const laneRange=u=>u.kind==='tower'?13:u.siege?7.5:u.ranged?7:2;
// Match opening contact across unequal lane lengths. Travel boosts are
// per wave, never a chase speed, and must agree with snapshot extrapolation.
const marchSpeeds=MAP.lanes.map(line=>(line.reduce((sum,p,i)=>sum+(i?distance(line[i-1],p):0),0)*.5-6.1)/(RULES.waveMeet-RULES.firstWave));
const laneSpeed=u=>u.focus||u.anchor?4.4:(marchSpeeds[u.lane]??4.4)*(u.marchScale??1);
const slowFactor=(e,t)=>1-Math.max(e.slowUntil>t?e.slow:0,e.towerSlowUntil>t?e.towerSlow:0);
const exitLane=h=>h.team?h.x<=h.z:h.x>=h.z;
const heroSpeed=(h,s,t)=>s.speed*slowFactor(h,t)*(h.hasteUntil>t?1.2:1)*
 (h.exitBoost&&t<RULES.exitUntil&&!exitLane(h)?RULES.exitBoost:1);
// Each soldier keeps its own route through the lane. The navigation planner
// still owns collision and detours around standing towers and inhibitors.
function waveRoute(team,lane,slot,wave,seed){
 const points=team?[...MAP.lanes[lane]].reverse():MAP.lanes[lane];
 const {offset,delay,phase}=formation(seed,wave,lane,team,slot);
 const route=points.map((p,i)=>{
  const d=vector(points[Math.max(0,i-1)],points[Math.min(i+1,points.length-1)]);
  const off=(offset+drift(phase,i*17))*1.36;
  const lead=i===0?6.1-delay*1.21:0;
  return {x:p.x+d.x*lead-d.z*off,z:p.z+d.z*lead+d.x*off};
 });
 // Avoid the two nexus towers beside the outer lane spawn points.
 const a=route[0],d=vector(a,route[1]);
 for(let i=0;i<12&&MAP.structures.some(t=>distance(t,a)<t.radius+1);i++){a.x+=d.x*.5;a.z+=d.z*.5;}
 return route;
}
const supportRole=h=>HEROES[h?.heroId]?.roleId==='support';
// Short gaps between impacts still belong to the same immobilization chain.
const controlLimit=1.8, controlRecovery=.75, controlLinkGap=.35;
export class MobaWorld{
 constructor({roster=[],state=null}={}){
  this.fighters=new Map();this.visionCache=new Map();this.time=0;this.tick=0;this.serial=0;this.phase='running';this.winner=null;this.events=[];this.eventSeq=0;this.wave=0;this.nextWave=RULES.firstWave;this.heroes=[];this.units=[];this.projectiles=[];this.casts=[];this.botAt=0;this.metrics={kills:0,waves:0,maxUnits:0};
  if(state){MobaWorld.validate(state);for(const key of ['time','tick','serial','phase','winner','eventSeq','wave','nextWave','heroes','units','projectiles','casts','botAt','metrics'])this[key]=copy(state[key]);return;}
  if(roster.length!==10||new Set(roster.map(r=>r.id)).size!==10)throw Error('对局需要十个独立席位');
  if(roster.some(r=>!HERO_IDS.includes(r.heroId)))throw Error('英雄无效');
  for(let team=0;team<2;team++){const members=roster.filter(r=>r.team===team);if(members.length!==5||new Set(members.map(r=>HEROES[r.heroId]?.roleId)).size!==5||members.some(r=>!HEROES[r.heroId]))throw Error('每队需要五种不同定位');}
  this.heroes=roster.map((r,index)=>{
   const s=stats({heroId:r.heroId,level:1,items:[]}),spawn=MAP.spawn[r.team],offset=index%5;
   return{id:r.id,name:String(r.name??HEROES[r.heroId].name).slice(0,24),kind:'hero',heroId:r.heroId,team:r.team,bot:!!r.bot,connected:!!r.connected,level:1,xp:0,gold:RULES.startingGold,items:[],itemRanks:{},x:spawn.x+(r.team?1:-1)*(offset%3-1)*1.3,z:spawn.z+(offset<3?1:-1)*1.2,hp:s.hp,maxHp:s.hp,mana:s.mana,maxMana:s.mana,radius:.65,angle:0,cooldowns:{q:0,e:0,r:0},skillRanks:{q:0,e:0,r:0},combat:initialCombat(),summoners:{d:0,f:0},wardAt:0,shield:0,shieldUntil:0,slowUntil:0,slow:0,stunUntil:0,rootUntil:0,controlDeadline:0,controlGuardUntil:0,silenceUntil:0,guardUntil:0,hasteUntil:0,supportedBy:{},revealUntil:0,buffUntil:0,attackAt:0,exitBoost:true,lastHurt:-10,lastFight:-10,respawnAt:0,recallAt:0,path:[],order:null,queuedOrder:null,lastSeq:-1,kills:0,deaths:0,assists:0,damage:0,healing:0,lastHit:0,action:'idle',actionAt:0,actionSeq:0,contributors:{}};
  });
  for(const h of this.heroes)Object.assign(h,{cs:0,totalGold:RULES.startingGold,supportGold:0,supportCredit:SUPPORT_INCOME.capacity,supportCreditAt:0,supportProcAt:-10,recentDamage:[],recentControls:[],deathRecap:null,pendingCast:null});
  for(let team=0;team<2;team++){
   const spawn=MAP.spawn[team];this.units.push({id:'core-'+team,kind:'core',team,x:spawn.x+(team? -4:4),z:spawn.z+(team?4:-4),hp:4600*WORLD_POINTS,maxHp:4600*WORLD_POINTS,radius:2.8,attackAt:0,angle:0,contributors:{}});
   for(const def of MAP.structures.filter(p=>p.team===team)){
    const hp=(def.kind==='inhibitor'?2400:2200+def.tier*350)*WORLD_POINTS;
    this.units.push({...def,hp,maxHp:hp,radius:def.kind==='inhibitor'?1.8:1.5,attackAt:0,angle:0,focus:null,ramp:0,respawnAt:0,contributors:{}});
   }
  }
  for(const camp of MAP.camps)this.units.push({id:camp.id,kind:'monster',species:camp.kind,team:2,x:camp.x,z:camp.z,home:{x:camp.x,z:camp.z},hp:camp.hp,maxHp:camp.hp,radius:['crab','archive'].includes(camp.kind)?1.7:.9,gold:camp.gold,attackAt:0,focus:null,respawnAt:0,path:[],angle:0,contributors:{},spawnAt:camp.spawnAt??RULES.jungleStart});
 }
 static validate(s){
  if(!s||s.schema!=='office99-moba-1'||s.version!==VERSION||!finite(s.time)||s.time<0||!Number.isSafeInteger(s.tick)||s.tick<0||!['running','finished'].includes(s.phase)||![null,0,1].includes(s.winner))throw Error('对局快照无效');
  let nodes=0;const visit=(v,depth=0)=>{if(++nodes>70000||depth>12)throw Error('对局快照结构过大');if(typeof v==='number'&&!finite(v))throw Error('对局快照数值无效');if(v&&typeof v==='object')for(const key of Object.keys(v)){if(['__proto__','constructor','prototype'].includes(key))throw Error('对局快照字段无效');visit(v[key],depth+1);}};visit(s);
  for(const k of ['serial','eventSeq','wave'])if(!Number.isSafeInteger(s[k])||s[k]<0)throw Error('对局序号无效');
  if(!finite(s.nextWave)||!finite(s.botAt)||!s.metrics||!finite(s.metrics.kills))throw Error('对局时钟无效');
  for(const [k,max]of [['heroes',10],['units',260],['projectiles',256],['casts',64]])if(!Array.isArray(s[k])||s[k].length>max)throw Error('对局快照超出容量');
  if(s.heroes.length!==10||new Set(s.heroes.map(h=>h.id)).size!==10)throw Error('对局席位无效');
  if(s.heroes.some(h=>!HERO_IDS.includes(h.heroId)||!Array.isArray(h.items)||h.items.some(id=>!Object.hasOwn(ITEMS,id))))throw Error('英雄或装备无效');
  for(let team=0;team<2;team++)if(new Set(s.heroes.filter(h=>h.team===team).map(h=>HEROES[h.heroId]?.roleId)).size!==5)throw Error('对局阵容无效');
  const entities=[...s.heroes,...s.units];if(new Set(entities.map(e=>e.id)).size!==entities.length)throw Error('对局实体编号重复');
  // Permanent map entities survive destruction and must survive host migration too.
  const permanent=[{id:'core-0',kind:'core',team:0},{id:'core-1',kind:'core',team:1},...MAP.structures,...MAP.camps.map(c=>({id:c.id,kind:'monster',team:2,species:c.kind}))];
  const required=new Map(permanent.map(e=>[e.id,e])),saved=new Map(s.units.map(e=>[e.id,e]));
  for(const def of permanent){const e=saved.get(def.id);if(!e||['kind','team','lane','tier','species'].some(k=>def[k]!==undefined&&e[k]!==def[k]))throw Error('地图永久实体缺失或不匹配');}
  for(const e of s.units){if(['core','tower','inhibitor','monster'].includes(e.kind)&&!required.has(e.id))throw Error('地图永久实体无效');if(e.kind==='monster'&&(!point(e.home)||!finite(e.spawnAt)||e.spawnAt<0||!finite(e.respawnAt)||e.respawnAt<0)||e.kind==='inhibitor'&&(!finite(e.respawnAt)||e.respawnAt<0))throw Error('地图刷新状态无效');}
  for(const e of entities)if(typeof e.id!=='string'||e.id.length>64||!point(e)||!finite(e.hp)||!finite(e.maxHp)||e.hp<0||e.hp>e.maxHp||e.maxHp>20000||![0,1,2].includes(e.team)||!['hero','tower','core','inhibitor','ward','monster','minion'].includes(e.kind)||!finite(e.radius)||e.radius<=0||e.radius>6)throw Error('对局实体无效');
  for(const u of s.units)if(u.kind==='minion'||u.kind==='tower'){
   if(u.focus!=null&&(typeof u.focus!=='string'||u.focus.length>64)||u.anchor!=null&&!point(u.anchor)||
      u.helpEnd!=null&&(!finite(u.helpEnd)||u.helpEnd<0)||u.guarding!=null&&typeof u.guarding!=='boolean'||
      u.escort!=null&&typeof u.escort!=='boolean'||
      u.marchScale!=null&&![1,1.1,1.2].includes(u.marchScale)||
      u.strength!=null&&(!finite(u.strength)||u.strength<1||u.strength>4)||
      u.ramp!=null&&(!Number.isInteger(u.ramp)||u.ramp<0||u.ramp>5)||
      u.towerSlowUntil!=null&&(!finite(u.towerSlowUntil)||!finite(u.towerSlow)||u.towerSlow<0||u.towerSlow>1))throw Error('兵线目标状态无效');
  }
  for(const h of s.heroes){if(h.kind!=='hero'||!HEROES[h.heroId]||!Array.isArray(h.items)||h.items.length>RULES.itemSlots||h.items.some(i=>!ITEMS[i])||new Set(h.items).size!==h.items.length||!finite(h.gold)||h.gold<0||!Number.isInteger(h.level)||h.level<1||h.level>RULES.maxLevel||!Array.isArray(h.path)||h.path.length>256||h.path.some(p=>!point(p))||!Number.isSafeInteger(h.lastSeq)||h.lastSeq< -1)throw Error('英雄数据无效');for(const key of ['mana','maxMana','respawnAt','recallAt','stunUntil','rootUntil','controlDeadline','controlGuardUntil','silenceUntil','guardUntil','attackAt','xp'])if(!finite(h[key])||h[key]<0)throw Error('英雄状态无效');for(const key of KEYS)if(!finite(h.cooldowns?.[key])||h.cooldowns[key]<0)throw Error('技能冷却无效');}
  for(const h of s.heroes){if(!h.skillRanks||Object.keys(h.skillRanks).length!==KEYS.length||Object.keys(h.cooldowns).length!==KEYS.length||KEYS.some(k=>!Number.isInteger(h.skillRanks[k])||h.skillRanks[k]<0||h.skillRanks[k]>rankLimit(h.level,k))||Object.values(h.skillRanks).reduce((a,b)=>a+b,0)>h.level||!h.summoners||['d','f'].some(k=>!finite(h.summoners[k])||h.summoners[k]<0)||!finite(h.wardAt)||h.wardAt<0)throw Error('英雄成长数据无效');}
  for(const h of s.heroes)if(h.itemRanks&&Object.entries(h.itemRanks).some(([id,rank])=>!h.items.includes(id)||![0,1].includes(rank)))throw Error('装备强化数据无效');
  for(const h of s.heroes){
   if(h.pushThrough!=null&&(!Number.isSafeInteger(h.pushThrough)||h.pushThrough<0||h.pushThrough>s.wave+2))throw Error('强化波次无效');
   if(h.order?.regroup!=null&&(h.order.type!=='move'||saved.get(h.order.regroup)?.kind!=='tower')||
      h.order?.since!=null&&(h.order.type!=='hold'||!finite(h.order.since)||h.order.since<0||h.order.since>s.time))throw Error('接应兵线状态无效');
   if(h.exitBoost!=null&&typeof h.exitBoost!=='boolean'||h.avoidTower!=null&&(typeof h.avoidTower!=='string'||saved.get(h.avoidTower)?.kind!=='tower'||!finite(h.avoidUntil)||h.avoidUntil<0))throw Error('英雄移动状态无效');
   if(!Number.isSafeInteger(h.cs)||h.cs<0||h.cs>1000000||['totalGold','supportGold','supportCredit','supportCreditAt','supportProcAt'].some(k=>!finite(h[k]))||h.totalGold<0||h.totalGold>1e9||h.supportGold<0||h.supportGold>h.totalGold||h.supportCredit<0||h.supportCredit>SUPPORT_INCOME.capacity||h.supportCreditAt<0||h.supportCreditAt>s.time||h.supportProcAt>s.time)throw Error('经济记录无效');
   if(!Array.isArray(h.recentDamage)||h.recentDamage.length>24||!Array.isArray(h.recentControls)||h.recentControls.length>16)throw Error('战斗记录无效');
   const validText=(text,max)=>typeof text==='string'&&text.length<=max;
   const validDamage=e=>e&&finite(e.at)&&e.at>=0&&e.at<=s.time&&finite(e.amount)&&e.amount>=0&&e.amount<=20000&&['physical','magic','true'].includes(e.type)&&validText(e.source,64)&&validText(e.name,48)&&validText(e.kind,32)&&(e.heroId===null||HERO_IDS.includes(e.heroId));
   const validControl=e=>e&&finite(e.at)&&e.at>=0&&e.at<=s.time&&finite(e.duration)&&e.duration>=0&&e.duration<=10&&validText(e.source,64)&&validText(e.name,48)&&['root','stun','silence','pull','knockback'].includes(e.type);
   if(h.recentDamage.some(e=>!validDamage(e)))throw Error('伤害记录无效');
   if(h.recentControls.some(e=>!validControl(e)))throw Error('控制记录无效');
   const p=h.pendingCast;if(p!=null&&(!KEYS.includes(p.skill)||typeof p.target!=='string'||p.target.length>64||!finite(p.expiresAt)||p.expiresAt<0))throw Error('追踪施法无效');
   const recap=h.deathRecap;if(recap!=null&&(!finite(recap.at)||recap.at<0||recap.at>s.time||!Array.isArray(recap.damage)||recap.damage.length>24||recap.damage.some(e=>!validDamage(e))||!Array.isArray(recap.controls)||recap.controls.length>16||recap.controls.some(e=>!validControl(e))||!finite(recap.total)||recap.total<0||recap.total>480000||!recap.killer||!validText(recap.killer.id,64)||!validText(recap.killer.name,48)||!validText(recap.killer.kind,16)||(recap.killer.heroId!==null&&!HERO_IDS.includes(recap.killer.heroId))))throw Error('死亡摘要无效');
  }
  for(const h of s.heroes){
   const q=h.queuedOrder;if(q!=null&&(!q||typeof q!=='object'||Array.isArray(q)||!['move','attack_move','attack'].includes(q.type)||Object.keys(q).some(k=>!['type','x','z','target'].includes(k))||(q.type==='attack'?(Object.keys(q).length!==2||typeof q.target!=='string'||q.target.length>64):(Object.keys(q).length!==3||!point(q)))))throw Error('待执行指令无效');
  }
  for(const p of s.projectiles)if(!finite(p.speed)||p.speed<=0||p.speed>200||!finite(p.remaining)||p.remaining<0||!finite(p.endAt)||(p.bornAt!==undefined&&(!finite(p.bornAt)||p.bornAt<0||p.bornAt>s.time)))throw Error('飞行物时序无效');
  validateCombat(s);
  if(s.phase==='finished'&&(s.winner===null||!s.units.some(e=>e.kind==='core'&&e.team===1-s.winner&&e.hp===0))||s.phase==='running'&&s.winner!==null)throw Error('终局状态无效');
  return true;
 }
 serialize(){const s={schema:'office99-moba-1',version:VERSION};for(const key of ['time','tick','serial','phase','winner','eventSeq','wave','nextWave','heroes','units','projectiles','casts','botAt','metrics'])s[key]=copy(this[key]);return s;}
 fighter(id){
  if(this.fighters.has(id))return this.fighters.get(id);
  const h=this.heroes.find(e=>e.id===id);if(!h)return null;
  const actor=new NetworkCombat(this,h);this.fighters.set(id,actor);return actor;
 }
 entity(id){return this.heroes.find(h=>h.id===id)??this.units.find(e=>e.id===id);}
 all(){return[...this.heroes,...this.units];}
 active(e){return alive(e)&&(!(e.kind==='monster')||this.time>=e.spawnAt);}
 canControl(e){return this.active(e)&&!e.returning&&!['tower','core','inhibitor'].includes(e.kind)&&!(e.kind==='hero'&&distance(e,MAP.spawn[e.team])<5);}
 enemy(a,b){return a.team!==b.team&&a.id!==b.id;}
 brush(e){return MAP.brush.findIndex(b=>distance(b,e)<=b.r);}
 visible(team,e){
  if(e.team===team||e.kind==='tower'||e.kind==='core'||e.spottedUntil>this.time)return true;
  const brush=this.brush(e);return this.all().some(a=>a.team===team&&this.active(a)&&distance(a,e)<(a.kind==='hero'?RULES.vision:a.kind==='tower'?22:a.kind==='ward'?20:14)&&(brush<0||(e.revealUntil??0)>this.time||this.brush(a)===brush||distance(a,e)<RULES.brushVision)&&clearLine(a,e,.1));
 }
 emit(kind,data={}){const source=this.entity(data.source),target=this.entity(data.target),p=data.at??source??target;const teams=[0,1].filter(t=>source?.team===t||target?.team===t||p&&this.visible(t,p));this.events.push({id:++this.eventSeq,time:this.time,kind,...copy(data),teams});if(this.events.length>160)this.events.shift();}
 action(h,name){h.action=name;h.actionAt=this.time;h.actionSeq=(h.actionSeq||0)+1;}
 command(id,m){
  const h=this.heroes.find(p=>p.id===id);if(!h||!m||!Number.isSafeInteger(m.seq)||m.seq<=h.lastSeq)return{ok:false,code:'STALE_INPUT'};
  h.lastSeq=m.seq;return this.input(h,m);
 }
 input(h,m){
  if(this.phase!=='running')return{ok:false,code:'MATCH_ENDED'};
  if(m.type==='learn'){if(!skillPoints(h))return{ok:false,code:'NO_SKILL_POINT'};if(!canLearn(h,m.skill))return{ok:false,code:'INVALID_SKILL_RANK'};h.skillRanks[m.skill]++;return{ok:true};}
  if(m.type==='buy')return this.buy(h,m.item);
  if(m.type==='upgrade')return this.upgrade(h,m.item);
  if(m.type==='sell')return this.sell(h,m.item);
  if(!alive(h))return{ok:false,code:'RESPAWNING'};
  // Stop/hold edit player intent even while stunned; step still blocks actions until recovery.
  if(m.type==='stop'){this.fighter(h.id).stopMode();this.cancelCast(h);h.order=null;h.path=[];h.recallAt=0;return{ok:true};}
  if(m.type==='hold'){this.cancelCast(h);h.path=[];h.recallAt=0;h.order={type:'hold'};return{ok:true};}
  if((h.stunUntil>this.time||h.motion?.forced)&&!(m.type==='cast'&&canPurge(h.heroId,slotFor(m.skill))))return{ok:false,code:'CONTROLLED'};
  if(h.motion&&m.type!=='cast'&&m.type!=='move'&&m.type!=='attack_move'&&m.type!=='attack')return{ok:false,code:'CASTING'};
  if(m.type==='summoner')return this.summoner(h,m);
  if(m.type==='ward')return this.placeWard(h,m);
  if(m.type==='move'||m.type==='attack_move'){
   if(!point(m))return{ok:false,code:'INVALID_POINT'};
   if(h.combat.marks.show){this.fighter(h.id).steer(vector(h,m));return {ok:true,steering:true}}
   if(h.combat.marks.belt)return{ok:false,code:'DEPLOYED'};
   if(h.rootUntil>this.time)return{ok:false,code:'ROOTED'};
   const route=this.route(h,m);if(!route.length)return{ok:false,code:'BLOCKED'};
   if(h.castUntil>this.time+1e-7||h.motion){h.bufferedCast=null;h.queuedOrder={type:m.type,x:m.x,z:m.z};return{ok:true,queued:true};}
   // The sweeper can roll through a basic attack without cancelling it.
   if(h.heroId!=='custodian'||!this.casts.some(c=>c.source===h.id&&c.auto))this.cancelCast(h);
   h.recallAt=0;h.path=route;h.order={type:m.type,x:m.x,z:m.z};return{ok:true};
  }
  if(m.type==='recall'){this.resetInput(h);h.recallAt=this.time+RULES.recallSeconds;this.action(h,'recall');return{ok:true};}
  if(m.type==='attack'){
   const target=this.entity(m.target);if(!this.active(target)||!this.enemy(h,target)||!this.visible(h.team,target))return{ok:false,code:'INVALID_TARGET'};
   if(h.castUntil>this.time+1e-7||h.motion){h.bufferedCast=null;h.queuedOrder={type:'attack',target:target.id};return{ok:true,queued:true};}
   if(h.combat.marks.show){this.fighter(h.id).steer(vector(h,target));return {ok:true,steering:true}}
   if(h.order?.type==='attack'&&h.order.target===target.id)return{ok:true};
   this.cancelCast(h);h.recallAt=0;h.order={type:'attack',target:target.id};h.path=[];return{ok:true};
  }
  if(m.type==='cast')return this.cast(h,m.skill,m);
  return{ok:false,code:'UNKNOWN_COMMAND'};
 }
 cancelCast(h,skillsOnly=false){
  // Cancelling a pending targeted cast must also cancel its approach movement.
  // Ordinary move paths are independent and remain intact.
  if(h.pendingCast)h.path=[];
  if(h.combat.marks.show){
   this.fighter(h.id).stopMode();this.action(h,'idle');
  }
  h.bufferedCast=null;
  const cancelled=this.casts.filter(c=>c.source===h.id&&(!skillsOnly||!c.auto));
  if(cancelled.length||h.castUntil>this.time+1e-7)this.action(h,'idle');
  // Only an attack still in windup refunds its cycle; launched projectiles remain authoritative.
  const before=cancelled.find(c=>c.auto);
  if(before){h.attackAt=Math.min(h.attackAt,this.time);h.combat.combo=before.comboBefore}
  this.casts=this.casts.filter(c=>c.source!==h.id||skillsOnly&&c.auto);h.castUntil=0;h.queuedOrder=null;h.pendingCast=null;
 }
 resetInput(h){this.cancelCast(h);this.fighter(h.id).stopMode();h.order=null;h.path=[];h.recallAt=0;}
 plainOrder(m){
  if(m.type==='attack')return {type:'attack',target:m.target};
  if(['move','attack_move'].includes(m.type))return {type:m.type,x:m.x,z:m.z};
  return null;
 }
 finishCast(h,c){
  h.castUntil=0;const order=h.queuedOrder??c.resumeOrder;h.queuedOrder=null;
  if(order&&alive(h)&&h.stunUntil<=this.time&&!h.combat.marks.show&&(!h.combat.marks.belt||order.type==='attack')){
   if(h.motion)h.queuedOrder=this.plainOrder(order);
   else {const pending=h.bufferedCast;this.input(h,order);h.bufferedCast=pending}
  }
 }
 upgrade(h,id){
  if(!Object.hasOwn(ITEMS,id)||!h.items.includes(id))return{ok:false,code:'INVALID_ITEM'};
  if(alive(h)&&distance(h,MAP.spawn[h.team])>7)return{ok:false,code:'SHOP_AT_BASE'};
  if(h.itemRanks?.[id]===1)return{ok:false,code:'MAX_UPGRADE'};
  if(h.gold<upgradePrice(id))return{ok:false,code:'NO_GOLD'};
  h.gold-=upgradePrice(id);h.itemRanks??={};h.itemRanks[id]=1;this.refreshStats(h);this.emit('purchase',{source:h.id,item:id,upgrade:true});return{ok:true};
 }
 sell(h,id){
  if(!Object.hasOwn(ITEMS,id)||!h.items.includes(id))return{ok:false,code:'INVALID_ITEM'};
  if(alive(h)&&distance(h,MAP.spawn[h.team])>7)return{ok:false,code:'SHOP_AT_BASE'};
  h.gold+=Math.floor((ITEMS[id].price+(h.itemRanks?.[id]===1?upgradePrice(id):0))*.7);
  h.items=h.items.filter(v=>v!==id);if(h.itemRanks)delete h.itemRanks[id];this.refreshStats(h);return{ok:true};
 }
 refreshStats(h){const s=stats(h);h.maxHp=s.hp;h.maxMana=s.mana;h.hp=Math.min(h.hp,h.maxHp);h.mana=Math.min(h.mana,h.maxMana);}
 buy(h,id){
  if(!Object.hasOwn(ITEMS,id))return{ok:false,code:'INVALID_ITEM'};const item=ITEMS[id];
  if(alive(h)&&distance(h,MAP.spawn[h.team])>7)return{ok:false,code:'SHOP_AT_BASE'};
  if(h.items.length>=RULES.itemSlots||h.items.includes(id))return{ok:false,code:'SLOTS_FULL'};
  if(h.gold<item.price)return{ok:false,code:'NO_GOLD'};
  h.gold-=item.price;h.items.push(id);const s=stats(h);h.maxHp=s.hp;h.maxMana=s.mana;this.emit('purchase',{source:h.id,item:id});return{ok:true};
 }
 summoner(h,m){
  if(!['d','f'].includes(m.skill))return{ok:false,code:'INVALID_SKILL'};
  if(h.summoners[m.skill]>this.time)return{ok:false,code:'COOLDOWN'};
  if(h.castUntil>this.time+1e-7)return{ok:false,code:'CASTING'};
  if(m.skill==='d'){
   if(h.rootUntil>this.time)return{ok:false,code:'ROOTED'};
   if(!point(m))return{ok:false,code:'INVALID_POINT'};
   const from={x:h.x,z:h.z},d=vector(h,m),length=Math.min(8,distance(h,m)),to=nearestOpen({x:h.x+d.x*length,z:h.z+d.z*length},h.radius);
   if(!to||distance(h,to)>8.2||this.structureBlocked(h,to))return{ok:false,code:'BLOCKED'};
   this.resetInput(h);Object.assign(h,to);h.separationUntil=this.time+.25;h.summoners.d=this.time+300;this.emit('blink',{source:h.id,at:from,to});return{ok:true};
  }
  if(HEROES[h.heroId].roleId==='jungle'){
   const target=this.entity(m.target);if(!this.active(target)||target.kind!=='monster'||distance(h,target)>10||!this.visible(h.team,target))return{ok:false,code:'INVALID_TARGET'};
   h.summoners.f=this.time+75;this.damage(h,target,smiteDamage(h.level),'smite');this.heal(h,h,100*WORLD_POINTS);this.emit('smite',{source:h.id,target:target.id,at:{x:target.x,z:target.z}});return{ok:true};
  }
  h.summoners.f=this.time+180;this.heal(h,h,(100+h.level*15)*WORLD_POINTS);const ally=this.heroes.filter(a=>a!==h&&a.team===h.team&&alive(a)&&distance(h,a)<8).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(ally)this.heal(h,ally,(100+h.level*15)*WORLD_POINTS);h.hasteUntil=this.time+1;return{ok:true};
 }
 placeWard(h,m){
  if(h.wardAt>this.time)return{ok:false,code:'WARD_COOLDOWN'};
  if(!point(m)||distance(h,m)>12||blocked(m.x,m.z,.3))return{ok:false,code:'INVALID_POINT'};
  const wards=this.units.filter(e=>e.kind==='ward'&&e.owner===h.id&&alive(e));if(wards.length>=3)wards.sort((a,b)=>a.endAt-b.endAt)[0].hp=0;
  this.units.push({id:'ward-'+(++this.serial),kind:'ward',owner:h.id,team:h.team,x:m.x,z:m.z,hp:120*WORLD_POINTS,maxHp:120*WORLD_POINTS,radius:.35,endAt:this.time+90,contributors:{}});
  h.wardAt=this.time+90;this.visionCache.clear();this.emit('ward',{source:h.id,at:{x:m.x,z:m.z}});return{ok:true};
 }
 cast(h,key,m){
  if(!KEYS.includes(key))return{ok:false,code:'INVALID_SKILL'};
  const fighter=this.fighter(h.id),slot=slotFor(key),def=fighter.getCast(slot),rec=fighter.reCast(slot);
  const purge=canPurge(h.heroId,slot);
  if(h.silenceUntil>this.time&&!purge)return{ok:false,code:'SILENCED'};
  if(rec==='撤台'||rec==='停机'){
   fighter.stopMode();this.action(h,'idle');h.path=[];h.order=null;return{ok:true};
  }
  if(h.rootUntil>this.time&&!purge&&mobileCast(h.heroId,slot))return{ok:false,code:'ROOTED'};
  const rank=skillRank(h,key);if(!rank)return{ok:false,code:'LEVEL_REQUIRED'};
  if(!rec&&h.cooldowns[key]>this.time+1e-7)return{ok:false,code:'COOLDOWN'};
  if(!rec&&h.mana<def.mana)return{ok:false,code:'NO_MANA'};
  // Basic windup lives in casts, outside castUntil (walk can cancel a swing).
  // A spell pressed during that swing should chain to it without evicting it.
  const manual=!h.bot&&h.connected;
  const auto=manual&&this.casts.find(c=>c.auto&&c.source===h.id);
  const free=purge&&(h.stunUntil>this.time||h.rootUntil>this.time||h.silenceUntil>this.time||h.slowUntil>this.time);
  const ready=Math.max(h.castUntil||0,auto?.at||0,free?0:h.combat.lockUntil/RULES.hz,
   h.motion&&!(purge&&h.motion.forced)?(h.motion.start+h.motion.steps)/RULES.hz:0);
  if(ready>this.time+1e-7||fighter.marks.show){
   if(manual&&!fighter.marks.show&&ready-this.time<=(auto?12:5)/RULES.hz+1e-7&&
      !h.motion?.forced&&h.action!=='cast_'+key&&(m.target==null||typeof m.target==='string'&&m.target.length<=64)){
    h.queuedOrder=null;h.bufferedCast={skill:key,...point(m)?{x:m.x,z:m.z}:{},...typeof m.target==='string'&&m.target.length<=64?{target:m.target}:{},expiresAt:ready+4/RULES.hz};
    return{ok:true,queued:true};
   }
   return{ok:false,code:'CASTING'};
  }
  const targeted=def.target==='enemy';
  const target=this.entity(m.target);
  if(target&&this.enemy(h,target)&&!this.visible(h.team,target))return{ok:false,code:'INVALID_TARGET'};
  if(targeted&&(!this.active(target)||!this.enemy(h,target)||
    !(target.kind==='hero'||h.heroId!=='guardian'&&['minion','monster'].includes(target.kind))))return{ok:false,code:'INVALID_TARGET'};
  if(targeted&&(distance(h,target)>def.range||!clearLine(h,target,.1))){
   if((h.stunUntil>this.time||h.motion?.forced)&&purge)return{ok:false,code:'CONTROLLED'};
   if(h.rootUntil>this.time)return{ok:false,code:'ROOTED'};
   const route=this.route(h,target);if(!route.length)return{ok:false,code:'BLOCKED'};
   this.resetInput(h);h.pendingCast={skill:key,target:target.id,expiresAt:this.time+12};h.path=route;
   return{ok:true,approaching:true};
  }
  const aim=targeted?pos(target):point(m)?pos(m):target?pos(target):null;
  const act=fighter.intent(slot,aim,targeted?fighter.entity(target.id):null);
  if(act.reason)return{ok:false,code:'BLOCKED'};
  const resumeOrder=copy(h.order);
  h.recallAt=0;this.cancelCast(h);
  if(!rec){h.mana-=def.mana;h.cooldowns[key]=this.time+def.cooldown*(1-stats(h).haste)}
  fighter.prepare(act,def);
  const windup=(act.until-act.start)/RULES.hz;
  h.exitBoost=false;h.revealUntil=this.time+2;h.castWindup=windup;h.recovery=act.recovery/RULES.hz;
  h.castUntil=this.time+windup;h.path=[];h.order=null;h.angle=Math.atan2(-act.d.x,-act.d.z);this.action(h,'cast_'+key);
  const {target:selected,...action}=act;
  this.casts.push({source:h.id,hero:h.heroId,key,rank,resumeOrder,target:selected?.id??null,origin:pos(h),aim:act.b,action,at:h.castUntil});
  this.emit('cast',{source:h.id,hero:h.heroId,skill:key,at:pos(h),origin:act.a,to:act.b,dir:act.d,windup,foley:windSound(h.heroId,slot,rec),radius:def.radius,targetMode:def.target});
  return{ok:true};
 }
 projectile(h,aim,{damage,speed=28,width=.6,pierce=false,kind='bolt',target=null,slow=0,stun=0,pull=false,shot=null}={}){
  const d=vector(h,aim),range=distance(h,aim);if(range<.01)return;
  const p={id:'p'+(++this.serial),source:h.id,team:h.team,x:h.x,z:h.z,dx:d.x,dz:d.z,remaining:range+(shot?2.5:1),speed,width,damage,pierce,kind,target,slow,stun,pull,...shot?{shot}:{},hit:[],bornAt:this.time,endAt:this.time+3};
  this.projectiles.push(p);
  // Birth survives even when a nearby hit destroys the projectile between two snapshots.
  this.emit('projectile_spawn',{source:h.id,target,projectileId:p.id,projectileKind:kind,team:h.team,at:{x:p.x,z:p.z},to:{x:aim.x,z:aim.z},dx:p.dx,dz:p.dz,speed,width,bornAt:p.bornAt,range:p.remaining});
 }
 endProjectile(p,from){this.emit('projectile_end',{source:p.source,projectileId:p.id,projectileKind:p.kind,from,at:{x:p.x,z:p.z}});}
 dash(h,aim,length,damage=0,stun=0){
  h.separationUntil=this.time+.25;
  const from={x:h.x,z:h.z},d=vector(h,aim),n=Math.ceil(Math.min(length,distance(h,aim))/.3);let hitHero=false;
  for(let i=0;i<n;i++){const p={x:h.x+d.x*.3,z:h.z+d.z*.3};if(blocked(p.x,p.z,h.radius)||this.structureBlocked(h,p))break;h.x=p.x;h.z=p.z;
   if(stun)for(const e of this.heroes)if(this.canControl(e)&&this.enemy(h,e)&&distance(h,e)<1.5){this.damage(h,e,damage,'dash');this.control(h,e,'stun',stun);hitHero=true;break;}if(hitHero)break;
  }
  if(!stun&&damage)for(const e of this.all())if(this.active(e)&&this.enemy(h,e)&&!['tower','core','inhibitor'].includes(e.kind)&&segmentDistance(e,from,h)<1.25)this.damage(h,e,damage,'dash');
  this.emit('dash',{source:h.id,at:from,to:{x:h.x,z:h.z},hero:h.heroId});
 }
 resolveCast(c){
  const h=this.entity(c.source);
  if(!alive(h))return;
  if(h.stunUntil>this.time||h.silenceUntil>this.time||c.action.moves&&h.rootUntil>this.time){
   this.cancelCast(h);return;
  }
  this.fighter(h.id).resolve(c);
  this.finishCast(h,c);
 }
 stopTravel(target){
  interruptMotion(target,q=>!blocked(q.x,q.z,target.radius)&&!this.structureBlocked(target,q));
 }
 control(source,target,type,seconds){
  if(!this.canControl(target)||immune(target,Math.round(this.time*RULES.hz)))return 0;
  let until=this.time+seconds;
  if(target.kind==='hero'&&(type==='root'||type==='stun')){
   const previousEnd=Math.max(target.rootUntil,target.stunUntil,target.forcedUntil||0);
   if(target.controlGuardUntil>this.time && this.time>=target.controlDeadline)return 0;
   if(!target.controlDeadline || this.time>=previousEnd+controlLinkGap)
    target.controlDeadline=this.time+Math.max(controlLimit,Math.min(3,seconds));
   until=Math.min(until,target.controlDeadline);
   if(until>=target.controlDeadline)target.controlGuardUntil=target.controlDeadline+controlRecovery;
   if(until<=this.time)return 0;
  }
  const key=type+'Until';target[key]=Math.max(target[key]??0,until);target.recallAt=0;
  if(target.kind==='hero'){
   if(type==='stun'||type==='silence')target.combat.beats=target.combat.beats.filter(b=>b.type!=='thrust');
   if(type==='root'||type==='stun'){
    this.stopTravel(target);
    if(type==='root'&&this.casts.some(c=>c.source===target.id&&c.action?.moves))this.cancelCast(target);
   }
   this.recordControl(source,target,type,until-this.time);target.contributors[source.id]=this.time;target.queuedOrder=null;if(type==='stun'||type==='silence')this.cancelCast(target,type==='silence');}
  return until-this.time;
 }
 support(source,target){if(source.id===target.id)return;target.supportedBy??={};target.supportedBy[source.id]=this.time;}
 pushAway(source,target,length){if(!this.canControl(target))return;this.recordControl(source,target,'knockback',.25);const d=vector(source,target);for(let i=0;i<length/.2;i++){const p={x:target.x+d.x*.2,z:target.z+d.z*.2};if(blocked(p.x,p.z,target.radius)||this.structureBlocked(target,p))break;Object.assign(target,p);}target.path=[];target.separationUntil=this.time+.25;}
 shield(source,target,amount,duration){
  if(source.buffUntil>this.time)amount*=1.15;
  if(target.shieldUntil>this.time&&target.shield>amount)return;
  const until=this.time+duration;
  target.shieldUntil=target.shield===amount?Math.max(target.shieldUntil,until):until;
  target.shield=amount;target.shieldSource=source.id;
  this.support(source,target);this.emit('shield',{source:source.id,target:target.id,amount});
 }
 heal(source,target,amount){amount*=(1+stats(source).healing)*(source.buffUntil>this.time?1.15:1);const actual=bankHeal(target,amount);target.hp+=actual;source.healing+=actual;if(actual>0){this.support(source,target);if(target.lastFight>this.time-6)this.grantSupport(source,target,'combat');}this.emit('heal',{source:source.id,target:target.id,amount:Math.round(actual)});}
 sourceInfo(source){return{id:source.id,name:source.name??HEROES[source.heroId]?.name??({tower:'防御塔',minion:'小兵',monster:'野怪',core:'基地'})[source.kind]??'敌人',heroId:source.heroId??null,kind:source.kind};}
 recordControl(source,target,type,duration){
  if(target.kind!=='hero'||duration<=0)return;
  const info=this.sourceInfo(source);target.recentControls.push({source:info.id,name:info.name,type,duration,at:this.time});
  target.recentControls=target.recentControls.filter(e=>e.at>=this.time-8).slice(-16);
 }
 refreshSupport(h){
  if(!supportRole(h))return;
  h.supportCredit=Math.min(SUPPORT_INCOME.capacity,h.supportCredit+Math.max(0,this.time-h.supportCreditAt)*SUPPORT_INCOME.perMinute/60);h.supportCreditAt=this.time;
 }
 grantSupport(h,partner,reason){
  if(!h||!partner||partner.kind!=='hero'||!supportRole(h)||supportRole(partner)||h===partner||!alive(h)||!alive(partner)||h.team!==partner.team||distance(h,partner)>SUPPORT_INCOME.radius||!clearLine(h,partner,.1))return 0;
  this.refreshSupport(h);
  if(reason==='combat'&&h.supportProcAt>this.time-SUPPORT_INCOME.combatCooldown)return 0;
  const amount=SUPPORT_INCOME[reason==='lastHit'?'lastHit':'combat'];if(h.supportCredit+1e-6<amount)return 0;
  h.supportCredit=Math.max(0,h.supportCredit-amount);if(reason==='combat')h.supportProcAt=this.time;
  h.supportGold+=amount;this.reward(h,amount,0);this.emit('income',{source:h.id,reason:'support',amount,partner:partner.id});return amount;
 }
 damage(source,target,raw,kind='attack',damageType=null){
  if(!this.active(target)||!source||!this.enemy(source,target)||this.phase!=='running')return 0;
  if(target.kind==='monster'&&target.returning)return 0;
  if(['tower','core','inhibitor'].includes(target.kind)&&!this.attackableStructure(target))return 0;
  if(target.kind==='hero'&&distance(target,MAP.spawn[target.team])<5)return 0;
  if(HEROES[source.heroId]?.roleId==='jungle'&&target.kind==='monster'&&kind!=='smite')raw*=1.3;
  if(['tower','core','inhibitor'].includes(target.kind)){
   if(kind!=='attack'&&kind!=='tower'&&!(source.heroId==='barista'&&target.kind==='tower'))return 0;
   const escorted=this.units.some(u=>u.kind==='minion'&&u.team===source.team&&alive(u)&&distance(u,target)<13);
   if(!escorted)raw*=.2;
   // As in the garden, reward bringing a surviving wave through an open
   // lane. The bonus never applies to heroes, neutral camps or lane duels.
   else if(source.kind==='minion'){
    if(source.super)raw*=source.strength??1;
    if(this.time>=1200)raw*=1.28;
   }
  }
  if(source.buffUntil>this.time&&kind!=='attack'&&kind!=='smite')raw*=1.15;
  if(source.kind==='minion'&&(source.escort||this.heroes.some(h=>h.team===source.team&&alive(h)&&h.siegeUntil>this.time&&distance(h,source)<18)))raw*=1.45;
  if(target.kind==='minion'&&(target.escort||this.heroes.some(h=>h.team===target.team&&alive(h)&&h.siegeUntil>this.time&&distance(h,target)<18)))raw*=.65;
  // Early tower shelter applies to hero damage, never to tower or
  // minion damage, and expires independently from regular armor.
  if(this.time<600&&source.kind==='hero'&&target.kind==='hero'&&kind!=='smite'){
   const cover=this.units.find(u=>u.kind==='tower'&&u.team===target.team&&alive(u)&&distance(source,u)<=laneRange(u));
   if(cover){
    const allies=this.heroes.filter(h=>h!==source&&h.team===source.team&&alive(h)&&distance(h,cover)<=laneRange(cover)).length;
    raw*=1-(this.time<240?.25+.0375*allies:.10+.015*allies);
   }
  }
  const type=damageType||damageTypeFor(source.heroId,kind),defense=type==='true'?0:target.kind==='hero'?stats(target)[type==='magic'?'magicResist':'armor']:(target.kind==='tower'?30:8)*DEFENSE/100;
  const now=Math.round(this.time*RULES.hz);
  let amount=type==='true'?raw:reduceHit(target,raw*mitigation(resistance(target,type,defense,now)),now);
  const protectedLamp=target.perks?.lamp>now&&target.perks.lampHp>0;
  amount=absorb(target,amount,now);
  if(protectedLamp&&target.perks.lampHp<=0)this.emit('ability',{
   source:target.id,hero:target.heroId,shape:'lampBreak',at:pos(target),dir:vector(target,source),duration:.6
  });
  if(target.kind==='hero'&&target.shieldUntil>this.time){const absorbed=Math.min(target.shield,amount);target.shield-=absorbed;amount-=absorbed;if(absorbed>0&&source.kind==='hero')this.grantSupport(this.entity(target.shieldSource),target,'combat');}
  amount=Math.min(target.hp,amount);target.hp-=amount;
  if(amount>0){
   if(target.kind==='hero')target.exitBoost=false;
   if(source.kind==='hero')source.exitBoost=false;
  }
  target.lastHit=this.time;target.revealUntil=this.time+2;target.lastHurt=this.time;target.recallAt=0;
  if(target.kind==='monster'&&source.kind==='hero'&&distance(target.home,source)<15)target.focus=source.id;
  if(source.kind==='hero'){source.damage+=amount;source.lastFight=this.time;target.contributors??={};target.contributors[source.id]=this.time;for(const [id,at]of Object.entries(source.supportedBy??{}))if(at>this.time-6)target.contributors[id]=this.time;}
  if(target.kind==='hero'){
   const info=this.sourceInfo(source);target.recentDamage.push({source:info.id,name:info.name,heroId:info.heroId,kind,type,amount:Math.round(amount*10)/10,at:this.time});target.recentDamage=target.recentDamage.filter(e=>e.at>=this.time-8).slice(-24);
   if(source.kind==='hero'){target.lastFight=this.time;const partner=this.heroes.filter(h=>h!==source&&h.team===source.team&&!supportRole(h)&&alive(h)&&distance(h,target)<16&&distance(h,source)<16&&this.visible(h.team,target)).sort((a,b)=>distance(a,target)-distance(b,target))[0];if(partner)this.grantSupport(source,partner,'combat');}
  }
  if(amount>0&&target.kind==='hero'&&source.kind==='hero'&&alive(source))this.protectAlly(target,source,kind==='attack');
  this.emit('hit',{source:source.id,target:target.id,amount:Math.round(amount),style:kind,damageType:type,hero:source.heroId??'',at:{x:target.x,z:target.z}});
  if(target.hp<=0)this.kill(source,target);
  return amount;
 }
 reward(h,gold,xp){h.gold+=gold;h.totalGold+=Math.max(0,gold);h.xp+=xp;while(h.level<RULES.maxLevel&&h.xp>=xpForNext(h.level)){h.xp-=xpForNext(h.level);h.level++;const s=stats(h);if(alive(h))h.hp+=s.hp-h.maxHp;h.mana+=s.mana-h.maxMana;h.maxHp=s.hp;h.maxMana=s.mana;this.emit('level',{source:h.id,level:h.level});}}
 kill(source,target){
  if(target.deathSettled)return;target.deathSettled=true;target.hp=0;target.path=[];target.focus=null;target.motion=null;
  if(target.kind==='hero'){
   const damage=target.recentDamage.filter(e=>e.at>=this.time-8),controls=target.recentControls.filter(e=>e.at>=this.time-8);
   target.deathRecap={at:this.time,killer:this.sourceInfo(source),damage:copy(damage),controls:copy(controls),total:Math.round(damage.reduce((n,e)=>n+e.amount,0))};
   target.deaths++;target.respawnAt=this.time+8+target.level*1.5+Math.min(15,this.time/90);target.shield=0;target.order=null;this.cancelCast(target);this.metrics.kills++;
   target.combat=initialCombat();target.perks={};this.fighters.delete(target.id);
   for(const k of ['forcedUntil','cleanUntil','liftUntil','spottedUntil'])target[k]=0;
   if(source.kind==='hero'){source.kills++;this.reward(source,180,130);}
   for(const h of this.heroes)if(h.id!==source.id&&h.team===source.team&&alive(h)&&(this.time-(target.contributors?.[h.id]??-99)<8||distance(h,target)<10&&supportRole(h))){h.assists++;this.reward(h,70,90);this.grantSupport(h,source,'combat');}
  }else if(target.kind==='minion'){
   const early=this.time<RULES.objectiveStart;
   const nearby=this.heroes.filter(h=>alive(h)&&h.team===source.team&&distance(h,target)<16&&
    (HEROES[h.heroId].roleId!=='jungle'||h===source||h.level>=4||this.time>115));
   const sharing=Math.max(1,nearby.filter(h=>!early||!supportRole(h)).length);
   const reward=MINION_REWARDS[target.super?'super':target.siege?'siege':target.ranged?'ranged':'melee'];
   if(source.kind==='hero'){
    source.cs++;this.reward(source,reward.gold,0);this.emit('income',{source:source.id,reason:'lastHit',amount:reward.gold,at:{x:target.x,z:target.z}});
    if(!supportRole(source))for(const h of nearby)this.grantSupport(h,source,'lastHit');
   }
   for(const h of nearby){
    const roam=early&&supportRole(h)&&nearby.length>1;
    const solo=early&&sharing===1&&target.lane===0&&HEROES[h.heroId].roleId==='tank';
    const mid=early&&target.lane===1&&target.ranged&&HEROES[h.heroId].roleId==='mage';
    this.reward(h,0,reward.xp*(roam?.75:(solo?1.08:mid?1.12:1)/Math.sqrt(sharing)));
   }
  }else if(target.kind==='monster'){
   target.respawnAt=this.time+(['crab','archive'].includes(target.species)?300:120);
   if(target.species==='crab'){for(const h of this.heroes)if(h.team===source.team){this.reward(h,180,140);h.buffUntil=this.time+65;}this.emit('objective',{source:source.id,team:source.team,name:'加单巨蟹',at:{x:target.x,z:target.z}});}
   else if(target.species==='archive'){for(const h of this.heroes)if(h.team===source.team){this.reward(h,220,180);h.siegeUntil=this.time+120;h.pushThrough=this.wave+2;}this.emit('objective',{source:source.id,team:source.team,name:'档案巨像 · 强化身边兵线及后续两波',at:{x:target.x,z:target.z}});}
   else if(source.kind==='hero'){this.reward(source,target.gold,HEROES[source.heroId].roleId==='jungle'?135:110);if(target.species==='printer'){source.buffUntil=this.time+40;source.mana=Math.min(source.maxMana,source.mana+150);}}
  }else if(target.kind==='inhibitor'){target.respawnAt=this.time+300;for(const h of this.heroes)if(h.team===source.team)this.reward(h,75,30);this.emit('inhibitor_down',{team:source.team,lane:target.lane,at:{x:target.x,z:target.z}});
  }else if(target.kind==='tower'){
   if(source.kind==='hero')source.towers=(source.towers??0)+1;
   for(const h of this.heroes)if(h.team===source.team)this.reward(h,100,50);
   const slow=towerSlow(target.tier);
   if(slow)for(const u of this.units)if(u.kind==='minion'&&u.team===source.team&&alive(u)&&u.lane===target.lane&&distance(target,u)<16){
    u.towerSlow=slow;u.towerSlowUntil=this.time+3;
   }
  }
  else if(target.kind==='core'){this.phase='finished';this.winner=source.team;this.projectiles=[];this.casts=[];this.emit('victory',{team:this.winner,at:{x:target.x,z:target.z}});}
  this.emit('death',{source:source.id,target:target.id,kindOf:target.kind,at:{x:target.x,z:target.z}});
 }
 route(h,to){return findPath(h,to,h.radius??.65,this.units.filter(u=>['tower','core','inhibitor'].includes(u.kind)&&alive(u)));}
 structureBlocked(h,p){return this.units.some(u=>['tower','core','inhibitor'].includes(u.kind)&&alive(u)&&distance(u,p)<u.radius+h.radius&&distance(u,p)<distance(u,h)-.01);}
 move(h,dt,speed){
  if(h.rootUntil>this.time||h.motion)return;
  const before=h.heroId?pos(h):null;
  if(h.kind!=='hero')speed*=slowFactor(h,this.time);
  if(!h.path?.length)return;let remaining=speed*dt;
  while(remaining>0&&h.path.length){const next=h.path[0],d=distance(h,next);if(d<.12){h.path.shift();continue;}const amount=Math.min(remaining,d),v=vector(h,next),p={x:h.x+v.x*amount,z:h.z+v.z*amount};
   if(blocked(p.x,p.z,h.radius)){h.path=[];break;}
   if(this.structureBlocked(h,p)){const side=[{x:h.x-v.z*amount,z:h.z+v.x*amount},{x:h.x+v.z*amount,z:h.z-v.x*amount}].find(q=>!blocked(q.x,q.z,h.radius)&&!this.structureBlocked(h,q));if(side){h.x=side.x;h.z=side.z;}break;}
   h.x=p.x;h.z=p.z;h.angle=Math.atan2(-v.x,-v.z);remaining-=amount;if(d<=amount+.01)h.path.shift();
  }
  if(before)reportMotion(this,h,before);
 }
 approachCast(h,dt,speed){
  const pending=h.pendingCast;if(!pending)return false;
  const target=this.entity(pending.target),def=HEROES[h.heroId].skills[pending.skill];
  if(!this.active(target)||pending.expiresAt<=this.time||h.silenceUntil>this.time||target.team!==h.team&&!this.visible(h.team,target)||h.cooldowns[pending.skill]>this.time+1e-7||h.mana<def.mana){h.pendingCast=null;h.path=[];return true;}
  if(distance(h,target)<=def.range&&clearLine(h,target,.1)){h.pendingCast=null;h.path=[];this.cast(h,pending.skill,{target:target.id});return true;}
  if(h.rootUntil>this.time)return true;
  if(!h.path.length||this.tick%8===0)h.path=this.route(h,target);
  if(!h.path.length){h.pendingCast=null;return true;}this.move(h,dt,speed);return true;
 }
 separateUnits(dt){
  // Spatial buckets cap work even when many waves meet. No dynamic A* rebuilds.
  const units=this.all().filter(e=>this.active(e)&&['hero','minion','monster'].includes(e.kind)&&!(e.separationUntil>this.time)),cell=4,buckets=new Map();
  for(let i=0;i<units.length;i++){const e=units[i],key=Math.floor(e.x/cell)+','+Math.floor(e.z/cell);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(i);}
  const pushes=units.map(()=>({x:0,z:0})),counts=new Uint8Array(units.length);let checks=0;
  const weight=e=>e.motion||e.combat?.marks.belt||e.combat?.marks.show||e.stunUntil>this.time||e.rootUntil>this.time||e.castUntil>this.time||e.recallAt>this.time||e.order?.type==='hold'||e.kind==='hero'&&distance(e,MAP.spawn[e.team])<5?0:e.kind==='hero'?.3:1;
  for(let i=0;i<units.length;i++){
   const a=units[i],bx=Math.floor(a.x/cell),bz=Math.floor(a.z/cell);
   for(let x=bx-1;x<=bx+1;x++)for(let z=bz-1;z<=bz+1;z++)for(const j of buckets.get(x+','+z)??[]){
    if(j<=i||counts[i]>=24||counts[j]>=24)continue;counts[i]++;counts[j]++;checks++;
    const b=units[j],d=distance(a,b),pair=a.kind==='minion'&&b.kind==='minion';
    const desired=pair?Math.max(a.radius+b.radius+.22,a.team===b.team?2.22:1.45):(a.radius+b.radius)*.88;
    if(d>=desired)continue;
    const wa=weight(a),wb=weight(b),total=wa+wb;if(!total)continue;
    const angle=((i*37+j*17)%360)*Math.PI/180,dx=d>.001?(a.x-b.x)/d:Math.cos(angle),dz=d>.001?(a.z-b.z)/d:Math.sin(angle),shift=Math.min(desired-d,dt*5);
    pushes[i].x+=dx*shift*wa/total;pushes[i].z+=dz*shift*wa/total;pushes[j].x-=dx*shift*wb/total;pushes[j].z-=dz*shift*wb/total;
   }
  }
  for(let i=0;i<units.length;i++){
   const e=units[i],p=pushes[i],d=Math.hypot(p.x,p.z),scale=Math.min(1,dt*3/(d||1));if(d<1e-6)continue;
   const q={x:e.x+p.x*scale,z:e.z+p.z*scale};
   if(!blocked(q.x,q.z,e.radius)&&clearLine(e,q,e.radius)&&!this.structureBlocked(e,q))Object.assign(e,q);
  }
  this.metrics.separationChecks=checks;this.metrics.separationMaxBucket=Math.max(0,...[...buckets.values()].map(b=>b.length));
 }
 attack(h,target){
  if(h.jammedUntil>Math.round(this.time*RULES.hz)||h.attackAt>this.time+1e-7||!this.active(target)||!clearLine(h,target,.1))return;
  const fighter=h.kind==='hero'?this.fighter(h.id):null,def=fighter?.getCast(0),comboBefore=h.combat?.combo;
  if(fighter&&(fighter.combat.lockUntil>fighter.t||fighter.marks.show||h.motion||h.castUntil>this.time+1e-7))return;
  const interval=def?def.cd:h.kind==='tower'?1.15:['crab','archive'].includes(h.species)?1.5:1.1;
  if(fighter){
   h.exitBoost=false;h.castWindup=def.wind;h.recovery=def.recovery;
   fighter.prepare({slot:0},def);
  }
  h.attackAt=this.time+interval;h.revealUntil=this.time+2;
  const d=vector(h,target);h.angle=Math.atan2(-d.x,-d.z);this.action(h,'attack');
  if(h.kind==='tower'&&(h.focus!==target.id||target.kind!=='hero'))h.ramp=0;
  const damage=fighter?fighter.self.attack:WORLD_POINTS*(h.kind==='tower'?150*towerScale(h.ramp??0):h.kind==='minion'?h.super?95:(h.siege?48:h.ranged?24:18)*(h.strength??1):h.species==='archive'?105:h.species==='crab'?95:35);
  if(h.kind==='tower'){h.ramp=target.kind==='hero'&&h.focus===target.id?Math.min(5,(h.ramp??0)+1):0;h.focus=target.id;}
  const windup=def?.wind??(h.kind==='tower'?.18:.16);
  this.casts.push({source:h.id,target:target.id,auto:true,damage,comboBefore,at:this.time+windup});
  this.emit('attack',{source:h.id,target:target.id,at:pos(h),to:pos(target),windup,foley:fighter?windSound(h.heroId,0):undefined,weapon:h.heroId?HEROES[h.heroId].weapon:h.kind});
 }
 resolveAuto(c){
  const h=this.entity(c.source),target=this.entity(c.target);
  if(!this.active(h)||!this.active(target)||(h.stunUntil??0)>this.time)return;
  const actor=h.kind==='hero'?this.fighter(h.id):null;
  const range=actor?swingReach(actor,target):h.kind==='tower'||h.kind==='minion'?laneRange(h):h.species==='archive'?12:3.2;
  if(h.kind==='tower'&&h.focus!==target.id)return;
  if(distance(h,target)>range+(actor?0:target.radius+1)||!clearLine(h,target,.1)||h.jammedUntil>Math.round(this.time*RULES.hz))return;
  if(actor){
   if(actor.id==='custodian')h.angle=Math.atan2(h.x-target.x,h.z-target.z);
   actor.attack(actor.p,actor.entity(target.id));return;
  }
  if(range<4)this.damage(h,target,c.damage);
  else this.projectile(h,target,{damage:c.damage,speed:h.kind==='tower'?25:38,width:.3,kind:h.kind==='tower'?'tower':'bullet',target:target.id});
 }
 spawnWave(){
  this.wave++;this.metrics.waves++;this.nextWave+=RULES.waveSeconds;
  // Seat IDs belong to the checkpoint and stay stable after host migration.
  let seed=19;
  for(const h of this.heroes)for(const c of h.id)seed=Math.imul(seed^c.charCodeAt(0),16777619);
  let available=RULES.maxUnits-this.units.filter(e=>e.kind==='minion'&&alive(e)).length;
  const marchScale=this.time>=1200?1.2:this.time>=600?1.1:1;
  // Stamp the next two waves on spawn, including after a host change.
  // The stamp and the nearby ally aura confer the same bonus, never both.
  const escort=[0,1].map(team=>this.heroes.some(h=>h.team===team&&h.pushThrough>=this.wave));
  const siege=this.time>=600||this.time>=RULES.objectiveStart&&this.wave%3===0;
  const strength=1+Math.min(.91,this.wave*.039)+clamp((this.time-1199)/80,0,1.6)+(this.time>720?.46:0);
  for(let lane=0;lane<3;lane++)for(let n=0;n<6+(siege?1:0);n++){
   if(available<2)return;available-=2;
   for(let team=0;team<2;team++){
   const route=waveRoute(team,lane,n,this.wave,seed),p=route[0];
   const open=!alive(this.entity('inhibitor-'+(1-team)+'-'+lane));
   // Carry the high-ground advantage down the lane that earned it.
   const flank=this.time>560&&!alive(this.entity('tower-'+(1-team)+'-'+lane+'-1'));
   const scale=(strength+(flank?.35:0))*(open?1+clamp((this.time-780)/260,0,1.2):1);
   const superMinion=open&&n===0;
   this.units.push({id:'minion-'+(++this.serial),kind:'minion',team,lane,marchScale,strength,escort:escort[team],ranged:n>=3&&n<6,siege:n===6,super:superMinion,x:p.x,z:p.z,hp:(superMinion?1300:n===6?500:n>=3?190:290)*scale*WORLD_POINTS,maxHp:(superMinion?1300:n===6?500:n>=3?190:290)*scale*WORLD_POINTS,radius:superMinion?.85:n===6?.7:.48,route,waypoint:1,path:[],attackAt:0,angle:0,contributors:{}});
   }
  }
 }
 // A defensive cast should respond to a threat the team can actually see.
 botCounterMove(h,targets){
  const threats=targets.filter(e=>e.kind==='hero');
  if(!threats.length)return null;
  const cast=(skill,point)=>({type:'cast',skill,x:point.x,z:point.z,target:point.id});
  const friends=this.heroes.filter(a=>a!==h&&a.team===h.team&&alive(a)&&distance(a,h)<=10);
  const can=k=>skillRank(h,k)>0&&h.cooldowns[k]<=this.time+1e-7;
  if(h.heroId==='archer'){
   const close=threats.find(e=>distance(h,e)<5);
   return close&&can('e')?cast('e',close):null;
  }
  if(h.heroId==='broadcaster'){
   const nearby=friends.filter(a=>distance(a,h)<=6);
   const locked=nearby.some(a=>[a.slowUntil,a.stunUntil,a.rootUntil,a.silenceUntil].some(t=>t>this.time));
   if(can('r')&&locked)return cast('r',h);
   if(can('e')&&nearby.some(a=>distance(a,h)<=4&&a.hp<a.maxHp*.55))return cast('e',h);
   return null;
  }
  if(h.heroId!=='custodian')return null;
  const carry=friends.find(a=>HEROES[a.heroId].roleId==='marksman')??friends.find(a=>HEROES[a.heroId].roleId==='mage');
  if(!carry)return null;
  const diver=threats.find(e=>distance(e,carry)<=7&&clearLine(carry,e,.1));
  if(!diver)return null;
  const front=vector(carry,diver),push=vector(h,diver),range=distance(h,diver);
  if(front.x*push.x+front.z*push.z>.4){
   if(this.fighter(h.id).charged&&range<=8&&can('r'))return cast('r',diver);
   if(range<=3.7&&can('q'))return cast('q',diver);
  }
  const spot={x:carry.x+front.x*1.6,z:carry.z+front.z*1.6};
  if(distance(h,spot)>1.25&&clearLine(h,spot,h.radius))return {type:'move',...spot};
  return null;
 }
 botItems(h){
  const recent=h.recentDamage.filter(e=>e.at>this.time-60),magic=recent.reduce((n,e)=>n+(e.type==='magic'?e.amount:0),0),physical=recent.reduce((n,e)=>n+(e.type==='physical'?e.amount:0),0);
  return equipmentOrder(h.heroId,magic>physical);
 }
 towerRisk(h,p){
  return this.units.filter(t=>t.kind==='tower'&&t.team!==h.team&&alive(t)&&distance(t,p)<14).find(t=>{
   const escort=this.units.filter(u=>u.kind==='minion'&&u.team===h.team&&alive(u)&&distance(u,t)<13).length;
   return t.focus===h.id||h.avoidTower===t.id&&h.avoidUntil>this.time||escort<2||h.hp<h.maxHp*.45;
  });
 }
 // Waiting outside a tower is useful for a nearby wave. If it was cleared,
 // meet the next friendly wave instead of camping an empty approach.
 botWaitForWave(h,tower,command){
  if(h.order?.type!=='hold'||!finite(h.order.since)){
   if(command({type:'hold'}).ok)h.order.since=this.time;
   return;
  }
  const elapsed=this.time-h.order.since;
  if(elapsed<3)return;
  if(h.hp<h.maxHp*.45&&h.lastHurt<this.time-4){command({type:'recall'});return;}
  const friends=this.units.filter(m=>m.team===h.team&&m.kind==='minion'&&alive(m)&&(tower.lane<0||tower.lane===m.lane));
  const front=friends.sort((a,b)=>distance(tower,a)-distance(tower,b))[0];
  const gap=front?distance(tower,front):Infinity;
  if(elapsed<7&&gap<30)return;
  // A single survivor under the tower is not an escort. Link up behind
  // the closest safe group. Only the friendly wave is consulted.
  const meeting=friends.find(m=>distance(tower,m)>18&&!this.towerRisk(h,m))??MAP.spawn[h.team];
  const back=vector(tower,meeting),span=clamp(distance(h,meeting)*.56,6,34);
  // At a bend the next wave can be on the far side of the tower. Never
  // cut through its radius when walking back to help.
  for(const d of [back,vector(tower,h)]){
   const goal=nearestOpen({x:h.x+d.x*span,z:h.z+d.z*span},h.radius);
   if(!goal||distance(goal,tower)<17||segmentDistance(tower,h,goal)<14)continue;
   if(command({type:'move',...goal}).ok){h.order.regroup=tower.id;return;}
  }
  h.order.since=this.time;
 }
 botLastHit(h,minions){
  const s=this.fighter(h.id).self,damage=s.attack*100/108;
  return minions.filter(m=>{
   const delay=.16+Math.max(0,distance(h,m)-(s.range<4?3:0))/(s.range<4?100:38);
   const incoming=this.casts.filter(c=>c.auto&&c.target===m.id&&c.at<=this.time+delay&&this.entity(c.source)?.team===h.team).reduce((n,c)=>n+c.damage*100/108,0)+this.projectiles.filter(p=>p.target===m.id&&p.team===h.team&&distance(p,m)/p.speed<=delay).reduce((n,p)=>n+p.damage*100/108,0);
   const predicted=m.hp-incoming;return distance(h,m)<=s.range+m.radius+2&&predicted>0&&predicted<=damage;
  }).sort((a,b)=>(b.siege?1:0)-(a.siege?1:0)||a.hp-b.hp)[0];
 }
 botObjective(h){
  const friends=this.heroes.filter(a=>a.team===h.team&&alive(a)),role=HEROES[h.heroId].roleId;
  // Enemy positions are consulted only after visibility; own structures and lanes are public.
  const threats=this.units.filter(e=>['tower','core','inhibitor'].includes(e.kind)&&e.team===h.team&&alive(e)&&this.all().some(v=>v.team!==2&&this.enemy(h,v)&&this.active(v)&&this.visible(h.team,v)&&distance(e,v)<14));
  threats.sort((a,b)=>(a.kind==='core'?-1000:0)+distance(h,a)-((b.kind==='core'?-1000:0)+distance(h,b)));
  for(const goal of threats){const assigned=friends.slice().sort((a,b)=>distance(a,goal)-distance(b,goal)).slice(0,goal.kind==='core'?5:2);if(assigned.includes(h))return{...goal,kind:'defend'};}
  // Once a lane is open, escort its wave through the gate. A surviving
  // side tower is no longer a prerequisite for the exposed core.
  const foe=1-h.team;
  const breach=this.units.some(u=>u.kind==='inhibitor'&&u.team===foe&&!alive(u));
  if(breach){
   const goals=this.units.filter(u=>u.team===foe&&alive(u)&&(u.kind==='core'||u.role==='nexus')&&this.attackableStructure(u));
   const ranks=goals.map(goal=>({goal,d:this.units.reduce((n,m)=>
    m.kind==='minion'&&m.team===h.team&&alive(m)?Math.min(n,distance(goal,m)):n,Infinity)}));
   const best=ranks.sort((a,b)=>a.d-b.d)[0];
   if(best&&best.d<50)return{...best.goal,kind:'push'};
  }
  if(this.time<RULES.objectiveStart)return null;
  // Commit to the structure when an escorted lane is already on the
  // high ground. Do not send the entire team back to the river on respawn.
  if(this.time>=600){
   const high=this.units.filter(t=>t.team===foe&&alive(t)&&this.attackableStructure(t)&&
    (t.tier===2||t.kind==='inhibitor')&&this.units.some(m=>m.kind==='minion'&&m.team===h.team&&
     alive(m)&&m.lane===t.lane&&distance(m,t)<46));
   if(high.length)return{...high.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0],kind:'push'};
  }
  const escorting=this.time>=480&&h.siegeUntil>this.time;
  const epicOrder=escorting?[]:this.time>=600?['epic-archive','crab']:['crab','epic-archive'];
  for(const id of epicOrder){const goal=this.entity(id);if(this.time<goal.spawnAt||!alive(goal)||friends.length<3)continue;
   // Objective availability is public in the HUD; never use hidden enemy locations.
   const ready=friends.filter(a=>a.level>=RULES.ultimateEvery&&a.hp>a.maxHp*.65).sort((a,b)=>(HEROES[a.heroId].roleId==='jungle'?-60:0)+distance(a,goal)-((HEROES[b.heroId].roleId==='jungle'?-60:0)+distance(b,goal))).slice(0,3);
   if(ready.length>=3&&ready.some(a=>HEROES[a.heroId].roleId==='jungle')){
    if(ready.includes(h))return{...goal,kind:'epic'};
    break;
   }
  }
  if(this.time>=480&&(role!=='jungle'||escorting)){
   const lanes=[0,1,2].map(lane=>{
    const buildings=this.units.filter(u=>u.team===foe&&['tower','inhibitor'].includes(u.kind)&&u.lane===lane);
    return{lane,goal:buildings.find(u=>alive(u)&&this.attackableStructure(u)),removed:buildings.filter(u=>!alive(u)).length};
   }).filter(v=>v.goal).sort((a,b)=>b.removed-a.removed||a.lane-b.lane);
   // Choose a live front. On a tie, continue the more advanced lane.
   for(const lane of lanes){
    lane.escort=this.units.reduce((n,m)=>m.team===h.team&&m.kind==='minion'&&m.lane===lane.lane&&alive(m)?
     Math.min(n,distance(m,lane.goal)):n,90);
    lane.score=lane.escort-15*lane.removed;
   }
   const lane=lanes.sort((a,b)=>a.score-b.score)[0];if(lane&&friends.filter(a=>distance(a,MAP.spawn[h.team])>15).length>=3)return{...lane.goal,kind:'push'};
  }
  return null;
 }
 bot(h){
  while(skillPoints(h)>0){const key=(canLearn(h,'r')?['r']:['q','e'].some(k=>skillRank(h,k)===0)?['q','e'].filter(k=>skillRank(h,k)===0):['q','e']).find(k=>canLearn(h,k));if(!key)break;h.skillRanks[key]++;}
  if(!alive(h)||h.motion&&!h.motion.forced)return;
  const fighter=this.fighter(h.id);
  const command=m=>this.command(h.id,{seq:h.lastSeq+1,...m});
  if(h.stunUntil>this.time||h.rootUntil>this.time||h.silenceUntil>this.time||h.motion?.forced){
   for(const slot of fighter.choices(null)){
    if(canPurge(h.heroId,slot)&&command({type:'cast',skill:KEYS[slot-1]}).ok)return;
   }
   if(h.stunUntil>this.time||h.motion?.forced)return;
  }
  const inBase=distance(h,MAP.spawn[h.team])<7,items=this.botItems(h);
  if(inBase){for(const item of items)if(!h.items.includes(item)&&h.items.length<RULES.itemSlots&&h.gold>=ITEMS[item].price)this.buy(h,item);for(const item of h.items)if(h.gold>=upgradePrice(item)&&h.itemRanks?.[item]!==1)this.upgrade(h,item);if(h.hp<h.maxHp*.85||h.mana<h.maxMana*.7)return;}
  const visibleEnemies=this.heroes.filter(e=>this.enemy(h,e)&&alive(e)&&this.visible(h.team,e)),nearEnemies=visibleEnemies.filter(e=>distance(h,e)<18);
  if(h.summoners.f<=this.time&&!(h.castUntil>this.time+1e-7)&&HEROES[h.heroId].roleId!=='jungle'&&(h.hp<h.maxHp*.45||this.heroes.some(a=>a.team===h.team&&alive(a)&&distance(h,a)<8&&a.hp<a.maxHp*.35&&a.lastFight>this.time-5))){if(command({type:'summoner',skill:'f'}).ok)return;}
  const danger=this.towerRisk(h,h);
  if(danger?.focus===h.id){h.avoidTower=danger.id;h.avoidUntil=this.time+1.7;}
  if(!danger&&h.avoidUntil>this.time){
   const tower=this.entity(h.avoidTower);
   if(alive(tower)&&distance(h,tower)<18&&h.order?.type==='move'&&h.path.length)return;
  }
  if((h.hp<h.maxHp*.3&&nearEnemies.some(e=>distance(h,e)<8))||danger){
   if(fighter.marks.belt||fighter.marks.show)command({type:'cast',skill:'r'});
   const away=danger?vector(danger,h):vector(nearEnemies[0],h),retreat=nearestOpen({x:h.x+away.x*10,z:h.z+away.z*10},h.radius);
   if(retreat){if(h.hp<h.maxHp*.35&&h.summoners.d<=this.time&&command({type:'summoner',skill:'d',...retreat}).ok)return;if(command({type:'move',...retreat}).ok)return;}
  }
  if(!inBase&&h.lastFight<this.time-6&&!nearEnemies.length&&(h.mana<h.maxMana*.18||h.gold>=1000&&(items.some(i=>!h.items.includes(i)&&h.items.length<RULES.itemSlots&&h.gold>=ITEMS[i].price)||h.items.some(i=>h.itemRanks[i]!==1&&h.gold>=upgradePrice(i))))){if(!h.recallAt)command({type:'recall'});return;}
  if(h.hp<h.maxHp*.24){if(distance(h,MAP.spawn[h.team])<7)return;if(h.lastHurt<this.time-3){if(!h.recallAt)command({type:'recall'});return;}command({type:'move',...MAP.spawn[h.team]});return;}
  if(fighter.marks.show){
   const victim=nearEnemies.find(u=>distance(h,u)<13);
   if(victim)fighter.steer(vector(h,victim));
   return;
  }
  if(fighter.marks.belt){
   const target=this.all().filter(e=>this.active(e)&&e.team!==2&&this.enemy(h,e)&&this.visible(h.team,e)&&
    distance(h,e)<=swingReach(fighter,e)&&this.attackableStructure(e)&&clearLine(h,e,.1))
    .sort((a,b)=>(a.kind==='hero'?-8:0)+distance(h,a)-((b.kind==='hero'?-8:0)+distance(h,b)))[0];
   if(!target)command({type:'cast',skill:'r'});
   else if(h.order?.target!==target.id)command({type:'attack',target:target.id});
   return;
  }
  if(h.recallAt||h.castUntil>this.time+1e-7||h.pendingCast||this.casts.some(c=>c.source===h.id&&c.auto))return;
  if(h.wardAt<=this.time&&this.time>=60&&!inBase&&!nearEnemies.length&&h.lastFight<this.time-3&&!this.units.some(u=>u.kind==='monster'&&this.active(u)&&distance(h,u)<10&&this.visible(h.team,u))){const spot=MAP.brush.filter(p=>distance(h,p)<11&&!this.units.some(w=>w.kind==='ward'&&w.team===h.team&&alive(w)&&distance(w,p)<14)).sort((a,b)=>distance(h,a)-distance(h,b))[0];if(spot&&command({type:'ward',x:spot.x,z:spot.z}).ok)return;}
  const targets=this.all().filter(e=>this.active(e)&&!e.returning&&this.enemy(h,e)&&this.visible(h.team,e)&&distance(h,e)<17&&this.attackableStructure(e));
  targets.sort((a,b)=>(a.kind==='hero'? -4:0)+distance(h,a)-((b.kind==='hero'? -4:0)+distance(h,b)));
  const counter=this.botCounterMove(h,targets);
  if(counter&&command(counter).ok)return;
  const role=HEROES[h.heroId].roleId,creeps=targets.filter(e=>e.kind==='minion'),lastHit=this.botLastHit(h,creeps.filter(e=>!this.towerRisk(h,e))),partner=this.heroes.filter(a=>a!==h&&a.team===h.team&&alive(a)&&!supportRole(a)&&distance(a,h)<16).sort((a,b)=>(HEROES[a.heroId].roleId==='marksman'?-20:0)+distance(h,a)-((HEROES[b.heroId].roleId==='marksman'?-20:0)+distance(h,b)))[0];
  // An injured teammate can drop below the rally threshold while the fight
  // is still in progress. Assist a visible, engaged boss, without starting
  // other camps, pursuing a returning monster, or using hidden information.
  const help=targets.find(e=>e.kind==='monster'&&['crab','archive'].includes(e.species)&&
   this.heroes.some(a=>a!==h&&a.team===h.team&&alive(a)&&distance(a,e)<15&&
    (a.order?.target===e.id||e.contributors?.[a.id]>this.time-2)));
  const building=targets.find(e=>['tower','inhibitor','core'].includes(e.kind)&&!this.towerRisk(h,e));
  // An escorted tower can switch from the wave to a hero. Do not bait
  // that switch on every decision just because a defender came into range.
  const siege=building&&(building.kind==='core'||building.kind==='tower'&&this.entity(building.focus)?.kind==='minion');
  let target=(siege?building:null)??(lastHit&&(!supportRole(h)||!partner)?lastHit:null)??
   targets.find(e=>e.kind==='hero'&&distance(h,e)<=stats(h).range+3&&!this.towerRisk(h,e))??
   building??help??(role==='jungle'?targets.find(e=>e.kind==='monster'):null);
  if(role==='jungle'&&h.summoners.f<=this.time){const smite=targets.find(e=>e.kind==='monster'&&distance(h,e)<=10&&e.hp<=smiteDamage(h.level));if(smite&&command({type:'summoner',skill:'f',target:smite.id}).ok)return;}
  if(!target&&creeps.length){
   const ranged=stats(h).range>=5,safe=creeps.filter(e=>!this.towerRisk(h,e));
   if(!nearEnemies.length&&(!supportRole(h)||!partner))target=safe.sort((a,b)=>a.hp-b.hp)[0];
   else if(supportRole(h)&&partner)target=safe.find(e=>e.hp>stats(h).attack*3);
   if(!target&&safe.length&&!supportRole(h)&&nearEnemies.every(e=>this.towerRisk(h,e)||distance(h,e)>stats(h).range+3))target=safe[0];
   if(!target&&safe.length){if(h.order?.type==='attack')command({type:'stop'});const front=safe[0];if(front&&distance(h,front)>stats(h).range+1){const back=vector(front,MAP.spawn[h.team]);command({type:'move',x:front.x+back.x*(ranged?stats(h).range:3),z:front.z+back.z*(ranged?stats(h).range:3)});}return;}
  }
  const cast=(key,to)=>{
   const slot=slotFor(key);
   if(!skillRank(h,key)||!to||h.cooldowns[key]>this.time+1e-7&&!fighter.reCast(slot))return false;
   return command({type:'cast',skill:key,x:to.x,z:to.z,target:to.id}).ok;
  };
  if(h.heroId==='broadcaster'&&help&&partner&&distance(h,partner)<=6&&partner.hp<partner.maxHp*.8&&cast('r',h))return;
  if(target){
   if(target!==lastHit||target.kind==='hero'){
    for(const slot of fighter.choices(fighter.entity(target.id))){
     if(!slot)break;
     if(mobileCast(h.heroId,slot)&&this.towerRisk(h,target))continue;
     if(cast(KEYS[slot-1],target))return;
    }
   }
   if(h.order?.target!==target.id)command({type:'attack',target:target.id});return;
  }
  const objective=this.botObjective(h);h.botGoal=objective?{kind:objective.kind,id:objective.id}:null;
  if(h.order?.regroup&&h.path.length&&(!objective||objective.kind==='push')){
   const tower=this.entity(h.order.regroup);
   if(alive(tower)&&this.towerRisk(h,tower))return;
  }
  if(objective){
   const risk=objective.kind==='push'&&distance(h,objective)<18&&this.towerRisk(h,objective);
   if(risk){this.botWaitForWave(h,risk,command);return;}
   if(objective.kind==='defend'&&distance(h,objective)<=14){
    // A defending hero must actually clear the wave, even if an enemy
    // ranged hero is standing behind it. Don't walk into the friendly tower.
    const intruder=targets.find(e=>e.team!==2&&distance(e,objective)<14&&!this.towerRisk(h,e));
    if(intruder){if(h.order?.target!==intruder.id)command({type:'attack',target:intruder.id});return;}
   }
   if(objective.kind==='epic'&&this.visible(h.team,objective)&&this.heroes.filter(a=>a.team===h.team&&alive(a)&&distance(a,objective)<24).length>=2)command({type:'attack',target:objective.id});
   else if(!h.path.length||h.order?.type!=='move'&&h.order?.type!=='attack_move'||distance(h.order,objective)>3)command({type:objective.kind==='epic'?'move':'attack_move',x:objective.x,z:objective.z});
   return;
  }
  if(HEROES[h.heroId].roleId==='jungle'){
   const camps=MAP.camps.filter(c=>!['crab','archive'].includes(c.kind)&&(h.level>=6||c.id.startsWith('camp-'+h.team))),memory=h.campMemory??={};
   for(let i=0;i<camps.length;i++){
    const slot=(h.campCursor??0)%camps.length,camp=camps[slot],unit=this.entity(camp.id),seen=this.visible(h.team,unit);
    if(seen&&!alive(unit))memory[camp.id]=unit.respawnAt;
    if((memory[camp.id]??0)>this.time||seen&&unit.returning){h.campCursor=slot+1;continue;}
    if(seen&&this.active(unit))command({type:'attack',target:unit.id});else if(!h.path.length||h.order?.type!=='move')command({type:'move',x:camp.x,z:camp.z});return;
   }
  }
  if(supportRole(h)&&partner){if(distance(h,partner)>5){const back=vector(partner,MAP.spawn[h.team]);command({type:'move',x:partner.x+back.x*2,z:partner.z+back.z*2});}return;}
  const lane=Math.max(0,HEROES[h.heroId].lane),route=h.team===0?MAP.lanes[lane]:[...MAP.lanes[lane]].reverse();
  // Wait just outside an uncovered tower instead of oscillating between
  // attack-move and retreat orders at its acquisition radius.
  const risk=this.units.find(t=>t.kind==='tower'&&t.team!==h.team&&alive(t)&&distance(h,t)<18&&this.towerRisk(h,t));
  if(risk){this.botWaitForWave(h,risk,command);return;}
  if(!h.path.length||h.order?.type==='attack_move'&&distance(h,h.order)<2){let closest=0;for(let i=1;i<route.length;i++)if(distance(h,route[i])<distance(h,route[closest]))closest=i;const next=closest+(distance(h,route[closest])<6?1:0),goal=route[next]??this.entity('core-'+(1-h.team));command({type:'attack_move',x:goal.x,z:goal.z});}
 }
 attackableStructure(e){
  if(e.kind==='tower'&&e.tier===3)return this.units.some(t=>t.kind==='inhibitor'&&t.team===e.team&&!alive(t));
  if(e.kind==='tower'&&e.tier>0)return!this.units.some(t=>t.kind==='tower'&&t.team===e.team&&t.lane===e.lane&&t.tier===e.tier-1&&alive(t));
  if(e.kind==='inhibitor')return!this.units.some(t=>t.kind==='tower'&&t.team===e.team&&t.lane===e.lane&&t.tier===2&&alive(t));
  if(e.kind==='core')return this.units.some(t=>t.kind==='inhibitor'&&t.team===e.team&&!alive(t))&&!this.units.some(t=>t.kind==='tower'&&t.team===e.team&&t.tier===3&&alive(t));
  return true;
 }
 protectAlly(ally,source,basic){
  for(const u of this.units){
   if(!alive(u)||u.team!==ally.team||!['minion','tower'].includes(u.kind))continue;
   const tower=u.kind==='tower',r=tower?13:8.8;
   if(distance(u,ally)>r+ally.radius||distance(u,source)>r+source.radius||!clearLine(u,source,.1)||!this.visible(u.team,source))continue;
   const lock=u.guarding&&this.entity(u.focus);
   const held=alive(lock)&&distance(u,lock)<=r+lock.radius&&clearLine(u,lock,.1)&&this.visible(u.team,lock);
   if(!defend(u.kind,basic,held))continue;
   if(tower){
    if(u.focus!==source.id)u.ramp=0;
    u.guarding=true;
   }else{
    u.anchor??={x:u.x,z:u.z};u.helpEnd=this.time+helpSeconds;u.path=[];
   }
   u.focus=source.id;
  }
 }
 updateLane(u,dt){
  const tower=u.kind==='tower',range=laneRange(u),sense=tower?range:Math.max(6.7,range+.65);
  let target=u.focus?this.entity(u.focus):null;
  const radius=tower?sense:u.helpEnd>this.time?10:sense+1.7;
  if(u.focus&&(!this.active(target)||target.team===u.team||target.team===2||
      distance(u,target)>radius+target.radius||!clearLine(u,target,.1)||!this.visible(u.team,target)||
      !this.attackableStructure(target)||u.anchor&&distance(u.anchor,target)>12||u.helpEnd&&u.helpEnd<=this.time)){
   target=null;u.focus=null;
   if(tower){u.ramp=0;u.guarding=false;}
   else{
    u.path=[];u.helpEnd=0;
    if(u.anchor){
     const goal=u.route[u.waypoint]??MAP.spawn[1-u.team];
     const d=vector(u.anchor,goal),ahead=clamp((u.x-u.anchor.x)*d.x+(u.z-u.anchor.z)*d.z,0,distance(u.anchor,goal));
     u.anchor={x:u.anchor.x+d.x*ahead,z:u.anchor.z+d.z*ahead};
     if(distance(u,u.anchor)<3)u.anchor=null;
    }
   }
  }
  if(!target&&!u.anchor&&(tower||(this.tick+u.id.charCodeAt(u.id.length-1))%4===0)){
   let best=Infinity;
   for(const v of this.all()){
    if(v.team===u.team||v.team===2||!this.active(v)||v.kind==='ward'||tower&&v.kind!=='hero'&&v.kind!=='minion')continue;
    const d=distance(u,v);
    if(d>sense+v.radius)continue;
    const score=tower?d+(v.kind==='hero'?range+2:0):priority(v.kind,d);
    if(score>=best||!this.attackableStructure(v)||!clearLine(u,v,.1)||!this.visible(u.team,v))continue;
    target=v;best=score;
   }
   if(target){
    u.focus=target.id;
    if(!tower){u.anchor={x:u.x,z:u.z};u.path=[];}
   }
  }
  if(target&&distance(u,target)<=range+target.radius){
   if(!tower)u.path=[];
   this.attack(u,target);return;
  }
  if(tower)return;
  if(!target&&u.anchor&&distance(u,u.anchor)<1.15){u.anchor=null;u.path=[];}
  if(!target&&!u.anchor&&u.route[u.waypoint]&&distance(u,u.route[u.waypoint])<1.8){u.waypoint++;u.path=[];}
  const goal=target??u.anchor??u.route[u.waypoint]??MAP.spawn[1-u.team];
  if(!u.path.length||(this.tick+u.id.charCodeAt(u.id.length-1))%(target?7:24)===0){
   u.path=this.route(u,goal);
   if(!u.path.length&&u.anchor&&!target)u.anchor=null;
  }
  this.move(u,dt,laneSpeed(u));
 }
 step(dt=1/RULES.hz){
  if(this.phase!=='running')return;dt=clamp(dt,0,.1);this.time+=dt;this.tick++;
  for(const u of this.units)if(u.kind==='inhibitor'&&!alive(u)&&u.respawnAt<=this.time){u.hp=u.maxHp;u.deathSettled=false;this.emit('inhibitor_restored',{team:u.team,lane:u.lane,at:{x:u.x,z:u.z}});}
  if(this.time>=this.nextWave)this.spawnWave();
  // Resolve only casts that survived earlier releases on this tick.
  for(const e of this.all())if(e.motion)advanceMotion(this,e);
  for(const h of this.heroes)this.fighter(h.id).step();
  for(const c of this.casts.filter(c=>c.at<=this.time+1e-7)){
   // An earlier release (or a forced move) may have cancelled this windup.
   const index=this.casts.indexOf(c);if(index<0)continue;
   this.casts.splice(index,1);
   if(c.auto)this.resolveAuto(c);else this.resolveCast(c);
  }
  for(const h of this.heroes){
   // Catch-up is bounded by time and level, never by an opponent's hidden state.
   const s=stats(h),catchup=this.time>150&&h.level<Math.min(12,Math.floor(this.time/70)+2);
   const rate=h.level<4&&h.totalGold>RULES.startingGold&&supportRole(h)?3:2;
   this.reward(h,RULES.passiveGold*dt,catchup?rate*dt:0);this.refreshSupport(h);if(h.shieldUntil<=this.time)h.shield=0;
   if(!alive(h)){if(h.respawnAt<=this.time){Object.assign(h,{...MAP.spawn[h.team],hp:h.maxHp,mana:h.maxMana,order:null,path:[],recallAt:0,stunUntil:0,rootUntil:0,controlDeadline:0,controlGuardUntil:0,silenceUntil:0,guardUntil:0,hasteUntil:0,empowered:0,ultUntil:0,slowUntil:0,shield:0,supportedBy:{},contributors:{},pendingCast:null,recentDamage:[],recentControls:[],deathSettled:false,separationUntil:this.time+.25});this.emit('respawn',{source:h.id});}continue;}
   const atBase=distance(h,MAP.spawn[h.team])<7;h.hp+=bankHeal(h,dt*(atBase?h.maxHp*.18:s.regen));h.mana=Math.min(h.maxMana,h.mana+dt*(atBase?h.maxMana*.22:s.manaRegen));
   if(h.recallAt){if(h.recallAt<=this.time){Object.assign(h,MAP.spawn[h.team]);h.recallAt=0;h.separationUntil=this.time+.25;this.emit('recall',{source:h.id});}continue;}
   if(h.stunUntil>this.time||h.castUntil>this.time+1e-7||h.motion)continue;
   const actor=this.fighter(h.id);
   if(h.bufferedCast&&actor.combat.lockUntil<=actor.t&&!this.casts.some(c=>c.source===h.id&&c.auto)){
    const pending=h.bufferedCast;h.bufferedCast=null;
    if(pending.expiresAt>=this.time&&this.cast(h,pending.skill,pending).ok)continue;
   }
   if(h.queuedOrder){
    const order=h.queuedOrder;h.queuedOrder=null;this.input(h,order);
   }
   if(actor.marks.show||actor.combat.lockUntil>actor.t)continue;
   if(h.exitBoost&&(this.time>=RULES.exitUntil||exitLane(h)))h.exitBoost=false;
   const speed=heroSpeed(h,s,this.time)*movementBonus(this,h);
   if(this.approachCast(h,dt,speed))continue;
   let target=h.order?.type==='attack'?this.entity(h.order.target):null;
   if(['attack_move','hold'].includes(h.order?.type))target=this.all().filter(e=>this.active(e)&&this.enemy(h,e)&&e.team!==2&&distance(h,e)<swingReach(actor,e)+1&&this.visible(h.team,e)&&this.attackableStructure(e)).sort((a,b)=>distance(h.order.type==='attack_move'?h.order:h,a)-distance(h.order.type==='attack_move'?h.order:h,b))[0];
   if(target&&(!this.active(target)||!this.visible(h.team,target))){h.order=null;h.path=[];target=null;}
   if(target){
    const range=swingReach(actor,target);
    if(distance(h,target)<=range&&clearLine(h,target,.1)){
     const rolling=h.heroId==='custodian'&&h.order?.type==='attack_move'&&h.path.length;
     if(!rolling)h.path=[];
     this.attack(h,target);
     if(!rolling)continue;
    }else if(!actor.marks.belt&&h.order?.type!=='hold'&&(!h.path.length||this.tick%15===0))h.path=this.route(h,target);
   }
   if(actor.marks.belt||h.rootUntil>this.time||h.order?.type==='hold')continue;this.move(h,dt,speed);
  }
  for(const u of this.units){
   if(u.kind==='inhibitor')continue;
   if(u.kind==='ward'){if(u.endAt<=this.time)u.hp=0;continue;}
   if(u.kind==='core')continue;
   if(u.kind==='monster'&&!alive(u)&&u.respawnAt<=this.time){u.hp=u.maxHp;Object.assign(u,u.home);u.contributors={};u.deathSettled=false;}
   if(!this.active(u)||u.motion||u.stunUntil>this.time)continue;
   const range=u.species==='archive'?12:u.species==='crab'?3.7:2.4;
   if(u.kind==='monster'){
    const prior=this.entity(u.focus);
    if(!u.returning&&(distance(u,u.home)>14||prior&&distance(prior,u.home)>15)){
     u.returning=true;u.focus=null;u.path=[];u.slamAt=0;u.contributors={};this.casts=this.casts.filter(c=>c.source!==u.id);
    }
    if(u.returning){
     if(distance(u,u.home)<.6){Object.assign(u,u.home);u.returning=false;u.hp=u.maxHp;u.path=[];}
     else{if(!u.path.length)u.path=this.route(u,u.home);this.move(u,dt,7);u.hp=Math.min(u.maxHp,u.hp+dt*u.maxHp*.2);}
     continue;
    }
    let target=this.entity(u.focus);if(!alive(target)||distance(u.home,target)>15||distance(u,target)>18){target=this.heroes.filter(h=>alive(h)&&distance(h,u.home)<=15&&distance(h,u)<(u.species==='crab'?5:4)).sort((a,b)=>distance(u,a)-distance(u,b))[0];u.focus=target?.id;}
    if(!target){u.beamAt=0;if(distance(u,u.home)>.5){if(!u.path.length)u.path=this.route(u,u.home);this.move(u,dt,5);}u.hp=Math.min(u.maxHp,u.hp+dt*u.maxHp*.08);continue;}
    if(u.species==='archive'&&this.time>=(u.specialAt??0)&&!u.beamAt){u.specialAt=this.time+5;u.beamAt=this.time+.55;u.beamTo={x:target.x,z:target.z};this.emit('archive_prepare',{source:u.id,at:{x:u.x,z:u.z},to:u.beamTo});}
    if(u.beamAt&&u.beamAt<=this.time){for(const h of this.heroes)if(alive(h)&&segmentDistance(h,u,u.beamTo)<1.8&&clearLine(u,h,.1))this.damage(u,h,170*WORLD_POINTS,'archive_beam');this.emit('archive_beam',{source:u.id,at:{x:u.x,z:u.z},to:u.beamTo});u.beamAt=0;}
    if(distance(u,target)<=range){this.attack(u,target);if(u.species==='crab'&&u.attackAt>this.time+.9&&!u.slamAt){u.slamAt=this.time+.65;this.emit('crab_prepare',{source:u.id,at:{x:u.x,z:u.z},radius:4.5});}}else {if(!u.path.length||this.tick%15===0)u.path=this.route(u,target);this.move(u,dt,u.species==='crab'?3.2:4.3);}
    if(u.slamAt&&u.slamAt<=this.time){for(const h of this.heroes)if(alive(h)&&distance(u,h)<4.5)this.damage(u,h,110*WORLD_POINTS,'crab_slam');this.emit('slam',{source:u.id,at:{x:u.x,z:u.z},radius:4.5});u.slamAt=0;}continue;
   }
   this.updateLane(u,dt);
  }
  for(const p of this.projectiles){
   if(p.dead)continue;
   const from={x:p.x,z:p.z},source=this.entity(p.source),tracked=p.target&&this.entity(p.target);
   // Retire without another collision pass. A late arrival must not get
   // hit by an already spent shot, even after a host change.
   if(!source||p.target&&(!this.active(tracked)||tracked.returning)||p.remaining<=RANGE_EPSILON||p.endAt<=this.time-dt){
    p.dead=true;this.endProjectile(p,from);continue;
   }
   if(tracked){const d=vector(p,tracked);p.dx=d.x;p.dz=d.z;}
   const travel=Math.min(p.speed*Math.min(dt,p.endAt-(this.time-dt)),p.remaining);
   const end={x:from.x+p.dx*travel,z:from.z+p.dz*travel};let wallHit=false;
   // The wall clips this sweep; entities before that wall can still be hit.
   if(!clearLine(from,end,.1)){
    wallHit=true;let lo=0,hi=1;
    for(let i=0;i<12;i++){const t=(lo+hi)/2,q={x:from.x+(end.x-from.x)*t,z:from.z+(end.z-from.z)*t};if(clearLine(from,q,.1))lo=t;else hi=t;}
    end.x=from.x+(end.x-from.x)*lo;end.z=from.z+(end.z-from.z)*lo;
   }
   const dx=end.x-from.x,dz=end.z-from.z,length=Math.hypot(dx,dz),ux=dx/(length||1),uz=dz/(length||1);
   // Consume the planned step, not a length reconstructed by subtracting
   // rounded world coordinates. Walls and hits retire after this sweep.
   p.x=end.x;p.z=end.z;p.remaining-=travel;
   const hits=this.all().filter(e=>this.active(e)&&!e.returning&&this.enemy(source,e)&&!p.hit.includes(e.id)&&(!p.target||e.id===p.target)&&segmentDistance(e,from,end)<=e.radius+p.width).map(target=>{
    const tx=target.x-from.x,tz=target.z-from.z,projection=tx*ux+tz*uz,side2=tx*tx+tz*tz-projection*projection;
    const entry=clamp(projection-Math.sqrt(Math.max(0,(target.radius+p.width)**2-side2)),0,length);
    return{target,entry,impact:{x:from.x+ux*entry,z:from.z+uz*entry}};
   }).sort((a,b)=>a.entry-b.entry||a.target.id.localeCompare(b.target.id));
   for(const {target,impact} of hits){
    if(!p.target&&['tower','core','inhibitor'].includes(target.kind))continue;
    // Freeze impact before damage, knockback or hook changes target coordinates.
    p.hit.push(target.id);
    if(p.shot){
     const actor=this.fighter(source.id);
     actor.land(actor.p,actor.entity(target.id),p.shot);
    }else this.damage(source,target,p.damage,p.target?'attack':p.kind);
    if(p.slow&&this.canControl(target)){target.slow=p.slow;target.slowUntil=this.time+1.5;}
    if(p.stun)this.control(source,target,'stun',p.stun);
    if(p.pull&&this.canControl(target)){this.recordControl(source,target,'pull',.25);const d=vector(target,source),length=Math.min(3,distance(source,target)-2);for(let i=0;i<length/.25;i++){const q={x:target.x+d.x*.25,z:target.z+d.z*.25};if(blocked(q.x,q.z,target.radius)||this.structureBlocked(target,q))break;Object.assign(target,q);}target.separationUntil=this.time+.25;this.emit('hook',{source:source.id,target:target.id,at:{x:source.x,z:source.z},to:{x:target.x,z:target.z}});}
    if(!p.pierce){Object.assign(p,impact);p.dead=true;break;}
   }
   if(wallHit||p.remaining<=RANGE_EPSILON||p.endAt<=this.time+1e-9)p.dead=true;
   if(p.dead)this.endProjectile(p,from);
  }
  this.projectiles=this.projectiles.filter(p=>!p.dead).slice(-256);
  this.units=this.units.filter(u=>!['minion','ward'].includes(u.kind)||alive(u));
  this.separateUnits(dt);
  this.metrics.maxUnits=Math.max(this.metrics.maxUnits,this.units.length+10);
  if(this.time>=this.botAt){this.botAt=this.time+.25;for(const h of this.heroes)if(h.bot||!h.connected)this.bot(h);}
 }
 playerState(selfId){const self=this.heroes.find(h=>h.id===selfId);return self?{id:self.id,heroId:self.heroId,hp:self.hp,maxHp:self.maxHp,mana:self.mana,maxMana:self.maxMana,gold:Math.floor(self.gold),level:self.level,xp:self.xp,nextXp:xpForNext(self.level),items:[...self.items],itemRanks:{...self.itemRanks},cooldowns:{...self.cooldowns},skills:Object.fromEntries(KEYS.map(k=>[k,skillRank(self,k)])),skillPoints:skillPoints(self),learnable:KEYS.filter(k=>canLearn(self,k)),summoners:{...self.summoners},wardAt:self.wardAt,respawnAt:self.respawnAt,recallAt:self.recallAt,silenced:self.silenceUntil>this.time,rooted:self.rootUntil>this.time,lastSeq:self.lastSeq,stats:stats(self),combat:hudState(this,self),cs:self.cs,totalGold:Math.floor(self.totalGold),supportGold:self.supportGold,supportIncome:supportRole(self)?{gold:self.supportGold,available:Math.floor(self.supportCredit),capacity:SUPPORT_INCOME.capacity,perMinute:SUPPORT_INCOME.perMinute}:null,deathRecap:copy(self.deathRecap),pendingCast:self.pendingCast?{skill:self.pendingCast.skill,target:self.pendingCast.target}:null}:null;}
 scoreState(h,team){return{id:h.id,name:h.name,team:h.team,heroId:h.heroId,kills:h.kills,deaths:h.deaths,assists:h.assists,level:h.level,connected:h.connected,bot:h.bot,cs:h.cs,...(h.team===team||this.phase==='finished'?{totalGold:Math.floor(h.totalGold),supportGold:h.supportGold,items:[...h.items],itemRanks:{...h.itemRanks}}:{}),...(this.phase==='finished'?{damage:Math.round(h.damage),healing:Math.round(h.healing),towers:h.towers??0}:{})};}
 snapshots(seats){const teams=new Map();return seats.map(seat=>{let base=teams.get(seat.team);if(!base){base=this.snapshot(seat.team,seat.id);teams.set(seat.team,base);}return{seat,state:{...base,selfId:seat.id,self:this.playerState(seat.id)}};});}
 motion(e){
  if(e.motion){
   const r=e.motion,speed=RULES.hz/r.steps;
   return {x:(r.b.x-r.a.x)*speed,z:(r.b.z-r.a.z)*speed};
  }
  if(e.combat?.marks.belt||e.combat?.marks.show||!e.path?.length||e.stunUntil>this.time||e.rootUntil>this.time||e.castUntil>this.time||e.hp<=0)return{x:0,z:0};
  const d=vector(e,e.path[0]),speed=e.kind==='hero'?heroSpeed(e,stats(e),this.time):e.kind==='minion'?laneSpeed(e)*slowFactor(e,this.time):4.3;
  const amount=Math.min(speed,distance(e,e.path[0])*20);return{x:d.x*amount,z:d.z*amount};
 }
 vision(team){
  const at=Math.floor(this.tick/6),cached=this.visionCache.get(team);if(cached?.at===at)return cached.value;
  const cell=4,size=Math.ceil(MAP.size/cell),cells=Array(size*size).fill('0'),half=MAP.size/2;
  for(const e of this.all().filter(e=>e.team===team&&this.active(e))){
   const radius=e.kind==='hero'?RULES.vision:e.kind==='tower'?22:e.kind==='ward'?20:14;
   const x0=Math.max(0,Math.floor((e.x-radius+half)/cell)),x1=Math.min(size-1,Math.ceil((e.x+radius+half)/cell));
   const z0=Math.max(0,Math.floor((e.z-radius+half)/cell)),z1=Math.min(size-1,Math.ceil((e.z+radius+half)/cell));
   for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=z*size+x;if(cells[i]==='1')continue;const p={x:-half+(x+.5)*cell,z:-half+(z+.5)*cell};if(distance(e,p)<radius&&clearLine(e,p,.1))cells[i]='1';}
  }
  const value={size,cells:cells.join('')};this.visionCache.set(team,{at,value});return value;
 }
 snapshot(team,selfId){
  const visible=this.all().filter(e=>this.visible(team,e)&&(!(e.kind==='monster')||this.time>=e.spawnAt));
  const ids=new Set(visible.map(e=>e.id));
  const entities=visible.map(e=>({id:e.id,kind:e.kind,team:e.team,heroId:e.heroId,species:e.species,lane:e.lane,tier:e.tier,role:e.role,ranged:e.ranged,siege:e.siege,super:e.super,escort:e.escort||undefined,...(e.kind==='tower'&&e.focus&&ids.has(e.focus)?{tracking:e.focus}:{}),name:e.name,x:e.x,z:e.z,vx:this.motion(e).x,vz:this.motion(e).z,angle:e.angle??0,hp:e.hp,maxHp:e.maxHp,radius:e.radius,shield:(e.shield??0)+barrier(e,Math.round(this.time*RULES.hz)),jammed:!!(e.jammedUntil>Math.round(this.time*RULES.hz)),action:e.action??'idle',actionAt:e.actionAt??0,actionSeq:e.actionSeq??0,castWindup:e.castWindup??.16,recalling:!!(e.recallAt>this.time),returning:!!e.returning,level:e.level,respawnAt:e.team===team?e.respawnAt:undefined,connected:e.kind==='hero'?e.connected:undefined,bot:e.bot,buff:!!(e.buffUntil>this.time),stunned:!!(e.stunUntil>this.time),rooted:!!(e.rootUntil>this.time),silenced:!!(e.silenceUntil>this.time),...e.kind==='hero'?visibleState(this,e,ids):{},hasted:!!(e.hasteUntil>this.time),protected:['tower','core','inhibitor'].includes(e.kind)&&!this.attackableStructure(e)}));
  const events=this.events.filter(e=>e.teams.includes(team)&&e.time>this.time-1.5).map(e=>{const r={...e};delete r.teams;if(r.source&&!ids.has(r.source))delete r.source;if(r.target&&!ids.has(r.target))delete r.target;return r;});
  return{type:'state',version:VERSION,phase:this.phase,winner:this.winner,time:this.time,tick:this.tick,team,selfId,vision:this.vision(team),objective:{alive:this.entity('crab').hp>0&&this.time>=this.entity('crab').spawnAt,nextAt:this.time<this.entity('crab').spawnAt?this.entity('crab').spawnAt:this.entity('crab').respawnAt},objectives:['crab','epic-archive'].map(id=>{const e=this.entity(id);return{id,name:id==='crab'?'巨蟹':'巨像',alive:alive(e)&&this.time>=e.spawnAt,nextAt:this.time<e.spawnAt?e.spawnAt:e.respawnAt};}),entities,projectiles:(this.phase==='finished'?[]:this.projectiles).filter(p=>p.remaining>RANGE_EPSILON&&p.endAt>this.time&&this.visible(team,p)).map(p=>({id:p.id,source:p.source,x:p.x,z:p.z,dx:p.dx,dz:p.dz,kind:p.kind,team:p.team,width:p.width,speed:p.speed,bornAt:p.bornAt??this.time,endAt:p.endAt,remaining:p.remaining,...p.shot?{j:p.shot.j}:{} })),zones:zoneState(this,team,ids),events,score:this.heroes.map(h=>this.scoreState(h,team)),self:this.playerState(selfId)};
 }
}
