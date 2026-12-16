import {filmLive} from './live.js';
import {filmCrew} from './cinema.js';
import {W,H} from './titles.js';
import {ids} from './battle.js';
import {filmRepair} from './repair-film.js';
import {filmPairs} from './pairs-film.js';
import {filmMap} from './tour.js';
globalThis.prepare=async kind=>{
 const screen=document.getElementById('screen');
 screen.width=W;screen.height=H;
 const render=await (kind==='crew'?filmCrew():kind==='live'?filmLive():kind==='repair'?filmRepair():kind==='pairs'?filmPairs():filmMap());
 const metrics=[];
 window.frame=async(n,review)=>{
  const m=await render(n);
  if(review)metrics.push(m);
  return screen.toDataURL('image/jpeg',review?.967:.952).split(',')[1];
 };
 window.evidence=()=>({samples:metrics,sounds:render.cues||[],events:render.actions||[]});
 return kind==='crew'?ids().map(id=>O99_ROSTER.heroes[id].name):render.titles;
};
