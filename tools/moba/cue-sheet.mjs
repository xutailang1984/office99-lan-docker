// Keep written cues on the same clock as the rendered rehearsal. Chapter
// metadata uses integer ticks. Only round to seconds at presentation time.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {KITS,KEYS,HZ} from '../../server/moba/kits.mjs';
import {HEROES} from '../../server/moba/catalog.mjs';
import {clips} from './showreel.mjs';

const order=['stapler','archer','courier','mechanic','printer','lecturer','guardian','custodian','barista','broadcaster'];
const keys=['attack',...KEYS,'chain'];
const sec=t=>(t/HZ).toFixed(2);
const pad=t=>String(Math.floor(t)).padStart(2,'0');
const clock=t=>pad(t/HZ/60)+':'+pad(t/HZ%60);
const pair=a=>sec(a.wind)+' / '+sec(a.recovery);
const row=values=>'| '+values.join(' | ')+' |';
const timelines={
 stapler:['压柄退栓，钉到纸屑飞出','收拢卡扣，迈步后接一发','夹臂翻转，咬合后出盾','滑步撑脚，后坐和两次落弹分开'],
 archer:['弓臂弯收，弹丸落靶','展叉，分弹朝三个目标散开','先亮天窗，再落成片碎光','后仰拉满，飞梭展翼，撞开尾帆'],
 courier:['贴身左右交替切入','闪身，回腕，补一刀','五次送肘回收，逐刺回血','离地，落地震起，电光外溢'],
 mechanic:['拧腰抬锤，落点回震','先松锁，带蒸汽跳砸','跺地后加快连击，吸血另起','活塞下压，着地排气'],
 printer:['提章、挥出、压印分开','整页翻推，沾墨碎开','单枚封签追身凝蜡','展章，五次按落，命中各自盖印'],
 lecturer:['抬镜聚焦，闪点碰靶','五片汇在同一点碎开','片盘碰撞减速，卷动残影前移','光圈打开，持续追光，照中时单独闪动'],
 guardian:['肩带柜角前顶','追身，压柜，禁言封条','三扇柜门持续公转，穿插三次普攻','跃击落印，地面余印持续结算'],
 custodian:['摆刷横扫，肩身回弹','蓄满后冲推再压刷','起跳越障，落地震退','启动排刷，整列扫地机推出'],
 barista:['瓷臂轮替击打','护盾显形，抬壶跳砸','双钳同时收拢','茶盘持续旋转，另接普攻'],
 broadcaster:['沉肩挥麦，近身敲击','先静音，再扇出三片声瓣','一次近身合拍','碎锁、队友出盾、保护罩消散']
};
const check=process.argv.includes('--check');
const file=name=>new URL('../../docs/MOBA-'+name+'.md',import.meta.url);
function update(name,edit){
 const f=file(name),before=fs.readFileSync(f,'utf8'),after=edit(before);
 if(check)assert.equal(after===before,true,'Regenerate '+name+' with node tools/moba/cue-sheet.mjs');
 else if(after!==before)fs.writeFileSync(f,after);
}
const film=process.argv.find(v=>v.endsWith('.json'));
const frames=film?JSON.parse(fs.readFileSync(film,'utf8')):null;
const notes=[
 '## 本版实机逐招对照',
 '',
 '打开[实机视频](https://github.com/xutailang1984/office99-lan-docker/releases/latest/download/Office99-combat.mp4)或在展示厅半速播放。影片按每秒 30 帧导出。定位向下取整到秒，后四列时间都从单段第一帧开始。四级裸装，Q 二级、E 和 R 一级。保洁队长三个主动以满势开场。每人第四招之后还有一段连招。',
 '',
 '起手到出手，收势从出手算到姿势复原，实际可被衔接打断。扣血列给出该片段内所有目标最早与最晚的掉血时刻，包括三次普攻、强化攻击或片中追加的普攻，不计回血。末效按最后一件特效的结束时刻算，含回复和护盾，独立于状态持续时间。伤害、控制、持续时长和单招锁定见[分级参数](MOBA-NUMBERS.md)。',
 '',
 row(['同事','片段','定位','起手 / 收势（秒）','扣血（秒）','末效（秒）','画面观察点']),
 row(Array(7).fill('---'))
];
const bodies=[],at=new Map();
let total=0,index=0;
for(const id of order){
 const name=HEROES[id].name,k=KITS[id];
 at.set(name,clock(total));
 const times=[];
 for(const [i,key] of keys.entries()){
  const {motion,actions,hits,fx}=clips[id][key],a=actions[0];
  if(frames){
   const f=frames[index];
   assert.deepEqual([f.id,f.key,f.name,f.start,f.frames],[id,key,name,total,motion.length]);
  }
  const cue=clock(total);total+=motion.length;index++;
  if(key==='chain')continue;
  assert.deepEqual([a.key,a.t,a.level,a.rank],[key,0,4,[0,2,1,1][i]]);
  const span=hits.filter(x=>x.delta<0&&!x.heal).map(x=>x.t);
  const when=span.length?[...new Set([Math.min(...span),Math.max(...span)])].map(sec).join(' 至 '):'解控护盾';
  const end=Math.max(...fx.map(e=>e.t+e.duration*HZ));
  assert(end<=motion.length&&end>0,id+key);
  notes.push(row([name,i?key.toUpperCase()+' '+k.skills[key].name:'普攻',cue,pair(a),when,sec(end),timelines[id][i]]));
  times.push(pair(a));
 }
 bodies.push(row([name,k.attack.gesture,...times]));
}
assert.equal(index,frames?.length??50);
update('COMBAT',s=>{
 let rows=0;
 s=s.replace(/\*\*([^*\n]+)\*\* \d\d:\d\d/g,(m,name)=>{
  assert(at.has(name),name);rows++;return '**'+name+'** '+at.get(name);
 });
 assert.equal(rows,10);
 const a=s.indexOf('| 速印弩手 |'),b=s.indexOf('## 参考依据与设计边界',a);
 assert(b>a&&a>0);
 return s.slice(0,a)+bodies.join('\n')+'\n\n'+s.slice(b);
});
update('REVIEW',s=>s.split(notes[0])[0].trimEnd()+'\n\n'+notes.join('\n')+'\n');
console.log({index,total,seconds:sec(total),compared:!!frames});
