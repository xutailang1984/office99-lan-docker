// Local five-a-side skirmish. A hero's cast state is private. Units, terrain,
// damage resolution and time are common, so both squads use the player's collision rules.
import {Drill,at,dist,norm,shift,pos,towards,clamp,HZ,ticks,angle,unit,onSegment} from '../lineup/practice.js';
import {walkRoute,cross} from './connections.js';
import {openers,courierStop,dropoff} from './habitats.js';
import {Campus,castWithBoon,init,flip,solid,unitHero,unitStats,other,hpStage,teamInk} from './battle.js';
import {lanes,lengths,bases,jumps,sites,lineAt,open,safe,hiding,door} from './plan.js';
import {limit,trace,route} from './navigation.js';
import {towerSlow} from '../../server/moba/lanes.mjs';
import {initialCombat} from '../../server/moba/combat.mjs';
import * as team from './shared-actions.js';
const {min,max,round,floor,abs}=Math;
const roleLanes=[1,2,-1,2,0];
const living=u=>u?.hp>0;
const forward=(u,n,off=0)=>lineAt(u.side,u.l,n,off);
const dir=(u,target,n)=>shift(u,towards(u,target),n);
const score=(a,p)=>a.reduce((b,u)=>b+!!p(u),0);
export const unlocked=(u,j)=>j===2?u.level>=2:j===3?u.level>=4:true;
const laneOf=id=>O99_ROSTER.roles.findIndex(r=>r.pair.includes(id));
const stamp=(u,side)=>u.side===side;
export const clockLabel=t=>String(floor(t/HZ/60)).padStart(2,'0')+'∶'+String(floor(t/HZ)%60).padStart(2,'0');

export class League extends Campus{
 constructor(id,opt={}){
  super(id,{...opt,match:true,assist:false,settle:false});
  this.phase='play';this.tally={ally:0,bot:0};this.result='';this.wave=0;this.scenes=[];this.first=[];this.started=true;
  this.test=opt.autoplay||false;this.seed=opt.seed??9;this.teams={ally:[],bot:[]};this.spawnNext=ticks(O99_PACE.c.first);
  this.recovery={ally:0,bot:0};this.capture={ally:[],bot:[]};this.signal=null;this.myTeam='ally';
  this.teamCamps={ally:this.wild.filter(u=>u.site.owner==='ally'),bot:this.wild.filter(u=>u.site.owner==='bot')};
  this.expeditions={ally:{inspect:0,next:0},bot:{inspect:0,next:0}};
  this.scouts=[];this.sight={ally:[],bot:[]};this.shuttle=null;this.forecast={ally:new Map(),bot:new Map()};
  this.pit=this.wild.filter(u=>u.boss);
  this.coin=this.wild.find(u=>u.site.code==='coin');this.bell=this.wild.find(u=>u.site.code==='ferry');
  this.access=new Map();this.buff={ally:{},bot:{}};
  this.guide=[];this.recall=0;
  for(const u of this.forts){
   u.max=u.kind==='core'?8900:[5660,4290,3240][u.j];u.hp=u.max;u.stats.health=u.max;
   u.stats.attack=u.kind==='core'?156:132+8*(2-u.j);
  }
  for(const a of this.wild){
   a.hp=0;a.resetAt=ticks(a.boss?O99_PACE.c.crab:a.site.start);
   if(a.boss){a.max=a.stats.health=4780;a.stats.attack=120}
   for(const m of Object.values(this.forecast))m.set(a.id,a.resetAt);
  }
  for(const side of ['ally','bot']){
   const pal=side==='ally';
   for(const [k,r]of O99_ROSTER.roles.entries()){
    const pair=r.pair;
    const i=pair.includes(id)?pair.indexOf(id):((this.seed>>(k%5))&1);
    const art=pair[pal?i:1-i],l=roleLanes[k];
    const a=flip(at(-54.8+k%3*1.72,54.8-floor(k/3)*1.68),side);
    const u=art===id?this.p:this.add('hero',art,a,side,unitHero(art,1));
    u.home=a;u.l=l;u.role=k;u.level=1;u.exitBoost=true;u.gold=500;u.xp=0;u.gear=0;u.kills=0;u.deaths=0;u.farm=0;
    u.stats=unitHero(art,1);u.max=u.stats.health;init(u,-60);u.d=towards(u,at(0,0));this.teams[side].push(u);
    if(u!==this.p)this.rivals.push(u);
   }
   for(let l=0;l<3;l++)for(let j=0;j<12;j++){
    const art=['runner','runner','glider','glider','runner','carrier'][j%6];
    const u=this.add('minion',art,flip(bases[0],side),side,unitStats(330,29,2.16,1.2,5.08),{l,rank:j,offset:0,phase:0,travel:0});
    u.hp=0;this.troops.push(u);
   }
  }
  for(const side of ['ally','bot'])for(const zone of ['blue','red']){
   const p=this.teamCamps[side].filter(u=>u.site.zone===zone&&!u.site.minor).map(u=>u.home);
   const bay=flip(at(zone==='blue'?-23.4:19.5,zone==='blue'?-23.8:24.6),side);
   const loop=zone==='blue'?[p[0],p[2],bay,p[3],p[1]]:[p[0],p[1],p[3],bay,p[2]],bird=this.add('scout','gull',loop[0],side,unitStats(3),{title:'巡园鸥',zone,loop});
   bird.hp=0;bird.expires=0;this.scouts.push(bird);
  }
  this.mana=this.self.mana;this.foesByTeam={ally:this.faction.bot,bot:this.faction.ally};
  this.allies=this.teams.ally;
  this.captains=this.rivals.map(u=>new Driver(this,u));
  if(this.test)this.captains.push(new Driver(this,this.p));
  this.positionBots=new Map(this.captains.map(c=>[c.p.id,c]));
  this.roles=Object.fromEntries([...this.teams.ally,...this.teams.bot].map(u=>[u.art,this.positionBots.get(u.id)||this]));
  this.mark('入场',id);this.startT=0;this.info('沿兵线推进，摧毁敌方核心',3.5);
 }
 // Publish the site on its exact simulation tick, before commands, the HUD
 // and bot decisions can disagree about the countdown at zero.
 cleanup(){
  super.cleanup();
  for(const u of this.wild)if(u.resetAt&&u.resetAt<=this.t)this.nextWave(u);
 }
 // A remote camp icon is a location, not live reconnaissance. Only an
 // observer or a public objective can start a team's respawn clock.
 sees(observer,u){
  if(!observer.hp)return false;
  const n=observer.kind==='hero'?15.8:solid(observer)?11.6:8.4;
  if(abs(u.x-observer.x)>n||abs(u.z-observer.z)>n)return false;
  return dist(u,observer)<n&&(solid(observer)||super.known(u,observer))&&this.free(observer,u);
 }
 known(u,from=this.p){
  if(!u)return false;
  const side=from.side||this.p.side;
  if(solid(u)||u.kind==='prop'||side===u.side)return true;
  if(side==='neutral')return super.known(u,from);
  if(from.side&&this.sees(from,u))return true;
  const view=this.sight?.[side];
  if(!view)return false;
  if(view[u.id]?.t===this.t)return view[u.id].ok;
  const ok=this.scouts.some(v=>v.side===side&&v.expires>this.t&&dist(v,u)<=10)||
   this.faction[side].some(v=>v.kind!=='scout'&&this.sees(v,u));
  const info=view[u.id]??={};info.t=this.t;info.ok=ok;
  return ok;
 }
 deferCamp(u,source){
  u.resetAt=0;
  const pack=u.pack||[u],complete=pack.every(v=>!v.hp);
  for(const side of ['ally','bot']){
   if(u.boss||!u.site.owner||source.side===side||this.known(u,this.teams[side][0]))this.forecast[side].set(u.id,0);
  }
  if(!complete)return;
  const wait=u.boss?(u.final||this.seconds>=600?180:120):u.site.delay;
  if(!wait||u===this.bell&&this.t+ticks(wait)>=ticks(240))return;
  let at=this.t+ticks(wait);
  if(u.boss&&this.seconds<600)at=min(at,ticks(600));
  for(const v of pack){
   v.resetAt=at;
   for(const side of ['ally','bot'])if(u.boss||source.side===side||this.known(u,this.teams[side][0]))
    this.forecast[side].set(v.id,at);
  }
 }
 shelter(source){
  if(this.seconds>=600)return 0;
  const tower=this.forts.find(v=>v.hp&&v.side!==source.side&&v.kind==='tower'&&dist(source,v)<=v.stats.range);
  if(!tower){
   const inside=(source.side==='ally'?source.x-source.z:source.z-source.x);
   const road=abs(source.x+source.z);
   return this.seconds<240&&inside>10&&inside<68&&max(abs(source.x),abs(source.z))<52&&road>7?.10:0;
  }
  const others=score(this.teams[source.side],u=>u!==source&&u.hp&&dist(tower,u)<=tower.stats.range);
  return this.seconds<240?.25+.0375*others:.10+.015*others;
 }
 launchScout(tower){
  const zone=(tower.l===0)===(tower.side==='ally')?'blue':'red';
  const q=this.scouts.find(v=>v.side===tower.side&&v.zone===zone);
  init(q,this.t);q.expires=this.t+ticks(90);q.index=1;
  this.mark('patrol',tower.side+'/'+zone);
 }
 // Reserve a jungler and at most one partner. Only a public pit timer and
 // friendly readiness are used for planning. Select a target after scouting.
 riverTrip(p){
  const t=this.t;
  if(t<ticks(600)||t>=ticks(1200))return;
  const side=p.side,list=this.teams[side],jg=list[2],call=this.expeditions[side];
  if(t>=call.inspect){
   call.inspect=t+12;
   const bot=u=>this.positionBots.get(u.id);
   const ready=(u,ratio)=>u.hp>u.max*ratio&&!bot(u)?.retreat;
   const siege=this.forts.some(f=>(f.kind==='core'||f.j===0)&&f.combat>0&&t-f.combat<ticks(5));
   const human=this.p.side===side&&!bot(this.p)?this.p:null;
   const help=human&&ready(human,.36)&&this.pit.find(q=>q.hp&&q.aggro===human&&dist(human,q.home)<=10);
   // A player's attack can redirect a pending bot trip. Never move the player.
   if(call.pit&&(siege||t>=call.until||!call.pit.hp||!ready(jg,.34)||!ready(call.partner,.29)||
      call.human&&dist(call.human,call.pit.home)>14||help&&help!==call.pit)){
    call.next=t+ticks(call.pit.hp?23:80);call.pit=call.partner=call.human=null;
    if(siege)return;
   }
   if(!siege&&!call.pit&&ready(jg,.61)){
    if(!help&&(!bot(jg)||t<call.next))return;
    let choice=null,low=Infinity;
    for(const pit of this.pit){
     const d=dist(pit.home,jg);
     if(!pit.hp||d>50||help&&help!==pit)continue;
     for(const u of list){
      if(u===jg||!ready(u,.5)||dist(u,pit.home)>48)continue;
      if(help&&human!==jg?u!==human:!bot(u))continue;
      const cost=d+dist(u,pit.home)*.76+(u.role===1?-8:u.role===0?-5:0);
      if(cost<low){choice={pit,partner:u,human:help?human:null};low=cost}
     }
    }
    if(choice)Object.assign(call,choice,{until:t+ticks(29)});
    else call.next=t+ticks(1.5);
   }
  }
  if(call.pit?.hp&&(p===jg||p===call.partner))return call.pit;
 }
 patrol(u,t){
  if(t>=u.expires){u.hp=0;u.died=t;return}
  const q=u.loop[u.index],n=dist(u,q);
  if(n<.22)u.index=(u.index+1)%u.loop.length;
  else{u.d=towards(u,q);Object.assign(u,shift(u,u.d,5.35/HZ))}
 }
 canRide(p=this.p){
  return this.shuttle?.side===p.side&&this.shuttle.end>this.t&&p.hp&&dist(p,courierStop)<=4.5&&!p.motion&&p.root<=this.t&&p.stun<=this.t;
 }
 ride(p=this.p){
  if(!this.canRide(p))return false;
  const ctrl=this.positionBots.get(p.id)||this;
  if(ctrl.active)return false;
  if(ctrl===this){
   this.goal=null;this.paths=[];this.dir=at(0,0);this.held=false;this.voyage++;this.recall=0;this.select(null);
   this.info('换乘成功 · 发育路河口');
  }else{ctrl.path=[];ctrl.anchor=ctrl.dest=ctrl.target=null;ctrl.nextBrain=this.t+1}
  Object.assign(p,open(dropoff));p.hidden=null;
  this.mark('transit',p.art);this.shuttle=null;return true;
 }
 moveUnit(u,to,active=true){return team.moveUnit(this,this,u,to,active)}
 walk(u,d,speed){return team.walk(this,this,u,d,speed)}
 cancel(u,reason,kind){team.stopCast(this,u,reason,kind)}
 persistent(){if(!this.test)team.persistent(this)}
 progressMotion(u){team.advanceMotion(this,u)}
 mark(what,who){this.scenes.push({t:+this.seconds.toFixed(2),what,who});if(this.scenes.length>240)this.scenes.shift()}
 auto(list=this.live,range=Infinity){
  if(this.selected&&this.selected.kind==='prop'&&!list.includes(this.selected)&&this.aimSlot!==0&&!(this.id==='courier'&&this.aimSlot===3)&&list.every(u=>u.kind==='hero'))return;
  if(this.selected&&list.includes(this.selected)&&this.selected.hp>0&&dist(this.p,this.selected)<=range&&this.visible(this.p,this.selected))return this.selected;
  const nonProps=list.filter(u=>u.kind!=='prop'&&(!solid(u)||!this.locked(u)));
  return this.closest(this.p,nonProps,min(range,15))||this.closest(this.p,list,min(range,14));
 }
 aimInfo(slot,aim=null){
  this.aimSlot=slot;
  if(!aim&&this.selected?.kind==='prop'&&this.selected.hp>0&&!(this.id==='courier'&&slot===3)&&!(this.id==='stapler'&&slot===1)){
   const a=Drill.prototype.aimInfo.call(this,slot,null);
   if(['place','dir','pin','screen'].includes(a.type))aim=pos(this.selected);
  }
  return Drill.prototype.aimInfo.call(this,slot,aim);
 }
 request(slot,aim,quiet=false){
  if(this.result||this.test||!this.p.hp)return false;
  if(!unlocked(this.p,slot)){if(!quiet)this.info((slot===3?'4':'2')+' 级解锁这招');return false}
  this.recall=0;
  return super.request(slot,aim,quiet);
 }
 recallHome(){
  if(!living(this.p)||this.result)return;
  this.recall=this.t+ticks(5);this.dir=at(0,0);this.paths=[];this.goal=null;this.held=false;
  this.info('回城中 · 移动、受伤或出手会中断',2.1);
 }
 get home(){return this.p.home}
 end(){if(!this.p.hp){this.release();this.recall=0;this.info('等待重组',.65)}}
 nextWave(u){
  if(u.kind==='hero'){
   const c=this.positionBots.get(u.id);
   init(u,this.t);u.immune=this.t+21;u.d=towards(u,at(0,0));
   if(c)c.spawn();
   if(u===this.p){
    this.release();this.mana=this.self.mana;this.rescue=this.t+33;this.voyage++;this.info('返回战场');
   }
  }else if(u.site){
   if(u===this.bell)this.shuttle=null;
   if(u.boss&&!u.final&&this.seconds>=O99_PACE.c.upgrade){u.max=u.stats.health=7620;u.stats.attack=159}
   init(u,this.t);if(u.boss&&!u.final&&u.art==='crab')this.info('巨蟹与锅炉开放争夺',2.6);
  }else if(u.kind==='prop')super.nextWave(u);
 }
 // Only the next standing tower in a lane can be taken. Cores need an open lane.
 locked(u){
  if(u.kind==='tower')return this.forts.some(v=>v.side===u.side&&v.l===u.l&&v.j>u.j&&v.hp>0);
  if(u.kind==='core')return [0,1,2].every(l=>this.forts.some(v=>v.side===u.side&&v.l===l&&v.hp>0));
  return false;
 }
 protected(u){return this.locked(u)||!this.faction[other(u.side)].some(v=>v.kind==='minion'&&v.hp>0&&dist(u,v)<10.9)}
 refresh(u){
  const rank=O99_PACE.gates.filter(n=>u.xp>=n).length,gear=min(6,floor(u.gold/945));
  if(u.level===rank&&u.gear===gear)return;
  const old=u.level;u.level=rank;u.gear=gear;
  const next=unitHero(u.art,rank);
  next.attack+=gear*(u.role===1?16:u.role===2?13:8);
  next.power+=gear*(u.role===0?32:u.role===3?24:10);
  next.health+=gear*(u.role===4?136:u.role===3?87:48);
  next.armor+=gear*(u.role===4?7:2);next.mr+=gear*(u.role===4?4:2);
  next.interval*=1-gear*(u.role===1?.049:.018);
  if(u.hp>0)u.hp+=next.health-u.max;
  u.max=next.health;u.stats=next;
  if(old<4&&rank>=4)this.first.push([u.art,+this.seconds.toFixed(1)]);
  if(u===this.p&&old!==rank){
   this.mana=Math.min(this.mana+47,this.self.mana);
   if(rank===2||rank===4)this.info(rank+' 级 · 已解锁'+this.h.skills[rank===2?2:3].name,2);
  }
 }
 award(u,xp,gold){if(!u)return;u.xp+=xp;u.gold+=gold;this.refresh(u)}
 teamReward(source,dead){
  if(!source||source.kind==='prop'||dead.kind==='prop')return;
  const side=source.side==='neutral'?other(dead.side):source.side;
  const allies=this.teams[side];
  if(!allies)return;
  const killer=source.kind==='hero'?source:null;
  if(dead.kind==='hero'){
   this.tally[side]++;dead.deaths++;
   if(killer){for(const code of ['blueUntil','redUntil'])if(dead[code]>this.t)killer[code]=max(killer[code],dead[code]);killer.kills++;this.award(killer,133+dead.level*7,164+dead.gear*10)}
   for(const u of allies)if(u!==killer&&u.hp&&dist(u,dead)<15)this.award(u,58,74);
  }else if(dead.kind==='minion'){
   const near=allies.filter(h=>h.hp&&dist(h,dead)<=16&&(h.role!==2||h.level>=4||this.seconds>115||h===killer));
   const first=this.t<ticks(O99_PACE.c.crab);
   const count=max(1,near.filter(h=>!first||h.role!==3).length);
   for(const u of near){
    const support=u.role===3&&first&&near.length>1;
    const solo=u.role===4&&first&&count===1&&dead.l===0;
    const weight=support?.75:(solo?1.08:1)/Math.sqrt(count);
    this.award(u,45*weight,18+(u===killer?16:0));if(u===killer)u.farm++;
   }
  if(!near.length&&source.escort)for(const q of allies)this.award(q,0,4);
  }else if(dead.site){
   if(dead.boss){
    for(const u of allies)this.award(u,212,144);
    const crab=dead.art==='crab';this.buff[side][dead.art]=this.t+ticks(75);
    if(crab)this.buff[side].pushThrough=this.wave+2;
    if(dead.final){
     this.buff[side].storm=this.t+ticks(90);
     for(const q of allies)if(q.hp)q.hp=min(q.max,q.hp+q.max*.22);
    }
    this.mark(dead.art,side);this.capture[side].push(dead.art);
    this.info((side==='ally'?'蓝方':'红方')+(dead.final?'拿下风暴首领 · 全队强化':crab?'拿下巨蟹 · 强化两波兵线':'拿下锅炉 · 强化输出与回复'),2.46);
    }else{
    const {grant,xp,gold,code}=dead.site;
    if(killer){
     this.award(killer,xp,gold);killer.farm++;
     if(grant){
      killer[grant+'Until']=this.t+ticks(70);
      if(killer===this.p)this.info(grant==='blue'?'冷萃 · 回蓝与技能加速 70 秒':'烘焙 · 普攻灼热减速 70 秒',2);
     }
    }
    if(code==='coin'||code==='ferry'){
     const coin=code==='coin';
     for(const q of allies)this.award(q,0,coin?25:30);
     if(!coin)this.shuttle={side,end:dead.resetAt||ticks(600)};
     this.mark(code,side);
     this.info((side==='ally'?'蓝方':'红方')+(coin?'零钞到账 · 每人 25':'开启换乘 · 在钟旁前往发育路'),2.4);
    }
   }
  }else if(solid(dead)){
   this.mark(dead.kind,dead.kind==='core'?dead.side:dead.side+' / '+dead.l+' / '+dead.j);
   for(const u of allies)this.award(u,90,100);
   if(dead.kind==='tower'){
    for(const v of this.troops)if(v.side===side&&v.hp&&v.l===dead.l&&dist(v,dead)<12){
     v.slow=this.t+ticks(3);v.rate=towerSlow(2-dead.j);
    }
    if(dead.j===1&&dead.l!==1)this.launchScout(dead);
   }
   if(dead.kind==='core'){this.result=side;this.phase='settled';this.finishAt=this.t;this.held=false}
  }
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  if(this.result||!living(u)||!source||source.side===u.side)return 0;
  const hero=source.kind==='hero',t=this.t;
  if(u.kind==='scout'){
   if(!hero||why!=='普攻')return 0;
   u.hp--;u.hit=t;
   if(!u.hp){u.died=t;u.expires=min(u.expires,t+ticks(10));if(source===this.p)this.info('巡园鸥落地 · 余光最多 10 秒')}
   return 1;
  }
  if(u.site&&u.back)return 0;
  source.exitBoost=u.exitBoost=false;
  if(solid(u)){
   if(this.locked(u)){if(source===this.p&&this.noteEnd<=t)this.info('先摧毁这一路的前一座塔');return 0}
   const guard=this.protected(u);
   if(guard&&this.seconds<1200){
    if(source===this.p&&this.noteEnd<=t)this.info('等待己方小兵进塔，破除保护');
    if(u.hp<=1)return 0;
    raw*=.13;
   }
   if(why!=='普攻'&&hero)raw*=.42;
   if(u.kind==='core'&&this.t<ticks(720))raw*=.85;
   if(source.kind==='minion')raw*=this.seconds<1200?.68:1.28;
   if(u.kind==='tower'&&u.shield>0&&this.t<ticks(240)){
    const resist=type==='ap'?u.stats.mr:u.stats.armor,ratio=type==='true'?1:100/(100+resist);
    const spent=min(raw*ratio,u.shield);u.shield-=spent;raw-=spent/ratio;
    if(spent>0){u.hit=t;u.combat=t}
    if(raw<.001)return 0;
   }
   if(this.buff[source.side]?.crab>t)raw*=1.37;
  }
  if(u.kind!=='prop'&&hero){
   if(type!=='true'&&(type==='ap'||why!=='普攻'))raw*=1+.036*max(0,source.level-4);
   if(type!=='true'&&!solid(u)){
    if(this.buff[source.side]?.boiler>t)raw*=1.13;
    if(this.buff[source.side]?.storm>t)raw*=1.32;
    if(u.kind==='hero'||u.site?.owner)raw*=1-this.shelter(source);
   }
   if(u.kind==='camp'&&type!=='true'&&source!==this.p&&source.role===2)raw*=1.3;
  }
  if(u.kind==='hero'&&u.hp>0){
   const cover=this.positionBots.get(u.id);
   if(cover&&u.art==='guardian'&&hero){
    cover.meter+=raw*100/(100+(type==='ap'?u.stats.mr:u.stats.armor));
    while(cover.meter>=u.max*.08){cover.gauge=min(3,cover.gauge+1);cover.meter-=u.max*.08}
    cover.stockTime=this.t+ticks(9);
   }
   if(cover?.marks.guard&&u.art==='guardian'&&hero){
    const d=towards(u,source);if(d.x*cover.marks.guard.d.x+d.z*cover.marks.guard.d.z>=.5)raw*=.68;
   }
   const tank=this.roles.guardian,brace=tank?.marks.guard;
   if(hero&&brace&&brace.end>t&&tank.p!==u&&tank.p.hp&&tank.p.side===u.side&&
      dist(tank.p,u)<=3.6&&this.free(tank.p,u,.1)){
    const facing=towards(tank.p,source);
    if(facing.x*brace.d.x+facing.z*brace.d.z>=.5){
     this.fx('shield',.36,{a:pos(u),d:brace.d});
     raw*=.84;
    }
   }
   if(u===this.p)this.recall=0;
   if(source.side!=='neutral'&&source.kind!=='prop')u.threat=source;
  }
  if(solid(u)&&this.seconds<1200&&this.protected(u))raw=min(u.hp-1,raw);
  const count=this.stats.knocks,act=super.harm(u,raw,type,why,source);
  if(!act)return 0;
  if(source===this.p&&u.kind==='prop')this.stats.knocks=count;
  if(u.hp&&u.kind==='tower'&&t<ticks(240)){
   const phase=floor(4*(1-u.hp/u.max));
   if(phase>(u.shields||0)){
    u.shields=phase;u.shield=u.max-u.hp;u.decay=u.shield/ticks(8);
    if(dist(this.p,u)<14)this.info(u.title+'护盾生效 · 逐步衰减',1.25);
   }
  }
  if(u.hp===0){
   if(u.kind==='minion'||solid(u))u.resetAt=0;
   if(u.site)this.deferCamp(u,source);
   if(u.kind==='hero'){
    u.resetAt=t+ticks(6+round(u.level*1.3)+min(14,floor(this.seconds/90)));
    if(u===this.p)this.info('等待重组 · '+round((u.resetAt-t)/HZ)+' 秒',1.25);
    this.positionBots.get(u.id)?.clear();
   }
   this.teamReward(source,u);
  }
  return act;
 }
 // Stage a whole cohort. All six minions in the same lane use a shared arrival clock.
 sendWave(){
  this.wave++;this.spawnNext+=ticks(O99_PACE.c.period);
  const speedup=this.seconds>=1200?1.2:this.seconds>=600?1.1:1;
  for(const side of ['ally','bot'])for(let l=0;l<3;l++){
   const ready=this.troops.filter(u=>u.side===side&&u.l===l&&!u.hp&&this.t-u.died>21);
   const remaining=this.forts.filter(u=>u.side===other(side)&&u.l===l&&u.hp).length;
   const push=this.seconds>560&&remaining<=1;
   const siege=remaining===0?1+clamp((this.seconds-780)/260,0,1.2):1;
   const extra=this.seconds>=1200&&remaining===0;
   const fierce=this.buff[side].pushThrough>=this.wave;
   for(let j=0;j<6;j++){
    const u=ready.find(v=>v.rank%6===j);if(!u)continue;
    const big=u.art==='carrier',long=u.art!=='runner';
    const speed=(lengths[l]*.5-6.1)*speedup/(O99_PACE.c.meet-O99_PACE.c.first);
    const n=1+min(.91,this.wave*.039)+clamp((this.seconds-1199)/80,0,1.6)+(fierce?.32:0)+(this.seconds>720?.46:0)+(push?.35:0);
    const stats=unitStats((big?417:long?238:289)*n*siege,(big?42:long?31:27)*n*(extra?1.65:1),long?big?6.2:5.8:2.03,big?1.63:1.29,speed,8);
    u.siege=remaining===0&&big;u.escort=fierce&&big;
    if(u.siege){stats.health*=1.68;stats.attack*=1.46}
    u.max=stats.health;u.stats=stats;
    init(u,this.t);this.launch(u,6.1,[0,1,3,4,2,5][j]);
   }
  }
 }
 advance(){
  if(this.result){
   if(this.t-this.finishAt<31){this.t++;this.cleanup();this.hits=this.hits.filter(a=>this.t-a.t<32)}
   return;
  }
  if(this.t+1>=this.spawnNext)this.sendWave();
  for(const c of this.captains)c.t=this.t+1;
  if(this.recall&&this.recall<=this.t){
   Object.assign(this.p,pos(this.p.home));this.p.hp=this.p.max;this.mana=this.self.mana;
   this.voyage++;this.recall=0;this.info('已返回蓝方基地');
  }
  if(this.dir.x||this.dir.z||this.goal||this.held)this.recall=0;
  super.advance();
 }
 foeActs(){
  const {p,t}=this;
  if(this.result)return;
  for(const q of this.scouts)if(q.hp)this.patrol(q,t);
  for(const u of this.forts)this.drive(u,t);
  this.march(t);
  for(const u of this.wild)this.campActs(u,t);
  for(const c of this.captains)c.turn(t);
  if(t%12===0)for(const q of this.wild)if(!q.hp&&q.site.owner)
   for(const side of ['ally','bot'])if(this.known(q,this.teams[side][0]))this.forecast[side].set(q.id,q.resetAt);
  if(t%5===0){
   for(const side of ['ally','bot']){
    const team=this.teams[side];
    for(const h of team){
     if(!h.hp)continue;
     const ctrl=this.positionBots.get(h.id)||this;
     if(dist(h,h.home)<6.85){
      h.hp=min(h.max,h.hp+h.max*.048);
      ctrl.mana=min(h.stats.mana,ctrl.mana+h.stats.mana*.055);
     }else{
      if(h.combat+ticks(6)<t)h.hp=min(h.max,h.hp+h.max*.00083);
      if(this.buff[side].boiler>t)h.hp=min(h.max,h.hp+h.max*.005);
      for(const a of this.aids)if(a.side===side&&a.until<=t&&h.hp<h.max*.82&&dist(h,a)<1.59){
       h.hp=min(h.max,h.hp+h.max*.33);a.until=t+ticks(27);
       if(h.role!==3){
        const sup=team.find(v=>v.role===3&&v.hp&&dist(v,a)<6.8);
        if(sup)sup.hp=min(sup.max,sup.hp+.198*sup.max);
       }
       if(h===p)this.sound('sip',p);
      }
     }
    }
   }
  }
  if(t%HZ===0)for(const u of [...this.teams.ally,...this.teams.bot]){
   u.gold+=2;
   if(t>ticks(150)&&u.xp<O99_PACE.gates.at(-1)&&u.level<Math.min(12,floor(t/HZ/70)+2))u.xp+=2;
   this.refresh(u);
  }
  if(t===ticks(60))this.info('换乘钟已开启 · 对抗路河口',2);
  if(t===ticks(240)){this.info('河道首领出现 · 塔盾解除',2);for(const u of this.forts)u.shield=0}
  else if(t<ticks(240))for(const u of this.forts)if(u.shield>0)u.shield=max(0,u.shield-u.decay);
  if(t===ticks(210))this.info('河道首领将在 30 秒后出现',2);
  if(t===ticks(600)){
   this.bell.hp=0;this.shuttle=null;
   for(const u of this.wild)if(u.boss&&u.hp){
    u.hp=7620*Math.min(1,u.hp/u.max);u.max=u.stats.health=7620;u.stats.attack=159;
   }
   this.info('河道首领强化 · 兵线提速',2.5);
  }
  if(t===ticks(1200)){
   const boss=this.pit[this.seed%2];
   for(const q of this.pit){q.hp=0;q.resetAt=0}
   boss.max=boss.stats.health=10400;boss.stats.attack=186;boss.final=true;init(boss,t);
   boss.title='风暴'+boss.title;
   this.info('风暴首领降临 · 兵线增强，解除无兵保护',3.2);
  }
 }
}

// A Driver holds one hero's action queue and uses the exact same skill definitions
// and release windows as Drill. Hit points belong to League, never to a projection.
class Driver extends Drill{
 constructor(world,u){
  super(u.art);
  this.world=world;this.p=u;
  if(u.role===2){
   this.opening=(world.seed+(u.side==='ally'?0:1))%2?'blue':'red';
   this.gank=(this.opening==='blue')===(u.side==='ally')?2:0;
   this.startRoute=openers[this.opening].map(name=>world.teamCamps[u.side].find(q=>q.site.code===name));
   this.stage=0;
  }
  this.everyone=world.everyone;this.allies=world.teams[u.side];
  this.foes=[...world.foesByTeam[u.side],...world.wild];this.walls=world.walls;
  this.npc=true;this.spawn();this.start();
 }
 moveUnit(u,to,active=true){return team.moveUnit(this.world,this,u,to,active)}
 walk(u,d,speed){return team.walk(this.world,this,u,d,speed)}
 cancel(u,reason,kind){team.stopCast(this.world,u,reason,kind)}
 persistent(){team.persistent(this)}
 spawn(){
  this.clear();this.retreat=false;this.clock=0;this.anchor=null;this.line=this.p.l;
  this.nextBrain=this.p.id%6;this.dest=null;this.target=null;this.path=[];this.mana=this.self.mana;
  this.farmWay=0;this.p.threat=null;this.pathT=-1;this.cycle=0;
  this.defending=null;this.escape=null;this.kiting=false;this.lastSeen=null;this.focusUntil=0;
  this.waitFor=new Map();this.blockedAt=0;this.bypass=null;
 }
 clear(){
  this.timer=[];this.combat=initialCombat();this.active=this.recent=null;this.held=false;
  this.aura=[];this.selected=null;this.preferred=null;this.ready.fill(0);
 }
 get live(){
  const {p}=this;
  const list=this.foes.filter(v=>v.kind!=='camp'&&v.hp>0&&abs(v.x-p.x)<20&&abs(v.z-p.z)<20);
  const target=this.target;
  if(target?.site&&target.hp&&dist(target,p)<14)
   for(const v of target.pack||[target])if(v.hp&&!list.includes(v))list.push(v);
  return list;
 }
 win(name){if(!this.stats.badges.includes(name))this.stats.badges.push(name)}
 info(){}
 end(){}
 getCast(slot){return castWithBoon(this,slot,super.getCast(slot))}
 visible(a,b){return !!(a&&b&&this.free(a,b)&&this.world.known(b,a.side?a:this.p))}
 free(a,b,r=0){return this.world.free(a,b,r)}
 limit(a,b,r=.56,blink=false){return limit(a,b,r,blink)}
 sound(name,origin=this.p,vol=.76,pitch=1){if(dist(origin,this.world.p)<13)this.world.sound(name,origin,vol*.48,pitch)}
 fx(type,seconds,data={}){
  if(type==='text'||!data.a||dist(this.world.p,data.a)>17)return {};
  return this.world.fx(type,seconds,{...data,by:this.p.id,ink:teamInk[this.p.side]});
 }
 harm(u,raw,type='ad',why='普攻',source=this.p){
  const n=this.world.harm(u,raw,type,why,source);
  if(n>0)this.stats.hurt+=n;return n;
 }
 heal(u,raw,hot=false){
  if(!living(u))return 0;
  const value=min(u.max-u.hp,raw);u.hp+=value;if(value&&hot)u.hot=this.t+ticks(3);
  if(value>0)this.fx('heal',.57,{a:pos(u),target:u});return value;
 }
 lock(u,type,seconds,rate=0){
  if(solid(u)||u.kind==='scout'||type==='forced'&&u.boss)return 0;
  if(u===this.world.p){
   const r=this.world.muteNPC;this.world.muteNPC=true;
   const n=this.world.lock(u,type,seconds,rate);
   this.world.muteNPC=r;return n;
  }
  return super.lock(u,type,seconds,rate);
 }
 order(u){
  const p=this.p,t=this.t,w=this.world;
  this.selected=u;const n=u?dist(p,u):Infinity;
  const can=(j)=>unlocked(p,j)&&this.cooldown(j)===0;
  const cast=(j,q=null)=>can(j)&&this.request(j,q,true);
  const v=u&&pos(u),duel=u?.kind==='hero';
  const h=this.allies.filter(a=>a.hp>0&&dist(p,a)<=9&&this.visible(p,a));
  const wounded=h.filter(a=>a.hp<a.max*.81).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
  if(this.id==='barista'&&wounded){
   if(h.filter(v=>v.hp<v.max*.9).length>=2&&cast(3,{target:wounded.id}))return;
   if(cast(1,{target:wounded.id}))return;
   if(cast(2,{target:wounded.id}))return;
  }
  if(this.id==='broadcaster'){
   const locked=h.find(u=>u.root>t||u.stun>t||u.silence>t||u.slow>t);
   if(locked&&cast(2,{target:locked.id}))return;
   const near=h.find(v=>v!==p&&(!u||dist(v,u)<v.stats.range+1));
   if(u&&near&&duel&&cast(3,{target:near.id}))return;
  }
  if(!u||!u.hp||!this.visible(p,u))return;
  if(u.kind==='scout'){if(n<=p.stats.range)cast(0,{target:u.id});return}
  if(u.kind==='camp'&&this.jungle&&u.hp<=720&&n<=10&&cast(4,{target:u.id}))return;
  if(!solid(u)){
   const d=towards(p,u);
   switch(this.id){
    case 'printer':
     if(this.marks.copy&&cast(3,this.marks.copy.a))return;
     if(n<=11&&cast(1,v))return;
     if(n<=4&&cast(2,v))return;
     if(p.level>=4&&n<11&&duel&&u.hp<290&&cast(3,v))return;
     break;
    case 'lecturer':
     if(n<10&&!this.marks.screen&&cast(1,dir(p,u,max(1.5,n-1))))return;
     if(this.marks.screen&&duel&&n<=10&&cast(3,v))return;
     if(n<=4&&cast(2,v))return;
     break;
    case 'stapler':
     if(this.marks.belt)return;
     if(n<=10&&!this.atDesk()&&cast(1,pos(p)))return;
     if(this.atDesk()&&n<=10&&this.gauge>=2&&cast(3,v))return;
     if(n<=3&&duel&&cast(2,shift(p,d,-4)))return;
     break;
    case 'archer':
     if(n<8&&!this.marks.pin&&cast(1,v))return;
     if(duel&&(n>7||this.marks.pin)&&cast(3,v))return;
     if(this.marks.pin&&n<7&&duel&&cast(2,shift(p,d,-.5,p.side==='ally'?4:-4)))return;
     break;
    case 'courier':
     if(duel&&n<3.4&&cast(2,{target:u.id}))return;
     if(duel&&n<5&&cast(3,{target:u.id}))return;
     if(this.marks.ticket&&p.hp<p.max*.36&&cast(1))return;
     if(duel&&n>3&&n<7&&!this.marks.ticket&&cast(1,v))return;
     break;
    case 'mechanic':
     if(n<4.8&&this.gauge>=2&&duel&&cast(3,v))return;
     if(n<3.73&&cast(1,v))return;
     if(n>4&&n<6.1&&duel&&cast(2,v))return;break;
    case 'broadcaster':if(n<11&&cast(1,v))return;break;
    case 'guardian':
     if(duel&&n>3&&n<5.49&&cast(1,v))return;
     if(n<4.77&&duel&&cast(3,v))return;
     if(!this.marks.guard&&duel&&p.hp<p.max*.5&&cast(2,v))return;break;
    case 'custodian':
     if(n<=6&&cast(1,v))return;
     if(n<=7&&duel&&cast(3,v))return;
     if(n<=4&&duel&&u.motion&&cast(2,v))return;break;
   }
  }
  if(n<=p.stats.range+.001)cast(0,{target:u.id});
 }
 pathfind(goal){
  if(!goal)return;
  const u=this.p;
  if(this.free(u,goal,.56)){this.dest=pos(goal);this.path=[];this.anchor=null;return}
  if(this.t<this.pathT&&this.anchor&&dist(goal,this.anchor)<3&&this.dest&&this.free(u,this.dest,.56))return;
  this.pathT=this.t+30;this.anchor=pos(goal);
  this.path=walkRoute(this.world,u,goal);this.dest=this.path.shift()||null;
 }
 // While unsupported, stop short of the tower instead of crossing the
 // boundary every other decision. Leave sideways and outward routes open.
 guardRoute(forts,goal){
  const p=this.p;
  let blocked=false;
  for(const f of forts){
   if(!this.dest)break;
   const d=towards(p,this.dest),x=f.x-p.x,z=f.z-p.z;
   const along=x*d.x+z*d.z,side=x*d.z-z*d.x;
   if(along<=0||Math.abs(side)>=11.25)continue;
   const stop=along-Math.sqrt(11.25**2-side**2);
   if(stop>=dist(p,this.dest))continue;
   this.dest=stop>.32?shift(p,d,stop):null;
   this.path=[];this.anchor=null;
   blocked=!this.dest;
  }
  if(!blocked){this.blockedAt=0;return}
  // Route a lane rotation around an unprotected tower. Only do the
  // extra search after a sustained stop, never for a short siege wait.
  if(this.target||!goal||this.retreat||dist(p,goal)<14)return;
  if(!this.blockedAt)this.blockedAt=this.t;
  if(this.t-this.blockedAt<30)return;
  this.blockedAt=this.t;
  // When the target is the core, route around the intervening lanes.
  // The final approach to the core still goes through the same guard.
  const hazards=this.world.forts.filter(f=>f.hp&&f.side!==p.side&&f!==goal);
  if(hazards.some(f=>dist(f,goal)<11.25))return;
  const via=route(p,goal,(u,v)=>hazards.every(f=>onSegment(u,v,f)>=11.2));
  if(!via.length||dist(via.at(-1),goal)>1)return;
  this.bypass={via,lane:this.line,defend:this.defending,until:this.t+150};
  this.dest=via[0];this.path=[];
 }
 // If cover dies or a skill carries the hero inside, commit to a single
 // exit. A second tower can cover the radial exit between two mid towers.
 exitPoint(fort,forts){
  const p=this.p,away=towards(fort,p,towards(p,p.home));
  const radial=shift(fort,away,12.25);
  const clear=q=>safe(q,.56)&&this.free(p,q,.56)&&forts.every(f=>dist(f,q)>11.65);
  if(clear(radial))return radial;
  let best=p.home,cost=Infinity;
  for(let i=0;i<16;i++){
   const d=unit(angle(away)+i*Math.PI/8);
   for(let n=2;n<=16;n+=2){
    const q=shift(p,d,n);
    if(!clear(q))continue;
    const score=n+.25*dist(q,p.home);
    if(score<cost){best=q;cost=score}
    break;
   }
  }
  return pos(best);
 }
 decide(){
  const p=this.p,w=this.world,t=this.t,sec=t/HZ,so=p.side,l=p.l;
  if(p.hp<p.max*.19)this.retreat=true;
  if(this.retreat&&p.hp>p.max*.83)this.retreat=false;
  const opponents=w.foesByTeam[p.side];
  let lane=l;
  const fort=v=>v.side!==so&&v.kind==='tower'&&v.hp>0;
  const roads=[0,1,2].map(i=>w.forts.filter(u=>u.l===i&&fort(u)).length);
  const best=[0,1,2].sort((a,b)=>roads[a]-roads[b]||abs(a-1)-abs(b-1)||a-b)[0];
  const expedition=w.riverTrip(p);
  const contest=(sec<600||sec>=1200)&&w.pit.find(u=>u.hp&&((u.art==='crab'||u.final)&&p.role===2||p.role===3&&u.art==='boiler'&&sec>248));
  const available=q=>w.forecast[so].get(q.id)<=t&&(!w.known(q,p)||q.hp>0);
  if(this.startRoute&&!this.retreat&&sec>=30){
   while(this.stage<this.startRoute.length&&!this.startRoute[this.stage].pack.some(available))this.stage++;
   if(this.stage>=this.startRoute.length&&!this.rotateUntil)this.rotateUntil=t+ticks(20);
  }
  const rotate=this.rotateUntil>t&&sec<175;
  if(rotate)lane=this.gank;
  if(t<this.guestUntil)lane=2;
  // Regroup on a moderately open middle lane after the first rotations.
  const rally=sec>485&&[1,2,3].includes(p.role)||sec>600;
  const gather=sec>485&&roads[1]<=min(roads[0],roads[2])+1&&roads[1]<=2;
  if(sec>485&&p.role===2&&sec<600&&contest&&!contest.final&&!contest.aggro&&p.hp>p.max*.66&&
    w.teams[so].some(a=>a!==p&&a.hp&&dist(a,contest)<12))this.objectiveUntil=t+ticks(15);
  const threatened=w.forts.filter(f=>f.side===so&&f.hp>0&&(f.kind==='core'||f.j===0)&&t-f.combat<125&&f.combat>0);
  const defend=threatened.length>0&&(p.role===0||p.role===4||p.role===1||p.role===3&&dist(p,threatened[0])<31||p.role===2&&sec>=600&&sec<1200);
  if(rally){
   lane=gather?(roads[best]===0?best:1):best;
   if(p.role===4&&sec<710&&roads[l]>0&&roads[l]===roads[best]&&roads[1]>=2)lane=l;
  }
  if(defend)lane=threatened[0].l??1;
  if(lane<0)lane=1;
  this.line=lane;
  const vanguard=w.troops.filter(a=>a.l===lane&&a.side===so&&a.hp>0).sort((a,b)=>b.travel-a.travel)[0];
  const cap=lengths[lane]*.5,offset=p.role===3?2.28:p.role===1?-1.65:.19;
  let travel=vanguard?vanguard.travel+(p.stats.range>4?-2.35:1.21):cap-7;
  if(sec<30)travel=cap-(p.stats.range>4?6.5:4.7);
  travel=clamp(travel,9,lengths[lane]-1);
  let goal=lineAt(so,lane,travel,offset);
  if(!roads[lane]&&sec>=940&&p.hp>.39*p.max)goal=w.forts.find(f=>f.side!==so&&f.kind==='core');
  if(defend)goal=threatened[0];
  // Regroup inside the defence zone before taking a new chase.
  this.defending=defend&&dist(goal,p)>(this.defending===goal?12:16)?goal:null;
  const forts=[];
  let danger=null;
  if(!this.retreat&&sec<1200)for(const f of w.forts){
   if(f.side===so||!f.hp||abs(p.x-f.x)>16||abs(p.z-f.z)>16)continue;
   const n=dist(p,f);
   if(n>16)continue;
   // Only re-enter after the wave has survived the first decision.
   // A dying minion on the edge is not enough to turn the group around.
   // Finish disengaging after drawing tower fire. One tick outside
   // its radius, with the original wave still alive, is not a new opening.
   if(f.aggro===p)this.waitFor.set(f,t+ticks(1.65));
   else if(!w.troops.some(a=>a.side===so&&a.hp&&dist(a,f)<f.stats.range))
    this.waitFor.set(f,max(this.waitFor.get(f)??0,t+12));
   if((this.waitFor.get(f)??0)<=t)continue;
   forts.push(f);
   if(n<10.95&&(!danger||n<dist(p,danger)))danger=f;
  }
  if(this.escape&&(dist(p,this.escape)<.32||!forts.some(f=>dist(p,f)<11.65)))this.escape=null;
  if(danger&&!this.escape)this.escape=this.exitPoint(danger,forts);
  const radius=p.role===2?11:10.8;
  let enemy=null,bestN=1e8;
  for(const a of opponents){
   if(!living(a)||a.kind==='scout'&&dist(a,p)>p.stats.range||abs(p.x-a.x)>radius||abs(p.z-a.z)>radius||solid(a)&&(w.locked(a)||this.escape||forts.includes(a)))continue;
   const n=dist(p,a);
   if(n>radius||!this.visible(p,a))continue;
   if(defend&&n>p.stats.range&&dist(a,threatened[0])>16)continue;
   const priority=solid(a)?(sec>320?-5:.41):a.kind==='hero'?(a.hp/a.max<.33?-3:sec<68?2.86:-.81):0;
   // Avoid repeated target swaps when two attackers straddle a ranged hero.
   const keep=a!==this.target?0:t<this.focusUntil&&n<=p.stats.range?2.4:.72;
   const cost=n+priority+(n>p.stats.range?1.64:0)+a.hp/a.max*.93-keep;
   if(cost<bestN){enemy=a;bestN=cost}
  }
  let camp=null;
  if(p.role===2&&sec<428&&!contest&&!(t<this.guestUntil)){
   const next=this.startRoute[this.stage];
   if(sec<30){
    goal=dir(this.startRoute[0].home,p.home,1.36);enemy=null;
   }else if(next&&sec<165){
    // Check an unobserved nest at its last known location. A nearby
    // invader takes priority unless a monster is in smite range.
    const live=next.pack.find(v=>w.known(v,p)&&v.hp&&!v.back);
    const secure=live&&live.hp<=720&&this.cooldown(4)===0&&dist(p,live)<10&&this.free(p,live);
    if(secure||enemy?.kind!=='hero'||dist(p,enemy)>6.5){
     camp=live;goal=camp||next.home;enemy=null;
    }
   }else if(rotate){
    const mouth=lineAt(so,lane,cap-1.85,1.35);
    if(dist(p,mouth)<4.5)this.joined=true;
    if(!this.joined&&enemy?.kind!=='hero'){goal=mouth;enemy=null}
    if(this.joined&&!enemy&&this.gank===2&&w.coin.hp)camp=w.coin;
   }else{
    const camps=w.teamCamps[so].filter(q=>available(q)&&(!w.known(q,p)||!q.back));
    const near=camps.sort((a,b)=>dist(a.home,p)-dist(b.home,p))[0];
    if(near&&(!enemy||enemy.kind!=='hero'&&(sec<150||dist(near.home,p)<7))){
     if(w.known(near,p))camp=near;
     else if(!enemy)goal=near.home;
    }
   }
  }
  if((p.role===4||p.role===1)&&!defend&&!rally&&sec<250&&(!enemy||enemy.kind==='minion'&&dist(p,enemy)>6)){
   const flank=p.role===4?w.bell:w.coin;
   if(flank.hp&&!flank.back&&dist(flank,p)<(p.role===4?21:13))camp=flank;
  }
  if(p.role===4&&!defend&&w.bell.hp&&!w.bell.back&&sec<240&&p.hp>p.max*.54&&dist(p,w.bell)<24&&(!enemy||enemy.kind==='minion'||dist(p,enemy)>4.85)){
   enemy=null;camp=w.bell;
  }
  if((p.role===2||p.role===4)&&!defend&&p.hp>p.max*.58&&w.canRide(p)&&w.t>w.bell.died+ticks(3)&&
     w.teams[so].some(q=>q.hp&&dist(q,dropoff)<25)&&w.ride(p)){
   this.guestUntil=t+ticks(16);return;
  }
  if(contest&&(!rally||t<this.objectiveUntil||contest.final)&&p.hp>p.max*.34&&!defend)camp=contest;
  if(expedition&&!defend&&!this.retreat){
   if(enemy?.kind==='minion'||enemy?.kind==='scout')enemy=null;
   if(w.known(expedition,p))camp=expedition;
   else if(!enemy)goal=expedition.home;
  }
  if(camp&&(!enemy||dist(enemy,p)>(this.target===enemy?8:7)||sec<165)){enemy=camp;goal=camp}
  if(!expedition&&!roads[lane]&&sec>=940&&p.hp>.39*p.max&&!defend&&(!enemy||!solid(enemy)&&dist(p,goal)>7.6))enemy=null;
  const backing=this.kiting;
  this.kiting=false;
  if(this.retreat){goal=p.home;enemy=null}
  else if(this.escape){
   goal=this.escape;
   if(enemy&&(dist(enemy,p)>p.stats.range||solid(enemy)))enemy=null;
  }else if(this.defending){goal=this.defending;enemy=null}
  else if(enemy){
   const n=dist(p,enemy);
   if(n<=p.stats.range&&this.free(p,enemy)){
    goal=null;
    if(n<(backing&&this.target===enemy?4.45:3.4)&&p.stats.range>6&&enemy.kind==='hero'&&dist(p,p.home)>7){
     this.kiting=true;
     goal=limit(p,shift(p,towards(p,enemy,p.d),-min(1.92,4.65-n)));
    }
   }else goal=enemy;
  }
  if(p.role===2&&sec<30)enemy=null;
  // Brief loss of sight at a corner must not flip the route every six
  // ticks. Use only the last visible point. Hidden targets cannot be hit.
  const last=this.lastSeen;
  if(this.retreat||this.escape||this.defending||p.role===2&&sec<30)this.lastSeen=null;
  else if(last?.back&&last.unit!==enemy&&living(last.unit)&&t<last.until&&(!enemy||dist(p,enemy)>p.stats.range)){
   // Finish a backstep when the threat vanishes in grass. Do not run
   // straight back towards it to pursue a more distant target.
   goal=last.back;enemy=null;
  }else if(enemy?.kind==='hero'&&(goal===enemy||this.kiting))
   this.lastSeen={...pos(enemy),unit:enemy,back:this.kiting?goal:null,until:t+24};
  else if(!enemy&&last&&living(last.unit)&&t<last.until&&dist(p,last)>.8)goal=last;
  else this.lastSeen=null;
  if(defend&&goal===threatened[0]){
   // Keep a returning defender visible next to the tower. Use stable
   // posts rather than re-evaluating the side on every approach.
   const side=so==='ally'?1:-1;
   const dx=p.role===1?-3.65:3.65,dz=p.role===0?2.8:0;
   goal=open(at(goal.x+side*dx,goal.z+side*dz));
  }
  if(enemy!==this.target)this.focusUntil=t+18;
  this.target=enemy;
  const bypass=this.bypass;
  if(bypass){
   const via=bypass.via;
   while(via.length&&dist(p,via[0])<.3&&(!via[1]||this.free(p,via[1],.56)))via.shift();
   if(enemy||this.retreat||this.escape||bypass.lane!==lane||bypass.defend!==this.defending||
    t>=bypass.until||!via.length||!this.free(p,via[0],.56))this.bypass=null;
   else goal=via[0];
  }
  if(goal&&dist(goal,p)>.19)this.pathfind(goal);
  else{this.path=[];this.dest=null;this.anchor=null}
  if(!this.escape)this.guardRoute(forts,goal);
  else this.blockedAt=0;
 }
 turn(t){
  const p=this.p;this.t=t;
  if(!living(p))return;
  if(this.active&&p.stun>t)this.active=null;
  this.aura=[];
  const saved=this.everyone;
  this.everyone=[];
  super.cleanup();this.everyone=saved;
  this.persistent();this.pulse();
  const due=this.timer.filter(q=>q.n<=t);this.timer=this.timer.filter(q=>q.n>t);
  for(const r of due)if(!r.actor||r.actor.hp>0)r.fn();
  this.mana=min(this.self.mana,this.mana+(6.65+(p.blueUntil>t?this.self.mana*.022:0))/HZ);
  if(this.marks.belt)this.request(0,null,true);
  if(t>=this.nextBrain){
   this.nextBrain=t+6;
   this.decide();
   if(!this.active&&!p.motion&&!this.retreat)this.order(this.target);
  }
  cross(this.world,p,this);
  // Never cut a corner early if the next segment still crosses a wall.
  if(this.dest&&!this.dest.cross&&dist(this.dest,p)<.29&&(!this.path.length||this.free(p,this.path[0],.56)))
   this.dest=this.path.shift()||null;
  if(this.dest&&this.canWalk(p)&&!this.marks.show&&!this.active&&!this.marks.belt){
   const n=dist(this.dest,p),speed=min(n*HZ,p.stats.speed);
   this.walk(p,towards(p,this.dest),speed);
  }
 }
}
