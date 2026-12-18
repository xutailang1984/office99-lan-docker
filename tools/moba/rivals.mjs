// Reproducible Office99 sparring trials, using the authoritative simulator.
// No second damage implementation. No live-player results or adjustments.
import {writeFileSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {HERO_IDS,KEYS,ROLE_HEROES,RECOMMENDED,RULES} from '../../server/moba/catalog.mjs';
import {plan,CHARGE_DISTANCE} from '../../server/moba/progression.mjs';
import {MobaWorld} from '../../server/moba/world.mjs';
import {counters} from './counters.mjs';
import {canPurge} from '../../server/moba/combat.mjs';
import {distance,clearLine} from '../../server/moba/map.mjs';
const ids=Object.values(ROLE_HEROES).flat(),hz=RULES.hz;
const openings=[2.5,7,11],levels=[4,8,12,15],gears=[0,1],seconds=18;
const roster=(id,team)=>Object.values(ROLE_HEROES).map((pair,i)=>({
 heroId:pair.includes(id)?id:pair[team],id:'s'+(5*team+i),team,connected:true,bot:false
}));
function act(w,f,other){
 const p=f.h,target=f.entity(other.id);
 if(f.marks.show){f.steer({x:other.x-p.x,z:other.z-p.z});return}
 if(p.castUntil>w.time||p.motion&&!p.motion.forced||w.casts.some(c=>c.source===p.id))return;
 for(const slot of f.choices(target)){
  if(!slot)break;
  const skill=KEYS[slot-1];
  if(!f.learned(slot)||p.cooldowns[skill]>w.time&&!f.reCast(slot))continue;
  if(p.stunUntil>w.time&&!canPurge(f.id,slot))continue;
  const cast=w.input(p,{type:'cast',skill,x:other.x,z:other.z,target:other.id});
  if(cast.ok)return;
 }
 // An attack order chases legally and stops at the real reach, even for melee.
 if(p.order?.target!==other.id)w.input(p,{type:'attack',target:other.id});
}
export function trial(ids,{level=4,gear=0,gap=7,lead=0,prepared=false,seed=3999}={}){
 const w=new MobaWorld({roster:ids.flatMap(roster)});
 // Exclude other seats, towers, troops, camps and automatic income catch-up.
 // Keep original terrain, collision, combat, timers and movement resolution.
 w.units=[];w.botAt=w.nextWave=1e6;
 w.heroes=ids.map((id,i)=>w.heroes.find(h=>h.heroId===id&&h.team===i));
 const fighters=w.heroes.map((h,i)=>{
  Object.assign(h,{level,items:gear?[...RECOMMENDED[h.heroId]]:[],skillRanks:plan(level),
   x:(i-.5)*gap,z:0,angle:i?Math.PI/2:-Math.PI/2,exitBoost:false});
  w.refreshStats(h);h.hp=h.maxHp;h.mana=h.maxMana;h.combat.seed=seed;
  const f=w.fighter(h.id);
  if(prepared&&f.id==='custodian'){
   const d=i?-1:1;
   for(let left=CHARGE_DISTANCE;left>0;left-=.25){
    const a={x:h.x-left*d,z:0},b={x:a.x+Math.min(left,.25)*d,z:0};
    assert(clearLine(a,b,.65));f.buildMomentum(a,b);
   }
   assert(f.charged);
  }
  return f;
 });
 const [a,b]=w.heroes;
 assert(w.visible(0,b)&&w.visible(1,a)&&clearLine(a,b,.65)&&distance(a,b)===gap);
 const castCounts=ids.map(()=>[0,0,0,0]),control=[0,0],firstHit=[0,0],burst=[0,0];
 let last=0;
 while(w.tick<seconds*hz&&a.hp>0&&b.hp>0){
  if(w.tick%3===0)for(let i=0;i<2;i++)if(i===lead||w.tick>=9)act(w,fighters[i],w.heroes[1-i]);
  w.step();
  if(w.eventSeq>last)for(const event of w.events){
   if(event.id<=last)continue;
   last=event.id;
   const side=event.source===a.id?0:1;
   if(event.kind==='cast')castCounts[side][KEYS.indexOf(event.skill)+1]++;
   if(event.kind==='attack')castCounts[side][0]++;
   if(event.kind==='hit'&&event.amount>0&&!firstHit[side])firstHit[side]=w.tick;
  }
  for(const [i,p]of w.heroes.entries()){
   if(p.stunUntil>w.time||p.motion?.forced||p.rootUntil>w.time||p.silenceUntil>w.time)control[1-i]++;
   if(w.tick<=3*hz)burst[i]=Math.round(p.damage);
  }
 }
 for(const h of w.heroes)assert(Number.isFinite(h.hp+h.mana+h.x+h.damage+h.z)&&h.hp>=0&&h.hp<=h.maxHp&&h.mana>=0);
 return {win:a.hp>0&&b.hp>0||a.hp===b.hp?-1:a.hp>0?0:1,ticks:w.tick,castCounts,control,firstHit,burst,
  hp:w.heroes.map(h=>Math.ceil(h.hp)),shield:w.heroes.map(h=>Math.ceil(h.shield+(h.perks?.reserve||0)+(h.perks?.lampHp||0)))};
}
const mean=v=>Math.round(v.reduce((sum,b)=>sum+b,0)/v.length);
function generate(){
 const record={},archive=[],totals=Object.fromEntries(ids.map(id=>[id,{wins:0,losses:0,alive:0,acts:[0,0,0,0]}]));
 let n=0;
 for(const level of levels)for(const gear of gears){
  const k=level+'-'+gear,group=record[k]={};
  for(const [i,id]of ids.entries())for(const enemy of ids.slice(i+1)){
   const row=group[id+'/'+enemy]=[];
   for(const gap of openings){
    const runs=[];
    for(let flip=0;flip<2;flip++)for(let first=0;first<2;first++){
     const pair=flip?[enemy,id]:[id,enemy],lead=first^flip;
     const v=trial(pair,{level,gear,gap,lead});n++;
     const win=v.win<0?-1:v.win^flip;
     runs.push({win,first,burst:flip?[...v.burst].reverse():v.burst,frame:v.ticks});
     if(process.env.MOBA_RIVAL_LOG)archive.push({pair,level,gear,gap,lead,...v});
     for(let side=0;side<2;side++){
      const t=totals[pair[side]];t[v.win<0?'alive':v.win===side?'wins':'losses']++;
      v.castCounts[side].forEach((v,i)=>t.acts[i]+=v);
     }
    }
    const count=side=>runs.filter(r=>r.win===side).length;
    // Per distance: left and right kills, damage in 3s, defeats from
    // first move for each side, average time until a death or the cutoff.
    row.push([count(0),count(1),...([0,1].map(i=>mean(runs.map(v=>v.burst[i])))),
     ...[0,1].map(i=>runs.filter(r=>r.win===i&&r.first===i).length),mean(runs.map(r=>r.frame))]);
   }
  }
  console.log('rivals',k,n,'/',levels.length*gears.length*45*openings.length*4,new Date().toISOString());
 }
 assert.equal(n,4320);assert.equal(ids.length,HERO_IDS.length);
 // A dedicated comparison isolates charge, without giving it for free in the matrix.
 const runIn={};
 for(const foe of ids.filter(id=>id!=='custodian')){
  const result=runIn[foe]=[];
  for(const prepared of [false,true]){
   const v=trial(['custodian',foe],{level:8,gap:7,prepared});
   result.push([v.burst[0],v.burst[1],v.castCounts[0][3],v.win]);
  }
 }
 if(process.env.MOBA_RIVAL_LOG)writeFileSync(process.env.MOBA_RIVAL_LOG,JSON.stringify(archive));
 const counterplay=counters();
 const file=new URL('../../docs/lineup/rivals.js',import.meta.url);
 const body='/* Generated by tools/moba/rivals.mjs */\nglobalThis.O99_RIVALS='+JSON.stringify({n,hz,seconds,openings,ids,record,totals,runIn,counterplay}).replaceAll(']],"',']],\n"')+';\n';
 if(process.argv.includes('--check'))assert.equal(readFileSync(file,'utf8'),body,'Refresh Office99 trials');
 else writeFileSync(file,body);
 console.log('COUNTERS',JSON.stringify(counterplay));
 console.log('RIVALS',n,JSON.stringify(totals),'prepared',JSON.stringify(runIn));
}
if(resolve(process.argv[1]||'')===fileURLToPath(import.meta.url))generate();
