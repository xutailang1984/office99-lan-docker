// Reproduce the two opening routes from ordinary game state. No teleports or scripted damage.
import fs from 'node:fs';
import path from 'node:path';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {League} from './match.js';
import {dist,HZ} from '../lineup/practice.js';
import {bases,props,lanes,walls,sites,grass,hiding,laneDist,turrets,safe,jumps} from './plan.js';
import {route,trace} from './navigation.js';
import {shortcuts,coverBeds} from './terrain.js';
const out=path.resolve(process.env.CAMPUS_DIR,'evidence'),file=process.argv[2]||'district';
const report={counts:{turrets:turrets.length,sites:sites.length,grass:grass.length,walls:walls.length,props:props.length},
 bases,lanes,turrets,sites,grass,coverBeds,props,walls,jumps,shortcuts,river:[],first:[]};
for(let d=-4;d<=4;d+=.25){
 let stop=0;
 for(let x=-60;x<=60;x+=.125)if(!safe({x:x+d/2,z:x-d/2},.56))stop++;
 report.river.push({d,blocked:stop,total:961});
}
for(const seed of [8,9,10,11,12,13,14,15]){
 const s=new League('printer',{autoplay:true,seed}),heroes=s.captains.filter(c=>c.p.role===2);
 const of=new Map(heroes.map(c=>[c.p,{hero:c.p.art,side:c.p.side,seed,clears:[],steps:[],lane:null,moves:0,skirmish:null,plan:c.opening||''}]));
 const raw=s.teamReward.bind(s);
 s.teamReward=(a,b)=>{
  raw(a,b);
  if(!of.has(a)||b.kind!=='camp')return;
  of.get(a).clears.push({t:+s.seconds.toFixed(2),name:b.title,code:b.site?.code,at:b.home,gold:a.gold,xp:a.xp,level:a.level,hp:Math.ceil(a.hp)});
 };
 for(let j=0;j<30*185;j++){
  s.advance();
  if(s.t%6===0)for(const c of heroes){
   const p=c.p,r=of.get(p);
   const step=[s.t/HZ,+p.x.toFixed(2),+p.z.toFixed(2),p.hp|0,p.level,c.line,c.target?.kind||''];
   const last=r.steps.at(-1);
   if(last&&Math.hypot(last[1]-p.x,last[2]-p.z)<5)r.moves+=Math.hypot(last[1]-p.x,last[2]-p.z);
   r.steps.push(step);
   if(!r.lane&&p.level>=4&&laneDist(p)<4&&Math.abs(p.x+p.z)>65)r.lane=step;
   if(!r.skirmish&&p.level>=4&&c.target?.kind==='hero'&&dist(c.target,p)<7)r.skirmish=step;
  }
 }
 for(const [p,r] of of){
  r.first4=s.first.find(([k])=>k===p.art)?.[1]??null;
  r.moves=+r.moves.toFixed(1);
  report.first.push(r);
  console.log(seed,p.art,p.side,r.plan,r.first4,r.lane?.[0],r.skirmish?.[0],r.clears.map(q=>q.code||q.name).slice(0,8).join(' '));
 }
}
fs.writeFileSync(out+'/'+file+'.json',JSON.stringify(report));
console.log(report.counts,report.river.filter(q=>!q.d||q.d===2),new Date().toISOString());
