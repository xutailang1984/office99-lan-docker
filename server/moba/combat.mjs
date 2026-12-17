// Each action, delayed beat and motion is plain data. Save a match between
// any two ticks and resume without replaying its release or losing its landing.
// The adapters own map queries, health, presentation, orders and progression.
import {HZ,KEYS,KITS,ticks,attackTiming} from './kits.mjs';
export {HZ,ticks};
// Only the windup is audible on an interrupted action. Impacts are produced
// by the actual hits, so an early cancel cannot play a full confirmation.
export function windSound(id,slot,rec){
 if(slot===0)return {stapler:'staple',archer:'tension',mechanic:'socket',barista:'beans',broadcaster:'mic',guardian:'shoulder',custodian:'squeegee'}[id]||'swing';
 if(slot===4)return 'swing';
 return ({printer:['','page','reject','ratchet'],lecturer:['','stand','film','bulb'],
    stapler:['','tray','unfold','gear'],archer:['','hop','hop','tension'],courier:['',rec?'return':'ticket','parcel','express'],
    mechanic:['','socket','valve','pressure'],barista:['','porcelain','beans','porcelain'],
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
const alive=u=>u&&u.hp>0,hero=u=>u.kind==='hero';
const compare=(a,b)=>a.id===b.id?0:a.id<b.id?-1:1;
const controlled=(u,t)=>['root','stun','silence','slow'].some(tag=>u[tag]>t);
export const mobileCast=(id,slot)=>slot===1&&['guardian','courier'].includes(id)||
 slot===2&&['mechanic','archer'].includes(id)||id==='courier'&&slot===3;
export const initialCombat=()=>({marks:{},gauge:0,meter:0,stockTime:0,readyDry:0,lastStrike:-100,
 campCount:0,campTarget:null,combo:0,beats:[],lockUntil:0});
export const actionShape=(id,slot)=>{
 const def=KITS[id].skills[KEYS[slot-1]];
 return [def.shape,def.range,def.width];
};
export class Combat{
 constructor(){this.combat=initialCombat()}
 get self(){return this.p.stats}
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
 get readyDry(){return this.combat.readyDry}
 set readyDry(v){this.combat.readyDry=v}
 get jungle(){return this.id==='courier'||this.id==='mechanic'}
 getCast(slot){
  if(slot>0)return KITS[this.id].skills[KEYS[slot-1]];
  const {id,p,t,marks:m}=this;
  const speed=(id==='stapler'?this.gauge*.07+(m.belt?.30:0):0)+
    (p.coffee>0&&p.coffeeEnd>t?.30:0)+(m.overdrive?.38:0);
  return attackTiming(id,this.self.interval/(1+speed));
 }
 inRect(u,obj){return obj&&strip(obj.a,obj.d,u,obj.n,obj.w,obj.begin||0)}
 atDesk(){return this.marks.desk&&square(this.marks.desk.a,this.p,2.5)}
 splitPath(o,d,n,r=.56){return this.limit(o,shift(o,d,n),r)}
 reCast(slot){
  const {id,marks:m,t}=this;
  if(id==='stapler'&&slot===3&&m.belt)return '停印';
  if(id==='guardian'&&slot===2&&m.guard)return '收柜';
  if(id==='courier'&&slot===1&&m.ticket&&t<=m.ticket.end)return '返程';
  if(id==='mechanic'&&slot===2&&m.corner&&t<m.corner.end)return '折出';
  return '';
 }

 intent(slot,aim,target=null,reason=''){
  const {p,id,marks:m,t}=this,a=pos(p),rec=this.reCast(slot);
  const kind=slot===4?this.jungle?['camp',10]:['blink',8]:slot===0?['aa',this.self.range]:actionShape(id,slot);
  let [type,n,w=1.35]=kind;
  const own=type==='friend',dagger=type==='camp',list=this.live;
  let d=towards(a,aim?.x!=null?aim:target||shift(a,p.d,n),p.d),b=shift(a,d,n);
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
  if(id==='broadcaster'&&slot===3&&target===p)reason='选择一位搭档';
  if(id==='archer'&&slot===3)b=this.limit(a,b,.08);
  if(id==='lecturer'&&slot===3&&!this.free(p,a,.1))reason='幕布被遮挡';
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
  return {id,slot,type,a,b,n,w,d,target,reason,rec,origin:pos(p)};
 }
 leading(a,d){return this.live.filter(u=>strip(a,d,u,12,3)&&this.visible(a,u)).sort((x,y)=>depth(a,d,x)-depth(a,d,y)||compare(x,y))[0]}
 prepare(v,def){
  const {t,id,marks:m,combat:c}=this,{slot,rec}=v;
  if(rec==='折出'){m.corner=null;this.gauge--}
  if(rec==='返程')m.ticket=null;
  if(id==='guardian'&&slot>0)m.guard=null;
  if(id==='mechanic'&&slot===1&&this.gauge>0){this.gauge--;v.paid=1}
  if(id==='mechanic'&&slot===3){v.paid=Math.min(2,this.gauge);this.gauge-=v.paid}
  if(id==='stapler'&&slot===2){v.paid=this.gauge;this.gauge=0;m.desk=m.belt=null}
  if(id==='lecturer'&&slot===3)m.show={start:t,end:t+ticks(def.wind)+38};
  if(slot===0)c.combo=t-this.lastStrike>ticks(2)?1:c.combo%3+1;
  v.name=rec||def.name;v.start=t;v.until=t+ticks(rec==='返程'?.067:def.wind);
  v.recovery=ticks(def.recovery||.32);v.lock=ticks(def.lock||0);v.combo=c.combo;
  v.moves=mobileCast(id,slot)||v.type==='blink';
 }
 finish(v){
  const {slot,target:u,type,n,name}=v;
  this.combat.lockUntil=this.t+v.lock;
  if(type==='friend'||type==='pick'){
   if(!alive(u)||!this.visible(this.p,u)||dist(this.p,u)>n+eps){this.info('目标离开，'+name+'落空');return}
  }
  this[this.id](v);
 }
 // All delayed effects store ids and positions only. Clock values are whole
 // 30 Hz ticks, independent of the render frame and the worker update rate.
 beat(type,delay,data){
  if(delay<=0)return this.resolveBeat({type,...data});
  this.combat.beats.push({type,due:this.t+delay,...data});
 }
 pulse(){
  const {combat:c,t}=this;if(!c.beats.length)return;
  const due=c.beats.filter(b=>b.due<=t);
  if(!due.length)return;
  c.beats=c.beats.filter(b=>b.due>t);
  for(const v of due)if(alive(this.p))this.resolveBeat(v);
 }
 resolveBeat(v){
  const {p,self:s,t,marks:m}=this,{type,a,d,j=0}=v;
  const u=v.target!=null?this.entity(v.target):null;
  switch(type){
   case 'shot':{
    const source=this.entity(v.actor);
    if(alive(u)&&source&&u.born===v.born&&this.free(a,u,.03)&&dist(a,u)<=v.reach)
     this.land(source,u,v.shot);
    break;
   }
   case 'carbon':
    if(alive(u)&&u.born===v.born){
     const b=pos(u);this.fx('carbon',.49,{a,b,j});
     this.harm(u,v.raw,'ap','副本');this.sound('imprint',u,.5,1+.075*j);this.win('传伤');
    }
    break;
   case 'reel':{
    if(!m.show||v.start!==m.show.start||p.stun>t||p.silence>t)return;
    const middle=shift(a,d,.5+1.18*j);
    this.fx('slice',.59,{a:middle,d,j});this.sound('sweep'+Math.min(2,Math.floor(j*.6)),middle,.65+.05*j);
    for(const foe of this.live)if(strip(middle,d,foe,3.6,8,-1.8)&&this.free(a,foe,.02))
     this.expose(foe,(j===4?142:91)+.34*s.power,'逐帧放映');
    if(j===4)m.show=m.screen=null;
    break;
   }
   case 'arrow':this.flyArrow(v);break;
   case 'returnArrow':{
    if(!alive(u)||u.born!==v.born||!this.free(a,u,.02)||dist(a,u)>7)return;
    this.harm(u,v.raw,'ad','连弹');this.sound(j===2?'twang2':'snap',u,.64,j===2?1.02:1.07);this.win('二弹');
    if(j===1)this.bounce(u,v.seen,2);
    break;
   }
   case 'parcel':
    if(alive(u)&&u.born===v.born&&dist(p,u)<4.1&&this.visible(p,u)&&p.stun<=t){
     this.harm(u,33+.18*s.attack,'ad','请签收');this.fx('parcel',.57,{a:pos(p),b:pos(u)});
     if(alive(u)){u.signed=t+ticks(1.6);u.signedBy=p.id;u.walked=0}
    }
    break;
   case 'torque':{
    if(p.stun>t||p.silence>t||p.motion?.forced)return;
    const n=3.8+j*v.paid,x=pos(p);let ok=false;
    this.sound('socket',p,.73,.94+j*.21);this.fx('twist',.51,{a:x,d,n,j});
    for(const foe of this.live)if(strip(x,d,foe,n,2.8)&&this.visible(x,foe)){
     if(this.harm(foe,59+.32*s.attack+50*j*v.paid,'ad','拧紧')>0)ok=true;
    }
    if(j&&ok)this.heal(p,42);
    break;
   }
   case 'cup':
    if(!alive(u)||dist(p,u)>13||!this.free(a,u,.02)){this.sound('lostcup',p,.58);this.info('续杯落空');return}
    this.serve(u,(118+.42*s.power)*(u.hp<.35*u.max?1.35:1),0);
    break;
   case 'pass':{
    if(!alive(u))return;
    const next=this.allies.filter(y=>alive(y)&&!v.used.includes(y.id)&&y.hp<y.max&&dist(u,y)<=6&&this.visible(u,y))
     .sort((a,b)=>a.hp/a.max-b.hp/b.max||dist(u,a)-dist(u,b)||compare(a,b))[0];
    if(!next){this.info('接力中断 · 需要六格内的伤员');this.sound('lostcup',u,.48);return}
    this.pass(next,pos(u),v.used);break;
   }
   case 'radio':
    if(alive(u)&&dist(p,u)<=15){
     this.fx('radio',.79,{a:pos(u),b:pos(u),j,radius:4});
     this.sound(j?'echo':'channel',u,.77);
     for(const ally of this.allies)if(alive(ally)&&dist(u,ally)<=4&&this.visible(u,ally)){
      this.cleanse(ally);
      if(!j)ally.cleanUntil=t+ticks(.63);
      this.assistAlly(ally);
     }
    }
    break;
   case 'mop':{
    this.fx('sweep',.52,{a,b:v.b,d,j});if(j)this.sound('squeegee',a,.75,.88);
    for(const foe of this.live)if(strip(a,d,foe,6,3.6)&&this.free(a,foe,.02)){
     this.harm(foe,58+.25*s.attack,'ad','来回一拖');
     if(j&&v.wet.includes(foe.id)){this.lock(foe,'slow',1,.35);this.win('回拖')}
     if(!j)v.wet.push(foe.id);
    }
    if(!j)this.beat('mop',17,{a,b:v.b,d,j:1,wet:v.wet});break;
   }
  }
 }
 // Release snapshots the launch bonuses once. Contact consumes only this
 // shot's bonuses, never a tea, buff or clamp acquired while it was flying.
 attack(actor,u){
  const {p,id,t,marks:m,self:s}=this;
  const a=pos(actor),b=pos(u),d=towards(a,b),own=actor===p;
  const art=own?id:actor.art||'stapler',speed=KITS[art]?.attack.speed??30;
  const full=actor.hot>t,quick=actor.coffeeEnd>t&&actor.coffee>0;
  const onDesk=own&&this.atDesk()&&!['tower','core','inhibitor'].includes(u.kind);
  const hit=actor.stats.attack+(onDesk?15+.10*s.attack:0);
  const echo=actor.enhanced>t&&hero(u);
  const shot={a,d,art,hit,full:full?(quick&&actor.coffee===2?2:1):0,quick,echo,radioOwner:echo?actor.radioOwner:null,
   pin:own&&m.pin?.high?pos(m.pin.a):null,desk:!!onDesk,belt:own&&m.belt?pos(m.belt.d):null,
   power:actor.cupPower??s.power,extra:actor.radioPower??s.power,combo:own?this.combat.combo:actor.gesture?.combo||1};
  if(full)actor.hot=0;
  if(quick)actor.coffee--;
  if(echo)actor.enhanced=0;
  if(shot.pin){m.pin.high=false;m.pin.reset=false}
  if(own&&id!=='mechanic')this.lastStrike=t;
  if(speed)this.launchAttack(actor,u,shot,speed);
  else{
   this.fx('melee',.45,{a,b,d,style:art,j:shot.combo});
   this.land(actor,u,shot);
  }
 }
 launchAttack(actor,u,shot,speed){
  const {a,art,d}=shot,b=pos(u),n=Math.max(1,ticks(Math.max(.25,dist(a,b)-.65)/speed));
  this.fx('strike',n/HZ,{a,b,d,style:art,boost:!!shot.belt,target:u});
  this.beat('shot',n,{actor:actor.id,target:u.id,born:u.born,reach:dist(a,b)+2.5,a,shot});
 }
 land(actor,u,shot){
  const {p,id,t,marks:m,self:s}=this,{a,d,hit,full,quick,echo,pin,desk,belt}=shot;
  const b=pos(u),own=actor===p,reason=own?'普攻':'同事普攻';
  const actual=this.harm(u,hit,'ad',reason,actor);
  if(!actual)return;
  const impact={a:b,d,style:shot.art,j:shot.combo,heavy:!!(belt||full||echo)};
  this.fx('contact',.42,impact);
  if(!alive(actor))return;
  if(full){
   this.heal(actor,(56+.15*shot.power)*full);this.sound('sip',actor,.72);this.win(full===2?'双饮':'饮茶');
  }
  if(quick&&u.kind==='tower'&&!(u.jammedUntil>t)){
   u.attackT=Math.max(t,u.attackT||0)+ticks(.72);u.jammedUntil=t+ticks(6);
   this.fx('coffee',.84,{a:b});this.win('干扰');
  }
  if(echo&&alive(u)){
   const amplifier=this.entity(shot.radioOwner);
   this.harm(u,Math.min(hit*.28,115+.25*shot.extra),'ap','扩音',amplifier||actor);
   this.fx('echo',.79,{a,b});this.sound('echo',u,.94);this.win('回声');
   if(this.stats?.badges.includes('解控'))this.win('双响');
  }
  if(!own)return;
  switch(id){
   case 'stapler':{
    this.gauge=Math.min(3,this.gauge+1);this.lastStrike=t;m.anchor=pos(p);
    if(this.gauge===3)this.win('满齿');
    const dir=belt||d;
    if(!belt&&(!desk||this.gauge<3))break;
    for(const v of this.live){
     if(v===u||!this.visible(a,v))continue;
     if(belt?strip(a,dir,v,12,3)&&depth(a,dir,v)>=depth(a,dir,u):strip(u,d,v,3,2)){
      this.harm(v,s.attack*(belt?.46:.3),'ad',belt?'整版连印':'折页');
      this.fx('paper',.32,{a:b,b:pos(v),d:dir});this.sound('paperhit',v,.28,1.04);
      if(belt&&this.gauge===3)this.win('透印');
     }
    }
    break;
   }
   case 'archer':{
    this.gauge=t-(this.combat.arrowAt??-100)>ticks(2)?1:this.gauge%3+1;this.combat.arrowAt=t;
    if(pin&&alive(u)&&dist(pin,u)<=11&&this.visible(pin,u)){
     this.fx('snap',.22,{a:pin,b});this.harm(u,.45*s.attack,'ad','拉满');this.sound('snap',b,.79);this.win('拉满');
    }
    if(pin||this.gauge===3){
     const others=this.live.filter(v=>v!==u&&dist(b,v)<=5&&this.visible(b,v)&&!this.structure(v))
       .sort((l,r)=>dist(b,l)-dist(b,r)||compare(l,r)).slice(0,2);
     for(const v of others){
      this.fx('snap',.21,{a:b,b:pos(v)});this.harm(v,.36*s.attack,'ad','分弹');this.win('分弹');
     }
    }
    break;
   }
   case 'courier':
    if(u.kind==='camp'||m.knife){this.openBox(u);m.knife=null}
    if(!(u.cool>t)&&(u.kind==='camp'||hero(u)&&!this.live.some(v=>v!==u&&hero(v)&&dist(v,u)<=4&&this.visible(p,v)))){
     u.cool=t+ticks(5);
     this.harm(u,44+5*(p.level||4),'ad','专人专送');this.fx('solo',.38,{a:b});this.sound('cut',b,.74,1.13);
     if(u.kind==='camp')this.heal(p,54);else this.win('落单');
    }break;
   case 'mechanic':{
    const c=this.combat;
    if(t-this.lastStrike>=ticks(.65)&&!this.structure(u)){
     this.gauge=Math.min(3,this.gauge+1);this.lastStrike=t;this.stockTime=t+ticks(10);
     this.sound('latch',p,.65,.82+.14*this.gauge);if(this.gauge===3)this.win('满压');
    }
    c.campCount=u.kind==='camp'?c.campTarget===u.id?c.campCount+1:1:0;c.campTarget=u.id;
    if(c.campCount&&c.campCount%3===0){this.heal(p,65+4*(p.level||4));this.win('野怪续航')}
    if(m.overdrive&&!this.structure(u)){this.heal(p,actual*.28);this.fx('jet',.44,{a,d,n:2,paid:1})}
    break;
   }
   case 'custodian':
    if(m.wipe){
     this.heal(p,48+4*(p.level||4));p.slow=0;m.wipe=null;this.readyDry=t+ticks(5);
     this.slide(u,d,1.6,.2,'plow');this.sound('wake',p,.62);this.win('擦除');
    }
    break;
  }
 }
 structure(u){return ['tower','core','inhibitor','ward','scout'].includes(u.kind)}
 assistAlly(_u){}
 slide(u,d,n,seconds,kind,extra={},end=null){
  if(!alive(u))return;
  const forced=u!==this.p,goal=end||shift(u,d,n),a=pos(u),b=this.limit(u,goal,u.radius||.56);
  const total=ticks(seconds),steps=forced?this.lock(u,'forced',seconds):total;
  if(!steps||!b)return;
  if(steps<total)Object.assign(b,between(a,b,steps/total));
  if(!forced)this.fx('step',Math.max(.36,seconds+.24),{a,b,d,style:kind});
  u.motion={a,b,d,start:this.t,steps,crashed:dist(goal,b)>.01,forced,kind,seen:[],effect:true,owner:this.p.id,rank:this.rank||1,...extra};
  if(forced)u.lastPush={a,t:this.t};
 }
 advanceSlide(u,prev,r,done){
  const {p,t,marks:m,self:s}=this,{kind,d,seen}=r;
  if(!alive(p)){u.motion=null;return}
  if(kind==='ram'){
   const targets=this.live.filter(v=>strip(prev,d,v,dist(prev,u)+.89,2.4)&&this.visible(prev,v))
    .sort((l,r)=>dist(l,prev)-dist(r,prev)||compare(l,r));
   for(const v of targets)if(!seen.includes(v.id)){
    seen.push(v.id);this.harm(v,99+.32*s.attack,'ad','上门收件');
    this.lock(v,'slow',.8,.35);this.sound('shoulder',p);
    if(this.gauge){this.heal(p,this.gauge*.03*p.max);this.gauge=0;this.win('回收')}
    if(hero(v)){u.motion=null;this.lock(v,'silence',.82);this.fx('stop',.62,{a:pos(v),d});break}
   }
  }else if(['rush','slide','leap'].includes(kind)){
   for(const v of this.live){
    if(seen.includes(v.id))continue;
    if(kind==='leap'){
     if(!m.pin||!insideTri(m.pin.a,prev,u,v)||!this.free(p,v,.02))continue;
     this.harm(v,65+.4*s.attack,'ad','侧跳');
    }else{
     if(onSegment(prev,u,v)>1+eps||!this.free(p,v,.02))continue;
     if(kind==='rush'){this.harm(v,100+.42*s.attack,'ad','当日往返');m.knife={end:t+ticks(2)}}
     else this.harm(v,58+.33*s.attack,'ad','借力转角');
    }
    seen.push(v.id);
   }
  }
  if(!done||u.motion!==r)return;
  u.motion=null;
  switch(kind){
   case 'leap':
    if(m.pin&&dist(m.pin.a,p)>=4)m.pin.high=true;
    this.sound('step',p,.78);break;
   case 'back':
    this.sound('ticket',p,.89,1.24);if(dist(p,r.b)<.1&&this.stats?.badges.includes('加急'))this.win('折返');break;
   case 'urgent':{
    const target=this.entity(r.target);
    if(!alive(target)||dist(p,target)>1.8||!this.visible(p,target)){this.info('加急没有追到目标');return}
    this.openBox(target);
    const raw=154+.75*s.attack+Math.min(195,(target.max-target.hp)*.18);
    this.harm(target,raw,'ad','末班加急');this.fx('burst',.81,{a:pos(target),d});
    if(this.lock(target,'stun',.44))target.liftUntil=t+ticks(.44);
    this.sound('rush',target,1.03);this.win('加急');break;
   }
   case 'slide':
    this.sound('step',p,.83);
    if(this.nearWall(p,.79)){
     m.corner={a:pos(p),end:t+ticks(2.6)};this.sound('latch',p,.88);this.win('借墙');this.info('已抵墙 · 可以折出');
    }else this.info('要离静态墙更近');
    break;
   case 'recoil':this.sound('step',p,.83);if(this.stats?.badges.includes('排气'))this.win('折出');break;
   case 'exhaust':
    if(r.crashed&&r.paid===2&&this.nearWall(u,.83)){
     this.lock(u,'stun',.6);this.fx('break',.46,{a:pos(u),d});this.sound('shoulder',u);this.win('撞墙');
    }break;
   case 'ram':this.sound('shoulder',p,.77);break;
   case 'fold':this.lock(u,'stun',.95);this.fx('stop',.47,{a:pos(u),d});break;
   case 'split':this.lock(u,'slow',1.5,.45);break;
   case 'reject':if(r.bind)this.lock(u,'root',.65);break;
  }
 }
 printer({slot,a,b,d,w,n}){
  const {t,marks:m,self:s}=this;
  if(slot===1){
   this.fx('stamp',.69,{a:b,small:true});this.sound('seal',b);
   const targets=this.live.filter(u=>square(b,u,w/2)&&this.free(b,u,.02)).sort((l,r)=>dist(b,l)-dist(b,r)||compare(l,r));
   for(const u of targets)this.harm(u,127+.55*s.power,'ap','留底');
   const target=targets.find(u=>hero(u)&&alive(u));
   if(target){m.copy={a:b,target:target.id,end:t+ticks(3.2),grace:t,blocked:0};this.win('副本')}
  }else if(slot===2){
   this.fx('push',.55,{a,b,d,w});
   const hits=this.live.filter(u=>strip(a,d,u,n,w)&&this.free(a,u,.02));
   if(hits.length)this.sound('hit',hits[0],.51);
   for(const u of hits){
    this.harm(u,62+.25*s.power,'ap','退件');
    const bind=m.copy?.target===u.id;
    if(bind){m.copy.end+=ticks(.8);m.copy.grace=t+ticks(.6)}
    this.slide(u,d,2,.21,'reject',{bind});
   }
  }else{
   this.fx('stamp',1.03,{a:b,small:false});this.sound('stamp',b,1.05);
   const best=m.copy&&square(b,m.copy.a,w/2)?this.entity(m.copy.target):null;
   for(const u of this.live){
    if(u===best){
     for(let j=0;j<3;j++)this.beat('carbon',j*6,{a:b,target:u.id,born:u.born,raw:(545+1.8*s.power)*[.54,.27,.19][j],j});
    }else if(square(b,u,w/2)&&this.free(b,u,.02))this.harm(u,260+.9*s.power,'ap','终审落印');
   }
   if(best)m.copy=null;
  }
 }
 expose(u,damage,tag){
  const {self:s,t}=this;
  this.harm(u,damage,'ap',tag);
  if(u.freeze>t||!alive(u))return;
  if(u.expose>t){
   u.expose=0;u.freeze=t+ticks(6);this.harm(u,48+.3*s.power,'ap','连续曝光');
   if(this.lock(u,'root',.7)>0)this.win('定身');
   this.fx('freeze',.62,{a:pos(u)});this.sound('freeze',u,.66);
  }else u.expose=t+ticks(2.5);
 }
 lecturer({slot,a,b,d,start}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   m.screen={a:b,d,end:t+ticks(6),start:t};this.fx('screen',.72,{a:b,d});this.sound('frame',b,.61);
   for(const u of this.live)if(strip(b,d,u,2,8,-1)&&this.free(b,u,.02))this.expose(u,131+.5*s.power,'架幕');
  }else if(slot===2){
   const prev=m.screen?.d,loc=m.screen?.a||pos(p),delta=prev?turn(angle(prev),angle(d)):0;
   if(prev){m.screen.end+=ticks(1.5);m.screen.d=d}
   this.fx('slide',.63,{a:loc,prev,d,delta});
   for(const u of this.live){
    if(dist(loc,u)>4+eps||!this.free(loc,u,.02))continue;
    const x=towards(loc,u);
    if(!prev&&dot(d,x)>=Math.SQRT1_2||prev&&[1,-1].some(k=>{
     const diff=turn(angle(prev)+k*Math.PI*.5,angle(x));
     return diff*delta>=-eps&&abs(diff)<=abs(delta)+eps;
    }))this.harm(u,86+.4*s.power,'ap','换片');
   }
  }else if(m.show){
   m.screen={a,d,start:t,end:m.show.end};
   for(let j=0;j<5;j++)this.beat('reel',9*j,{a,d,start,j});
  }
 }
 stapler({slot,a,b,d,w,n,paid}){
  const {p,t,marks:m}=this;
  if(slot===1){
   m.desk={a:b,start:t,end:t+ticks(6)};this.fx('fold',.69,{a:b});this.sound('latch',p,.68);
  }else if(slot===2){
   m.road={a,d,n,w,paid,end:t+ticks(1.2),caught:[]};this.fx('unfold',.61,{a,b,d});
   if(paid)this.win('撤台');
  }else if(this.atDesk()){
   m.belt={d,start:t,end:t+ticks(3.2)};this.sound('gear',p,.59,.84);
   this.fx('pressrun',1.02,{a:pos(p),d});
  }else this.info('已走出工位');
 }
 archer({a,b,d,slot}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   m.pin={a:b,start:t,end:t+ticks(7),hp:2,high:dist(p,b)>=4,reset:true,blocked:0};
   this.fx('binder',.48,{a,b});this.sound('binder',b);
   for(const u of this.live)if(dist(u,b)<=1.6&&this.free(b,u,.02)){
    this.harm(u,88+.45*s.attack,'ad','燕尾夹');this.lock(u,'slow',.9,.24);
   }
  }else if(slot===2){
   this.slide(p,d,4.2,.23,'leap',{},b);
   if(m.pin)this.fx('fan',.46,{a,b,d,c:m.pin.a});
  }else{
   // Sweep from the last tip, never hit an enemy before the arrow arrives.
   this.beat('arrow',1,{a,d,b,travel:0});this.sound('twang0',a,.94);
  }
 }
 flyArrow({a,d,b,travel}){
  const n=dist(a,b),next=Math.min(n,travel+.82),prev=shift(a,d,travel),tip=shift(a,d,next);
  const u=this.live.filter(u=>hero(u)&&onSegment(prev,tip,u)<=.925&&this.free(prev,u,.02))
    .sort((x,y)=>depth(a,d,x)-depth(a,d,y)||compare(x,y))[0];
  this.fx('fletch',.14,{a:prev,b:tip,d});
  if(u){
   this.harm(u,145+.76*this.self.attack,'ad','一箭三响');this.lock(u,'stun',.58+next*.021);
   this.fx('claspHit',.68,{a:pos(u),d});this.sound('twang1',u,.88);this.bounce(u,[u.id],1);
  }else if(next<n-eps)this.beat('arrow',1,{a,d,b,travel:next});
  else this.fx('tear',.35,{a:b});
 }
 bounce(u,seen,j){
  const v=this.live.filter(v=>hero(v)&&!seen.includes(v.id)&&dist(u,v)<=5.6&&this.visible(u,v))
   .sort((a,b)=>dist(a,u)-dist(b,u)||compare(a,b))[0]||u;
  if(!alive(v))return;
  const a=pos(u),b=pos(v),raw=(125+.70*this.self.attack)*(v===u?.42:.75);
  this.fx('rebound',.3,{a,b,d:towards(a,b),j});
  this.beat('returnArrow',9,{target:v.id,born:v.born,j,a,seen:[...seen,v.id],raw});
 }
 courier({slot,a,b,d,rec,target:u}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   if(rec)return this.slide(p,d,10,.2,'back',{},b);
   m.ticket={a,start:t,ready:t+ticks(.35),end:t+ticks(3)};
   this.sound('express',p,.91);this.slide(p,d,6.5,.21,'rush',{},b);
  }else if(slot===2){
   this.harm(u,31+.18*s.attack,'ad','请签收');this.fx('parcel',.32,{a,b:pos(u)});
   this.beat('parcel',4,{target:u.id,born:u.born});
  }else this.slide(p,towards(p,u),Math.max(0,dist(p,u)-.97),.23,'urgent',{target:u.id});
 }
 openBox(u){
  if(!(u.signed>this.t)||!alive(u)||u.signedBy!==this.p.id)return;
  u.signed=0;this.harm(u,72+.38*this.self.attack,'ad','拆包');this.lock(u,'slow',.8,.30);
  this.fx('boxopen',.46,{a:pos(u)});this.sound('tear',u,.8);this.win('拆包');
 }
 mechanic({slot,a,d,b,rec,paid=0}){
  const {p,t,marks:m,self:s}=this;
  if(slot===1){
   for(let j=0;j<2;j++)this.beat('torque',9*j,{d,j,paid});
  }else if(slot===2){
   p.slow=t;
   this.slide(p,d,rec?5.5:5,.22,rec?'recoil':'slide',{},b);
  }else{
   this.fx('jet',.88,{a,d,n:5.5,paid});this.sound('vent',a,1);
   for(const u of this.live){
    const along=depth(a,d,u);
    if(along<0||along>5.5||abs(side(a,d,u))>1.35+.17*along||!this.visible(a,u))continue;
    this.harm(u,165+.68*s.attack+paid*58,'ad','强制排气');
    if(paid===2&&(hero(u)||u.kind==='camp')){
     m.overdrive={end:t+ticks(4)};this.win('排气');
    }
    if(hero(u))this.slide(u,d,.8+paid*.7,.23,'exhaust',{paid});
   }
  }
 }
 serve(u,raw,j){
  if(u.hp<.35*u.max)this.win('急救');
  u.cupPower=this.self.power;u.hot=this.t+ticks(3);
  this.heal(u,raw,true);this.assistAlly(u);this.sound('cup'+j,u,.86);
 }
 pass(u,from,used){
  const j=used.length;
  this.serve(u,(145+.48*this.self.power)*(1+.2*j),j);
  this.fx('pass',.68,{a:from,b:pos(u),round:j});
  if(j===2)this.win('第三杯');
  else this.beat('pass',ticks(.48*(j+1))-ticks(.48*j),{target:u.id,used:[...used,u.id]});
 }
 barista({slot,target}){
  const {p,t}=this;
  if(slot===1){
   this.fx('cup',.30,{a:pos(p),b:pos(target),target});
   this.beat('cup',9,{target:target.id,a:pos(p)});
  }else if(slot===2){
   target.coffee=2;target.coffeeEnd=t+ticks(3);target.cupPower=this.self.power;
   this.assistAlly(target);this.fx('coffee',.82,{a:pos(target)});
  }else this.pass(target,pos(p),[]);
 }
 cleanse(u){
  const {t}=this;
  if(!controlled(u,t))return false;
  u.slow=u.root=u.stun=u.silence=0;u.liftUntil=0;
  this.fx('unlock',.75,{a:pos(u)});this.sound('unlock',u,.91);this.win('解控');return true;
 }
 broadcaster({slot,target:u,a,b,d}){
  const {p,self:s,marks:m,t}=this;
  if(slot===1){
   const targets=this.live.filter(v=>strip(a,d,v,11,2.2)&&this.visible(a,v)).sort((x,y)=>depth(a,d,x)-depth(a,d,y)||compare(x,y));
   const first=targets.find(hero);
   this.fx('syllables',.57,{a,b:first?pos(first):b,d});this.sound('station',p,.67);
   for(const v of targets){
    this.harm(v,76+.30*s.power,'ap','点名');
    if(hero(v)){m.call={target:v.id,end:t+ticks(2)};this.win('点名');break}
   }
  }else{
   if(u!==p)m.link={target:u.id,end:t+ticks(8)};
   this.assistAlly(u);
   if(slot===2){
    if(!this.cleanse(u)){
     this.fx('haste',.52,{a:pos(u)});this.info('只加速，没有可解的控制');
    }
    u.haste=t+ticks(1.4);
   }else{
    u.enhanced=t+ticks(4);u.radioPower=s.power;u.radioOwner=p.id;
    for(let j=0;j<2;j++)this.beat('radio',j*22,{target:u.id,j});
   }
  }
 }
 guardian({slot,a,d,b}){
  const {p,t,marks:m}=this;
  if(slot===1)this.slide(p,d,5.8,.27,'ram',{},b);
  else if(slot===2){
   m.guard={a,d,end:t+ticks(2)};this.fx('brace',.66,{a,d});
  }
  else{
   this.fx('crush',.99,{a,d});this.sound('crush',shift(a,d,2.5),1.09);
   let count=0;
   for(const u of this.live)if(strip(a,d,u,5,8)&&this.free(a,u,.03)){
    this.harm(u,135,'ad','集中归档');
    const x=side(a,d,u),dir=at(d.z*Math.sign(x),-d.x*Math.sign(x));
    this.slide(u,dir,Math.min(abs(x),3.2),.25,'fold');count++;
   }
   if(count>=2)this.win('合柜');
  }
 }
 onDry(u){return this.marks.dry?.some(obj=>this.inRect(u,obj))}
 dry(a,d,n,w){
  this.marks.dry??=[];
  this.marks.dry.push({a,d,n,w,end:this.t+ticks(4)});
 }
 buildMomentum(prev,to){
  if(this.id!=='custodian'||this.readyDry>this.t||this.marks.wipe||!this.onDry(prev)||!this.onDry(to))return;
  this.meter+=dist(prev,to);
  if(this.meter>=3-eps){this.meter=0;this.marks.wipe={end:this.t+ticks(4)};this.sound('wake',this.p,.62);this.win('吸水')}
 }
 custodian({slot,a,b,d}){
  const {t,marks:m}=this;
  if(slot===1){
   this.dry(a,d,6,3.6);this.beat('mop',0,{a,b,d,j:0,wet:[]});
  }else if(slot===2){
   m.board={a:b,d,end:t+ticks(1.6)};this.fx('block',.54,{a:b,d});
  }
  else{
   m.split={a,d,start:t,end:t+ticks(.8)+1,hit:[]};this.dry(a,d,8,3);
   this.fx('split',1.13,{a,d});
  }
 }
 expire(){
  const {t,id,marks:m}=this;
  for(const [key,v]of Object.entries(m)){
   if(!v||key==='dry'||!v.end)continue;
   if((key==='ticket'?v.end<t:v.end<=t)||v.target!=null&&!alive(this.entity(v.target))){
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
  const {marks:m,p,id,t}=this;
  if(m.copy){
   const x=m.copy,target=this.entity(x.target);
   if(!alive(target)){m.copy=null;return}
   x.blocked=this.visible(x.a,target)?0:x.blocked+1;
   if(x.blocked>=ticks(.2)||t>=x.grace&&dist(x.a,target)>6.5){
    this.sound('tear',x.a,.79);this.fx('tear',.41,{a:x.a});m.copy=null;this.info('副本断开');
   }
  }
  if(m.screen)for(const u of this.live){
   if(strip(m.screen.a,m.screen.d,u,2,8,-1)&&this.free(m.screen.a,u,.02))this.lock(u,'slow',.5,.25);
  }
  if(m.road)for(const u of this.live)if(this.inRect(u,m.road)&&!m.road.caught.includes(u.id)){
   this.lock(u,'slow',1,.18+.05*m.road.paid);m.road.caught.push(u.id);
  }
  if(id==='archer'&&this.gauge&&t-this.combat.arrowAt>ticks(2))this.gauge=0;
  if(id==='stapler'){
   if(this.gauge&&(t-this.lastStrike>ticks(1.5)||!this.atDesk()&&m.anchor&&dist(p,m.anchor)>2.4)){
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
  if(id==='broadcaster')for(const u of this.allies){
   if(u.enhanced>t&&u.radioOwner===p.id&&dist(u,p)>15){u.enhanced=0;this.info('搭档太远，扩音断开')}
  }
  if(m.split){
   const {a,d,start,hit}=m.split;
   const advance=8*(t-start)/ticks(.8);
   for(const u of this.live)if(!hit.includes(u.id)&&strip(a,d,u,8,7)&&depth(a,d,u)<=advance+eps&&depth(a,d,u)>=advance-8/ticks(.8)-.3&&this.free(a,u,.02)){
    hit.push(u.id);this.harm(u,125,'ad','分流作业');
    const z=side(a,d,u),s=Math.sign(z)||Math.sign(side(at(0,0),d,u.velocity||at(0,0)))||(String(u.id).charCodeAt(String(u.id).length-1)%2?1:-1);
    this.slide(u,at(-s*d.z,s*d.x),Math.max(0,Math.min(3,3.5-abs(z))),.23,'split');
    this.sound('wake',u,.66,.99+.06*s);this.win('分流');
   }
  }
 }
}
