// A separate, two-person practice instance. The paused garden is never
// mutated by a round. No score or equipment can leak back into the match.
import {stats,RECOMMENDED} from '../../server/moba/catalog.mjs';
import {plan} from '../../server/moba/progression.mjs';
import {at,dist,pos,HZ,ticks} from '../lineup/practice.js';
import {Campus,init} from './battle.js';
import {Driver} from './match.js';
import {advanceMotion,stopCast} from './shared-actions.js';

export const levels=[4,8,12,15];
export const opponent=id=>O99_ROSTER.roles.find(r=>r.pair.includes(id)).pair.find(k=>k!==id);
export function comparison(id,level,options={}){
 const {ids,openings}=O99_RIVALS;
 if(!ids.includes(id))throw Error('Unknown sparring hero');
 return {id,foe:ids.includes(options.foe)&&options.foe!==id?options.foe:opponent(id),
  level:levels.includes(options.level)?options.level:levels.find(v=>v>=level)||4,
  gear:Number(options.gear===1),gap:openings.includes(options.gap)?options.gap:7};
}
export function loadout(id,level,gear){
 const v=stats({heroId:id,level,items:gear?RECOMMENDED[id]:[]});
 return {...v,health:v.hp,mr:v.magicResist};
}

// Reuse 5v5 decision priorities, purges, movement and timing. The static
// partner still has real health, resistances, regeneration and passives.
class Partner extends Driver{
 decide(){
  const b=this.world,p=this.p;
  this.target=null;this.dest=null;this.path=[];
  if(!b.returnFire||b.t<9||!b.p.hp)return;
  const visible=this.visible(p,b.p);
  if(visible){this.target=b.p;this.lastSeen=pos(b.p)}
  const goal=visible?b.p:this.lastSeen;
  if(goal&&(!visible||dist(p,goal)>this.attackRange()*.96))this.pathfind(goal);
 }
 order(q){if(q)super.order(q)}
}

export class Sparring extends Campus{
 constructor(settings,returnFire=false,emit){
  const {id,foe,level,gear,gap}=comparison(settings.id,4,settings);
  super(id,{match:true,assist:false,bots:false,settle:false,emit});
  this.match=false;this.duel={id,foe,level,gear,gap};this.returnFire=returnFire;
  const p=this.p,base=loadout(id,level,gear);
  Object.assign(p,{level,stats:base,max:base.hp,home:at(-gap*.5,0),skillRanks:plan(level)});
  init(p,-60);this.mana=base.mana;this.rescue=0;
  const u=this.add('hero',foe,at(gap*.5,0),'bot',loadout(foe,level,gear),{level,skillRanks:plan(level)});
  this.rivals.push(u);this.teams=this.faction;this.foesByTeam={bot:[p],ally:[u]};
  this.partner=new Partner(this,u);this.partner.nextBrain=9;
  this.positionBots=new Map([[u.id,this.partner]]);
  this.select(u);this.lastStop=-1;this.liveRound=false;
  this.damage=[0,0];this.burst=[0,0];this.locks=[0,0];this.hitsLanded=[0,0];
  this.info('移动或出手开始 · '+(returnFire?'对手会还击':'对手保持原地'),1.8);
 }
 spawnWorld(){this.aids=[]}
 cancel(u,reason,kind){stopCast(this,u,reason,kind)}
 progressMotion(u){advanceMotion(this,u)}
 foeActs(){this.partner.turn(this.t)}
 // Finish on the decisive frame. Keep all statuses intact for inspection.
 end(){}
 harm(u,raw,type,why,source=this.p){
  if(this.outcome||!this.p.hp||!this.partner.p.hp)return 0;
  const loss=super.harm(u,raw,type,why,source);
  if(loss>0){
   const side=u===this.p?1:0;
   this.damage[side]+=loss;this.hitsLanded[side]++;
   if(this.t<=3*HZ)this.burst[side]+=loss;
  }
  return loss;
 }
 request(slot,aim,quiet=false){
  if(this.outcome)return false;
  return super.request(slot,aim,quiet);
 }
 advance(){
  if(this.outcome)return;
  if(!this.liveRound){
   if(!this.active&&!this.held&&!this.goal&&!this.dir.x&&!this.dir.z)return;
   this.liveRound=true;this.noteEnd=0;
  }
  this.partner.t=this.t+1;
  super.advance();
  for(const [i,u] of this.everyone.entries())
   if(u.stun>this.t||u.motion?.forced||u.root>this.t||u.silence>this.t)this.locks[1-i]++;
  if(!this.p.hp||!this.partner.p.hp||this.t>=ticks(O99_RIVALS.seconds)){
   this.outcome=!this.p.hp?'本轮倒下':!this.partner.p.hp?'击倒对手':'时间到 · 双方存活';
   this.info(this.outcome,1);
  }
 }
}
