// One set of combat rules for the approved ten-hero lineup, the garden and the lanes.
import {WORLD_POINTS,DEFENSE,plan} from '../../server/moba/progression.mjs';
import {attackTiming} from '../../server/moba/kits.mjs';
import {initialCombat,immune,bankHeal} from '../../server/moba/combat.mjs';
import {Drill,practiceStats,at,clamp,dist,HZ,norm,pos,shift,ticks,towards,unit} from '../lineup/practice.js';
import {defend,drift,formation,helpSeconds,priority,towerScale} from '../../server/moba/lanes.mjs';
import {walkRoute,cross} from './connections.js';
import {jumps,door,deck,lanes,lengths,props,turrets,bases,sites,heal,walls,hiding,lineAt,open,rotate,edge} from './plan.js';
import {limit,trace,route} from './navigation.js';
export const ids=()=>globalThis.O99_ROSTER.roles.flatMap(r=>r.pair);
export const hpStage=u=>u.hp<=0?3:u.hp/u.max<.35?2:u.hp/u.max<.7?1:0;
export const wound=u=>u.hp<=0?4:u.hp/u.max<.35?4:u.hp/u.max<.52?3:u.hp/u.max<.7?2:u.hp/u.max<.85?1:0;
export const teamInk={ally:0x42baff,bot:0xff694e,neutral:0xf8b638,test:0xfab753};
export const propNames={relay:'联动分拣机',crate:'瓦楞纸箱',cup:'瓷杯',cart:'文件车',roller:'卷纸机',fan:'送风机',crab:'审计巨蟹',boiler:'咖啡锅炉',
 tower:'值班塔',core:'核心机房',runner:'快递兵',glider:'传单兵',carrier:'运输兵'};
export const solid=u=>u.kind==='tower'||u.kind==='core';
const alive=u=>u&&u.hp>0,red=u=>u.side==='bot';
const reasons={forced:'推移',root:'定身',slow:'减速',stun:'眩晕',silence:'沉默'};
export const unitStats=(health,attack=0,range=0,interval=1,speed=0,armor=8,mr=armor)=>({
 health:health*WORLD_POINTS,attack:attack*WORLD_POINTS,range,interval,speed,armor:armor*DEFENSE/100,mr:mr*DEFENSE/100
});
export const other=side=>side==='ally'?'bot':'ally';
export const flip=(p,side)=>rotate(p,side==='ally'?1:-1);
export const unitHero=(id,level=4)=>practiceStats(id,level);
const label=id=>globalThis.O99_ROSTER.heroes[id].name;
const signs=(side)=>side==='ally'?1:-1;
const living=u=>u.kind==='minion'||u.kind==='hero';
export function init(u,t,hp=u.max){
 return Object.assign(u,pos(u.home),{hp,stride:0,velocity:at(0,0),hit:-600,died:-10000,motion:null,impact:null,guardGlint:null,
  resetAt:0,born:t,attackT:t+18,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,protectAt:0,
  cleanUntil:0,liftUntil:0,jammedUntil:0,haste:0,focus:0,shield:0,shieldEnd:0,perks:{},
  blueUntil:0,redUntil:0,aggro:null,guarding:false,ramp:0,helpEnd:0,returning:false,away:0,cool:0,back:false,homing:null,hidden:null,combat:0,lastPush:null,resistEnd:0,spotted:0,stage:0,fire:-99,gesture:null,crack:0});
}
export function castWithBoon(actor,slot,def){
 if(slot===4&&actor.jungle)return {...def,cd:30};
 if(slot>=1&&slot<=3&&actor.p.blueUntil>actor.t)return {...def,cd:def.cd*.8};
 return def;
}
export class Campus extends Drill{
 getCast(slot){return castWithBoon(this,slot,super.getCast(slot))}
 request(slot,aim,quiet=false){
  const ok=super.request(slot,aim,quiet);
  if(ok&&slot>0)this.paths=[];
  return ok;
 }
 constructor(id='printer',opt={}){
  super(id,{assist:opt.assist??true,emit:opt.emit});
  this.match=!!opt.match;this.extent={w:edge,h:edge};this.walls=walls;this.settle=opt.settle??true;
  this.activeBots=opt.bots??true;this.hits=[];this.log=[];this.counts={};this.paths=[];this.phase=0;
  this.relay=[];this.scores=opt.scores??{};this.trials=[];
  this.playerStamp=-1000;this.batch=null;this.clean=true;this.voyage=0;this.discovery=new Set();
  const p=this.p;
  this.foes=[];this.allies=[p];this.everyone=[p];
  this.faction={ally:[p],bot:[]};this.forts=[];this.troops=[];this.rivals=[];this.stuff=[];this.wild=[];
  Object.assign(p,{art:id,title:label(id),home:pos(door),d:at(1,0),player:true});init(p,-60);
  this.spawnWorld();
  if(!this.match){
   if(opt.level)this.trainAt(opt.level);
   this.jump(opt.place??0,false);
  }
  this.start();
 }
 trainAt(level){
  if(this.match||![1,4,8,12,15].includes(level))return;
  this.release();
  for(const u of this.everyone){
   if(u.kind!=='hero')continue;
   const stats=unitHero(u.art,level);
   Object.assign(u,{level,stats,max:stats.health,skillRanks:plan(level)});
   if(u===this.p){
    const here=pos(u),home=u.home;init(u,this.t-60);Object.assign(u,here,{home});
   }else init(u,this.t-60,stats.health*(u.ratio||1));
  }
  this.mana=this.p.stats.mana;this.batch=null;this.log=[];
  this.info('已切到 '+level+' 级 · 双方英雄重置',1.4);
 }
 add(kind,art,point,side,stats,extra={}){
  const id=this.everyone.length,home=pos(point);
  const u=init({id,kind,art,title:extra.title||propNames[art]||label(art),side,home,max:stats.health,stats,d:at(signs(side),0),...extra},-60);
  this.everyone.push(u);
  if(side==='ally'){if(kind==='hero')this.allies.push(u)}
  else this.foes.push(u);
  if(this.faction[side]&&!extra.station)this.faction[side].push(u);
  return u;
 }
 spawnWorld(){
  for(const a of [...turrets,...bases]){
   const type=a.l==null?'core':'tower';
   const v=this.add(type,type,a,a.side,type==='core'?unitStats(5600,146,9.6,1.04,0,32):unitStats(2240,117,8.8,1.12,0,24),{l:a.l,j:a.j,title:type==='core'?'核心机房':['高地塔','二塔','外塔'][a.j]});
   v.d=towards(a,at(0,0));this.forts.push(v);
  }
  for(const a of sites){
   const u=this.add(a.code==='ferry'?'lane':'camp',a.kind,a,'neutral',a.boss?unitStats(2490,80,5.1,1.67,2.36,16):unitStats(a.stats.health,a.stats.attack,a.stats.range,a.stats.interval,a.stats.speed,a.stats.armor,a.stats.mr),
    {boss:!!a.boss,site:a,title:a.title||propNames[a.kind]});
   u.d=norm(at(.34,1));this.wild.push(u);
  }
  for(const a of this.wild)if(a.site.nest){
   a.pack=this.wild.filter(q=>q.site.nest===a.site.nest&&q.site.owner===a.site.owner);
  }
  for(const a of props){
   const u=this.add('prop',a.kind,a,'test',unitStats(({crate:216,cup:118,cart:360,relay:186})[a.kind],0,0,0,0,0),{studio:a.studio});
   this.stuff.push(u);
  }
  this.dummies=[];this.aids=heal.map(q=>({...q,until:0}));
  if(this.match)return;
  // A wind-up neutral beside the service bench lets the mechanic gain pressure
  // without luring a real camp or travelling between practice attempts.
  this.windup=this.add('camp','fan',at(-38.76,5.84),'neutral',unitStats(705,0,0,1,0,7),{station:true,title:'蓄压陪练'});
  for(let i=0;i<2;i++){
   const o=at(-35.26+4.57*i,7.46-.18*i),id=['custodian','guardian'][i];
   const u=this.add('hero',id,o,'bot',unitHero(id),{station:true,title:i?'档案陪练':'保洁陪练'});
   this.dummies.push(u);
  }
  for(const [i,id] of ['archer','stapler','lecturer'].entries()){
   const u=this.add('hero',id,[at(-42.1,9.92),at(-39.44,10.28),at(-37.69,11.72)][i],'ally',unitHero(id),{station:true,helper:true,ratio:[.24,.45,.55][i]});
   u.hp=u.max*u.ratio;
  }
  for(const side of ['ally','bot'])for(let l=0;l<3;l++){
   const n=lengths[l]/2;
   const character=(side==='bot'?['guardian','lecturer','archer']:['custodian','printer','stapler'])[l];
   const actor=this.add('hero',character,lineAt(side,l,n-6.2,2.5),side,unitHero(character),{l});
   actor.d=towards(actor,lineAt(side,l,n+4));this.rivals.push(actor);
   for(let j=0;j<6;j++){
    const art=['runner','glider','carrier'][j%3];
    const stats=art==='runner'?unitStats(395,35,2.1,1.18,4.25):art==='carrier'?unitStats(542,52,5.15,1.7,4.15):unitStats(307,39,6,1.4,4.2);
    const u=this.add('minion',art,lineAt(side,l,6),side,stats,{l,rank:j});
    this.launch(u,j<3?n-(side==='bot'?1.65:2.32):Math.max(9,n-47));
    this.troops.push(u);
   }
  }
 }
 launch(u,n,slot=[0,3,4][u.rank%3]){
  const wave=this.match?this.wave:((u.batch??Math.floor(u.rank/3))+1);
  const shape=formation(this.seed??9,wave,u.l,Number(red(u)),slot);
  u.batch=wave;u.offset=shape.offset;u.phase=shape.phase;u.travel=Math.max(.1,n-shape.delay);
  Object.assign(u,this.station(u,u.travel));u.d=towards(u,this.station(u,u.travel+.75));
 }
 station(u,n){
  // Use a local tangent across corners, so the side offset never flips at a vertex.
  const a=lineAt(u.side,u.l,n),lo=lineAt(u.side,u.l,Math.max(0,n-2.4)),hi=lineAt(u.side,u.l,n+2.4);
  const d=towards(lo,hi),off=u.offset+drift(u.phase,n);
  let target=shift(a,d,0,off);
  if(!this.free(a,target,.57))target=this.limit(a,target,.57);
  return target;
 }
 free(a,b,r=0){return trace(a,b,r)===Infinity}
 limit(a,b,r=.56,blink=false){return limit(a,b,r,blink)}
 get live(){
  const p=this.p;
  return this.foes.filter(u=>u.hp>0&&Math.abs(u.x-p.x)<27&&Math.abs(u.z-p.z)<27);
 }
 known(u,from=this.p){
  return !u.hidden||u.side===from.side||u.spotted>this.t||dist(u,from)<2.45||u.hidden===from.hidden;
 }
 visible(a,b){
  return !!(a&&b&&this.free(a,b)&&this.known(b,a));
 }
 auto(list=this.live,range=Infinity){
  const u=this.selected;
  if(u&&u.hp&&this.live.includes(u)&&dist(this.p,u)<=Math.min(range,15)&&this.visible(this.p,u)&&
     list.includes(u))return u;
  const picked=super.auto(list.filter(a=>a.kind!=='prop'),Math.min(14,range));
  return picked||super.auto(list,Math.min(16,range));
 }
 aimInfo(slot,aim=null){
  this.aimSlot=slot;
  if(this.match)return super.aimInfo(slot,aim);
  if(!aim&&slot>0&&slot<4&&this.selected?.hp&&this.visible(this.p,this.selected)){
   const type=this.shape(slot)[0];
   if(!['self','pick'].includes(type))aim=pos(this.selected);
   if(type==='pick'&&this.selected.kind==='prop')aim={target:this.selected.id};
  }
  return super.aimInfo(slot,aim);
 }
 sound(name,origin=this.p,volume=.8,pitch=1){
  if(this.muteNPC)return;
  const n=dist(origin,this.p);
  if(n<17)super.sound(name,origin,volume*(1-n/24),pitch);
 }
 fx(type,seconds,data={}){
  if(this.muteNPC||type==='out')return {};
  return super.fx(type,seconds,data);
 }
 win(text){
  super.win(text);
  if(['架台','重炮','分射','三连','远晕','放映','五印','挂号','换档','五刺','震飞','逆压','过载','救场','回拍','停火','夹击','跃砸','冲锋','蓄势','沉默'].includes(text)){
   this.info(text+' 成功',.84);this.record(null,text,'联动','');
  }
 }
 record(u,reason,what,value){
  if(this.t-this.playerStamp>ticks(2.5)||!this.batch)this.batch={start:this.t,damage:0,indirect:0,healing:0,count:0,targets:new Set(),directTargets:new Set(),cc:0,controls:{},objects:0,links:0};
  this.playerStamp=this.t;
  const a=this.batch;
  if(u)a.targets.add(u.id);
  if(what==='伤害'){if(reason==='分拣连锁'){a.indirect+=value;a.links++}else {a.count++;a.directTargets.add(u.id);a.damage+=value}}
  if(what==='治疗')a.healing+=value;
  if(what==='击碎')a.objects++;
  if(what==='控制'){a.cc++;a.controls[reason]=(a.controls[reason]||0)+1}
  this.trial(u,reason,what,value);
  const list=this.log,subject=u?.title||this.h.name;
  list.unshift({t:this.t,subject,reason,what,value,kind:u?.kind||'hero',id:u?.id});
  if(list.length>48)list.pop();
 }
 end(){
  if(this.p.hp>0)return;
  this.release();this.info('正在重组 · 2 秒后回到安全点',2);
 }
 release(){
  this.held=false;this.walkTo=null;this.goal=null;this.paths=[];this.dir=at(0,0);this.recent=null;
  this.active=this.buffer=null;this.aim=null;this.combat=initialCombat();
  this.selected=this.preferred=null;this.timer=this.match?this.timer.filter(a=>a.actor&&a.actor!==this.p):[];this.aura=[];this.p.motion=null;
  this.ready.fill(0);this.mana=this.self.mana;
 }
 jump(point=0,announce=true){
  const tag=typeof point==='number'?jumps[point]:null;
  const q=open(tag?tag[1]:point);
  const garden=dist(q,door)<1.47;
  if(!this.match&&garden&&this.id==='mechanic')Object.assign(q,at(-37.31,7.93));
  this.release();const p=this.p;
  p.home=pos(q);init(p,this.t-60);p.d=at(.968,.25);this.rescue=this.t+(garden?0:45);
  this.voyage++;this.playerStamp=-1000;this.batch=null;
  if(tag){this.discovery.add(point);this.lastStop=point}
  this.lastStop=tag?point:-1;
  if(!this.match&&garden)this.select(this.id==='mechanic'?this.windup:this.dummies[0]);
  if(!this.match&&garden&&this.id==='mechanic')p.hp*=.82;
  if(tag&&[10,11].includes(point)){
   this.select(this.stuff.find(u=>u.hp&&u.art==='relay'&&dist(p,u)<3.9));
  }
  if(tag&&[2,3].includes(point)){
   const boss=this.wild.find(u=>u.boss&&dist(u,p)<12);if(boss)this.select(boss);
  }
  if(announce)this.info((tag?.[0]||'自由探索')+' · 已抵达');
  if(this.selected?.art==='relay'&&!this.match)this.info(this.id==='printer'?'分拣机已选中 · 挂号急件后接整页推印':this.id==='lecturer'?'分拣机已选中 · 五色聚焦':'击碎金色分拣机可引发连锁',2.6);
 }
 select(u,explicit=false){
  this.pickTime=explicit?this.t:-1000;
  if(u?.side==='ally'){this.preferred=u===this.p?null:u;this.selected=null}
  else{this.selected=u;this.preferred=null}
 }
 go(q){
  if(this.steer(towards(this.p,q))||this.marks.belt)return;
  this.paths=walkRoute(this,this.p,q);this.goal=this.paths.shift()||null;
 }
 trial(u,why,what,value){
  if(this.match||u?.kind!=='prop')return;
  const key=this.id+(this.assist?'_practice':'_normal');
  const row=this.scores[key]??=( {id:this.id,assist:this.assist,targets:0,push:0,chain:0,hit:0,objects:0,material:[],retry:0} );
  const b=this.batch;
  if(!b.props){b.props=new Set();b.propHits=0;row.retry++}
  if(what==='伤害'){
   b.props.add(u.id);if(why!=='分拣连锁')b.propHits++;
   row.hit=Math.max(row.hit,b.propHits);
   if(why!=='分拣连锁'){
    b.direct??=new Set();b.direct.add(u.id);
    row.targets=Math.max(row.targets,b.direct.size);
   }
   row.chain=Math.max(row.chain,b.links);
  }
  if(what==='位移')row.push=Math.max(value,row.push);
  if(what==='击碎'){
   row.objects=Math.max(row.objects,b.objects);
   if(!row.material.includes(u.art))row.material.push(u.art);
  }
 }
 cascade(){
  if(!this.relay.length)return;
  const due=this.relay.filter(q=>q.t<=this.t);
  if(!due.length)return;
  this.relay=this.relay.filter(q=>q.t>this.t);
  for(const q of due){
   if(q.u.hp||q.u.born!==q.born)continue;
   this.sound('station',q.u,.48,1.05);
   for(const target of this.stuff){
    const n=dist(q.u,target);
    if(!target.hp||n>3.24||!this.free(q.u,target))continue;
    if(dist(target,this.p)<18)this.fx('sort',.4,{a:pos(q.u),b:pos(target)});
    this.harm(target,225*WORLD_POINTS,'true','分拣连锁');
   }
  }
 }
 resetLocal(){
  const p=this.p,place=this.lastStop;
  if(place===0&&dist(p,deck)<8)this.jump(0,false);
  else {this.release();init(Object.assign(p,{home:pos(p)}),this.t-90)}
  for(const u of this.everyone.slice(1)){
   if(u.kind==='minion'||Math.min(dist(u.home,p),dist(u,p))>15)continue;
   if(u.station||u.kind==='prop'||u.site||solid(u))init(u,this.t-30,u.max*(u.ratio||1));
  }
  if([10,11].includes(place)&&dist(p,jumps[place][1])<1.8)this.select(this.stuff.find(u=>u.art==='relay'&&dist(u,p)<3.9));
  this.relay=[];this.hits=[];this.log=[];this.batch=null;this.playerStamp=-1000;this.info('周围道具与陪练已复原',.76);
 }

 lock(u,type,seconds,rate=0){
  if(!alive(u))return 0;
  const resistant=solid(u)||u.kind==='scout'||u.boss&&type==='forced'||u.kind==='prop'&&u.art!=='cart';
  if(resistant){
   if(!this.muteNPC&&(u.resistEnd||0)<=this.t){this.record(u,reasons[type],'固定',type==='forced'?'不位移':'不受控');u.resistEnd=this.t+21}
   return 0;
  }
  const pre=u[type];
  const amount=super.lock(u,type,seconds,rate);
  if(amount>0&&!this.muteNPC&&u.side!=='ally'&&(type==='forced'||!(pre>this.t))){
   this.record(u,reasons[type],'控制',+(amount/HZ).toFixed(2));
   if(!['forced','slow'].includes(type))this.float(u,reasons[type],'bonus');
  }
  return amount;
 }
 divide(u,d,n,seconds,final=null,forced=true,kind='',along=null,toPos=null){
  super.divide(u,d,n,seconds,final,forced,kind,along,toPos);
  if(forced&&u.motion?.start===this.t&&u.motion.forced)u.lastPush={a:pos(u),t:this.t};
 }
 progressMotion(u){
  super.progressMotion(u);
  if(u.lastPush&&!u.motion){
   const n=dist(u.lastPush.a,u);
   if(n>.04)this.record(u,'推移','位移',+n.toFixed(2));u.lastPush=null;
  }
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  if(!alive(u)||raw<=0||(u===this.p&&this.t<this.rescue))return 0;
  const t=this.t,pre=hpStage(u),part=u.kind==='hero'?wound(u):0,own=source===this.p,near=dist(u,this.p)<19;
  const npc=!own&&u!==this.p;
  const allied=source.side==='ally'&&u.side!=='ally';
  const prev=this.muteNPC,score=this.stats.knocks;
  this.muteNPC=npc;
  const ember=why==='普攻'&&source.redUntil>t&&!solid(u)&&u.kind!=='prop'&&u.kind!=='scout';
  if(ember)raw+=WORLD_POINTS*(18+2*(source.level||4));
  const value=super.harm(u,raw,type,why,source);
  if(ember&&value>0&&u.hp&&!u.boss&&u.immune<=t&&!immune(u,t)){
   u.rate=Math.max(u.slow>t?u.rate:0,.18);u.slow=Math.max(u.slow,t+ticks(1.6));
  }
  const number=this.aura.at(-1);
  if(!npc&&number?.type==='text'&&number.target===u.id&&number.from===t)
   number.text=(type==='ap'?'✧':'')+Math.round(value);
  this.muteNPC=prev;
  if((npc&&allied||u.kind==='prop'))this.stats.knocks=score;
  if(value<=0)return 0;
  const down=!u.hp,stage=hpStage(u),crack=stage!==pre||u.kind==='hero'&&wound(u)>part;
  u.stage=stage;u.crack=crack?t:u.crack;u.combat=t;source.spotted=t+41;
  if(source.kind==='hero'&&u.kind==='hero'&&source.side!==u.side)this.protect(u,source,why==='普攻'||why==='同事普攻');
  if(u.site&&!u.station&&!u.back){
   for(const q of u.pack||[u])if(q.hp&&!q.back){q.aggro=source;q.away=t+ticks(6)}
  }
  if(near){
   const d=towards(u,source,u.d);
   const hit={t,id:u.id,art:u.art,kind:u.kind,side:u.side,x:u.x,z:u.z,d,stage,fromLayer:part,layer:u.kind==='hero'?wound(u):0,own,down,crack,boss:u.boss,value};
   this.hits.push(hit);
   if(this.hits.length>80)this.hits.splice(0,this.hits.length-80);
   if((u.soundAt??-10)<=t&&(own||u===this.p||down||u.boss||solid(u))){
    const sample=({crate:down?'tear':'paperhit',cup:down?'lostcup':'porcelain',cart:down?'drawer':'rollers',relay:down?'express':'latch',crab:'crush',boiler:'vent',fan:'gear',roller:'tray',chiller:'porcelain',roaster:'vent',vault:'latch',post:'paperhit',clamp:'gear',gull:'paperhit',clock:'tray',tower:'latch',core:'cabinet'})[u.art]||(u.kind==='minion'?'gear':'hit');
    this.sound(sample,u,(down?.67:crack?.46:.31)*(npc?.46:1),.84+((u.id+t)%7)*.027);
    u.soundAt=t+5;
   }
  }
  if(own){
   this.counts[u.art]=(this.counts[u.art]||0)+1;
   this.record(u,why,'伤害',Math.round(value));
   if(down){
    this.record(u,why,u.kind==='prop'?'击碎':'击破','');
    if(u.kind==='prop')this.discovery.add(u.art);
    if(u.art==='relay')this.relay.push({t:t+9,u,born:u.born});
   }
  }
  if(down){
   u.hidden=null;u.lastPush=null;
   u.resetAt=t+ticks(u===this.p?2:u.station?3.5:u.kind==='prop'?7:u.boss?16:solid(u)?24:u.kind==='minion'?7:u.site?10:6);
   if(!this.match&&u.site?.grant&&own){
    this.p[u.site.grant+'Until']=t+ticks(70);
    this.info(u.site.grant==='blue'?'冷萃 · 回蓝与技能加速':'烘焙 · 普攻灼热减速',2);
   }
   if(!this.match&&u.boss&&own){
    const crab=u.art==='crab';this.objective={name:crab?'审计加急':'咖啡补给',end:t+ticks(16),crab};
    if(crab)this.p.haste=t+ticks(16);
    this.info(this.objective.name+(crab?' · 移速提升 16 秒':' · 持续回复 16 秒'),2.7);
   }
   if(!this.match&&u.kind==='core')this.info((u.side==='bot'?'红':'蓝')+'方核心瓦解 · 24 秒后重组',3);
  }
  return value;
 }
 heal(u,amount){
  const gain=super.heal(u,amount);
  if(gain>0)this.record(u,'恢复','治疗',Math.round(gain));
  return gain;
 }
 nextWave(u){
  init(u,this.t,u.max*(u.ratio||1));
  if(u.kind==='minion')this.launch(u,8.35);
  if(u===this.p){this.rescue=this.t+60;this.info('已重组 · 短时保护')}
 }
 // The AI shares the hit path with the player. Distant pairs skip effects, never simulation.
 find(u,range){
  let first=null,lowest=Infinity;
  for(const v of this.faction[other(u.side)]){
   if(!alive(v)||Math.abs(u.x-v.x)>range||Math.abs(u.z-v.z)>range)continue;
   const n=dist(u,v);if(n>range||dist(u.home,v)>range||!this.known(v,u))continue;
   const w=n+(v.kind==='minion'?-1.6:solid(v)?.91:v.player?.26:0);
   if(w>=lowest||!this.free(u,v))continue;
   first=v;lowest=w;
  }
  return first;
 }
 shot(u,v){
  const t=this.t,stat=u.stats;
  if(!alive(v)||!alive(u)||u.attackT>t||u.jammedUntil>t||u.stun>t||u.motion)return;
  const start=pos(u),end=pos(v);u.d=towards(u,v);
  if(u.kind==='hero'){
   const timing=attackTiming(u.art,stat.interval);
   const wind=ticks(timing.wind),born=v.born,life=u.born;
   u.gesture={slot:0,start:t,until:t+wind,recovery:ticks(timing.recovery),combo:t-u.fire>60?1:(u.gesture?.combo||0)%3+1};
   u.fire=t;u.attackT=t+ticks(timing.cd);u.spotted=t+35;
   this.after(wind/HZ,()=>{
    if(!v.hp||v.born!==born||u.born!==life||!u.hp||u.stun>this.t||u.motion?.forced||
      dist(u,v)>stat.range+1e-6||!this.free(u,v))return;
    this.attack(u,v);
   },u);return;
  }
  const duration=stat.range<3?5:clamp(Math.round(dist(u,v)*1.3),5,11);
  u.fire=t;u.attackT=t+ticks(stat.interval);u.spotted=t+35;
  const isClose=dist(v,this.p)<19;
  if(isClose){
   this.fx('delivery',duration/HZ,{a:start,b:end,unit:u,enemy:v,side:u.side,solid:solid(u)});
   if(solid(u))this.sound('tray',u,.38,.78);
  }
  const version=v.born,guard=solid(u)&&v.kind==='hero';
  const power=stat.attack*(guard?towerScale(u.ramp):1);
  if(solid(u))u.ramp=guard?Math.min(5,u.ramp+1):0;
  this.after(duration/HZ,()=>{
   if(!alive(v)||v.born!==version||dist(u,v)>stat.range+1.95||!this.free(u,v)||u.stun>this.t)return;
   this.harm(v,power,'ad',u.title,u);
  },u);
 }
 drive(u,t){
  if(!alive(u)||u.motion||u.stun>t)return;
  if(u.kind!=='hero')return this.laneAction(u,t);
  const n=u.stats.range;
  // Look for a wave anywhere reachable from the patrol, including
  // staggered front ranks. Keep a valid target through the wind-up.
  const hadTarget=!!u.aggro;
  if(!alive(u.aggro)||dist(u,u.aggro)>n+6.2||!this.visible(u,u.aggro)||
      dist(u.home,u.aggro)>n+6.1&&dist(u,u.aggro)>n+2.15)u.aggro=null;
  if(!u.aggro&&(hadTarget||(t+u.id)%5===0))u.aggro=this.find(u,n+5.72);
  const v=u.aggro;
  const inReach=v&&dist(u,v)<=n+.04&&this.known(v,u)&&this.free(u,v);
  if(inReach){
   if(t-u.fire>6&&dist(u,v)>.65)u.d=towards(u,v,u.d);
   this.shot(u,v);return;
  }
  if(!this.canWalk(u))return;
  // A practice defender can hold the edge of its patrol. Switching between
  // two opposite goals at radius 6 used to reverse every single tick.
  const home=u.home,radius=6;
  const to=!v?home:dist(home,v)>radius?shift(home,towards(home,v),radius):v;
  const gap=dist(u,to);
  if(gap<(v?.06:.42)){
   if(v)u.d=towards(u,v,u.d);
   return;
  }
  u.d=towards(u,to);
  // Ease through the last step, including under a temporary speed boost.
  this.walk(u,u.d,Math.min(u.stats.speed*.64,gap*HZ*.7));return;
 }
 protect(ally,source,basic){
  if(!alive(source)||!this.faction[ally.side]||source.station||ally.station)return;
  for(const u of this.faction[ally.side]){
   if(!alive(u)||(!solid(u)&&u.kind!=='minion'))continue;
   const tower=solid(u),r=tower?u.stats.range:6.75;
   if(dist(u,ally)>r||dist(u,source)>r||!this.visible(u,source))continue;
   const held=u.guarding&&alive(u.aggro)&&dist(u,u.aggro)<=r&&this.visible(u,u.aggro);
   if(!defend(u.kind,basic,held)||!tower&&u.returning)continue;
   if(u.aggro!==source)u.ramp=0;
   u.guarding=tower;u.aggro=source;u.helpEnd=this.t+ticks(helpSeconds);
  }
 }
 laneAction(u,t){
  const tower=solid(u),n=u.stats.range,r=tower?n:Math.max(4.85,n+.55);
  const home=!tower&&(u.aggro||u.returning||(t+u.id)%4===0)&&this.station(u,u.travel);
  let v=u.aggro;
  if(v&&(!alive(v)||!this.visible(u,v)||solid(v)&&this.locked?.(v)||
      dist(u,v)>(tower?r:u.helpEnd>t?7.4:r+1.25)||
      !tower&&(dist(home,v)>9||u.helpEnd&&u.helpEnd<=t))){
   v=u.aggro=null;u.guarding=false;u.ramp=u.helpEnd=0;
   if(!tower&&dist(home,u)>3.2){
    // Keep the distance already covered in-lane. Only a lateral chase
    // needs a return trip, even if a target died on the way forward.
    const d=towards(home,this.station(u,u.travel+1.8));
    const advance=clamp((u.x-home.x)*d.x+(u.z-home.z)*d.z,0,8);
    u.travel=Math.min(lengths[u.l],u.travel+advance);
    u.returning=dist(this.station(u,u.travel),u)>3.2;
   }
  }
  if(u.returning&&dist(home,u)<1.5)u.returning=false;
  if(!v&&!u.returning&&(tower||(t+u.id)%4===0)){
   let best=Infinity;
   for(const q of this.faction[other(u.side)]){
    if(!alive(q)||(!living(q)&&(tower||!solid(q)))||Math.abs(q.x-u.x)>r||Math.abs(q.z-u.z)>r)continue;
    const d=dist(u,q);
    if(d>r||solid(q)&&this.locked?.(q)||!tower&&dist(home,q)>8.5)continue;
    const score=tower?d+(q.kind==='hero'?r+1:0):priority(q.kind,d);
    if(score>=best||!this.visible(u,q))continue;
    v=q;best=score;
   }
   u.aggro=v;
  }
  if(v&&dist(u,v)<=n+.04){this.shot(u,v);return}
  if(tower||!this.canWalk(u))return;
  if(v){
   const d=dist(u,v),flank=clamp((d-n)*.31,0,.68)*Math.sin(u.phase);
   const to=shift(v,towards(u,v),0,flank);
   u.d=towards(u,to);this.walk(u,u.d,Math.min(u.stats.speed,(d-n+.18)*HZ));
   return;
  }
  const goal=this.station(u,u.travel+1.8),gap=dist(u,goal);
  if(gap<2.52)u.travel=Math.min(lengths[u.l],u.travel+u.stats.speed/HZ*(u.slow>t?1-u.rate:1));
  if(gap>.08){u.d=towards(u,goal);this.walk(u,u.d,Math.min(u.stats.speed,gap*HZ))}
  if(u.travel>=lengths[u.l]-.1){u.hp=0;u.resetAt=this.match?0:t+ticks(4);u.died=-99}
 }
 march(t){
  const troops=this.troops;
  for(const u of troops){
   if(!alive(u))continue;
   this.drive(u,t);u.pushX=u.pushZ=0;
  }
  // Gather impulses before moving anyone. Rooted and displaced units cannot be
  // pushed, and repulsion never overrides the facing of an attacking minion.
  for(let i=0;i<troops.length;i++){
   const a=troops[i];if(!alive(a))continue;
   for(let j=i+1;j<troops.length;j++){
    const b=troops[j];if(!alive(b)||Math.abs(a.x-b.x)>2||Math.abs(a.z-b.z)>2)continue;
    const n=dist(a,b),space=a.side===b.side?1.68+Number(a.art==='carrier'||b.art==='carrier')*.14:1.14;
    if(n>=space)continue;
    const x=n>.001?(a.x-b.x)/n:Math.sin(a.phase),z=n>.001?(a.z-b.z)/n:Math.cos(a.phase);
    const force=Math.min(.125,(space-n)*.46);
    a.pushX+=x*force;a.pushZ+=z*force;b.pushX-=x*force;b.pushZ-=z*force;
   }
  }
  for(const u of troops)if((u.pushX||u.pushZ)&&this.canWalk(u)){
   const k=.14/Math.max(.14,Math.hypot(u.pushX,u.pushZ));
   Object.assign(u,this.limit(u,at(u.x+u.pushX*k,u.z+u.pushZ*k)));
  }
 }
 campActs(u,t){
  if(!alive(u)||u.motion||u.stun>t)return;
  const v=u.aggro;
  if(!v&&!u.back)return;
  if(!alive(v)||u.away<t||dist(v,u.home)>(u.boss?10:8)||!this.known(v,u)||!this.free(u,v))u.back=true;
  if(u.back){
   u.aggro=null;u.hp=Math.min(u.max,u.hp+u.max/76);
   if(dist(u,u.home)>.17&&this.canWalk(u)){
    if(!this.free(u,u.home,.56)){
     if(!u.homing?.length||!this.free(u,u.homing[0],.56))u.homing=route(u,u.home);
     if(u.homing.length>1&&dist(u,u.homing[0])<.24&&this.free(u,u.homing[1],.56))u.homing.shift();
    }else u.homing=null;
    const q=u.homing?.[0]||u.home;
    u.d=towards(u,q);this.walk(u,u.d,Math.min(5.1,HZ*dist(u,q)));
   }else if(u.hp===u.max){u.back=false;u.d=norm(at(.34,1))}
   return;
  }
  if(dist(u,v)<=u.stats.range){this.shot(u,v);return}
  if(this.canWalk(u)&&dist(u,u.home)<5){u.d=towards(u,v);this.walk(u,u.d,u.stats.speed)}
 }
 classwork(t){
  if(dist(this.p,deck)>16)return;
  for(const u of [...this.dummies,this.windup]){
   if(!alive(u)||u.motion||u.stun>t)continue;
   if(u.combat+ticks(5)<t&&u.hp<u.max)u.hp=Math.min(u.max,u.hp+6*WORLD_POINTS);
   if(this.canWalk(u)&&dist(u,u.home)>.2&&u.combat+ticks(3.6)<t){this.walk(u,towards(u,u.home),3);continue}
  }
  const rival=this.dummies.find(alive);
  if(!rival)return;
  const helpers=this.allies.filter(u=>u.helper&&alive(u));
  if(this.id==='broadcaster'){
   if(t%150===12&&helpers[0]){
    this.muteNPC=true;this.lock(helpers[0],'root',1.8);this.muteNPC=false;
    this.fx('bind',.44,{a:pos(rival),b:pos(helpers[0])});this.sound('lock',helpers[0],.62);
   }
   for(const u of helpers){
    if(t%96===17&&u.hp>u.ratio*u.max)this.harm(u,Math.min(164*WORLD_POINTS,u.hp-u.ratio*u.max),'true','陪练反击',rival);
    if(u===helpers[0]&&dist(u,rival)<=u.stats.range)this.shot(u,rival);
   }
  }else if(this.id==='guardian'&&t%54===27&&dist(rival,this.p)<10){
   this.fx('delivery',.28,{a:pos(rival),b:pos(this.p),unit:rival,side:'bot'});
   this.after(.28,()=>{if(dist(this.p,rival)<11)this.harm(this.p,70*WORLD_POINTS,'ad','陪练反击',rival)},rival);
  }else if(this.id==='mechanic'&&t%159===55&&dist(rival,this.p)<9){
   this.lock(this.p,'root',1.3);this.info('受控时用任一招解控',.98);
  }
 }
 foeActs(){
  const {p,t}=this;
  if(this.activeBots){
   for(const u of this.forts)this.drive(u,t);
   this.march(t);
   for(const u of this.rivals)this.drive(u,t);
   for(const u of this.wild)this.campActs(u,t);
   if(p.hp>0)this.classwork(t);
  }
  if(p.hp<=0)return;
  if(t%5===0){
   for(const h of this.aids)if(h.side==='ally'&&t>h.until&&dist(h,p)<1.65&&p.hp<p.max-1){
    this.heal(p,p.max*.35);this.sound('sip',p);h.until=t+ticks(14);
   }
   if(dist(p,bases[0])<7)p.hp+=bankHeal(p,56*WORLD_POINTS);
   if(this.objective&&this.objective.end>t&&!this.objective.crab)p.hp+=bankHeal(p,11*WORLD_POINTS);
  }
  if(this.settle&&p.combat+ticks(6)<t)p.hp+=bankHeal(p,p.max*.023/HZ);
 }
 advance(){
  const t=this.t,p=this.p;
  if(t%4===0){
   for(const u of [p,...this.rivals,...this.troops])u.hidden=u.hp?hiding(u):null;
  }
  for(const u of this.everyone){
   if(u.resetAt&&t>=u.resetAt)this.nextWave(u);
   if(u.kind==='prop'&&u.hp>0&&(u.hp<u.max||dist(u,u.home)>.24)&&t-u.combat>ticks(7))init(u,t);
  }
  this.cascade();
  if(!this.goal&&this.paths.length)this.goal=this.paths.shift();
  if(!this.test)cross(this,p,this);
  if(this.paths.length&&this.goal&&dist(this.goal,p)<.23&&!this.free(p,this.paths[0],.56)&&this.canWalk(p)){
   const next=this.limit(p,this.goal);
   if(dist(next,this.goal)<.001)this.moveUnit(p,next);
  }
  if(p.blueUntil>t&&!this.test)this.mana=Math.min(this.self.mana,this.mana+this.self.mana*.022/HZ);
  const restore=p.hp===0;
  super.advance();
  if(restore||p.resetAt>this.t)p.hp=0;
  this.hits=this.hits.filter(a=>this.t-a.t<32);
  if(this.objective?.end<=this.t)this.objective=null;
 }
}
