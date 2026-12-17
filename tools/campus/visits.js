import {at,dist,pos} from '../lineup/practice.js';
// LAN preview uses a single random path. Fragments stay in the browser.
export const localLink=options=>{
 const url=new URL(location.href),argumentsList=new URLSearchParams(options);
 url.search='';url.hash='';
 if(url.protocol==='file:')url.search=argumentsList;
 else url.hash=argumentsList;
 return url.href;
};
// Named starts let a comparison open the exact part of the garden in play.
const walks=new Map([
 ['pass',[-41,-15.85]],['reeds',[-19,1]],['pit',[-24.2,-27.6]],['blue',[-29,-6.5]],['red',[6.7,32.8]],['wall',[-34.4,34.6]],['flank',[-49.7,-43.2]],['passage',[30.4,48.91]],['ferry',[-50.35,-46.3]],['coin',[45.6,49.7]],['ford',[-19,-15.4]],
 ['gate',[-55,57]],['tower',[-16.7,12.5]],['lock',[-21,-6]],['arcade',[15.85,34.8]]
]);
export const sightPoint=shot=>walks.has(shot)?at(...walks.get(shot)):null;
export function visit(s,shot){
 if(s.match)return false;
 if(walks.has(shot)){
  const [x,z]=walks.get(shot);
  s.trialEntry=null;s.jump(at(x,z),false);return true;
 }
 if(shot==='cart'||shot==='boxes'){
  const boxes=shot==='boxes';
  const [x,z]=boxes?[34.3,-5]:[33.5,-9.5];
  s.jump(boxes?at(38.67,-4.21):at(37.32,-9.5),false);
  const focus=s.stuff.find(u=>u.home.x===x&&u.home.z===z);
  s.select(focus);
  const label=boxes?'已对准中间的纸箱':'文件车已选中';
  s.info(label+(boxes&&s.id==='printer'?' · 试试整页推印':!boxes&&s.id==='stapler'?' · 试试弹簧夹雷':''),3.5);
 }else if(shot==='crab'||shot==='boiler'){
  const boss=s.wild.find(u=>u.art===shot&&u.boss);
  if(!boss)return false;
  s.jump(at(boss.x-2.01,boss.z+1.10),false);s.select(boss);
 }else return false;
 s.trialEntry={p:pos(s.p),target:s.selected,shot};
 return true;
}
export function restart(s){
 const entry=s.trialEntry;
 s.resetLocal();
 if(entry&&s.lastStop<0&&dist(s.p,entry.p)<1.8&&entry.target.hp)s.select(entry.target);
}
