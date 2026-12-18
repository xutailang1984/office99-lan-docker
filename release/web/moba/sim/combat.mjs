// Each action, delayed beat and motion is plain data. Save a match between
// any two ticks and resume without replaying its release or losing its landing.
// The adapters own map queries, health, presentation, orders and progression.
import {HZ,KEYS,KITS,VOLLEYS,ticks,attackTiming,rankedCast} from './kits.mjs';
import {parameters,baseHit,period,growth,DISTANCE,CHARGE_DISTANCE,RAMP_RATE,WALK,WORLD_POINTS} from './progression.mjs';
export {HZ,ticks};
// Only the windup is audible on an interrupted action. Impacts are produced
// by the actual hits, so an early cancel cannot play a full confirmation.
export function windSound(id,slot,rec){
 if(slot===0)return {stapler:'staple',archer:'tension',mechanic:'socket',barista:'beans',broadcaster:'mic',guardian:'shoulder',custodian:'squeegee'}[id]||'swing';
 if(slot===4)return 'swing';
 return ({printer:['','page','reject','ratchet'],lecturer:['','stand','film','bulb'],
    stapler:['','unfold','binder','gear'],archer:['','tension','hop','tension'],courier:['','ticket','parcel','express'],
    mechanic:['','socket','valve','pressure'],barista:['','porcelain','latch','beans'],
    broadcaster:['','mic','station','channel'],guardian:['','rollers','cabinet','latch'],
    custodian:['','squeegee','paddle','split']})[id][slot];
}
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export const at=(x,z)=>({x,z}),pos=a=>at(a.x,a.z);
export const shift=(a,d,forward,side=0)=>at(a.x+d.x*forward-d.z*side,a.z+d.z*forward+d.x*side);
export const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const abs=Math.abs,eps=1e-6;
export const dot=(d,v)=>d.x*v.x+d.z*v.z;
export const angle=d=>Math.atan2(d.z,d.x);
export const unit=a=>at(Math.cos(a),Math.sin(a));
export const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const sub=(a,b)=>at(a.x-b.x,a.z-b.z);
export function norm(a,fallback=at(1,0)){
 const r=Math.hypot(a.x,a.z);return r>eps?at(a.x/r,a.z/r):pos(fallback);
}
export const towards=(a,b,fallback)=>norm(sub(b,a),fallback);
export const side=(o,d,u)=>(u.z-o.z)*d.x-(u.x-o.x)*d.z;
export const depth=(o,d,u)=>(u.x-o.x)*d.x+(u.z-o.z)*d.z;
export const strip=(o,d,target,n,w,start=0)=>depth(o,d,target)>=start-eps&&depth(o,d,target)<=n+eps&&abs(side(o,d,target))<=w*.5+eps;
export const square=(o,u,r)=>Math.max(abs(o.x-u.x),abs(o.z-u.z))<=r+eps;
const between=(a,b,f)=>at(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f);
export const airborne=r=>r?.kind==='drop'||r?.kind==='hurdle';
export function interruptMotion(u,clear){
 const r=u.motion;
 if(!r||r.forced)return;
 // A leap can be above a wall. Stop on the last legal part of the path
 // already traversed, never at a future landing point behind the obstacle.
 if(airborne(r)&&!clear(u)){
  const here=pos(u),n=Math.ceil(dist(here,r.a)*12);
  for(let i=1;i<=n;i++){
   const point=between(here,r.a,i/n);
   if(i===n||clear(point)){Object.assign(u,point);break}
  }
 }
 u.motion=null;
}
export function onSegment(a,b,x){
 const d=sub(b,a);
 return dist(between(a,b,clamp(dot(sub(x,a),d)/(dot(d,d)||1),0,1)),x);
}
const alive=u=>u&&u.hp>0,hero=u=>u.kind==='hero';
const compare=(a,b)=>a.id===b.id?0:a.id<b.id?-1:1;
const byDistance=p=>(x,y)=>dist(p,x)-dist(p,y)||compare(x,y);
const controlled=(u,t)=>['root','stun','silence','slow'].some(tag=>u[tag]>t)||u.motion?.forced;
const locked=(u,t)=>u.stun>t||u.silence>t||u.motion?.forced;
const span=(t,seconds,extras)=>({start:t,end:t+ticks(seconds),...extras});
const perks=u=>u.perks??(u.perks={});
const tier=(hp,max)=>hp<=max*.4?3:hp<=max*.7?2:1;
export const mobileCast=(id,slot)=>slot===3&&['guardian','courier','mechanic','stapler'].includes(id)||
 slot===1&&id==='courier'||id==='custodian'&&slot===2;
export const canPurge=(id,slot)=>slot>0&&slot<=3&&(id==='mechanic'||id==='custodian'&&slot===2||id==='broadcaster'&&slot!==2);
export const initialCombat=()=>({marks:{},gauge:0,meter:0,stockTime:0,lastStrike:-100,combo:0,beats:[],lockUntil:0,seed:3999,lastMove:0});
export const actionShape=(id,slot)=>{
 const def=KITS[id].skills[KEYS[slot-1]];
 return [def.shape,def.range,def.width];
};
// Buffs affecting somebody else's damage live on the unit, in ticks. This
// also covers hits delivered by creatures and towers without a controller.
export function resistance(u,type,base,t){
 const f=u.perks;
 if(!f)return base;
 if(f.fortified>t)base+=f.fortifyArmor;
 if(type==='ap'||type==='magic'){
  if(f.ink>t)base-=f.inkN*f.inkAmount;
 }else if(f.plate>t)base*=1-f.plateRate*f.plateN;
 return Math.max(0,base);
}
// The target keeps its own last-hit deadline. A late hit can refresh
// remaining stacks after a reconnect without a timer per target.
export const HEAT_STEP=ticks(.25);
export function heatLayers(f,t){
 if(!f?.heatN)return 0;
 return t<f.heat?f.heatN:Math.max(0,f.heatN-1-Math.floor((t-f.heat)/HEAT_STEP));
}
export function reduceHit(u,v,t){
 const f=u.perks;
 if(f?.dream>t)v*=.85;
 if((u.heroId||u.art)==='courier')v*=[1,.95,.90,.80][tier(u.hp,u.maxHp||u.max)];
 return v;
}
export const immune=(u,t)=>u.cleanUntil>t||u.perks?.lamp>t&&u.perks.lampHp>0;
export const barrier=(u,t)=>(u.perks?.lamp>t?u.perks.lampHp:0)+(u.perks?.reserve||0);
export function absorb(u,value,t){
 const f=u.perks;
 if(f?.lamp>t&&f.lampHp>0){const n=Math.min(value,f.lampHp);f.lampHp-=n;value-=n}
 if(f?.reserve>0){const n=Math.min(value,f.reserve);f.reserve-=n;value-=n}
 return value;
}
// A heal cannot cross a battery notch until the entire next notch is full.
// The banked HP is a damageable shield, including between two small heals.
export function bankHeal(u,amount){
 const max=u.maxHp||u.max;
 if((u.heroId||u.art)!=='courier'||!u.hp)return Math.min(amount,max-u.hp);
 // A level-up can change a notch while part of a heal is still banked.
 if(u.hp>max*.7){
  if(u.perks?.reserve){amount+=u.perks.reserve;u.perks.reserve=0}
  return Math.min(amount,max-u.hp);
 }
 const f=perks(u),cap=max*(u.hp<=max*.4?.4:.7);
 let hp=Math.min(cap,u.hp+amount);
 f.reserve=Math.min(max-hp,(f.reserve||0)+Math.max(0,amount-(hp-u.hp)));
 while(hp<=max*.7){
  const next=hp<=max*.4?max*.7:max;
  if(hp+f.reserve+eps<next)break;
  f.reserve=Math.max(0,f.reserve-(next-hp));hp=next;
 }
 return hp-u.hp;
}
export function pace(u,t){
 const f=u.perks;
 return (f?.echo>t?1+.03*f.echoN:1)*(f?.chase>t?1.10:1);
}
export class Combat{
 constructor(){this.combat=initialCombat()}
 get level(){return this.p.level||4}
 value(key,rank=this.rank||this.learned(KEYS.indexOf(key)+1)){
  return parameters(this.id,key,rank);
 }
 bonus(s){return Math.max(0,s.attack-s.baseAttack)}
 get self(){
  const s=this.p.stats;
  // Passive attack bonuses also feed skill scaling, not just basic hits.
  if(this.id==='mechanic')return {...s,attack:s.attack+(14+this.level)*this.gauge};
  if(this.id==='stapler'){
   const k=this.marks.belt?2:1;
   const gain=this.learned(1)?this.value('q',this.learned(1)).attack*(this.marks.haste?2:1):0;
   return {...s,attack:s.attack+this.gauge*growth(this.level,6,12)*k+gain,
    crit:s.crit+this.gauge*growth(this.level,.0075,.015)*k};
  }
  return s;
 }
 get marks(){return this.combat.marks}
 set marks(v){this.combat.marks=v}
 get gauge(){return this.combat.gauge}
 set gauge(v){this.combat.gauge=v}
 get meter(){return this.combat.meter}
 set meter(v){this.combat.meter=v}
 get stockTime(){return this.combat.stockTime}
 set stockTime(v){this.combat.stockTime=v}
 get lastStrike(){return this.combat.lastStrike}
 set lastStrike(v){this.combat.lastStrike=v}
 get jungle(){return this.id==='courier'||this.id==='mechanic'}
 get distantTargets(){return this.foes.filter(u=>alive(u)&&hero(u))}
 get tier(){return tier(this.p.hp,this.p.max)}
 get charged(){return this.id==='custodian'&&this.meter>=1-eps}
 get extraHP(){return Math.max(0,this.p.max-this.p.stats.baseHp)}
 learned(slot){return this.p.skillRanks?.[KEYS[slot-1]]??1}
 refund(slot,ratio=1){this.ready[slot]-=Math.round(Math.max(0,this.ready[slot]-this.t)*ratio)}
 rand(){
  this.combat.seed=(Math.imul(this.combat.seed,1664525)+1013904223)>>>0;
  return this.combat.seed/4294967296;
 }
 getCast(slot){
  if(slot>0)return rankedCast(this.id,KEYS[slot-1],this.learned(slot));
  const {id,marks:m}=this;
  const base=this.self;
  const extra=(id==='archer'?this.gauge*growth(this.level,.02,.04):0)+(m.overdrive?.rate||0);
  const def=attackTiming(id,period(base.attackSpeed+extra));
  if(m.belt)return {...def,wind:10/HZ,recovery:19/HZ,cd:Math.max(def.cd,.76),speed:23};
  if(m.knock||this.charged){
   const wind=Math.min(({guardian:7,mechanic:8,barista:8,courier:5,custodian:6}[id]||6)/HZ,def.cd*.65);
   return {...def,wind,windup:wind,recovery:19/HZ};
  }
  return def;
 }
 attackRange(){
  const {id,marks:m}=this;
  const reach=this.self.range+(id==='mechanic'?(m.knock?6:this.gauge)*35/DISTANCE:0);
  return m.belt?15:m.knock?reach+({guardian:2.9,barista:1.65,courier:350/DISTANCE-reach}[id]||0):this.charged?reach+1.6:reach;
 }
 speedBonus(dir){
  const {t,marks:m,p}=this;
  let k=1;
  if(m.haste)k+=m.haste.rate*(m.haste.fade?(m.haste.end-t)/(m.haste.end-m.haste.start):1);
  if(m.dream)k+=.15;
  if(m.heat)k+=.02*m.heat.n;
  if(this.id==='custodian'){
   k+=Math.floor(10*this.meter)*.02;
   if(this.charged&&dir&&this.live.some(u=>hero(u)&&dist(u,p)<12&&dot(dir,towards(p,u))>.65&&this.visible(p,u)))k+=.20;
  }
  return k;
 }
 shape(slot){
  if(slot===4)return this.jungle?['camp',10]:['blink',8];
  if(slot===0)return ['aa',this.attackRange()];
  if(this.id==='custodian'&&!this.charged)return ['self',0,[0,7.4,2,2][slot]];
  const shape=actionShape(this.id,slot);
  if(this.id==='courier'&&slot===1)shape[1]=this.value('q',this.learned(1)).dash/DISTANCE;
  return shape;
 }
 reCast(slot){
  if(slot===1&&this.marks.reserve)return '再闪送';
  if(slot===3&&this.marks.belt)return '撤台';
  if(slot===3&&this.marks.show&&this.t>=this.marks.show.start+ticks(.5))return '停机';
  return '';
 }
 stopMode(){
  if(this.marks.show){
   this.marks.show=null;perks(this.p).lamp=0;perks(this.p).lampHp=0;this.sound('film',this.p,.45,.81);
  }
  if(this.marks.belt){
   this.marks.belt=null;perks(this.p).fortified=0;this.lastStrike=this.t;
   this.sound('unfold',this.p,.67);this.fx('foldout',.46,{a:pos(this.p),d:this.p.d});
  }
 }
 steer(dir){
  if(!this.marks.show)return false;
  if(dir&&Math.hypot(dir.x,dir.z)>.01)this.marks.show.goal=norm(dir);
  return true;
 }
 intent(slot,aim,target=null,reason=''){
  const {p,id}=this,a=pos(p),rec=this.reCast(slot);
  let [type,n,w=1.35]=this.shape(slot);
  const dest=Number.isFinite(aim?.x)?aim:target;
  let d=dest?towards(a,dest,p.d):pos(p.d),b=shift(a,d,n);
  if(target&&['aa','pick','camp'].includes(type)){b=pos(target);d=towards(p,b,p.d)}
  if(type==='self'){b=pos(p);d=pos(p.d);target=null}
  if(type==='place'||type==='leap'||type==='blink'){
   if(dest)b=shift(a,d,Math.min(n,dist(a,dest)));
   const landing=this.limit(a,b,type==='place'?.02:p.radius||.56,true);
   if(!landing||dist(a,b)>n+eps)reason='落点被墙挡住或超距';
   else b=landing;
  }
  if(type==='dash'||type==='sweep'){
   b=this.limit(a,b,p.radius||.56);
   if(dist(a,b)<.08&&id!=='stapler')reason='当前方向没有落点';
  }
  if(type==='pick'&&target&&(this.structure(target)||id==='guardian'&&!hero(target)))reason='目标不可选';
  return {id,slot,type,a,b,n,w,d,target,reason,rec,origin:pos(p),charged:this.charged};
 }
 prepare(v,def){
  const {t,p,id,marks:m,combat:c}=this,{slot,rec}=v;
  if(canPurge(id,slot)){
   const stacks=this.cleanse(p);
   if(stacks&&id==='mechanic')this.rage(stacks);
   if(id==='broadcaster'&&slot===1)this.dream();
   if(id==='broadcaster'&&slot===3)p.cleanUntil=Math.max(p.cleanUntil||0,t+ticks(def.wind)+1);
  }
  if(id==='stapler'&&slot===1&&m.belt)this.stopMode();
  if(rec==='再闪送')m.reserve=null;
  // Latch the gesture at input. The last shell, charged shove and powered
  // strike spend their buffs before follow-through is over.
  v.accent=c.accent=slot===0?!!(m.knock||m.belt||this.charged||id==='archer'&&this.gauge===3):
    id==='custodian'&&!!v.charged;
  if(slot===0)c.combo=t-this.lastStrike>ticks(2)?1:c.combo%3+1;
  v.rank=slot>=1&&slot<=3?this.learned(slot)||1:1;
  v.name=rec||def.name;v.start=t;v.until=t+ticks(def.wind);
  v.recovery=ticks(def.recovery||.32);v.lock=ticks(def.lock||0);v.combo=c.combo;
  v.moves=mobileCast(id,slot)&&v.type!=='self'||v.type==='blink';
 }
 finish(v){
  const {slot,target:u,type,n,name}=v;
  this.combat.lockUntil=this.t+v.lock;
  if(type==='pick'&&(!alive(u)||!this.visible(this.p,u)||dist(this.p,u)>n+eps)){
   this.info('目标离开，'+name+'落空');return;
  }
  this.withRank(v.rank||this.rank||1,()=>this[this.id](v));
 }
 beat(type,delay,data){
  data={rank:this.rank||1,...data};
  if(delay<=0)return this.resolveBeat({type,...data});
  this.combat.beats.push({...data,type,due:this.t+delay});
 }
 pulse(){
  const {combat:c,t}=this;if(!c.beats.length)return;
  const due=c.beats.filter(b=>b.due<=t);
  if(!due.length)return;
  c.beats=c.beats.filter(b=>b.due>t);
  for(const v of due)if(alive(this.p))this.withRank(v.rank,()=>this.resolveBeat(v));
 }
 structure(u){return ['tower','core','inhibitor','ward','scout'].includes(u.kind)}
 canHit(u){return !this.structure(u)||this.id==='barista'&&u.kind==='tower'}
 around(a,r,list=this.live){return list.filter(u=>alive(u)&&this.canHit(u)&&dist(a,u)<=r+eps)}
 shield(u,amount,seconds){
  if(!alive(u)||!hero(u))return;
  if(u.shieldEnd>this.t&&u.shield>amount)return;
  u.shield=amount;u.shieldEnd=this.t+ticks(seconds);this.assistAlly(u);
  this.fx('shield',.57,{a:pos(u),d:u.d});
 }
 assistAlly(_u){}
 cleanse(u){
  const {t}=this;if(!controlled(u,t))return 0;
  const n=u.stun>t||u.root>t||u.motion?.forced?2:1;
  u.slow=u.root=u.stun=u.silence=u.liftUntil=u.forcedUntil=0;
  if(u.motion?.forced)u.motion=null;
  this.fx('unlock',.72,{a:pos(u)});this.sound('unlock',u,.84);this.win('解控');return n;
 }
 rise(u,seconds){
  const n=this.lock(u,'stun',seconds);
  if(n>0){u.liftUntil=this.t+n;u.liftTicks=n;this.fx('updraft',.5,{a:pos(u)})}
  return n;
 }
 tag(u,key,seconds,cap){
  const f=perks(u),n=key+'N';
  f[n]=Math.min(cap,(f[key]>this.t?f[n]:0)+1);
  f[key]=this.t+ticks(seconds);return f[n];
 }
 skill(u,raw,type,why){
  if(!alive(u)||!this.canHit(u))return 0;
  const {p,t,id,self:s,marks:m}=this,f=perks(u);
  const heat=id==='lecturer'?heatLayers(f,t):0;
  if(heat)raw+=heat*(growth(this.level,10,20)+.02*s.power);
  const amount=this.harm(u,raw,type,why);
  if(!alive(u))return amount;
  if(id==='printer'){this.tag(u,'ink',3,3);f.inkAmount=growth(this.level,36,72)}
  if(id==='lecturer'){
   const n=f.heatN=Math.min(10,heat+1);f.heat=t+ticks(3);
   m.heat=span(t,3,{n:Math.min(10,(m.heat?.n||0)+1)});this.gauge=m.heat.n;this.stockTime=f.heat;
   if(n===10)this.win('满热');
  }
  if(id==='mechanic'&&m.redline)this.harm(u,Math.min(u.max*this.value('r',m.redline.rank).maxHealth,hero(u)?Infinity:115*WORLD_POINTS),'true','逆压');
  if(id==='courier'&&f.volt>t&&f.voltBy===p.id){
   const r=this.value('r',f.voltRank);this.harm(u,r.volt+r.shock*this.bonus(s),'ap','感电');
  }
  if(id==='guardian'&&f.file>t&&f.fileBy===p.id)this.harm(u,Math.min(85*WORLD_POINTS,u.max*this.value('q').maxHealth),'ap','催办');
  return amount;
 }

 // Multi-shot attacks share one input, windup, charge and passive trigger.
 attack(actor,u){
  const {p,id,t,marks:m,self:s}=this,own=actor===p;
  const a=pos(actor),b=pos(u),d=towards(a,b,actor.d),art=own?id:actor.art||'stapler';
  const shot={a,d,art,hit:own?s.attack:actor.stats.attack,primary:true,combo:own?this.combat.combo:actor.gesture?.combo||1};
  let speed=KITS[art]?.attack.speed??30;
  if(own){
   this.lastStrike=t;
   if(id==='stapler'){
    shot.crit=this.rand()<s.crit;
    if(shot.crit)shot.hit*=s.critScale;
    this.gauge=Math.min(5,this.gauge+1);
    if(m.belt){
     this.fx('breech',.44,{a,d});this.sound('pressure',p,.67,1.19);
     speed=23;shot.belt=true;shot.hit+=this.value('r',m.belt.rank).hit;
     if(--m.belt.ammo<=0)this.stopMode();
    }
   }
   if(id==='archer'){
    const triple=this.gauge===3;
    const victims=[u];
    if(m.fan)victims.push(...this.live.filter(v=>v!==u&&!this.structure(v)&&dist(p,v)<=s.range&&
      dot(d,towards(p,v))>.45&&this.visible(p,v)).sort(byDistance(u)).slice(0,2));
    if(triple)this.win('三连');
    if(victims.length>1)this.win('分射');
    const qRank=this.value('q',m.fan?.rank);
    const hit=(m.fan?baseHit(qRank,s):s.attack)*(triple?.4:1);
    for(const v of victims){
     for(let j=0;j<(triple?VOLLEYS.nock.length:1);j++){
      const q={...shot,d:towards(a,v),hit:v===u?hit:hit*qRank.side,primary:v===u&&j===0,j,fan:!!m.fan};
      if(j)this.beat('nock',VOLLEYS.nock[j],{target:v.id,born:v.born,shot:q,speed});
      else this.launchAttack(actor,v,q,speed);
     }
    }
    return;
   }
   if(m.knock||this.charged){
    shot.heavy=true;shot.rank=m.knock?.rank||1;
    if(id==='guardian'&&!this.structure(u))shot.hit=baseHit(this.value('q',shot.rank),s);
    if(id==='custodian'){this.meter=0;shot.push=true}
    if(id==='guardian')m.haste=null;
    m.knock=null;
    if(['guardian','barista','mechanic','custodian'].includes(id)&&!(p.root>t)){
     const r=Math.max(0,dist(a,b)-1.35);
     if(r>.25||id==='barista'||id==='guardian'){
      this.slide(p,d,r,.17,'pounce',{target:u.id,born:u.born,shot});
      return;
     }
    }
   }
  }
  if(speed)this.launchAttack(actor,u,shot,speed);
  else this.melee(actor,u,shot);
 }
 melee(actor,u,shot){
  if(!alive(u))return;
  this.fx('melee',.45,{a:pos(actor),b:pos(u),d:shot.d,style:shot.art,j:shot.combo,heavy:shot.heavy});
  this.land(actor,u,shot);
 }
 launchAttack(actor,u,shot,speed){
  const {a,art,d}=shot,b=pos(u),n=Math.max(1,ticks(Math.max(.25,dist(a,b)-.65)/speed));
  this.fx(shot.belt?'shell':'strike',n/HZ,{a,b,d,style:art,j:shot.j,boost:shot.fan,target:u});
  this.beat('shot',n,{actor:actor.id,target:u.id,born:u.born,reach:dist(a,b)+3,a,shot});
 }
 land(actor,u,shot){
  const {p,id,marks:m,t,self:s}=this,{d,hit,heavy,belt}=shot;
  const b=pos(u),own=actor===p,reason=own?'普攻':'同事普攻',tower=this.structure(u);
  const q=this.value('q',shot.rank||1),shell=belt?this.value('r'):null;
  const actual=this.harm(u,belt&&tower?hit*shell.tower:hit,'ad',reason,actor);
  this.fx('contact',.41,{a:b,d,style:shot.art,j:shot.combo,heavy:!!(belt||heavy||shot.crit)});
  if(!own||!alive(actor))return;
  if(belt){
   this.fx('burstBox',.7,{a:b,d});this.sound('crush',u,.78,1.13);this.win('重炮');
   for(const v of this.around(b,3.2))if(v!==u)this.harm(v,hit*(dist(v,b)<1.55?1:shell.edge),'ad','重型装订台');
  }else if(id==='archer'){
   if(shot.primary)this.gauge=Math.min(3,this.gauge+1);
   if(this.gauge)this.stockTime=t+ticks(3);
  }else if(id==='mechanic'){
   if(m.overdrive&&!tower){
    const e=this.value('e',m.overdrive.rank);this.heal(p,(actual*e.drain+e.heal)*m.overdrive.rate/e.rate);
   }
   if(!tower&&m.redline&&alive(u))this.harm(u,Math.min(u.max*this.value('r',m.redline.rank).maxHealth,hero(u)?Infinity:115*WORLD_POINTS),'true','逆压');
   if(heavy){
    this.fx('wrench',.53,{a:pos(p),d});this.sound('socket',p,.83);
    for(const v of this.around(p,3.55))this.skill(v,baseHit(q,s),'ad','扳手超频');
   }
  }else if(id==='courier'&&heavy&&!tower){
   this.skill(u,q.extra+q.follow*this.bonus(s),'ad','闪送追击');this.lock(u,'slow',2,q.slow);this.fx('cut',.5,{a:b,d});
  }else if(id==='guardian'&&!tower){
   if(heavy&&alive(u)){
    if(this.lock(u,'silence',1.25))this.win('沉默');
    Object.assign(perks(u),{file:t+ticks(5),fileBy:p.id});
    this.fx('gag',.86,{a:b,d});this.sound('latch',u,.89);
   }else if(u.perks?.file>t&&u.perks.fileBy===p.id)this.harm(u,Math.min(85*WORLD_POINTS,u.max*this.value('q').maxHealth),'ap','催办');
  }else if(id==='barista'&&heavy){
   this.fx('cupSlam',.75,{a:b,d});this.sound('porcelain',u,.96,.84);
   for(const v of this.around(b,2.85)){
    this.crash(v,(v===u?0:s.attack)+this.crushPower(v,'q'),'压力壶冲锋',true);
    if(v.kind!=='tower'&&this.rise(v,1))this.win('跃砸');
   }
  }else if(id==='custodian'&&shot.push&&!tower){
   this.skill(u,growth(this.level,400,800)+1.25*this.bonus(s),'ad','飞轮蓄势');this.slide(u,d,2.7,.25,'plow');this.fx('buffet',.61,{a:b,d});
  }
 }
 slide(u,d,n,seconds,kind,extra={},end=null){
  if(!alive(u)||u!==this.p&&this.structure(u))return;
  const forced=u!==this.p,total=ticks(seconds);
  const steps=forced?this.lock(u,'forced',seconds):total;
  if(!steps)return;
  // A knockback can end a leap. Resolve that stop before choosing its origin.
  const a=pos(u),b=this.limit(u,end||shift(u,d,n),u.radius||.56,kind==='drop'||kind==='hurdle');
  if(!b)return;
  if(steps<total)Object.assign(b,between(a,b,steps/total));
  if(!forced)this.fx('step',Math.max(.36,seconds+.24),{a,b,d,style:kind});
  u.motion={a,b,d,start:this.t,steps,forced,kind,seen:[],effect:true,owner:this.p.id,rank:this.rank||1,...extra};
  if(forced)u.lastPush={a,t:this.t};
 }
 advanceSlide(u,prev,r,done){
  return this.withRank(r.rank,()=>this.slideTick(u,prev,r,done));
 }
 slideTick(u,prev,r,done){
  const {p,t,marks:m,self:s}=this,{kind,d,seen}=r;
  if(!alive(p)){u.motion=null;return}
  if(kind==='rush'||kind==='plunge'){
   for(const v of this.live){
    if(seen.includes(v.id)||!this.canHit(v)||onSegment(prev,u,v)>(kind==='rush'?1.05:1.85))continue;
    seen.push(v.id);
    if(kind==='rush')this.skill(v,baseHit(this.value('q'),s),'ad','闪送');
    else{
     this.skill(v,this.value('q').push+this.value('q').ram*this.bonus(s),'ad','滚刷冲刺');
     this.slide(v,d,3.2,.24,'plow');this.win('冲锋');
    }
   }
  }
  if(!done||u.motion!==r)return;
  u.motion=null;
  if(r.forced)return;
  const a=pos(u),target=r.target!=null?this.entity(r.target):null;
  switch(kind){
   case 'pounce':
    if(alive(target)&&target.born===r.born&&dist(u,target)<=3.4&&this.visible(u,target))this.melee(u,target,r.shot);
    break;
   case 'deploy':
    m.belt=span(t,15,{ammo:this.value('r').ammo,rank:r.rank});this.lastStrike=t;
    Object.assign(perks(p),{fortified:m.belt.end,fortifyArmor:this.value('r').armor});this.refund(1);
    this.fx('deploy',.88,{a,d});this.sound('latch',p,.85,.87);this.win('架台');break;
   case 'drop':{
    let found=false;
    this.fx('voltaic',.86,{a,d});this.sound('express',p,.93,.88);
    for(const v of this.around(a,3.3)){
     this.skill(v,baseHit(this.value('r'),s),'ad','空投加急');
     if(hero(v))found=true;
     if(dist(a,v)<=1.7&&this.rise(v,1))this.win('震飞');
     Object.assign(perks(v),{volt:t+ticks(5),voltBy:p.id,voltRank:r.rank});
    }
    if(!found)this.refund(3,.5);break;
   }
   case 'hammer':
    this.fx('piston',.71,{a,d});this.sound('crush',p,.91,.82);
    for(const v of this.around(a,2.55)){
     this.skill(v,baseHit(this.value('r'),s),'true','液压破拆');
     if(hero(v))this.rage(1);
     this.lock(v,'slow',3,this.value('r').slow);
    }
    m.redline=span(t,5,{rank:r.rank});this.win('破拆');break;
   case 'verdict':{
    const center=target&&alive(target)&&dist(a,target)<3.2?pos(target):a;
    if(alive(target)&&dist(a,target)<3.2)this.skill(target,target.max*this.value('r').maxHealth,'ap','档案裁决');
    for(const v of this.around(center,3.1))this.rise(v,.5);
    this.fx('verdict',.93,{a:center,d});this.sound('crush',p,.87);
    m.seal=span(t,5,{a:center,rank:r.rank});
    break;
   }
   case 'plunge':
    this.fx('broom',.78,{a,d});this.sound('squeegee',p,.82);
    for(const v of this.live)if(strip(a,d,v,4,4.8,-1.6))this.skill(v,this.value('q').slam+this.value('q').drop*this.bonus(s),'ad','滚刷重拍');
    break;
   case 'hurdle':
    this.fx('landing',.77,{a,d});this.sound('wake',p,.84);
    for(const v of this.around(a,3.3)){
     this.skill(v,baseHit(this.value('e'),s),'ad','越障起跳');
     this.slide(v,towards(a,v,d),2.35,.25,'plow');
    }
    break;
  }
 }
 // Swept tests use the part travelled this tick. Free-aimed shots can be
 // dodged or intercepted while homing seals track one life, not a respawn.
 missile(key,a,b,speed,radius,data={}){
  const length=dist(a,b),steps=Math.max(1,ticks(length/speed)),d=towards(a,b,this.p.d);
  const v={key,a,b,d,radius,steps,i:0,seen:[],...data};
  // A launch identifier is only needed for shots that stop on contact.
  // Piercing waves continue to their end, even after hitting several units.
  if(['skiff','film','lens','clipMine'].includes(key))v.flight=this.flightId(key,data.j);
  this.drawFlight(v);
  this.beat('flight',1,v);
 }
 drawFlight(v){
  const {key,a,b,d,i,steps,flight,j}=v;
  // Send short consecutive segments so a global shot can enter vision
  // halfway across the map without leaking the position of its owner.
  const end=key==='skiff'?Math.min(i+4,steps):steps;
  this.fx(key,(end-i)/HZ,{a:between(a,b,i/steps),b:between(a,b,end/steps),d,n:dist(a,b),j,flight});
 }
 fly(v){
  const {key,a,b,d,i,steps,radius,seen,j}=v;
  const {p,t,marks:m,self:s}=this,global=key==='skiff';
  const from=between(a,b,i/steps),to=between(a,b,(i+1)/steps);
  if(global&&(Math.abs(from.x)>150||Math.abs(from.z)>150))return;
  const hits=(global?this.distantTargets:this.live).filter(u=>alive(u)&&this.canHit(u)&&!seen.includes(u.id)&&
    onSegment(from,to,u)<=radius&&(!(global||key==='clipMine')||hero(u)||key==='clipMine'&&u.kind==='prop'&&u.art==='cart')).sort(byDistance(from));
  for(const u of hits){
   const x=pos(u);
   if(v.flight!=null&&(key!=='lens'||hero(u)||u.kind==='prop'))this.intercept(v.flight,x);
   switch(key){
    case 'clipMine':
     this.detonate(x);this.slide(u,d,1.65,1/3,'blast');return;
    case 'skiff':
     this.fx('unfurl',.87,{a:x,d});this.sound('snap',u,.94,.84);
     for(const q of this.around(x,3.4,this.nearRemote(x))){
      const r=this.value('r');this.skill(q,baseHit(r,s),'ad','信天梭');this.lock(q,'slow',1,r.slow);
     }
     if(this.lock(u,'stun',Math.min(3,1+dist(a,x)/60)))this.win('远晕');
     return;
    case 'film':
     this.lock(u,'stun',1);this.vortex(x,d);return;
    case 'lens':{
     const repeated=m.focus?.start===v.start&&m.focus.seen.includes(u.id);
     if(m.focus?.start===v.start)m.focus.seen.push(u.id);
     if(!repeated)this.sound('frame',u,.52);
     const q=this.value('q');this.skill(u,baseHit(q,s)*(repeated?q.repeat:1),'ap','五色聚焦');
     this.fx('shard',.52,{a:x,d,j});
     if(hero(u)||u.kind==='prop')return;
     break;
    }
    case 'inkWave':
     this.skill(u,baseHit(this.value('q'),s),'ap','整页推印');
     this.fx('inkHit',.49,{a:x,d});this.sound('imprint',u,.55);break;
    case 'petal':
     if(m.song?.start===v.start&&m.song.seen.includes(u.id))break;
     if(m.song?.start===v.start)m.song.seen.push(u.id);
     this.skill(u,baseHit(this.value('q'),s),'ap','降噪飞片');this.lock(u,'slow',2,this.value('q').slow);break;
    case 'flotilla':
     this.skill(u,baseHit(this.value('r'),s),'ad','清场车队');
     this.slide(u,d,3.5,.29,'plow');this.win('冲锋');break;
   }
   seen.push(u.id);
  }
  if(i+1<steps){
   v.i++;
   if(global&&v.i%4===0)this.drawFlight(v);
   this.beat('flight',1,v);return;
  }
  if(key==='clipMine'){
   m.traps??=[];
   if(m.traps.length>=2)m.traps.shift();
   m.traps.push(span(t,45,{a:pos(b),d,rank:this.rank||1}));this.sound('latch',b,.49);
  }
  if(key==='film')this.vortex(pos(b),d);
 }
 nearRemote(a){return this.foes.filter(u=>alive(u)&&dist(u,a)<=5)}
 launchHoming(key,u,j=0,start=this.t){
  const a=pos(this.p),b=pos(u),d=towards(a,b),n=Math.max(4,ticks(dist(a,b)/(key==='writ'?19:23)));
  this.fx(key,n/HZ,{a,b,d,target:u,j});
  this.beat('seek',n,{key,a,b,target:u.id,born:u.born,j,start});
 }
 resolveBeat(v){
  const {p,t,self:s,marks:m}=this,{type,a,b,d,j=0}=v;
  const u=v.target!=null?this.entity(v.target):null;
  switch(type){
   case 'shot':{
    const source=this.entity(v.actor);
    if(alive(u)&&source&&u.born===v.born&&this.free(a,u,.03)&&dist(a,u)<=v.reach)this.land(source,u,v.shot);
    break;
   }
   case 'nock':
    if(alive(u)&&u.born===v.born)this.launchAttack(p,u,v.shot,v.speed);
    break;
   case 'flight':this.fly(v);break;
   case 'seek':
    if(!alive(u)||u.born!==v.born)break;
    if(dist(b,u)>.95&&t-v.start<ticks(1.65)){
     const next=pos(u),dir=towards(b,next),n=Math.max(1,ticks(dist(b,next)/28));
     this.fx(v.key,n/HZ,{a:b,b:next,d:dir,target:u,j});
     this.beat('seek',n,{key:v.key,a:b,b:next,j,target:u.id,born:u.born,start:v.start});break;
    }
    if(v.key==='writ'){
     this.skill(u,baseHit(this.value('e'),s),'ap','挂号急件');this.lock(u,'stun',1.5);
     this.fx('wax',.88,{a:pos(u),d:towards(a,u)});this.sound('seal',u,.89);this.win('挂号');
    }else{
     const old=m.edition?.start===v.start?m.edition:null;
     const repeat=old?.seen.includes(u.id);
     const r=this.value('r');this.skill(u,baseHit(r,s)*(repeat?r.repeat:1),'ap','五枚终审');
     if(old){old.seen.push(u.id);if(old.seen.length===5)this.win('五印')}
     this.fx('imprint',.54,{a:pos(u),j});this.sound('imprint',u,.65,.88+.06*j);
    }
    break;
   case 'seal':{
    // Sandbox props can be tested alone without stealing a burst aimed
    // at heroes, minions or monsters on the same patch of ground.
    let targets=this.around(p,8.5).filter(e=>this.visible(p,e)).sort(compare);
    if(targets.some(e=>e.kind!=='prop'))targets=targets.filter(e=>e.kind!=='prop');
    if(!targets.length)break;
    this.launchHoming('seal',targets[Math.floor(this.rand()*targets.length)],j,v.start);break;
   }
   case 'rain':
    this.fx('rain',.7,{a:b});this.sound('snap',b,.88);
    for(const q of this.around(b,3.2)){
     const e=this.value('e'),k=dist(b,q)<=1.65?1:e.edge;
     this.skill(q,baseHit(e,s)*k,'ap','天窗落雨');this.lock(q,'slow',2,e.slow*k);this.reveal(q,2);
    }
    break;
   case 'thrust':
    if(locked(p,t))break;
    this.fx('thrust',.31,{a:pos(p),d,n:v.n,j});this.sound('cut',p,.49,1+j*.047);
    for(const q of this.live)if(this.canHit(q)&&strip(p,d,q,v.n,2.5,-.3)&&this.free(p,q,.05)){
     const e=this.value('e'),factor=1-e.decay*j;
     this.skill(q,baseHit(e,s)*factor,'ad','五联签收');
     this.heal(p,(e.heal+e.health*this.extraHP)*factor);
     if(j===4)this.win('五刺');
    }
    break;
  }
 }

 reveal(u,seconds){u.spotted=Math.max(u.spotted||0,this.t+ticks(seconds))}
 detonate(a){
  this.fx('minePop',.67,{a});this.sound('snap',a,.93,.88);
  let hit=false;const e=this.value('e');
  for(const u of this.around(a,2.2,this.nearRemote(a))){
   this.skill(u,baseHit(e,this.self),'ad','弹簧夹雷');
   const stacks=this.tag(u,'plate',1.5,2);u.perks.plateRate=e.shred;
   this.lock(u,'slow',1.5,stacks*e.slow);this.reveal(u,3);hit=true;
  }
  if(hit){this.shield(this.p,e.shield+e.health*this.extraHP,3);this.win('夹雷')}
 }
 stapler({slot,a,b,d}){
  const {marks:m,t,p}=this;
  if(slot===1){
   m.haste=span(t,3.5,{rate:this.value('q').speed,fade:true});
   this.fx('unwind',.73,{a,d});this.sound('unfold',p,.65);
  }else if(slot===2){this.sound('tray',a,.51,1.09);this.missile('clipMine',a,b,20,.83)}
  else this.slide(p,d,2.3,.23,'deploy',{},b);
 }
 archer({slot,a,b,d}){
  const {marks:m,t}=this;
  if(slot===1){
   m.fan=span(t,4,{rank:this.rank});this.fx('splitBow',.72,{a,d});this.sound('snap',a,.6,1.14);
  }else if(slot===2){
   this.fx('skylight',.56,{a:b});
   for(const q of this.around(b,3.2))this.reveal(q,2);
   this.beat('rain',16,{b});
  }else{
   m.haste=span(t,5,{rate:this.value('r').speed});
   this.missile('skiff',a,shift(a,d,416),37,.95);
   this.fx('sail',.76,{a,d});this.sound('express',a,.88);
  }
 }
 courier({slot,a,d,b,n}){
  const {marks:m,p,t}=this;
  if(slot===1){
   this.sound('rush',p,.71);this.slide(p,d,n,.23,'rush',{},b);
   m.knock=span(t,4,{rank:this.rank});this.fx('rush',.49,{a,b,d});
  }else if(slot===2){
   this.combat.lockUntil=t+VOLLEYS.thrust.at(-1);
   VOLLEYS.thrust.forEach((offset,j)=>this.beat('thrust',offset,{d,n,j}));
  }else this.slide(p,d,n,.36,'drop',{},b);
 }
 rage(n){
  this.gauge=Math.min(6,this.gauge+n);this.stockTime=this.t+ticks(6);
  this.fx('steam',.64,{a:pos(this.p),d:this.p.d,j:n});this.win('逆压');
 }
 mechanic({slot,a,d,target}){
  const {marks:m,p,t,self:s}=this;
  if(slot===1){
   m.haste=span(t,3,{rate:this.value('q').speed,fade:true});m.knock=span(t,4,{rank:this.rank});this.fx('ratchet',.76,{a,d});this.sound('vent',p,.58,.91);
  }else if(slot===2){
   const foes=this.around(a,3.7),e=this.value('e');
   for(const u of foes){this.skill(u,baseHit(e,s),'ad','踏板到底');this.lock(u,'slow',2,e.slow)}
   this.fx('stomp',.85,{a,d});this.sound('pressure',p,.87);
   m.overdrive=span(t,3,{rate:foes.length?e.rate:e.rate/2,rank:this.rank});if(foes.length)this.win('过载');
  }else this.slide(p,d,Math.max(.1,dist(a,target)-.74),.29,'hammer');
 }
 printer({slot,a,d,b,target}){
  const {t,marks:m}=this;
  if(slot===1){this.sound('stamp',a,.69);this.missile('inkWave',a,b,19,1.8)}
  else if(slot===2){this.sound('tear',a,.48,1.13);this.launchHoming('writ',target)}
  else{
   this.sound('stamp',a,.51,.84);m.edition=span(t,3,{seen:[]});this.fx('stack',.88,{a,d});
   VOLLEYS.seal.forEach((offset,j)=>this.beat('seal',offset,{j,start:t}));
  }
 }
 vortex(a,d){
  this.marks.vortex=span(this.t,3,{a,d,rank:this.rank||1});
  this.fx('develop',.56,{a,d});this.sound('film',a,.79);
 }
 lecturer({slot,a,b,d}){
  const {marks:m,t,p,self:s}=this;
  if(slot===1){
   // One launch for the whole fan. Contact clicks belong to the first
   // collision, never to a miss or a canceled windup.
   this.sound('bulb',p,.73,1.08);
   m.focus=span(t,1.4,{seen:[]});
   for(let j=0;j<5;j++){
    const start=shift(a,d,.28*Math.abs(2-j),(j-2)*1.12);
    this.missile('lens',start,b,19,.82,{j,start:t});
   }
  }else if(slot===2){this.sound('gear',a,.54,1.16);this.missile('film',a,b,16,1)}
  else{
   m.show=span(t,3,{d,goal:d,rank:this.rank||1,j:0});
   Object.assign(perks(p),{lamp:m.show.end,lampHp:this.value('r').shield+this.value('r').barrier*s.power});
   this.fx('iris',.64,{a,d});this.sound('bulb',p,.77);
   this.project();
  }
 }
 project(){
  const {marks:m,t,p,self:s}=this,x=m.show;
  if(!x||locked(p,t)){this.stopMode();return}
  const delta=turn(angle(x.d),angle(x.goal));
  x.d=unit(angle(x.d)+clamp(delta,-.079,.079));p.d=x.d;
  const j=x.j;
  if(j>=12||t<x.start+Math.round(j*HZ/4))return;
  x.j++;
  const a=pos(p),d=x.d;
  this.fx('radiance',.38,{a,d,n:13,j});
  if(j%3===0)this.sound('sweep'+Math.min(2,Math.floor(j/4)),a,.55,.96+.021*j);
  for(const u of this.live)if(this.canHit(u)&&strip(a,d,u,13,2.65)){
   this.skill(u,baseHit(this.value('r'),s),'ap','高亮放映');this.fx('glint',.37,{a:pos(u),d,j});
   if(j>=3)this.win('放映');
  }
 }
 guardian({slot,a,d,target}){
  const {marks:m,t,p}=this;
  if(slot===1){
   m.haste=span(t,3,{rate:this.value('q').speed});m.knock=span(t,3,{rank:this.rank});this.fx('file',.68,{a,d});this.sound('shoulder',p,.57);
  }else if(slot===2){
   m.orbit=span(t,5,{rank:this.rank||1});this.fx('unlockCab',.63,{a,d});
   this.sound('drawer',a,.83);
  }else this.slide(p,d,Math.max(.1,dist(a,target)-.81),.29,'verdict',{target:target.id});
 }
 buildMomentum(prev,to){
  if(this.id!=='custodian'||this.p.motion||this.belowPace())return;
  const n=dist(prev,to);if(n<.003||n>1.1)return;
  this.combat.lastMove=this.t;
  this.charge(n/(CHARGE_DISTANCE*(this.marks.fleet?.25:1)));
 }
 belowPace(){
  const {p,t}=this;
  const rate=p.slow>t?(p.rate??p.raw?.slow??0):0;
  return !!(p.stun>t||p.root>t||p.motion?.forced||p.stats.speed*WALK*this.speedBonus()*(1-rate)<375);
 }
 charge(r){
  const before=this.charged;
  this.meter=clamp(this.meter+r,0,1);
  if(!before&&this.charged){
   this.fx('rev',.64,{a:pos(this.p),d:this.p.d});this.sound('wake',this.p,.63);this.win('蓄势');
  }
 }
 custodian({slot,a,d,b,charged}){
  const {marks:m,t,p,self:s}=this;
  if(charged)this.meter=0;
  if(slot===1){
   if(charged)this.slide(p,d,6.4,.31,'plunge',{},b);
   else{
    this.fx('sweep',.78,{a,d});this.sound('squeegee',p,.87);
    for(const u of this.around(a,3.7))this.skill(u,baseHit(this.value('q'),s),'ad','滚刷开道');
   }
  }else if(slot===2){
   m.haste=span(t,2,{rate:this.value('e').speed});
   if(charged)this.slide(p,d,5.7,.35,'hurdle',{},b);
   else{this.fx('wash',.7,{a,d});this.sound('wake',p,.52,1.12)}
  }else{
   m.fleet=span(t,10);this.fx('ignition',.78,{a,d});this.sound('wake',p,.9);
   if(charged)this.missile('flotilla',a,b,14,4.3);
  }
 }
 dream(passive=false){
  const {p,t,marks:m}=this;
  this.cleanse(p);m.dream=span(t,2);
  p.cleanUntil=Math.max(p.cleanUntil||0,m.dream.end);perks(p).dream=m.dream.end;
  if(passive)this.heal(p,growth(this.level,40,80)+.006*this.extraHP);
  this.fx('quiet',.71,{a:pos(p),d:p.d});this.sound('station',p,.52);
 }
 echo(auto=false){
  const {p,self:s}=this;
  for(const u of this.around(p,4.2)){
   const k=this.tag(u,'harmony',5,5);
   const e=this.value('e',this.learned(2));this.skill(u,baseHit(e,s)*(1+(k-1)*e.repeat),'ap','同频合拍');
  }
  for(const u of this.allies)if(alive(u)&&dist(u,p)<=4.2){
   this.tag(u,'echo',5,5);this.assistAlly(u);
  }
  this.fx('chime',.87,{a:pos(p),j:+auto});this.sound('echo',p,.72,auto?1.15:.97);
  if(auto)this.win('回拍');
 }
 broadcaster({slot,a,d}){
  const {p,t,marks:m}=this;
  if(slot===1){
   m.song=span(t,1,{seen:[]});
   for(let j=0;j<3;j++){
    const dir=unit(angle(d)+.30*(j-1));
    this.missile('petal',a,shift(a,dir,10),16,1,{j,start:t});
   }
  }else if(slot===2)this.echo();
  else{
   this.fx('hush',1.24,{a});this.sound('station',p,.79,.81);
   for(const u of this.allies)if(alive(u)&&hero(u)&&dist(a,u)<=6){
    if(this.cleanse(u))this.win('救场');
    u.cleanUntil=Math.max(u.cleanUntil||0,t+ticks(1.5));
    this.shield(u,this.value('r').shield+this.value('r').health*this.extraHP,1.5);this.assistAlly(u);
    this.fx('dome',1.5,{a:pos(u),d:u.d});
   }
  }
 }
 crushPower(u,key){return (hero(u)?u.max:this.p.max)*this.value(key).maxHealth}
 crash(u,raw,name,cc=false){
  if(!alive(u))return;
  const hp=u.hp,plating=u.shield;
  const amount=this.skill(u,raw,'ad',name);
  if(u.kind!=='tower'||!(amount>0||u.hp<hp||u.shield<plating))return;
  this.heal(this.p,growth(this.level,225,450)+.045*this.extraHP);this.win('拆件');
  if(cc&&alive(u)){
   this.jam(u);
   this.fx('jam',1.2,{a:pos(u)});this.sound('latch',u,.82,.79);this.win('停火');
  }
 }
 jam(u){
  u.jammedUntil=this.t+ticks(1.2);u.attackT=Math.max(u.attackT||0,u.jammedUntil);
 }
 barista({slot,a,d}){
  const {t,p,marks:m,self:s}=this;
  if(slot===1){
   const q=this.value('q');this.shield(p,q.shield+q.health*this.extraHP,3);
   m.haste=span(t,3,{rate:q.speed,fade:true});m.knock=span(t,3,{rank:this.rank});
   this.fx('kettle',.88,{a,d});this.sound('cup0',p,.72,.92);
  }else if(slot===2){
   this.fx('vice',.71,{a,d});this.sound('cup1',p,.83,.88);
   for(const u of this.live)if(strip(a,d,u,4,4.1,-.25)&&this.free(a,u,.03)){
    this.crash(u,baseHit(this.value('e'),s)+this.crushPower(u,'e'),'双钳合杯',true);
    if(!this.structure(u)&&this.lock(u,'stun',1))this.win('夹击');
   }
  }else{
   m.spin=span(t,3,{rank:this.rank||1});this.fx('tray',.87,{a,d});this.sound('cup2',p,.69);
  }
 }
 expire(){
  const {marks:m,t,id}=this;
  for(const key in m){
   const v=m[key];
   if(!v||!v.end||v.end>t)continue;
   if(key==='heat'&&v.n>1){
    v.n--;v.end=t+HEAT_STEP;this.gauge=v.n;this.stockTime=v.end;continue;
   }
   if(key==='show'||key==='belt')this.stopMode();
   if(key==='dream'&&this.learned(2)>0)this.echo(true);
   m[key]=null;
  }
  if(this.gauge&&(
   id==='stapler'?t-this.lastStrike>=ticks(1.5):
   ['mechanic','lecturer','archer'].includes(id)&&t>=this.stockTime))this.gauge=0;
 }
 nearBrush(){return !!this.p.hidden}
 persistent(){
  const {p,t,id,marks:m,self:s,combat:c}=this;
  if(!alive(p))return;
  if(m.traps?.length)m.traps=m.traps.filter(x=>{
   if(x.end<=t)return false;
   const list=this.nearRemote(x.a);
   for(const u of list)if(dist(x.a,u)<=3.3)this.reveal(u,.2);
   if(list.some(u=>alive(u)&&!this.structure(u)&&u.kind!=='prop'&&dist(x.a,u)<=1.23)){
    this.withRank(x.rank,()=>this.detonate(x.a));return false;
   }
   return true;
  });
  if(id==='courier'){
   const next=this.tier;
   if(c.gauge&&next!==c.gauge){
    m.reserve=span(t,4);this.fx('shift',.72,{a:pos(p),d:p.d,j:next});
    this.win('换档');this.sound('return',p,.65);
   }
   c.gauge=next;
  }
  if(id==='custodian'){
   if(this.belowPace()){
    if(t%3===0)this.charge(-RAMP_RATE);
   }else if(t-c.lastMove>9&&!p.motion){
    if(this.nearBrush()){
     if(t%15===0){this.heal(p,(growth(this.level,40,80)+.006*this.extraHP)*(2-this.meter));this.charge(.1)}
    }else if(t%3===0)this.charge(-RAMP_RATE);
   }
  }
  if(id==='guardian'){
   const regen=growth(this.level,100,200)+.025*this.extraHP;
   if(t%60===0&&p.hp<p.max)this.heal(p,regen);
   if(p.slow>t&&t%75===0&&p.hp<p.max)this.heal(p,regen);
   const mark=this.live.find(v=>v.perks?.file>t&&v.perks.fileBy===p.id);
   if(mark)for(const u of this.allies)if(alive(u)&&dist(mark,u)<=6)perks(u).chase=t+5;
  }
  if(id==='broadcaster'&&t%180===0)this.dream(true);
  if(m.show)this.withRank(m.show.rank,()=>this.project());
  if(m.vortex){
   const x=m.vortex;
   x.a=shift(x.a,x.d,.037);
   if((t-x.start-1)%15===0)this.withRank(x.rank,()=>{
    this.fx('eddy',.63,{a:pos(x.a),d:x.d});
    for(const u of this.around(x.a,2.5)){this.skill(u,baseHit(this.value('e'),s),'ap','失控片盘');this.lock(u,'slow',1.5,this.value('e').slow)}
   });
  }
  if(m.orbit&&(t-m.orbit.start-1)%30===0)this.withRank(m.orbit.rank,()=>{
   this.fx('orbit',.94,{a:pos(p),d:p.d});
   for(const u of this.around(p,3.8))this.skill(u,baseHit(this.value('e'),s),'ad','流转柜门');
  });
  if(m.seal&&(t-m.seal.start-1)%30===0)this.withRank(m.seal.rank,()=>{
   this.fx('sealFloor',.99,{a:m.seal.a});
   for(const u of this.around(m.seal.a,3.1,this.nearRemote(m.seal.a)))this.skill(u,this.value('r').field,'ap','档案裁决');
  });
  if(m.spin&&(t-m.spin.start-1)%15===0)this.withRank(m.spin.rank,()=>{
   const j=Math.floor((t-m.spin.start)/15);
   this.fx('rotate',.58,{a:pos(p),d:p.d,j});this.sound('porcelain',p,.38,.89+j*.035);
   for(const u of this.around(p,4)){
    this.crash(u,baseHit(this.value('r'),s),'旋转茶盘');
    if(!(j%2)&&!this.structure(u))this.lock(u,'slow',.5,this.value('r').slow);
   }
  });
 }
 withRank(rank,fn){const prev=this.rank;this.rank=rank;try{return fn()}finally{this.rank=prev}}
 // Shared priorities. Each controller still owns sight, navigation,
 // rank/cost checks and the decision to chase or withdraw.
 choices(u,retreat=false){
  const {id,p,marks:m,t}=this;
  const foe=alive(u),n=foe?dist(p,u):Infinity,duel=foe&&hero(u),fort=foe&&this.structure(u);
  const cc=controlled(p,t);
  if(m.show){
   if(duel)this.steer(towards(p,u));
   return retreat?[3]:[];
  }
  if(m.belt)return retreat||n>15?[1,3]:[0];
  if(id==='broadcaster'&&this.allies.some(q=>alive(q)&&dist(p,q)<=6&&controlled(q,t)))return [3,...cc?[1]:[]];
  if(cc&&id==='mechanic')return n<=3.7?[2,1,3]:[1,2];
  if(cc&&id==='custodian')return [2];
  if(retreat)return ['stapler','guardian','barista','mechanic','broadcaster'].includes(id)?[1]:id==='custodian'?[2]:[];
  if(!foe)return [];
  if(m.knock&&n<=this.attackRange())return [0];
  if(fort&&!(id==='barista'&&u.kind==='tower'))return [0];
  const order=[];
  const use=(slot,when)=>{if(when)order.push(slot)};
  switch(id){
   case 'stapler':use(2,n<9);use(3,duel&&n>5&&n<=13);use(1,n<=10);break;
   case 'archer':use(3,duel&&n>=6);use(2,n<=12);use(1,n<=9);break;
   case 'printer':use(2,duel&&n<=9);use(3,duel&&n<8.5);use(1,n<=11.5);break;
   case 'lecturer':use(2,n<10);use(1,n<=11);use(3,duel&&n<=12.5);break;
   case 'courier':use(3,duel&&n<=8);use(2,n<=this.shape(2)[1]);use(1,n>2.7&&n<=this.shape(1)[1]+1);break;
   case 'mechanic':use(3,duel&&n<=6);use(2,n<3.7);use(1,n<=7);break;
   case 'guardian':use(1,n<=8);use(2,n<=3.8);use(3,duel&&n<=6.4);break;
   case 'custodian':use(3,duel&&this.charged&&n<8.5);use(1,n<=(this.charged?7.5:3.7));use(2,this.charged&&duel&&n<5.7);break;
   case 'barista':use(1,n<6);use(2,n<4&&!(u.jammedUntil>t||u.stun>t));use(3,(duel||fort)&&n<4);break;
   case 'broadcaster':use(1,n<=10);use(2,n<=4.2);use(3,duel&&this.allies.some(q=>alive(q)&&q.hp<.45*q.max&&dist(p,q)<=6));break;
  }
  if(n<=this.attackRange())order.push(0);
  return order;
 }
 stance(){
  const {marks:m}=this;
  if(this.charged)return 'charge';
  return ['show','belt','spin','orbit','dream','redline','fan','overdrive','fleet','knock','haste'].find(k=>m[k])||'';
 }
 label(){
  const {marks:m,t,id,p}=this;
  const timer=(key,title)=>m[key]?title+' '+Math.max(0,(m[key].end-t)/HZ).toFixed(1)+' 秒':'';
  const parts=({
   stapler:['增压 '+this.gauge+'/5',m.belt?'架台 '+m.belt.ammo+' 发':m.traps?.length?'夹雷 ×'+m.traps.length+' '+Math.ceil((m.traps[0].end-t)/HZ)+'秒':''],
   archer:[this.gauge>=3?'三连射':'绞弦 '+this.gauge+'/3',timer('fan','分射')],
   courier:[this.tier+' 档',m.reserve?timer('reserve','再闪送'):m.knock?'追击就绪':''],
   mechanic:['逆压 '+this.gauge+'/6',timer('redline','破拆')||timer('overdrive','过载')],
   printer:[timer('edition','连印')||'锁敌连印'],
   lecturer:[timer('show',p.perks?.lampHp>0?'放映 · 免控':'放映')||timer('vortex','片盘'),'热量 '+this.gauge+'/10'],
   guardian:[timer('knock','跳砸')||'定期维护',timer('orbit','柜门')],
   custodian:[this.charged?'冲锋就绪':'蓄势 '+Math.floor(this.meter*100)+'%',timer('fleet','清场')],
   barista:[timer('knock','跃砸')||'强攻拆塔',timer('spin','旋转')],
   broadcaster:[timer('dream','静音')||'静音 '+((180-t%180)/HZ).toFixed(1)+' 秒',p.cleanUntil>t?'免控':'']
  })[id];
  return parts.filter(Boolean).join(' · ');
 }
}
