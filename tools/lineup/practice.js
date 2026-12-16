// A local, deterministic, level-four combat laboratory. Geometry is world-space,
// never a pixel distance. Presentation only consumes snapshots and cue messages.
export const HZ=30,ticks=seconds=>Math.ceil(seconds*HZ-1e-7);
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
export const strip=(o,d,target,n,w,start=0)=>depth(o,d,target)>=start-eps&&depth(o,d,target)<=start+n+eps&&abs(side(o,d,target))<=w*.5+eps;
export const square=(o,u,r)=>Math.max(abs(o.x-u.x),abs(o.z-u.z))<=r+eps;
const between=(a,b,f)=>at(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f);
export function onSegment(a,b,x){
 const d=sub(b,a);
 return dist(between(a,b,clamp(dot(sub(x,a),d)/(dot(d,d)||1),0,1)),x);
}
const insideTri=(a,b,c,v)=>{
 const sign=(p,q)=>side(p,sub(q,p),v),arr=[sign(a,b),sign(b,c),sign(c,a)];
 if(abs(side(a,sub(b,a),c))<eps)return onSegment(a,b,v)<eps||onSegment(b,c,v)<eps;
 return arr.every(s=>s>=-eps)||arr.every(s=>s<=eps);
};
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
const params={
 printer:[['place',11,3.6],['dir',4,3],['place',12,4.4]],
 lecturer:[['screen',10,8],['reel',4,8],['project',9.6,8]],
 stapler:[['place',3,5],['dir',4,2],['dir',12,3]],
 archer:[['pin',8,3.2],['dash',4.2,1.2],['triangle',7,1.2]],
 courier:[['dash',6.5,2],['pick',3.4],['pick',5]],
 mechanic:[['dir',3.8,2.8],['dash',5,2],['dir',5.5,4]],
 barista:[['friend',10],['friend',9],['friend',10]],
 broadcaster:[['dir',11,2.2],['friend',10],['friend',11]],
 guardian:[['dash',5.8,2.4],['brace',3.6],['dir',5,8]],
 custodian:[['dir',6,3.6],['block',1.5,5],['dir',8,7]]
};
const names=['普攻','一技能','二技能','大招','通用'];
const isAlly=u=>u.side==='ally',hero=u=>u.kind==='hero';
const alive=u=>u&&u.hp>0;
const cc=(u,t)=>['root','stun','silence','slow'].some(tag=>u[tag]>t);
export const drills={
 printer:['压中副本','留底 → 退件 → 点大招追到原身','把人推出落点后，点大招会优先吸附纸张。','传伤'],
 lecturer:['连续曝光','架幕 → 转向 → 站住逐排放映','大招首排前就能被打断，播出后走动也会收幕。','定身'],
 stapler:['打到后排','铺台 → 长按普攻 → 连印 → 撤台','连印自动向前出纸。用二技能提前退台会消耗当前齿数。','透印'],
 archer:['同人两弹','放夹 → 普攻 → 侧跳 → 三角回弹','点按用脚印，拖动改第三点。只有三条边有伤害。','二弹'],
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
export class Drill {
 constructor(id,{mobileEnemy=false,assist=false,emit=()=>{}}={}){
  this.id=id;this.h=globalThis.O99_ROSTER.heroes[id];this.t=0;
  this.mobileEnemy=mobileEnemy;this.assist=assist;this.emit=emit;
  const U=globalThis.O99_TRIALS.unit;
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
  this.marks={};this.gauge=0;this.meter=0;this.stockTime=0;this.campCount=0;this.lastStrike=-100;
  this.aura=[];this.stats=fresh();this.dir=at(0,0);this.goal=null;this.held=false;
  this.aim=null;this.selected=null;this.active=null;this.note='';this.noteEnd=0;this.ended=false;
  this.botNext=0;this.started=false;this.startT=0;this.nextShot=0;
 }
 get actor(){return this.id}
 get jungle(){return this.id==='courier'||this.id==='mechanic'}
 get seconds(){return (this.t-this.startT)/HZ}
 get live(){return this.foes.filter(alive)}
 get self(){return this.p.stats}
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
  return slot===0?{name:'普攻',cost:0,cd:this.self.interval,wind:.16}:this.h.skills[slot];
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
  if(this.active&&(kind==='stun'||kind==='forced'||kind==='silence'&&this.active.slot>0||kind==='root'&&this.active.moves)){
   this.active=null;this.info(reason);this.fx('deny',.31,{a:pos(u)});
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
   if(m.copy?.target===u)m.copy=null;
   if(m.link?.target===u)m.link=null;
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
  this.ended=true;this.active=null;this.held=false;this.dir=at(0,0);this.goal=null;
  this.marks={};this.timer.length=0;
  for(const v of this.everyone){v.motion=null;v.signed=v.hot=v.enhanced=v.coffeeEnd=v.expose=0}
  this.info(text+' · 重练可恢复状态',10);
 }
 splitPath(o,d,n,r=.56){return this.limit(o,shift(o,d,n),r)}
 inRect(u,obj){return obj&&strip(obj.a,obj.d,u,obj.n,obj.w,obj.begin||0)}
 atDesk(){return this.marks.desk&&square(this.marks.desk.a,this.p,2.5)}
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
  if(u===this.p){
   this.stats.moves+=delta;
   if(this.id==='custodian'&&this.readyDry<=this.t&&!this.marks.wipe&&this.onDry(prev)&&this.onDry(toward)){
    this.meter+=delta;
    if(this.meter>=3-eps){this.meter=0;this.marks.wipe={end:this.t+ticks(4)};this.sound('wake',u,.62);this.win('吸水')}
   }
  }
 }
 readyDry=0;
 onDry(u){return this.marks.dry?.some(obj=>this.inRect(u,obj))}
 walk(u,d,speed){
  const dir=norm(d),m=this.marks;
  let multiplier=1-(u.slow>this.t?u.rate:0);
  if(u.haste>this.t)multiplier*=1.2;
  if(isAlly(u)&&this.onDry(u))multiplier*=1.15;
  if(m.call&&isAlly(u)&&alive(m.call.target)&&dist(u,m.call.target)<=8&&this.visible(u,m.call.target)&&dot(dir,towards(u,m.call.target))>.5)multiplier*=1.12;
  if(u===this.p){
   if(m.guard)multiplier*=.85;
   if(m.road&&this.inRect(u,m.road)&&dot(dir,m.road.d)>.37)multiplier*=1.25;
   if(m.link&&dist(u,m.link.target)>=5&&dist(u,m.link.target)<=14&&dot(dir,towards(u,m.link.target))>.5)multiplier*=1.12;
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
  this.moveUnit(u,next,!r.forced);if(r.along)r.along(u,current,r);
  if(u.motion===r&&through>=1){
   u.motion=null;r.final?.(u,r.crashed);
  }
 }
 openBox(u){
  if(u.signed<=this.t||!alive(u))return;
  u.signed=0;this.harm(u,72+.38*this.self.attack,'ad','拆包');this.lock(u,'slow',.8,.30);
  this.fx('boxopen',.46,{a:pos(u)});this.sound('tear',u,.8);this.win('拆包');
 }
 reCast(slot){
  const {id,marks:m,t}=this;
  if(id==='stapler'&&slot===3&&m.belt)return '停印';
  if(id==='guardian'&&slot===2&&m.guard)return '收柜';
  if(id==='courier'&&slot===1&&m.ticket&&t<=m.ticket.end)return '返程';
  if(id==='mechanic'&&slot===2&&m.corner&&t<m.corner.end)return '折出';
  return '';
 }
 cooldown(slot){return this.reCast(slot)?0:Math.max(0,(this.ready[slot]-this.t)/HZ)}
 aimInfo(slot,aim=null){
  const {p,id,marks:m,t}=this,rec=this.reCast(slot);
  const kind=slot===4?this.jungle?['camp',10]:['blink',8]:slot===0?['aa',this.self.range]:params[id][slot-1];
  let [type,n,w=1.35]=kind;
  const a=pos(p);
  let target=null,reason='',path=null;
  const own=type==='friend',dagger=type==='camp';
  let list=own?this.allies:dagger?this.foes.filter(u=>u.kind==='camp'):this.live;
  if(own&&id==='broadcaster'&&slot===3)list=list.filter(u=>u!==p);
  if(id==='courier'&&slot===3)list=list.filter(hero);
  if(!aim&&own&&this.preferred&&alive(this.preferred)&&list.includes(this.preferred)&&dist(a,this.preferred)<=n&&this.visible(p,this.preferred))aim={target:this.preferred.id};
  if(!aim&&own&&id==='barista'&&slot===2&&this.allies.some(u=>u!==p&&u.hot>t&&dist(p,u)<=n&&this.visible(p,u)))list=list.filter(u=>u.hot>t);
  if(aim?.target!=null&&(own||dagger||type==='pick'||type==='aa')){
   const chosen=this.everyone[aim.target];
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
  let d=towards(a,aim||target||shift(a,p.d,n),p.d),b=shift(a,d,n);
  if(target&&(own||type==='aa'||type==='pick'||dagger)){b=pos(target);d=towards(p,b,p.d)}
  if(type==='place'||type==='screen'||type==='pin'||type==='blink'){
   const dest=aim||target||b;
   b=shift(a,d,Math.min(n,dist(a,dest)));
   if(!aim&&id==='printer'&&slot===3&&m.copy&&dist(m.copy.a,p)<=12)b=pos(m.copy.a);
   if(!aim&&id==='stapler'&&slot===1)b=pos(p);
   if(!aim&&id==='archer'&&slot===1){
    const enemy=this.auto(list.filter(u=>hero(u)&&dist(u,p)>4),8);
    if(enemy)b=pos(enemy);
   }
   if(id==='printer'&&slot===3&&m.copy&&dist(m.copy.a,b)<1.22&&dist(p,m.copy.a)<=12)b=pos(m.copy.a);
   d=towards(p,b,p.d);
   const landing=this.limit(a,b,type==='blink'?.56:.02,true);
   if(!landing||dist(a,b)>n+eps||type!=='blink'&&!this.visible(a,b))reason='落点被墙挡住或超距';
   if(landing)b=landing;
  }
  if(type==='reel'){
   if(m.screen){
    Object.assign(a,m.screen.a);d=aim?towards(a,aim,m.screen.d):unit(angle(m.screen.d)+.34);
    b=shift(a,d,4);
   }
  }
  if(type==='project'){
   if(m.screen&&dist(a,m.screen.a)<=12){Object.assign(a,m.screen.a);d=m.screen.d}
   else Object.assign(a,shift(a,d,3));
   n=6.6;b=shift(a,d,n);
  }
  if(type==='triangle'){
   const pin=m.pin?.a,foot=aim||m.heel?.a;
   if(!pin)reason='先放燕尾夹';
   else if(!foot)reason='侧跳留脚印或拖出第三点';
   else {
    b=shift(a,towards(a,foot),Math.min(7,dist(a,foot)));
    path=[pos(pin),a,b,pos(pin)];
    if(abs(side(a,sub(pin,a),b))<8-eps)reason='三角太窄，向侧面拖动';
    if(path.slice(1).some((v,i)=>!this.visible(v,path[i])))reason='三角边不能穿墙';
   }
  }
  if(type==='dash'){
   if(id==='archer'&&!aim){d=at(0,1)}
   if(id==='mechanic'&&!aim)d=rec?at(-.57,.8216):at(1,0);
   if(id==='mechanic'&&rec){
    n=5.5;
    if(!this.gauge)reason='折出还缺一格气压';
    else if(dist(m.corner.a,p)>3)reason='已经离开借力点';
   }
   if(id==='courier'&&rec){
    d=towards(a,m.ticket.a);n=dist(a,m.ticket.a);
    if(t<m.ticket.ready)reason='回执尚未生效';
    if(n>10)reason='超出返程距离';
   }
   b=this.splitPath(a,d,n);
   if(dist(a,b)<.08)reason='当前方向没有落点';
  }
  if(type==='block'){b=shift(a,d,1.5)}
  if(id==='stapler'&&slot===2&&!aim){d=at(-d.x,-d.z);b=shift(a,d,n)}
  if(id==='stapler'&&slot===3&&!rec&&!this.atDesk())reason='先在工位内站稳';
  if(id==='courier'&&slot===3&&target&&!this.free(a,target,.56))reason='直线被墙挡住';
  if(id==='mechanic'&&slot===1&&!aim&&target&&dist(p,target)>3.8){
   target=this.auto(this.live,3.8)||target;d=towards(a,target);b=shift(a,d,n);
  }
  if(type==='aa'&&m.guard)reason='先收柜才能普攻';
  if(type==='aa'&&m.belt){
   reason='';d=m.belt.d;target=this.leading(a,d);
   if(!target)reason='出纸槽里没有目标';else b=pos(target);
  }
  if(['收柜','停印'].includes(rec))reason='';
  return {id,slot,type,a,b,n,w,d,target,reason,path,rec,origin:pos(p)};
 }
 leading(a,d){return this.live.filter(u=>strip(a,d,u,12,3)&&this.visible(a,u)).sort((x,y)=>depth(a,d,x)-depth(a,d,y)||x.id-y.id)[0]}
request(slot,aim,quiet=false){
  const {id,t,p,marks:m}=this;
  const fail=s=>{if(!quiet)this.info(s,.94);return false};
  if(!Number.isInteger(slot)||slot<0||slot>4||this.ended||!alive(p))return false;
  if(p.stun>t||p.motion?.forced)return fail('暂时无法行动');
  if(p.silence>t&&slot>0)return fail('沉默中');
  if(this.active||p.motion||m.show)return fail(m.show?'走动可提前收幕':'等当前动作完成');
  if(this.cooldown(slot)>0)return fail('还需 '+this.cooldown(slot).toFixed(1)+' 秒');
  const act=this.aimInfo(slot,aim),def=this.getCast(slot),rec=act.rec;
  if(act.reason)return fail(act.reason);
  if(rec==='收柜'){m.guard=null;this.info('已收柜');this.sound('latch');return true}
  if(rec==='停印'){m.belt=null;this.info('提前停印');this.sound('unfold');return true}
  act.moves=act.type==='dash'||act.type==='blink'||(id==='courier'&&slot===3);
  if(act.moves&&p.root>t)return fail('定身中，暂时不能移动');
  if(!rec&&this.mana<def.cost)return fail('法力不足，重练可补满');
  this.start();
  this.stats.acts[slot]++;this.stats.used.add(names[slot]);
  if(slot>0){this.noteEnd=0;this.goal=null}
  if(slot>0&&id==='guardian')m.guard=null;
  if(!rec){
   this.mana-=def.cost;
   const haste=slot===0?(id==='stapler'?this.gauge*.07+(m.belt?.3:0):0)+(p.coffee>0&&p.coffeeEnd>t?.3:0):0;
   this.ready[slot]=t+ticks((this.assist&&slot>0?Math.min(3.3,def.cd):def.cd)/(1+haste));
  }else if(id==='mechanic'){m.corner=null;this.gauge--}else if(id==='courier')m.ticket=null;
  if(id==='mechanic'&&slot===1&&this.gauge>0){this.gauge--;act.paid=1}
  if(id==='mechanic'&&slot===3){act.paid=Math.min(2,this.gauge);this.gauge-=act.paid}
  if(id==='stapler'&&slot===2){act.paid=this.gauge;this.gauge=0;m.desk=m.belt=null}
  if(id==='archer'&&slot===3)act.pin=m.pin;
  if(id==='lecturer'&&slot===2&&m.screen)act.angle=angle(m.screen.d);
  act.name=rec||def.name;act.start=t;act.until=t+ticks(rec==='返程'?0:def.wind);
  if(slot>0||!m.guard)p.d=act.d;
  this.recent=act;this.active=act;
  if(slot===0){
   this.sound(({stapler:'staple',archer:'tension',mechanic:'socket',barista:'beans',broadcaster:'mic',guardian:'shoulder',custodian:'squeegee'})[id]||'swing',p,.42,.93+.044*(this.stats.acts[slot]%4));
  }else if(slot===4)this.sound('swing',p,.71,1.42);
  else {
   const intro=({printer:['','page','reject','ratchet'],lecturer:['','stand','film','bulb'],
    stapler:['','tray','unfold','gear'],archer:['','hop','hop','tension'],courier:['',rec?'return':'ticket','parcel','express'],
    mechanic:['','socket','valve','pressure'],barista:['','porcelain','beans','porcelain'],
    broadcaster:['','mic','station','channel'],guardian:['','rollers','cabinet','latch'],
    custodian:['','squeegee','paddle','split']})[id][slot];
   this.sound(intro,p,slot===3?.91:.72);
   if(act.type!=='friend'&&act.type!=='reel'&&id==='lecturer'&&slot===3)m.show={act,end:t+ticks(1.6)+1};
  }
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
  if(v.type==='friend'||v.type==='pick'){
   if(!alive(u)||!this.visible(p,u)||dist(p,u)>v.n+eps){this.info('目标离开，'+name+'落空');return}
  }
  this[id](v);
 }
 attack(actor,u){
  const {p,id,t,marks:m,self:s}=this;
  const a=pos(actor),b=pos(u),d=towards(a,b);
  const self=actor===p;
  const eff=self?id:'friend';
  const full=actor.hot>t,quick=actor.coffeeEnd>t&&actor.coffee>0;
  const why=self?'普攻':'同事普攻';
  const hit=actor.stats.attack+(self&&this.atDesk()?12+3+.10*s.attack:0);
  this.fx('strike',.23,{a,b,d,style:eff,boost:!!(self&&m.belt)});
  if(!self)this.sound('paperhit',u,.27,1.3);
  this.harm(u,hit,'ad',why,actor);
  if(full){
   actor.hot=0;const f=quick&&actor.coffee===2?2:1;
   this.heal(actor,(56+.15*s.power)*f);this.sound('sip',actor,.72);this.win(f===2?'双饮':'饮茶');
  }
  if(quick)actor.coffee--;
  if(actor.enhanced>t&&hero(u)&&dist(actor,p)<=15){
   actor.enhanced=0;
   this.harm(u,Math.min(hit*.28,115+.25*s.power),'ap','扩音');
   this.fx('echo',.79,{a,b});this.sound('echo',u,.976);
   this.win('回声');
   if(this.stats.badges.includes('解控'))this.win('双响');
  }
  if(!self)return;
  switch(id){
   case 'stapler':{
    this.gauge=Math.min(3,this.gauge+1);this.lastStrike=t;m.anchor=pos(p);
    if(this.gauge===3)this.win('满齿');
    const belt=m.belt,dir=belt?belt.d:d;
    if(!belt&&(!this.atDesk()||this.gauge<3))break;
    for(const v of this.live){
     if(v===u||!this.visible(p,v))continue;
     if(belt?strip(a,dir,v,12,3)&&depth(a,dir,v)>=depth(a,dir,u):strip(u,d,v,3,2)){
      this.harm(v,s.attack*(belt?.46:.3),'ad',belt?'整版连印':'折页');
      this.fx('paper',.27,{a:b,b:pos(v),d:dir});
      this.sound('paperhit',v,.28,1.04);
      if(belt&&this.gauge===3)this.win('透印');
     }
    }
    break;
   }
   case 'archer':
    if(m.pin&&m.pin.high){
     m.pin.high=false;m.pin.reset=false;
     if(dist(m.pin.a,u)<=11&&this.visible(m.pin.a,u)){
      this.fx('snap',.22,{a:m.pin.a,b});this.harm(u,.55*s.attack,'ad','拉满');this.sound('snap',b,.79);this.win('拉满');
     }
    }break;
   case 'courier':
    if(u.kind==='camp')this.openBox(u);
    if(!(u.cool>t)&&(u.kind==='camp'||!this.live.some(v=>v!==u&&hero(v)&&dist(v,u)<=4&&this.visible(p,v)))){
     u.cool=t+ticks(5);
     this.harm(u,64,'ad','专人专送');this.fx('solo',.38,{a:b});this.sound('cut',b,.74,1.13);
     if(u.kind==='camp')this.heal(p,54);
     else this.win('落单');
    }break;
   case 'mechanic':
    if(t-this.lastStrike>=ticks(.65)){
     this.gauge=Math.min(3,this.gauge+1);this.lastStrike=t;
     this.sound('latch',p,.65,.82+.14*this.gauge);if(this.gauge===3)this.win('满压');
    }
    this.campCount=u.kind==='camp'?this.campTarget===u?this.campCount+1:1:0;this.campTarget=u;
    if(this.campCount&&this.campCount%3===0){this.heal(p,81);this.win('野怪续航')}
    break;
   case 'custodian':
    if(m.wipe){this.heal(p,64);p.slow=0;m.wipe=null;this.readyDry=t+ticks(5);this.sound('wake',p);this.win('擦除')}
    break;
  }
 }
 printer({slot,a,b,d,w,n}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   this.fx('stamp',.47,{a:b,small:true});this.sound('seal',b);
   const targets=this.live.filter(u=>square(b,u,w/2)).sort((l,r)=>dist(b,l)-dist(b,r)||l.id-r.id);
   for(const u of targets)this.harm(u,127+.55*s.power,'ap','留底');
   const target=targets.find(u=>hero(u)&&alive(u));
   if(target){m.copy={a:b,target,end:t+ticks(3.2),grace:t,blocked:0};this.win('副本')}
  }else if(slot===2){
   this.fx('push',.34,{a,b,d,w});
   const hits=this.live.filter(u=>strip(a,d,u,n,w));
   if(hits.length)this.sound('hit',hits[0],.51);
   for(const u of hits){
    this.harm(u,62+.25*s.power,'ap','退件');
    if(m.copy?.target===u){m.copy.end+=ticks(.8);m.copy.grace=t+ticks(.6)}
    this.divide(u,d,2,.21);
   }
  }else{
   this.fx('stamp',.68,{a:b,small:false});this.sound('stamp',b,1.11);
   const best=m.copy&&square(b,m.copy.a,w/2)?m.copy.target:null;
   for(const u of this.live){
    if(u===best){
     this.fx('carbon',.4,{a:b,b:pos(u)});
     this.harm(u,545+1.8*s.power,'ap','副本');this.sound('imprint',u,.71);this.win('传伤');
    }else if(square(b,u,w/2))this.harm(u,260+.9*s.power,'ap','终审落印');
   }
   if(best)m.copy=null;
  }
 }
 lecturer(act){
  const {slot,b,d,start}=act,{p,t,marks:m,self:s}=this;
  const expose=(u,damage,tag)=>{
   this.harm(u,damage,'ap',tag);
   if(u.freeze>this.t||!alive(u))return;
   if(u.expose>this.t){
    u.expose=0;u.freeze=this.t+ticks(6);this.harm(u,48+.3*s.power,'ap','连续曝光');
    if(this.lock(u,'root',.7)>0)this.win('定身');
    this.fx('freeze',.58,{a:pos(u)});this.sound('freeze',u,.66);
   }else u.expose=this.t+ticks(2.5);
  };
  if(slot===1){
   m.screen={a:b,d,end:t+ticks(6),start:t};this.fx('screen',.45,{a:b,d});
   this.sound('frame',b,.61);
   for(const u of this.live)if(strip(b,d,u,2,8,-1))expose(u,131+.5*s.power,'架幕');
  }else if(slot===2){
   const prev=m.screen?.d,loc=m.screen?.a||pos(p),delta=prev?turn(angle(prev),angle(d)):0;
   if(prev){m.screen.end+=ticks(1.5);m.screen.d=d}
   this.fx('slide',.31,{a:loc,prev,d,delta});
   for(const u of this.live){
    if(dist(loc,u)>4+eps)continue;
    const x=towards(loc,u);
    if(!prev&&dot(d,x)>=Math.SQRT1_2||prev&&[1,-1].some(k=>{
     const diff=turn(angle(prev)+k*Math.PI*.5,angle(x));
     return diff*delta>=-eps&&abs(diff)<=abs(delta)+eps;
    }))this.harm(u,86+.4*s.power,'ap','换片');
   }
  }else{
   const seq=m.show;if(!seq)return;
   const a=act.a;
   m.screen={a,d,start:t,end:seq.end};
   for(let j=0;j<3;j++)this.after(.50+.55*j,()=>{
    if(m.show!==seq)return;
    const middle=shift(a,d,1+j*2);
    this.fx('slice',.39,{a:middle,d,j});this.sound('sweep'+j,middle,.9);
    for(const u of this.live)if(strip(middle,d,u,3.2,8,-1.6))expose(u,128+.45*s.power,'逐帧放映');
    if(j===2)m.show=m.screen=null;
   },p,start);
  }
 }
stapler({slot,a,b,d,w,n,paid}){
  const {p,t,marks:m}=this;
  if(slot===1){
   m.desk={a:b,start:t,end:t+ticks(6)};this.fx('fold',.4,{a:b});this.sound('latch',p,.68);
  }else if(slot===2){
   m.road={a,d,n,w,paid,end:t+ticks(1.2),caught:new Set()};this.fx('unfold',.26,{a,b,d});
   if(paid)this.win('撤台');
  }else if(this.atDesk()){
   m.belt={d,start:t,end:t+ticks(3.2)};this.sound('gear',p,.59,.84);
  }else this.info('已走出工位');
 }
 archer(act){
  const {a,b,d,slot,path,start}=act,{p,t,marks:m,self:s}=this;
  if(slot===1){
   m.pin={a:b,start:t,end:t+ticks(7),hp:2,high:dist(p,b)>=4,reset:true,blocked:0};
   this.fx('binder',.26,{a,b});this.sound('binder',b);
   for(const u of this.live)if(dist(u,b)<=1.6)this.harm(u,88+.45*s.attack,'ad','燕尾夹');
  }else if(slot===2){
   m.heel={a,start:t,end:t+ticks(2.5)};
   const pin=m.pin;
   this.divide(p,d,4.2,.23,()=>{
    if(pin&&pin===m.pin&&dist(pin.a,p)>=4)pin.high=true;
    this.sound('step',p,.78);
   },false,'leap',(_,prev,motion)=>{
    if(!pin||pin!==m.pin)return;
    for(const u of this.live)if(!motion.seen.has(u)&&insideTri(pin.a,prev,p,u)){
     motion.seen.add(u);this.harm(u,65+.4*s.attack,'ad','侧跳');
    }
   },b);
   if(pin)this.fx('fan',.46,{a,b,c:pin.a});
  }else{
   if(!m.pin||m.pin!==act.pin){this.info('夹子已拆，弹带失效');return}
   m.pin=null;const hits=new Map();
   this.fx('triangle',.86,{path});
   for(let j=0;j<3;j++)this.after([.47,.75,1.03][j],()=>{
    const l=path[j],r=path[j+1];
    this.fx('rebound',.28,{a:l,b:r,d:towards(l,r)});this.sound('twang'+j,r,.85);
    for(const u of this.live){
     const count=hits.get(u)||0;
     if(count>=2||onSegment(l,r,u)>.6+eps)continue;
     hits.set(u,count+1);this.harm(u,(125+.7*s.attack)*(count?.5:1),'ad',count?'连弹':'三角回弹');
     this.sound('snap',u,.55,1.16-.15*count);
     if(count)this.win('二弹');
    }
   },p,start);
  }
 }
 courier({slot,a,b,d,rec,target:u}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   if(rec){
    this.divide(p,d,10,.2,()=>{
     this.sound('ticket',p,.89,1.24);
     if(dist(p,b)<.1&&this.stats.badges.includes('加急'))this.win('折返');
    },false,'back',null,b);return;
   }
   m.ticket={a,start:t,ready:t+ticks(.35),end:t+ticks(3)};
   this.sound('express',p,.91);
   this.divide(p,d,6.5,.21,null,false,'rush',(_,prev,r)=>{
    for(const v of this.live)if(!r.seen.has(v)&&onSegment(prev,p,v)<=1+eps){
     r.seen.add(v);this.harm(v,100+.42*s.attack,'ad','当日往返');
    }
   },b);
  }else if(slot===2){
   this.harm(u,64+.36*s.attack,'ad','请签收');this.fx('parcel',.49,{a,b:pos(u)});
   if(alive(u)){u.signed=t+ticks(1.6);u.walked=0}
  }else{
   const dir=towards(p,u),n=Math.max(0,dist(p,u)-.97);
   this.divide(p,dir,n,.17,()=>{
    if(!alive(u)||dist(p,u)>1.58||!this.visible(p,u)){this.info('加急没有追到目标');return}
    this.openBox(u);
    const raw=154+.75*s.attack+Math.min(195,(u.max-u.hp)*.18);
    this.harm(u,raw,'ad','末班加急');this.fx('burst',.51,{a:pos(u),d:dir});
    this.sound('rush',u,1.03);this.win('加急');
   },false,'urgent');
  }
 }
 mechanic({slot,a,d,b,rec,start,paid=0}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   for(let j=0;j<2;j++)this.after(.2+.3*j,()=>{
    const n=3.8+j*paid,x=pos(p);let ok=false;
    this.sound('socket',p,.73,.94+j*.21);this.fx('twist',.26,{a:x,d,n,j});
    for(const u of this.live)if(strip(x,d,u,n,2.8)&&this.visible(x,u)){
     this.harm(u,59+.32*s.attack+50*j*paid,'ad','拧紧');ok=true;
    }
    if(j&&ok)this.heal(p,42);
   },p,start);
  }else if(slot===2){
   this.divide(p,d,rec?5.5:5,.22,()=>{
    this.sound('step',p,.83);
    if(rec){
     if(this.stats.badges.includes('排气'))this.win('折出');
    }else if(this.walls.some(w=>wallDist(p,w)<.75)){
     m.corner={a:pos(p),end:this.t+ticks(2.6)};
     this.sound('latch',p,.88);this.win('借墙');this.info('已抵墙 · 可以折出');
    }else this.info('要离静态墙更近');
   },false,rec?'recoil':'slide',(_,prev,r)=>{
    if(rec)return;
    for(const u of this.live)if(!r.seen.has(u)&&onSegment(prev,p,u)<=1+eps){
     r.seen.add(u);this.harm(u,58+.33*s.attack,'ad','借力转角');
    }
   },b);
  }else{
   this.fx('jet',.63,{a,d,n:5.5,paid});this.sound('vent',a,1);let good=false;
   for(const u of this.live)if(strip(a,d,u,5.5,4)&&this.visible(a,u)){
    this.harm(u,165+.68*s.attack+paid*58,'ad','强制排气');
    if(hero(u)){
     good=true;
     this.divide(u,d,.8+paid*.7,.23,(_,crash)=>{
      if(crash&&paid===2&&this.walls.some(w=>wallDist(u,w)<.6)){
       this.lock(u,'stun',.6);this.fx('break',.32,{a:pos(u),d});this.sound('shoulder',u);this.win('撞墙');
      }
     });
    }
   }
   if(good&&paid===2)this.win('排气');
  }
 }
 barista({slot,target}){
  const {p,self:s,t}=this;
  if(slot===1){
   this.fx('cup',.28,{a:pos(p),b:pos(target),target});
   this.after(.28,()=>{
    if(!alive(target)||dist(p,target)>13){this.sound('lostcup',p,.58);this.info('续杯落空');return}
    const extra=target.hp<.35*target.max;
    this.heal(target,(118+.42*s.power)*(extra?1.35:1),true);
    this.sound('cup0',target,.84);if(extra)this.win('急救');
   },p);
  }else if(slot===2){
   target.coffee=2;target.coffeeEnd=t+ticks(3);
   this.fx('coffee',.71,{a:pos(target)});
  }else{
   const used=[target];
   const drink=(u,i)=>{
    if(!alive(u))return;
    this.heal(u,(145+.48*s.power)*(1+.2*i),true);
    this.fx('pass',.45,{a:i===0?pos(p):pos(used[i-1]),b:pos(u),round:i});
    this.sound('cup'+i,u,.94);if(i===2){this.win('第三杯');return}
    this.after(.48*(i+1),()=>{
     if(!alive(u))return;
     const v=this.closest(u,this.allies.filter(y=>!used.includes(y)&&y.hp<y.max),6,'life');
     if(!v){this.info('接力中断 · 需要六格内的伤员');this.sound('lostcup',u,.48);return}
     used.push(v);drink(v,i+1);
    },p,t);
   };
   drink(target,0);
  }
 }
 broadcaster({slot,target:u,a,b,d}){
  const {p,self:s,marks:m,t}=this;
  if(slot===1){
   const targets=this.live.filter(v=>strip(a,d,v,11,2.2)&&this.visible(a,v)).sort((x,y)=>depth(a,d,x)-depth(a,d,y)||x.id-y.id);
   const v=targets[0];
   this.fx('syllables',.38,{a,b:v?pos(v):b,d});this.sound('station',p,.67);
   if(v){this.harm(v,76+.30*s.power,'ap','点名');m.call={target:v,end:t+ticks(2)};this.win('点名')}
  }else{
   if(u!==p)m.link={target:u,end:t+ticks(8)};
   if(slot===2){
    if(cc(u,t)){
     u.slow=u.root=u.stun=u.silence=t;
     this.fx('unlock',.67,{a:pos(u)});this.sound('unlock',u,.98);this.win('解控');
    }else{
     this.fx('haste',.46,{a:pos(u)});this.info('只加速，没有可解的控制');
    }
    u.haste=t+ticks(1.4);
   }else{
    u.enhanced=t+ticks(4);this.fx('radio',.67,{a:pos(p),b:pos(u)});
   }
  }
 }
 guardian({slot,a,d,b}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   this.divide(p,d,5.8,.27,()=>{
    this.sound('shoulder',p,.77);
   },false,'ram',(_,prev,r)=>{
    const targets=this.live.filter(u=>strip(prev,d,u,dist(prev,p)+.89,2.4)&&this.visible(prev,u)).sort((l,r)=>dist(l,prev)-dist(r,prev)||l.id-r.id);
    for(const u of targets)if(!r.seen.has(u)){
     r.seen.add(u);this.harm(u,99+.32*s.attack,'ad','上门收件');
     this.lock(u,'slow',.8,.35);this.sound('shoulder',p);
     if(this.gauge){this.heal(p,this.gauge*.03*p.max);this.gauge=0;this.win('回收')}
     if(hero(u)){p.motion=null;this.fx('stop',.42,{a:pos(u),d});break}
    }
   },b);
  }else if(slot===2)m.guard={a,d,end:t+ticks(2)};
  else{
   this.fx('crush',.56,{a,d});this.sound('crush',shift(a,d,2.5),1.13);
   let count=0;
   for(const u of this.live)if(strip(a,d,u,5,8)){
    this.harm(u,135,'ad','集中归档');
    const x=side(a,d,u),dir=at(d.z*Math.sign(x),-d.x*Math.sign(x));
    this.divide(u,dir,Math.min(abs(x),3.2),.25,()=>this.lock(u,'stun',.95));
    count++;
   }
   if(count>=2)this.win('合柜');
  }
 }
 dry(a,d,n,w){
  this.marks.dry??=[];
  this.marks.dry.push({a,d,n,w,end:this.t+ticks(4)});
 }
 custodian({slot,a,b,d,start}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   const wet=new Set();
   this.dry(a,d,6,3.6);
   for(let j=0;j<2;j++)this.after(.23+.55*j,()=>{
    this.fx('sweep',.44,{a,b,d,j});if(j)this.sound('squeegee',a,.75,.88);
    for(const u of this.live)if(strip(a,d,u,6,3.6)){
     this.harm(u,58+.25*s.attack,'ad','来回一拖');
     if(wet.has(u)){this.lock(u,'slow',1,.35);this.win('回拖')}
     wet.add(u);
    }
   },p,start);
  }else if(slot===2)m.board={a:b,d,end:t+ticks(1.6)};
  else{
   m.split={a,d,start:t,end:t+ticks(.8)+1,hit:new Set()};this.dry(a,d,8,3);
   this.fx('split',.86,{a,d});
  }
 }
cleanup(){
  const {marks:m,p,id,t}=this;
  this.aura=this.aura.filter(f=>f.to>t);
  for(const u of this.everyone){
   if(u.protectAt===t){u.immune=t+ticks(.75);u.protectAt=0}
   if(u.coffeeEnd<=t)u.coffee=0;
   u.stride=Math.max(0,u.stride-.2);u.velocity=at(0,0);
  }
  for(const [key,v]of Object.entries(m)){
   if(!v||key==='dry'||!v.end)continue;
   if((key==='ticket'?v.end<t:v.end<=t)||v.target&&!alive(v.target)){
    if(key==='ticket'){this.info('回执过期');this.sound('tear',v.a,.58)}
    if(key==='pin')this.sound('snap',v.a,.46);
    m[key]=null;
   }
  }
  if(m.dry)m.dry=m.dry.filter(w=>w.end>t);
  if(this.gauge&&t>=this.stockTime&&(id==='guardian'||id==='mechanic')){
   this.gauge--;this.stockTime=t+ticks(2);
  }
 }
 persistent(){
  const {marks:m,p,id,t,self:s}=this;
  if(m.copy){
   const x=m.copy;
   x.blocked=this.visible(x.a,x.target)?0:x.blocked+1;
   if(x.blocked>=ticks(.2)||t>=x.grace&&dist(x.a,x.target)>6.5){
    this.sound('tear',x.a,.79);this.fx('tear',.41,{a:x.a});m.copy=null;this.info('副本断开');
   }
  }
  if(m.screen){
   for(const u of this.live)if(strip(m.screen.a,m.screen.d,u,2,8,-1))this.lock(u,'slow',.5,.25);
  }
  if(m.road)for(const u of this.live)if(this.inRect(u,m.road)&&!m.road.caught.has(u)){
   this.lock(u,'slow',1,.18+.05*m.road.paid);m.road.caught.add(u);
  }
  if(id==='stapler'){
   if(this.gauge&&(t-this.lastStrike>ticks(1.5)||!this.atDesk()&&dist(p,m.anchor)>2.4)){
    this.gauge=0;this.sound('unfold',p,.45);
   }
   if(m.belt&&!this.atDesk()){m.belt=null;this.info('离开工位，停止连印')}
  }
  if(m.pin){
   const v=m.pin,r=dist(p,v.a);
   v.blocked=this.visible(v.a,p)?0:v.blocked+1;
   if(r>13||v.blocked>=ticks(.4)||v.hp<=0){m.pin=null;this.sound('snap',v.a,.64);this.info('燕尾夹断开')}
   else if(r<3)v.reset=true;
   else if(!v.high&&v.reset&&r>=4){v.high=true;this.sound('tension',v.a,.67)}
  }
  if(m.ticket&&dist(p,m.ticket.a)>10){this.sound('tear',m.ticket.a);m.ticket=null;this.info('回执超距')}
  if(m.corner&&dist(p,m.corner.a)>3)m.corner=null;
  for(const u of this.allies){
   if(u.enhanced>t&&dist(u,p)>15){u.enhanced=0;this.info('搭档太远，扩音断开')}
  }
  if(m.split){
   const {a,d,start,hit}=m.split;
   const f=(t-start)/ticks(.8),avance=8*f;
   for(const u of this.live)if(!hit.has(u)&&strip(a,d,u,8,7)&&depth(a,d,u)<=avance+eps&&depth(a,d,u)>=avance-8/ticks(.8)-.3){
    hit.add(u);this.harm(u,125,'ad','分流作业');
    const z=side(a,d,u),s=Math.sign(z)||Math.sign(side(at(0,0),d,u.velocity))||(u.id%2===1?1:-1);
    const dir=at(-s*d.z,s*d.x);
    this.divide(u,dir,Math.max(0,Math.min(3,3.5-abs(z))),.23,()=>this.lock(u,'slow',1.5,.45));
    this.sound('wake',u,.66,.99+.06*s);this.win('分流');
   }
  }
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
  if((moving>.01||this.goal)&&this.canWalk(p)){
   if(m.show){m.show=m.screen=null;this.active=null;this.info('走动打断放映')}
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
  this.persistent();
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
   archer:m.pin?(m.pin.high?'满张':'收紧后再拉')+' · '+m.pin.hp+' 耳':'未落夹',
   courier:m.ticket?'返程 '+remain(m.ticket.end):'无回执',
   mechanic:'气压 '+this.gauge+'/3'+(m.corner?' · 贴墙':''),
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
