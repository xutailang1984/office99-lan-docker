// Standalone laboratory and local player adapter. All hero rules live in
// the same combat module as network play. Offline practice needs no server.
import {recordImpact} from './impact.mjs';
import {natural,plan,CHARGE_DISTANCE,mitigation,smiteDamage,WORLD_POINTS,DEFENSE} from '../../server/moba/progression.mjs';
import {Combat,heatLayers,interruptMotion,windSound,initialCombat,canPurge,mobileCast,resistance,reduceHit,absorb,bankHeal,immune,pace,HZ,ticks,dist,at,pos,shift,clamp,dot,angle,unit,turn,norm,
 towards,side,depth,strip,square,onSegment} from '../../server/moba/combat.mjs';
export {HZ,ticks,dist,at,pos,shift,clamp,dot,angle,unit,turn,norm,towards,side,depth,strip,square,onSegment};
const abs=Math.abs,eps=1e-6;
const sub=(a,b)=>at(a.x-b.x,a.z-b.z);
const between=(a,b,f)=>at(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f);
export function practiceStats(id,v=4){
 const s=natural(id,v);
 return {...s,health:s.hp,mr:s.magicResist};
}
export const field={w:11.8,h:6.8};
function slab(a,b,l,r,u,v){
 let enter=0,exit=1;
 for(const [min,max,origin,k]of [[l,r,a.x,b.x-a.x],[u,v,a.z,b.z-a.z]]){
  if(abs(k)<eps){
   if(origin<min||origin>max)return Infinity;
  }else{
   const x=(min-origin)/k,y=(max-origin)/k;
   enter=Math.max(enter,Math.min(x,y));exit=Math.min(exit,Math.max(x,y));
   if(enter>exit)return Infinity;
  }
 }
 return enter;
}
function wallDist(p,w){
 return Math.hypot(Math.max(0,abs(p.x-w.x)-w.w*.5),Math.max(0,abs(p.z-w.z)-w.h*.5));
}
const point=(x,z,w,h)=>({x,z,w,h});
const names=['普攻','一技能','二技能','大招','通用'];
const isAlly=u=>u.side==='ally',hero=u=>u.kind==='hero';
const alive=u=>u&&u.hp>0;
const cc=(u,t)=>['root','stun','silence','slow'].some(tag=>u[tag]>t);
export const drills={
 printer:['五枚追印','挂号 → 终审 → 推印','找一位落单的对手。人越少，飞章越集中。','五印'],
 lecturer:['转向追光','片盘 → 聚焦 → 高亮放映','放映时移动摇杆转向，盾破后会被打断，再按大招停机。','放映'],
 stapler:['架台换靶','夹雷 → 架台 → 选人普攻 → 快拆','换一个目标，观察炮弹落地的范围。大招升级后从六发增加到八发。','重炮'],
 archer:['三弦齐发','普攻三次 → 分射 → 普攻 → 飞梭','满弦后再分射，三路都可连发。','三连'],
 courier:['落地五刺','瞄准中心空投 → 五刺 → 闪送追击','正对敌人落地，连刺五次，血量换档时多一次闪送。','五刺'],
 mechanic:['逆压破拆','受控时超频 → 跃砸 → 跺地 → 普攻','解掉硬控叠两层逆压。跺地要踩中人才有满额攻速。','过载'],
 barista:['跃砸开团','开盾 → 普攻跳砸 → 夹击 → 开转','贴身时夹住对手，旋转时仍可以出招。','夹击'],
 broadcaster:['救场合拍','等搭档被控 → 全台静默 → 飞片 → 合拍','站在搭档六格内救场。静音结束时会自动再拍一次。','救场'],
 guardian:['跳砸封口','上门催办 → 普攻跳砸 → 柜门 → 裁决','加速后记得普攻，沉默来自下一次跳砸。','沉默'],
 custodian:['冲阵推人','跑满蓄势 → 车队 → 再跑动 → 滚刷','跑满约 24.24 格，小舞台入场已跑 15.24 格。开大后只需跑四分之一的距离就能再次冲锋。','冲锋']
};
function person(id,side,x,z,stats,ratio=1,kind='hero'){
 const max=stats.health;
 return {id,side,kind,x,z,home:at(x,z),d:at(side==='ally'?1:-1,0),velocity:at(0,0),max,hp:max*ratio,stats,
   hit:-10,stride:0,died:-1000,attackT:0,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,
   born:0,shield:0,shieldEnd:0,cleanUntil:0,haste:0,perks:{}};
}
function fresh(){
 return {hurt:0,restored:0,blocked:0,knocks:0,moves:0,controls:0,acts:[0,0,0,0,0],events:0,
  badges:[],used:new Set(),landed:new Set(),damageBy:{},received:0,finished:false};
}
export class Drill extends Combat {
 constructor(id,{mobileEnemy=false,assist=false,emit=()=>{}}={}){
  super();this.id=id;this.h=globalThis.O99_ROSTER.heroes[id];this.t=0;
  this.mobileEnemy=mobileEnemy;this.assist=assist;this.emit=emit;
  const U=practiceStats;
  const p=this.p=person(0,'ally',-4,0,U(id),id==='mechanic'?.82:id==='custodian'?.74:1);
  this.everyone=[p];this.allies=[p];this.foes=[];this.walls=[];
  const add=(side,x,z,hp=1,kind='hero')=>{
   const stats=kind==='camp'?{health:650*WORLD_POINTS,armor:.08*DEFENSE,mr:.08*DEFENSE,attack:35*WORLD_POINTS,interval:1.1,range:2.8,speed:0}:U('stapler');
   const v=person(this.everyone.length,side,x,z,stats,hp,kind);
   this.everyone.push(v);(side==='ally'?this.allies:this.foes).push(v);return v;
  };
  const enemy=(x,z,hp)=>add('bot',x,z,hp),buddy=(x,z,hp)=>add('ally',x,z,hp),wall=(...params)=>this.walls.push(point(...params));
  switch(id){
   case 'printer':enemy(-.22,0,.8);enemy(5.18,-2.84);wall(2.61,-2.26,.92,3);break;
   case 'lecturer':enemy(.74,0);enemy(2.82,-1.81);enemy(4.62,2.33);break;
   case 'stapler':enemy(1.4,0);enemy(4.09,.22);enemy(6.84,-.65);break;
   case 'archer':enemy(2.32,0);enemy(2.61,2.14);enemy(4.14,-2.76);wall(6.71,-2,.8,4);break;
   case 'courier':p.x=-5;enemy(1.74,0);enemy(6.78,-2.13);add('bot',-4.87,-3.63,.8,'camp');wall(3.57,-3.66,2.92,.89);break;
   case 'mechanic':p.x=-5.35;enemy(.18,.01);enemy(3.18,2.96);add('bot',-5.39,4.7,1,'camp');break;
   case 'barista':p.x=-4.6;enemy(-.74,0);enemy(.32,.87);enemy(4.56,-.3);break;
   case 'broadcaster':p.x=-4.93;buddy(-2.4,1.38,.54);enemy(-2.1,0);enemy(1.62,-2.42);break;
   case 'guardian':p.x=-5.73;enemy(-.49,0);enemy(1.1,-2.11);enemy(.76,2.12);break;
   case 'custodian':p.x=-10.26;enemy(2.26,.34);enemy(1.58,-2.58);break;
  }
  p.level=4;p.skillRanks=plan(p.level);p.art=id;p.home=pos(p);this.mana=p.stats.mana;this.ready=[0,0,0,0,0];this.timer=[];this.serial=0;
  this.marks={};this.gauge=0;this.meter=0;this.stockTime=0;this.lastStrike=-100;
  this.aura=[];this.stats=fresh();this.dir=at(0,0);this.goal=null;this.held=false;
  this.aim=null;this.selected=null;this.active=null;this.note='';this.noteEnd=0;this.ended=false;
  this.botNext=0;this.started=false;this.startT=0;this.nextShot=0;
  // Only the compact studio stage starts mid-run. The maps start cold.
  if(new.target===Drill&&id==='custodian')this.runIn(CHARGE_DISTANCE-9);
 }
 runIn(length){
  this.meter=0;
  for(let i=length;i>0;i-=.25){
   const a=at(this.p.x-i,this.p.z);
   this.buildMomentum(a,at(a.x+Math.min(.25,i),a.z));
  }
 }
 get actor(){return this.id}
 entity(id){return this.everyone[id]}
 nearWall(u,r){return this.walls.some(w=>wallDist(u,w)<r)}
 get seconds(){return (this.t-this.startT)/HZ}
 get live(){return this.foes.filter(alive)}
 get task(){return drills[this.id]}
 info(text,time=1.25){
  this.note=text;this.noteEnd=this.t+ticks(time);
 }
 win(label){
  if(!this.stats.badges.includes(label))this.stats.badges.push(label);
  if(label===this.task[3]&&!this.stats.finished){
   this.stats.finished=true;this.info('完成 · '+this.task[0],2);
   this.fx('win',.9,{a:pos(this.p)});
  }
 }
 sound(name,origin=this.p,volume=.84,pitch=1){
  this.emit({name,volume,pitch,x:origin.x,z:origin.z,t:this.t});
 }
 flightId(key,j){return [this.p.id,this.t,key,j||0].join('/')}
 intercept(flight){
  const a=(this.world||this).aura;
  const i=a.findIndex(v=>v.flight===flight&&v.to>this.t);
  if(i!==-1)a.splice(i,1);
 }
 fx(type,seconds,data={}){
  const item={type,from:this.t,to:this.t+ticks(seconds),...data};
  this.aura.push(item);this.stats.events++;return item;
 }
 float(target,text,kind='bonus'){
  this.fx('text',.86,{a:pos(target),target:target.id,text,kind});
 }
 after(seconds,fn,actor=null,ref=this.t){
  const n=ref+ticks(seconds);
  if(n<=this.t)return fn();
  this.timer.push({n,actor,fn,id:this.serial++});
 }
 getCast(slot){
  if(slot===4)return this.jungle?{name:'惩戒',cost:0,cd:75,wind:0}:{name:'闪现',cost:0,cd:300,wind:0};
  const def=super.getCast(slot);
  if(!slot)return def;
  return {...this.h.skills[slot],...def,cd:def.cd*(1-this.self.haste)};
 }
 start(){
  if(this.started)return;
  this.started=true;this.startT=this.t;
  this.botNext=this.t+ticks(this.id==='broadcaster'?1.42:this.id==='custodian'?1.83:.56);
  this.nextShot=this.t+ticks(1.11);
 }
 free(a,b,r=0){
  return this.walls.every(w=>!Number.isFinite(slab(a,b,w.x-w.w*.5-r,w.x+w.w*.5+r,w.z-w.h*.5-r,w.z+w.h*.5+r)));
 }
 visible(a,b){return !!(a&&b&&this.free(a,b))}
 limit(a,b,r=.56,blink=false){
  const x=clamp(b.x,-field.w+r,field.w-r),z=clamp(b.z,-field.h+r,field.h-r);
  const end=at(x,z);
  if(blink)return this.free(end,end,r)?end:null;
  let f=1;
  for(const w of this.walls){
   const t=slab(a,end,w.x-w.w/2-r,w.x+w.w/2+r,w.z-w.h/2-r,w.z+w.h/2+r);
   if(t<Infinity)f=Math.min(f,Math.max(0,t-.00011));
  }
  return between(a,end,f);
 }
 closest(source,list,range=Infinity,sortBy='distance'){
  return list.filter(u=>alive(u)&&dist(source,u)<=range+eps&&this.visible(source,u))
   .sort((a,b)=>(sortBy==='life'?a.hp/a.max-b.hp/b.max:sortBy==='status'?Number(cc(b,this.t))-Number(cc(a,this.t)):0)
    ||dist(a,source)-dist(b,source)||a.id-b.id)[0];
 }
 auto(list=this.live,range=Infinity){
  if(this.selected&&alive(this.selected)&&list.includes(this.selected)&&this.visible(this.p,this.selected)&&dist(this.p,this.selected)<=range+eps)return this.selected;
  return this.closest(this.p,list,range);
 }
 canWalk(u){return u.root<=this.t&&u.stun<=this.t&&!u.motion&&alive(u)}
 status(u){
  if(!alive(u))return '倒下';
  if(u.stun>this.t)return '眩晕';
  if(u.motion?.forced)return '推移';
  if(u.root>this.t)return '定身';
  if(u.silence>this.t)return '沉默';
  if(u.slow>this.t)return '减速';
  if(immune(u,this.t))return '免控';
  if(u.perks?.volt>this.t)return '感电';
  if(u.perks?.file>this.t)return '催办';
  if(u.perks?.plate>this.t)return '破甲';
  if(u.perks?.ink>this.t)return '渗透 ×'+u.perks.inkN;
  const heat=heatLayers(u.perks,this.t);if(heat)return '热量 ×'+heat;
  if(u.shieldEnd>this.t&&u.shield>0)return '护盾';
  if(u.immune>this.t)return '保护';
  return '';
 }
 cancel(u,reason='打断',kind='stun'){
  if(u!==this.p)return;
  this.buffer=null;
  if(this.active&&this.active.slot===0&&['stun','forced'].includes(kind))this.ready[0]=this.t;
  if(this.active&&(kind==='stun'||kind==='forced'||kind==='silence'&&this.active.slot>0||kind==='root'&&this.active.moves)){
   this.recent=null;this.active=null;this.info(reason);this.fx('deny',.31,{a:pos(u)});
  }
  if(kind==='stun'||kind==='silence'||kind==='forced'){
   if(this.marks.show||kind==='forced'&&this.marks.belt){this.stopMode();this.info('动作中断')}
   if(this.id==='courier')this.combat.beats=this.combat.beats.filter(v=>v.type!=='thrust');
  }
 }
 lock(u,type,seconds,rate=0){
  if(!alive(u))return 0;
  const t=this.t;
  let end=t+ticks(seconds);
  if(immune(u,t))return 0;
  if(type==='slow'){
   u.rate=u.slow>t?Math.max(u.rate,rate):rate;
   u.slow=Math.max(u.slow,end);return end-t;
  }
  if(type!=='silence'){
   if(u.immune>t)return 0;
   if(t>=u.lastStop+ticks(.35)){
    u.startStop=t;
    // A single cross-map impact can outlast the ordinary combo cap.
    // Follow-ups still share one deadline and the same escape window.
    u.controlEnd=t+Math.max(ticks(1.8),end-t);
   }
   const max=u.controlEnd??u.startStop+ticks(1.8);
   end=Math.min(max,end);
   if(end<=t)return 0;
   u.lastStop=Math.max(u.lastStop,end);
   if(end===max){u.protectAt=end}
  }
  if(type==='forced'||type==='stun'||type==='root'){
   interruptMotion(u,q=>this.free(q,q,u.radius||.56));
  }
  if(type!=='forced')u[type]=Math.max(end,u[type]);
  this.cancel(u,'行动中断',type);
  if(!isAlly(u))this.stats.controls++;
  return end-t;
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  if(!alive(u)||raw<=0)return 0;
  const {p,id,stats,marks:m,t}=this;
  const resist=resistance(u,type,type==='ap'?u.stats.mr:u.stats.armor,t);
  let value=type==='true'?raw:reduceHit(u,raw*mitigation(resist),t);
  if(u.kind==='camp'&&source===p&&this.jungle&&type!=='true')value*=1.3;
  if(hero(u)){
   const before=value;
   const protectedLamp=u.perks?.lamp>t&&u.perks.lampHp>0;
   value=absorb(u,value,t);
   if(protectedLamp&&u.perks.lampHp<=0)this.fx('lampBreak',.6,{a:pos(u),d:towards(u,source,u.d),style:'lecturer'});
   if(u.shieldEnd>t&&u.shield>0){
    const n=Math.min(u.shield,value);u.shield-=n;value-=n;
   }
   if(u===p){stats.blocked+=before-value;stats.received+=Math.min(value,u.hp)}
   if(value<=eps){this.fx('shield',.25,{a:pos(u),d:u.d});return 0}
  }
  if(source===p&&!isAlly(u)){
   stats.hurt+=Math.min(u.hp,value);
   stats.damageBy[why]=(stats.damageBy[why]||0)+value;
   stats.landed.add(why);
  }
  const actual=Math.min(u.hp,value);
  u.hp=Math.max(0,u.hp-value);u.hit=t;
  recordImpact(u,source,t,actual);
  this.float(u,(type==='ap'?'✧':'')+Math.round(value),isAlly(u)?'enemy':['空投加急','液压破拆','档案裁决','重型装订台'].includes(why)?'heavy':type);
  if(!alive(u)){
   this.fx('out',.65,{a:pos(u)});u.died=t;u.motion=null;
   if(isAlly(source)&&!isAlly(u)){stats.knocks++;this.sound('cut',u,.42)}
   if(u===p){this.end('本轮倒下');return actual}
   if(this.selected===u)this.selected=null;
   u.perks={};u.shield=0;
  }
  return actual;
 }
 heal(u,amount){
  if(!alive(u))return 0;
  const gain=bankHeal(u,amount*(1+this.self.healing));
  if(gain<=0)return 0;
  u.hp+=gain;
  this.stats.restored+=gain;
  this.fx('heal',.76,{a:pos(u),target:u});this.float(u,'+'+Math.round(gain),'health');
  return gain;
 }
 end(text){
  this.buffer=null;this.ended=true;this.active=null;this.held=false;this.dir=at(0,0);this.goal=null;
  this.combat=initialCombat();this.timer.length=0;
  for(const v of this.everyone){v.motion=null;v.perks={};v.shield=0;v.cleanUntil=0}
  this.info(text+' · 重练可恢复状态',10);
 }
 splitPath(o,d,n,r=.56){return this.limit(o,shift(o,d,n),r)}
 divide(u,d,n,seconds,final=null,forced=true,kind='',along=null,toPos=null){
  if(!alive(u))return;
  const goal=toPos||shift(u,d,n),b=this.limit(u,goal),a=pos(u);
  const crashed=dist(goal,b)>.01;
  const total=ticks(seconds);
  let steps=total;
  if(forced){
   steps=this.lock(u,'forced',seconds);
   if(!steps)return;
  }
  if(steps<total)Object.assign(b,between(a,b,steps/total));
  u.motion={a,b,d,start:this.t,steps,crashed,forced,kind,along,final,seen:new Set()};
 }
 moveUnit(u,toward,active=true){
  const prev=pos(u),delta=dist(prev,toward);
  if(delta<=eps){u.velocity=at(0,0);return}
  u.velocity=sub(toward,u);Object.assign(u,toward);
  if(!active)return;
  u.stride=1;
  if(u===this.p){this.stats.moves+=delta;this.buildMomentum(prev,toward)}
 }
 walk(u,d,speed){
  const dir=norm(d),m=this.marks;
  let multiplier=1-(u.slow>this.t?u.rate:0);
  if(u.haste>this.t)multiplier*=1.2;
  multiplier*=pace(u,this.t);
  if(u===this.p){
   multiplier*=this.speedBonus(dir);
   if(!this.active&&!m.belt&&!m.show)u.d=dir;
  }
  const amount=speed*multiplier/HZ;
  const goal=shift(u,dir,amount),real=this.limit(u,goal);
  if(dist(u,real)<amount*.97){
   // Slide along the unblocked side instead of sticking at the edge.
   const x=this.limit(u,at(goal.x,u.z)),z=this.limit(u,at(u.x,goal.z));
   const free=dist(u,x)>dist(u,z)?x:z;if(dist(u,free)>dist(u,real))Object.assign(real,free);
  }
  this.moveUnit(u,real);
 }
 progressMotion(u){
  const r=u.motion;if(!r||!alive(u))return;
  const through=clamp((this.t-r.start)/r.steps,0,1);
  const current=pos(u),next=between(r.a,r.b,through);
  this.moveUnit(u,next,!r.forced);
  if(r.effect)this.advanceSlide(u,current,r,through>=1);else if(r.along)r.along(u,current,r);
  if(u.motion===r&&through>=1){
   u.motion=null;r.final?.(u,r.crashed);
  }
 }
 cooldown(slot){return this.reCast(slot)?0:Math.max(0,(this.ready[slot]-this.t)/HZ)}
 aimInfo(slot,aim=null){
  const {p,id}=this,[type,n]=this.shape(slot),dagger=type==='camp';
  let list=dagger?this.foes.filter(u=>u.kind==='camp'):this.live;
  let target=null,reason='';
  if(type==='pick')list=list.filter(u=>!this.structure(u)&&(id!=='guardian'||hero(u)));
  if(dagger||type==='aa'||type==='pick'){
   if(aim?.target!=null){
    const chosen=this.entity(aim.target);
    if(!alive(chosen)||!list.includes(chosen)||dist(p,chosen)>n+eps||!this.visible(p,chosen))reason='目标超距或不可选';
    else target=chosen;
   }else if(aim)target=list.filter(u=>alive(u)&&dist(p,u)<=n+eps&&this.visible(p,u)).sort((x,y)=>dist(aim,x)-dist(aim,y))[0];
   else if(type==='pick')target=this.auto(list.filter(hero),n)||this.auto(list,n);
   else target=this.auto(list,n);
   if(!target&&!reason)reason=dagger?'靠近野怪才能惩戒':'需要靠近可见目标';
  }else if(type!=='self')target=this.auto(list.filter(hero))||this.auto(list);
  return this.intent(slot,aim,target,reason);
 }
 request(slot,aim,quiet=false){
  const {id,t,p,marks:m}=this;
  const fail=s=>{if(!quiet)this.info(s,.94);return false};
  if(!Number.isInteger(slot)||slot<0||slot>4||this.ended||!alive(p))return false;
  const purge=canPurge(id,slot);
  if((p.stun>t||p.motion?.forced)&&!purge)return fail('暂时无法行动');
  if(p.silence>t&&slot>0&&!purge)return fail('沉默中');
  if(slot>0&&slot<4&&!this.learned(slot))return fail('等级不足');
  if(slot===3&&m.show&&!this.reCast(slot))return fail('放映半秒后可停机');
  if(slot===3&&(m.belt||m.show)){this.stopMode();this.held=false;this.goal=null;return true}
  if(this.active||p.motion&&!(purge&&p.motion.forced)||m.show||this.combat.lockUntil>t&&slot!==4&&!(purge&&cc(p,t))){
   const ready=Math.max(this.active?.until||0,this.combat.lockUntil,
     p.motion?p.motion.start+p.motion.steps:0);
   if(!quiet&&slot>0&&slot<4&&!m.show&&ready>=t&&ready<=t+(this.active?.slot===0?12:5)&&slot!==this.active?.slot){
    this.buffer={slot,aim:aim&&{x:aim.x,z:aim.z,target:aim.target},until:ready+4};return true;
   }
   return fail(m.show?'移动转向，再按大招停机':'等当前动作完成');
  }
  if(this.cooldown(slot)>0)return fail('还需 '+this.cooldown(slot).toFixed(1)+' 秒');
  const act=this.aimInfo(slot,aim),def=this.getCast(slot),rec=act.rec;
  if(act.reason)return fail(act.reason);
  act.moves=act.type==='blink'||mobileCast(id,slot);
  if(act.moves&&p.root>t&&!purge&&act.type!=='self')return fail('定身中，暂时不能移动');
  if(!rec&&this.mana<def.cost)return fail('法力不足，重练可补满');
  this.buffer=null;this.start();
  this.stats.acts[slot]++;this.stats.used.add(names[slot]);
  if(slot>0){this.noteEnd=0;this.goal=null}
  if(slot===4&&m.belt)this.stopMode();
  if(!rec){
   this.mana-=def.cost;
   this.ready[slot]=t+ticks((this.assist&&slot>0?Math.min(3.3,def.cd):def.cd));
  }
  this.prepare(act,def);
  p.d=act.d;
  this.recent=act;this.active=act;
  this.sound(windSound(id,slot,rec),p,[.42,.72,.72,.91,.71][slot],
   slot===0?.93+.044*(this.stats.acts[slot]%4):slot===4?1.42:1);
  this.after((act.until-t)/HZ,()=>{
   if(this.active!==act||!alive(p))return;
   this.active=null;this.finish(act);
  },p);
  return true;
 }
 finish(v){
  const {p,id,t,marks:m}=this,{slot,target:u,b,name}=v;
  if(slot===0){
   if(!alive(u)||!this.visible(p,u)||dist(p,u)>this.attackRange()+eps)return;
   return this.attack(p,u);
  }
  if(slot===4){
   if(this.jungle&&alive(u)){this.harm(u,smiteDamage(this.level),'true','惩戒');this.heal(p,100*WORLD_POINTS);this.fx('break',.32,{a:pos(u),d:v.d})}
   else if(!this.jungle){
    this.fx('flash',.37,{a:pos(p),b});this.moveUnit(p,b,false);this.sound('bulb',b);
   }
   return;
  }
  return super.finish(v);
 }
 cleanup(){
  const {marks:m,p,id,t}=this;
  this.aura=this.aura.filter(f=>f.to>t);
  for(const u of this.everyone){
   if(u.protectAt===t){u.immune=t+ticks(.75);u.protectAt=0}
   if(hero(u)&&u.shieldEnd<=t)u.shield=0;
   u.stride=Math.max(0,u.stride-.2);u.velocity=at(0,0);
  }
  this.expire();
 }
 foeActs(){
  const {p,t,id,marks:m}=this;
  if(t>=this.botNext){
   const friend=this.allies[1],a=this.foes.find(v=>hero(v)&&alive(v));
   if(id==='broadcaster'&&a&&alive(friend)){
    this.lock(friend,'stun',1.57);
    this.sound('lock',friend,.92);this.fx('bind',.44,{a:pos(a),b:pos(friend)});
    this.info('搭档被锁 · 现在解控',1.51);this.botNext=t+ticks(7.7);
   }else if(id==='mechanic'&&a){
    this.lock(p,'slow',1.6,.34);this.botNext=t+ticks(6);
   }else if(id==='guardian'&&a){
    if(a.stun<=t&&dist(a,p)<=10&&this.visible(a,p)){
     this.fx('foe',.28,{a:pos(a),b:pos(p)});this.sound('gear',a,.34,.78);
     this.after(.17,()=>this.harm(p,110*WORLD_POINTS,'ad','陪练直击',a),a);
    }
    this.botNext=t+ticks(.73);
   }else this.botNext=t+ticks(3);
  }
  if(t>=this.nextShot&&this.mobileEnemy){
   const u=this.closest(p,this.live.filter(hero),10);
   if(u&&u.stun<=t){
    const victim=this.closest(u,this.allies,10);
    if(victim){
     this.fx('foe',.3,{a:pos(u),b:pos(victim)});
     this.after(.18,()=>this.harm(victim,58*WORLD_POINTS,'ad','陪练反击',u),u);
    }
   }
   this.nextShot=t+ticks(1.36);
  }
  for(const actor of this.allies.slice(1)){
   if(!alive(actor)||actor.stun>t||actor.attackT>t||actor.motion)continue;
   const u=this.closest(actor,this.live,10);
   if(!u)continue;
   actor.attackT=t+ticks(1.31);
   actor.d=towards(actor,u);
   this.after(.16,()=>{
    if(alive(u)&&actor.stun<=this.t&&this.visible(actor,u)&&dist(actor,u)<=10)this.attack(actor,u);
   },actor);
  }
  for(const u of this.live.filter(v=>v.kind==='camp')){
   if(u.attackT>t||dist(u,p)>u.stats.range||u.hp>=u.max)continue;
   u.attackT=t+ticks(u.stats.interval);this.harm(p,u.stats.attack,'ad','纸堆',u);
  }
 }
 advance(){
  if(this.ended)return;
  this.t++;
  const {t,p,id,marks:m}=this;
  this.cleanup();
  if(!this.started)return;
  const moving=Math.hypot(this.dir.x,this.dir.z);
  if(this.goal&&dist(this.goal,p)<.23)this.goal=null;
  if(m.show&&(moving>.01||this.goal)){
   this.steer(moving>.01?this.dir:towards(p,this.goal));this.goal=null;
  }else if((moving>.01||this.goal)&&this.canWalk(p)&&(!this.active||id==='custodian'&&this.active.slot===0)&&!m.belt&&!m.show&&t>=this.combat.lockUntil){
   const d=moving>.01?norm(this.dir):towards(p,this.goal);
   const from=pos(p);
   this.walk(p,d,this.self.speed*(moving?Math.min(1,moving):1));
   if(this.goal&&dist(from,p)<.01)this.goal=null;
  }
  if(this.mobileEnemy){
   for(const u of this.live)if(hero(u)&&this.canWalk(u)){
    const offset=this.seconds*1.79+u.id*2.43;
    const side=(u.id%2?1:-1)*Math.sin(offset);
    const target=at(u.home.x+.962*Math.cos(offset),u.home.z+2.18*side);
    if(dist(target,u)>.14)this.walk(u,sub(target,u),3.37);
   }
  }
  for(const u of this.everyone)if(u.motion)this.progressMotion(u);
  this.persistent();this.pulse();
  const due=[],remain=[];
  for(const a of this.timer)(a.n<=t?due:remain).push(a);
  this.timer=remain;
  for(const e of due){
   if(this.ended)break;
   if(!e.actor||alive(e.actor))e.fn();
  }
  if(this.ended)return;
  this.foeActs();
  if(this.ended)return;
  if(this.buffer){
   const {slot,aim,until}=this.buffer;
   if(t>until||!alive(p))this.buffer=null;
   else if(!p.motion&&!this.active&&t>=this.combat.lockUntil){this.buffer=null;this.request(slot,aim)}
  }
  if(this.held&&!this.buffer)this.request(0,null,true);
  if(this.assist)this.mana=this.self.mana;
  else this.mana=Math.min(this.self.mana,this.mana+this.self.manaRegen/HZ);
  if(p.hp>0&&!this.test)p.hp+=bankHeal(p,this.self.regen/HZ);
  if(!this.live.some(hero)&&!p.motion&&!this.active&&!this.ended&&!m.show&&this.t-this.foes.filter(hero).reduce((v,u)=>Math.max(v,u.died),0)>38)this.end('已清场');
 }
 snapshot(){
  const {id,t,p,stats,marks}=this;
  return {id,t,hp:p.hp,mp:this.mana,point:pos(p),foes:this.foes.map(u=>[u.hp,u.x,u.z,this.status(u)]),
   friends:this.allies.slice(1).map(u=>[u.hp,u.x,u.z,this.status(u)]),
   marks:Object.keys(marks).filter(x=>marks[x]),gauge:this.gauge,state:this.label(),active:this.active?.name,stats:{...stats,landed:[...stats.landed],used:[...stats.used]},note:this.note,ended:this.ended};
 }
}
