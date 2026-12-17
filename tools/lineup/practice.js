// Standalone laboratory and local player adapter. All hero rules live in
// the same combat module as network play. Offline practice needs no server.
import {KITS} from '../../server/moba/kits.mjs';
import {Combat,windSound,initialCombat,actionShape,mobileCast,HZ,ticks,dist,at,pos,shift,clamp,dot,angle,unit,turn,norm,
 towards,side,depth,strip,square,onSegment} from '../../server/moba/combat.mjs';
export {HZ,ticks,dist,at,pos,shift,clamp,dot,angle,unit,turn,norm,towards,side,depth,strip,square,onSegment};
const abs=Math.abs,eps=1e-6;
const sub=(a,b)=>at(a.x-b.x,a.z-b.z);
const between=(a,b,f)=>at(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f);
export function practiceStats(id,v=4){
 const [health,mana,speed,attack,range,interval,armor,mr]=KITS[id].stats,delta=v-1;
 return {health:health+70*delta,mana:mana+22*delta,attack:attack+4*delta,range,speed,interval,armor:armor+2.4*delta,mr:mr+1.5*delta,power:4*delta};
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
 printer:['压中副本','留底 → 退件 → 点大招追到原身','把人推出落点后，点大招会优先吸附纸张。','传伤'],
 lecturer:['连续曝光','架幕 → 转向 → 站住逐排放映','大招首排前就能被打断，播出后走动也会收幕。','定身'],
 stapler:['打到后排','铺台 → 长按普攻 → 连印 → 撤台','连印自动向前出纸。用二技能提前退台会消耗当前齿数。','透印'],
 archer:['远弹接力','放夹 → 普攻 → 侧跳 → 一箭三响','瞄准英雄，首支命中才会继续弹跳。','二弹'],
 courier:['加急后折返','一切入 → 普攻 → 二签收 → 大招 → 一返回','回执从出发起只保留三秒。提前留好退路。','折返'],
 mechanic:['借墙打出回身','对野怪普攻三次 → 二贴墙 → 大招 → 二折出','先看气压罐。三格时大招会留一格，贴住侧墙才能折出。','折出'],
 barista:['三人接龙','续杯 → 双份浓缩 → 茶水接龙','连续传到三位伤员。队友的普攻能喝掉热茶。','第三杯'],
 broadcaster:['拆锁与回声','点名 → 等金锁 → 净化 → 给搭档大招','等锁出现再解。队友会自己出手，净化成功后再接大招。','双响'],
 guardian:['合拢两人','二举柜接伤害 → 一前顶 → 大招合拢','正面能减伤。蓄足抽屉再撞，把两人的脚拉向中线。','合柜'],
 custodian:['拦下突进','一拖地 → 看预警立刻竖板 → 大招分流','警示板拦第一段主动突进。敌人走过或绕开都能避开。','截停']
};
function person(id,side,x,z,stats,ratio=1,kind='hero'){
 const max=stats.health;
 return {id,side,kind,x,z,home:at(x,z),d:at(side==='ally'?1:-1,0),velocity:at(0,0),max,hp:max*ratio,stats,
   hit:-10,stride:0,died:-1000,attackT:0,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,
   hot:0,coffee:0,coffeeEnd:0,enhanced:0,haste:0,focus:0,expose:0,freeze:0,signed:0,opened:0};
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
   const stats=kind==='camp'?{health:650,armor:8,mr:8,attack:35,interval:1.1,range:2.8,speed:0}:U('stapler');
   const v=person(this.everyone.length,side,x,z,stats,hp,kind);
   this.everyone.push(v);(side==='ally'?this.allies:this.foes).push(v);return v;
  };
  const enemy=(x,z,hp)=>add('bot',x,z,hp),buddy=(x,z,hp)=>add('ally',x,z,hp),wall=(...params)=>this.walls.push(point(...params));
  switch(id){
   case 'printer':enemy(-.22,0,.8);enemy(5.18,-2.84);wall(2.61,-2.26,.92,3);break;
   case 'lecturer':enemy(.74,0);enemy(2.82,-1.81);enemy(4.62,2.33);break;
   case 'stapler':enemy(1.4,0);enemy(4.09,.22);enemy(6.84,-.65);break;
   case 'archer':enemy(2.32,0);enemy(-3.7,2.14);enemy(4.14,-2.76);wall(6.71,-2,.8,4);break;
   case 'courier':p.x=-5;enemy(1.74,0,.49);enemy(6.78,-2.13);add('bot',-4.87,-3.63,.8,'camp');wall(3.57,-3.66,2.92,.89);break;
   case 'mechanic':p.x=-5.35;add('bot',-5.39,2.03,1,'camp');enemy(3.09,.01);enemy(5.62,2.96);wall(-.41,-1.177,4.69,.98);wall(5.29,-.14,.87,3.18);break;
   case 'barista':p.x=-5.84;buddy(-2.72,.13,.20);buddy(.34,-1.37,.39);buddy(3.04,1.08,.43);enemy(6.76,-.23);break;
   case 'broadcaster':p.x=-5.34;buddy(.08,.39,.54);enemy(4.19,0);enemy(6.62,-2.42);break;
   case 'guardian':p.x=-5.73;enemy(-.49,0);enemy(2.91,-2.51);enemy(2.81,2.52);break;
   case 'custodian':p.x=-4.81;buddy(-6.52,.24,.49);enemy(.88,.34);enemy(1.58,-2.58);break;
  }
  p.home=pos(p);this.mana=p.stats.mana;this.ready=[0,0,0,0,0];this.timer=[];this.serial=0;
  this.marks={};this.gauge=0;this.meter=0;this.stockTime=0;this.lastStrike=-100;
  this.aura=[];this.stats=fresh();this.dir=at(0,0);this.goal=null;this.held=false;
  this.aim=null;this.selected=null;this.active=null;this.note='';this.noteEnd=0;this.ended=false;
  this.botNext=0;this.started=false;this.startT=0;this.nextShot=0;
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
  const def=super.getCast(slot);return slot===0?def:{...this.h.skills[slot],...def};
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
  if(blink)return this.walls.every(w=>wallDist(end,w)>r)?end:null;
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
  if(u.enhanced>this.t)return '扩音';
  if(u.hot>this.t)return '热茶';
  if(u.signed>this.t)return '包裹';
  if(u.expose>this.t)return '曝光';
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
   this.marks.belt=null;
   if(this.marks.show){this.marks.screen=null;this.marks.show=null;this.info('放映中断')}
  }
 }
 lock(u,type,seconds,rate=0){
  if(!alive(u))return 0;
  const t=this.t;
  let end=t+ticks(seconds);
  if(u.cleanUntil>t)return 0;
  if(type==='slow'){
   u.rate=u.slow>t?Math.max(u.rate,rate):rate;
   u.slow=Math.max(u.slow,end);return end-t;
  }
  if(type!=='silence'){
   if(u.immune>t)return 0;
   if(t>=u.lastStop+ticks(.35))u.startStop=t;
   const max=u.startStop+ticks(1.8);
   end=Math.min(max,end);
   if(end<=t)return 0;
   u.lastStop=Math.max(u.lastStop,end);
   if(end===max){u.protectAt=end}
  }
  if(type==='forced'||type==='stun'||type==='root'){
   if(u.motion&&!u.motion.forced)u.motion=null;
  }
  if(type!=='forced')u[type]=Math.max(end,u[type]);
  this.cancel(u,'行动中断',type);
  if(!isAlly(u))this.stats.controls++;
  return end-t;
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  if(!alive(u)||raw<=0)return 0;
  const {p,id,stats,marks:m,t}=this;
  const resist=type==='ap'?u.stats.mr:u.stats.armor;
  let value=type==='true'?raw:raw*100/(100+resist);
  if(u.kind==='camp'&&source===p&&this.jungle&&type!=='true')value*=1.3;
  if(!this.match&&u!==p&&isAlly(u)&&hero(u)&&hero(source)&&m.guard&&dist(u,p)<=3.6&&
     this.free(p,u,.1)&&dot(towards(p,source),m.guard.d)>=.5-eps){
   stats.blocked+=value*.16;value*=.84;this.fx('shield',.36,{a:pos(u),d:m.guard.d});
  }
  if(u===p){
   if(id==='guardian'&&hero(source)){
    this.meter+=value;
    const cap=p.max*.08;
    while(this.meter>=cap){
     if(this.gauge<3){this.gauge++;this.sound('drawer',p,.53,1+this.gauge*.088)}
     this.meter-=cap;
    }
    this.stockTime=t+ticks(9);
    if(m.guard&&dot(towards(p,source),m.guard.d)>=.5-eps){
     stats.blocked+=value*.32;value*=.68;
     this.fx('shield',.29,{a:shift(p,m.guard.d,1),d:m.guard.d});
     this.sound('latch',p,.49);this.win('格挡');
    }
   }
   stats.received+=Math.min(u.hp,value);
  }
  if(u===p||source===p){
   if(id==='mechanic')this.stockTime=t+ticks(10);
   if(id==='guardian')this.stockTime=t+ticks(9);
  }
  if(source===p&&!isAlly(u)){
   stats.hurt+=Math.min(u.hp,value);
   stats.damageBy[why]=(stats.damageBy[why]||0)+value;
   stats.landed.add(why);
  }
  const actual=Math.min(u.hp,value);
  u.hp=Math.max(0,u.hp-value);u.hit=t;
  this.float(u,(type==='ap'?'✧':'')+Math.round(value),isAlly(u)?'enemy':why==='副本'||why==='末班加急'||why==='连弹'?'heavy':type);
  if(!alive(u)){
   this.fx('out',.65,{a:pos(u)});u.died=t;u.motion=null;
   if(isAlly(source)&&!isAlly(u)){stats.knocks++;this.sound('cut',u,.42)}
   if(u===p){this.end('本轮倒下');return actual}
   if(this.selected===u)this.selected=null;
   if(m.copy?.target===u.id)m.copy=null;
   if(m.link?.target===u.id)m.link=null;
  }
  return actual;
 }
 heal(u,amount,cup=false){
  if(!alive(u))return 0;
  const gain=Math.min(u.max-u.hp,amount);
  if(gain<=0)return 0;
  u.hp+=gain;
  this.stats.restored+=gain;
  if(cup)u.hot=this.t+ticks(3);
  this.fx('heal',.76,{a:pos(u),target:u});this.float(u,'+'+Math.round(gain),'health');
  return gain;
 }
 end(text){
  this.buffer=null;this.ended=true;this.active=null;this.held=false;this.dir=at(0,0);this.goal=null;
  this.combat=initialCombat();this.timer.length=0;
  for(const v of this.everyone){v.motion=null;v.signed=v.hot=v.enhanced=v.coffeeEnd=v.expose=0}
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
  if(!isAlly(u)&&u.signed>this.t){
   u.walked+=delta;if(u.walked>=2.5-eps)this.openBox(u);
  }
  if(u===this.p){this.stats.moves+=delta;this.buildMomentum(prev,toward)}
 }
 walk(u,d,speed){
  const dir=norm(d),m=this.marks;
  let multiplier=1-(u.slow>this.t?u.rate:0);
  if(u.haste>this.t)multiplier*=1.2;
  if(isAlly(u)&&this.onDry(u))multiplier*=1.15;
  const called=this.entity(m.call?.target),linked=this.entity(m.link?.target);
  if(m.call&&isAlly(u)&&alive(called)&&dist(u,called)<=8&&this.visible(u,called)&&dot(dir,towards(u,called))>.5)multiplier*=1.12;
  if(u===this.p){
   if(m.guard)multiplier*=.85;
   if(m.road&&this.inRect(u,m.road)&&dot(dir,m.road.d)>.37)multiplier*=1.25;
   if(m.link&&linked&&dist(u,linked)>=5&&dist(u,linked)<=14&&dot(dir,towards(u,linked))>.5)multiplier*=1.12;
   if(!m.guard&&!this.active&&!m.belt)u.d=dir;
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
  const b=this.marks.board;
  if(!isAlly(u)&&hero(u)&&b&&!r.forced){
   const before=depth(b.a,b.d,current),after=depth(b.a,b.d,next);
   if(before*after<=eps&&abs(before-after)>eps){
    const hit=between(current,next,clamp(before/(before-after),0,1));
    if(abs(side(b.a,b.d,hit))<=2.5+eps){
     this.moveUnit(u,hit);this.marks.board=null;u.motion=null;
     this.harm(u,65+.25*this.self.attack,'ad','暂停通行');this.lock(u,'root',.65);
     this.fx('break',.54,{a:pos(u),d:b.d});this.sound('stop',u);this.win('截停');
     return;
    }
   }
  }
  this.moveUnit(u,next,!r.forced);
  if(r.effect)this.advanceSlide(u,current,r,through>=1);else if(r.along)r.along(u,current,r);
  if(u.motion===r&&through>=1){
   u.motion=null;r.final?.(u,r.crashed);
  }
 }
 cooldown(slot){return this.reCast(slot)?0:Math.max(0,(this.ready[slot]-this.t)/HZ)}
 aimInfo(slot,aim=null){
  const {p,id,marks:m,t}=this,rec=this.reCast(slot);
  const kind=slot===4?this.jungle?['camp',10]:['blink',8]:slot===0?['aa',this.self.range]:actionShape(id,slot);
  let [type,n,w=1.35]=kind;
  const a=pos(p);
  let target=null,reason='';
  const own=type==='friend',dagger=type==='camp';
  let list=own?this.allies:dagger?this.foes.filter(u=>u.kind==='camp'):this.live;
  if(own&&id==='broadcaster'&&slot===3)list=list.filter(u=>u!==p);
  if(id==='courier'&&slot===3)list=list.filter(hero);
  if(!aim&&own&&this.preferred&&alive(this.preferred)&&list.includes(this.preferred)&&dist(a,this.preferred)<=n&&this.visible(p,this.preferred))aim={target:this.preferred.id};
  if(!aim&&own&&id==='barista'&&slot===2&&this.allies.some(u=>u!==p&&u.hot>t&&dist(p,u)<=n&&this.visible(p,u)))list=list.filter(u=>u.hot>t);
  if(aim?.target!=null&&(own||dagger||type==='pick'||type==='aa')){
   const chosen=this.entity(aim.target);
   if(!alive(chosen)||!list.includes(chosen)||dist(a,chosen)>n||!this.visible(a,chosen))reason='目标超距或不可选';
   else target=chosen;
  }else if(own){
   const opt=list.filter(u=>alive(u)&&dist(a,u)<=n+eps&&this.visible(p,u));
   if(aim)target=opt.sort((x,y)=>dist(aim,x)-dist(aim,y))[0];
   else if(id==='broadcaster'){
    target=slot===2&&opt.some(u=>cc(u,t))?this.closest(p,opt,n,'status'):this.closest(p,opt.filter(u=>u!==p),n)||opt[0];
   }else target=this.closest(p,opt,n,'life');
  }else if(type==='pick'||type==='aa'||dagger){
   if(aim)target=list.filter(u=>alive(u)&&dist(a,u)<=n+eps&&this.visible(p,u)).sort((x,y)=>dist(aim,x)-dist(aim,y))[0];
   else target=this.auto(list,n);
  }else target=this.auto(list.filter(hero))||this.auto(list);
  if((own||type==='pick'||type==='aa'||dagger)&&!target&&!reason)reason=own?'没有可选队友':dagger?'靠近野怪才能惩戒':'需要靠近可见目标';
  return this.intent(slot,aim,target,reason);
 }
 request(slot,aim,quiet=false){
  const {id,t,p,marks:m}=this;
  const fail=s=>{if(!quiet)this.info(s,.94);return false};
  if(!Number.isInteger(slot)||slot<0||slot>4||this.ended||!alive(p))return false;
  if(p.stun>t||p.motion?.forced)return fail('暂时无法行动');
  if(p.silence>t&&slot>0)return fail('沉默中');
  if(this.active||p.motion||m.show||this.combat.lockUntil>t&&slot!==4){
   const ready=Math.max(this.active?.until||0,this.combat.lockUntil,
     p.motion?p.motion.start+p.motion.steps:0);
   if(!quiet&&slot>0&&slot<4&&!m.show&&ready>=t&&ready<=t+5&&slot!==this.active?.slot){
    this.buffer={slot,aim:aim&&{x:aim.x,z:aim.z,target:aim.target},until:t+9};return true;
   }
   return fail(m.show?'走动可提前收幕':'等当前动作完成');
  }
  if(this.cooldown(slot)>0)return fail('还需 '+this.cooldown(slot).toFixed(1)+' 秒');
  const act=this.aimInfo(slot,aim),def=this.getCast(slot),rec=act.rec;
  if(act.reason)return fail(act.reason);
  if(rec==='收柜'){m.guard=null;this.info('已收柜');this.sound('latch');return true}
  if(rec==='停印'){m.belt=null;this.info('提前停印');this.sound('unfold');return true}
  act.moves=act.type==='blink'||mobileCast(id,slot);
  if(act.moves&&p.root>t)return fail('定身中，暂时不能移动');
  if(!rec&&this.mana<def.cost)return fail('法力不足，重练可补满');
  this.buffer=null;this.start();
  this.stats.acts[slot]++;this.stats.used.add(names[slot]);
  if(slot>0){this.noteEnd=0;this.goal=null}
  if(slot>0&&id==='guardian')m.guard=null;
  if(!rec){
   this.mana-=def.cost;
   this.ready[slot]=t+ticks((this.assist&&slot>0?Math.min(3.3,def.cd):def.cd));
  }
  this.prepare(act,def);
  if(slot>0||!m.guard)p.d=act.d;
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
   if(!alive(u)||!this.visible(p,u)||dist(p,u)>(m.belt?12:this.self.range)+eps||m.belt&&!strip(p,m.belt.d,u,12,3))return;
   return this.attack(p,u);
  }
  if(slot===4){
   if(this.jungle&&alive(u)){this.harm(u,720,'true','惩戒');this.heal(p,100);this.fx('break',.32,{a:pos(u),d:v.d})}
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
   if(u.coffeeEnd<=t)u.coffee=0;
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
   }else if(id==='custodian'&&a){
    this.info('对手准备冲刺 · 立起警示板',.98);this.sound('latch',a,.65);
    const d=towards(a,alive(friend)?friend:p),b=shift(a,d,7.73);
    this.fx('incoming',.93,{a:pos(a),b,d});
    this.after(.93,()=>{
     if(!this.canWalk(a))return;
     this.divide(a,d,7.73,.39,()=>{
      if(alive(friend)&&dist(a,friend)<2.1)this.harm(friend,117,'ad','冲刺',a);
     },false,'charge');
    },a);
    this.botNext=t+ticks(6.73);
   }else if(id==='guardian'&&a){
    if(a.stun<=t&&dist(a,p)<=10&&this.visible(a,p)){
     this.fx('foe',.28,{a:pos(a),b:pos(p)});this.sound('gear',a,.34,.78);
     this.after(.17,()=>this.harm(p,110,'ad','陪练直击',a),a);
    }
    this.botNext=t+ticks(.73);
   }else this.botNext=t+ticks(3);
  }
  if(t>=this.nextShot&&this.mobileEnemy){
   const u=this.closest(p,this.live.filter(hero),10);
   if(u&&u.stun<=t){
    const victim=this.closest(u,this.allies,10);
    if(id==='archer'&&m.pin&&dist(u,m.pin.a)<=6&&this.visible(u,m.pin.a)){
     m.pin.hp--;this.fx('foe',.23,{a:pos(u),b:m.pin.a});this.sound('binder',m.pin.a,.51);
    }else if(victim){
     this.fx('foe',.3,{a:pos(u),b:pos(victim)});
     this.after(.18,()=>this.harm(victim,58,'ad','陪练反击',u),u);
    }
   }
   this.nextShot=t+ticks(1.36);
  }
  for(const actor of this.allies.slice(1)){
   if(!alive(actor)||actor.stun>t||actor.attackT>t||actor.motion)continue;
   const u=this.closest(actor,this.live,10);
   if(!u)continue;
   actor.attackT=t+ticks(1.31/(actor.coffeeEnd>t&&actor.coffee>0?1.3:1));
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
  if((moving>.01||this.goal)&&this.canWalk(p)&&(!this.active||m.show)&&!m.belt){
   if(m.show){m.show=m.screen=null;this.active=this.recent=null;this.info('走动打断放映')}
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
  if(m.belt||this.held)this.request(0,null,true);
  if(this.assist)this.mana=this.self.mana;
  else this.mana=Math.min(this.self.mana,this.mana+4/HZ);
  p.hp=Math.min(p.max,p.hp+2/HZ);
  if(!this.live.some(hero)&&!p.motion&&!m.ticket&&!m.corner&&!this.active&&!this.ended&&!m.show&&this.t-this.foes.filter(hero).reduce((v,u)=>Math.max(v,u.died),0)>38)this.end('已清场');
 }
 label(){
  const {p,t,marks:m,id}=this;
  const remain=end=>Math.max(0,(end-t)/HZ).toFixed(1)+' 秒';
  return ({
   printer:m.copy?'副本 '+remain(m.copy.end):'无副本',
   lecturer:m.show?'放映中':m.screen?'幕布 '+remain(m.screen.end):'待架幕',
   stapler:'进纸 '+this.gauge+'/3'+(m.belt?' · 连印':this.atDesk()?' · 台内':''),
   archer:(m.pin?.high?'满张':'连射 '+this.gauge+'/3')+(m.pin?' · 已落夹':''),
   courier:m.ticket?'返程 '+remain(m.ticket.end):'无回执',
   mechanic:m.overdrive?'过载 '+remain(m.overdrive.end):'气压 '+this.gauge+'/3'+(m.corner?' · 贴墙':''),
   barista:'热茶 '+this.allies.filter(u=>u.hot>t).length+' 杯',
   broadcaster:this.allies.some(u=>u.enhanced>t)?'待扩音':this.allies.some(u=>cc(u,t))?'可以解控':m.link?'已连线':'待连线',
   guardian:'档案 '+this.gauge+'/3'+(m.guard?' · 正面':''),
   custodian:m.board?'警示板 '+remain(m.board.end):m.wipe?'可吸水':'干路 '+this.meter.toFixed(1)+'/3'
  })[id];
 }
 snapshot(){
  const {id,t,p,stats,marks}=this;
  return {id,t,hp:p.hp,mp:this.mana,point:pos(p),foes:this.foes.map(u=>[u.hp,u.x,u.z,this.status(u)]),
   friends:this.allies.slice(1).map(u=>[u.hp,u.x,u.z,this.status(u)]),
   marks:Object.keys(marks).filter(x=>marks[x]),gauge:this.gauge,state:this.label(),active:this.active?.name,stats:{...stats,landed:[...stats.landed],used:[...stats.used]},note:this.note,ended:this.ended};
 }
}
