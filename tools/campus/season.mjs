import fs from 'node:fs';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {League} from './match.js';
import {dist,HZ} from '../lineup/practice.js';
import {ids} from './battle.js';
import {out} from './chrome.mjs';
const results=[],count=Number(process.argv[2]||1),until=Number(process.argv[3]||2400);
let total=0;
for(let i=0;i<count;i++){
 const id=ids()[i%10],s=new League(id,{autoplay:true,seed:8+i});
 assert.equal(s.teams.ally.length,5);assert.equal(s.teams.bot.length,5);
 const rows=[],key=[...s.teams.ally,...s.teams.bot],start=performance.now();
 for(let j=0;j<until*HZ&&!s.result;j++){
  s.advance();
  if(j%(HZ*60)===0||j===899||j===239){
   const hp=s.forts.map(v=>v.hp|0),alive=s.forts.filter(v=>v.hp>0).length;
   const snap={sec:Math.round(s.seconds),hp,alive,levels:key.map(v=>v.level),position:key.map(v=>[v.x|0,v.z|0]),score:{...s.tally},farm:key.map(v=>v.farm),wave:s.wave,units:s.troops.filter(v=>v.hp).length};
   rows.push(snap);if(i===0||j%(HZ*240)===0)console.log(i,id,snap.sec,snap.units,snap.levels.join('/'),alive,JSON.stringify(snap.score),s.scenes.at(-1).what);
   for(const v of s.everyone)assert(Number.isFinite(v.hp+v.x+v.z)&&Math.abs(v.x)<=65&&Math.abs(v.z)<=65,v.title+' invalid');
  }
 }
 const summary={id,sec:Math.round(s.seconds),result:s.result,first:s.first,scenes:s.scenes,tally:s.tally,elapsed:+((performance.now()-start)/1e3).toFixed(3),actors:s.captains.map(c=>[c.id,c.stats.acts,c.stats.hurt|0]),
  heroes:key.map(u=>({id:u.art,side:u.side,kills:u.kills,deaths:u.deaths,level:u.level,gear:u.gear,
   ranks:u.skillRanks,won:s.result===u.side})),rows};
 total+=summary.elapsed;results.push(summary);
 fs.writeFileSync(out+'/'+(process.env.REPORT||'season')+'.json',JSON.stringify({count,until,total,results},null,2));
 console.log('Done',i+1,'/',count,id,summary.sec,summary.result,summary.elapsed,new Date().toISOString());
}
