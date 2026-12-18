import fs from 'node:fs';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {League} from './match.js';
import {dist} from '../lineup/practice.js';
import {out} from './chrome.mjs';
// Both the showcase and the performance fixture replay this same match.
const seed=41,hero='mechanic',s=new League(hero,{autoplay:true,seed});
const times=[],cut={hero,seed,times};
for(let n=0;n<45000&&!s.result;n++){
 const len=s.scenes.length;
 s.advance();
 if(s.scenes.length===len)continue;
 const u=s.forts.find(q=>q.died===s.t);if(!u)continue;
 const group=s.everyone.filter(q=>q.hp&&dist(q,u)<12);
 const row={event:s.scenes.at(-1),t:s.t,d:dist(u,s.p),hero:group.filter(q=>q.kind==='hero').map(q=>q.art),
  minions:group.filter(q=>q.kind==='minion').length};
 times.push(row);
 if(u.side==='bot'&&(u.kind==='core'||u.l===1&&u.j===0)){
  assert(row.d<16&&s.p.hp>0&&row.hero.length>=5);cut[u.kind]=s.t;console.log(row);
 }
}
assert(cut.tower&&cut.core&&s.result==='ally');
fs.writeFileSync(out+'/siege.json',JSON.stringify(cut,null,2));
