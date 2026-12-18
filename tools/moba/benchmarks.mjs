// The guide replays inputs once per allowed slider position. Only discrete
// results ship to the browser. No second copy of spell math in the UI.
import assert from 'node:assert/strict';
import {Drill,at,dist,HZ} from '../lineup/practice.js';
import {plan} from '../../server/moba/progression.mjs';
import {stats,RECOMMENDED,ITEMS} from '../../server/moba/catalog.mjs';

const points=Math.round,short=n=>+n.toFixed(2);
export const gear=Object.fromEntries(Object.values(ITEMS).map(({name,...item})=>[name,Object.fromEntries(
 Object.entries(item).filter(([key,v])=>typeof v==='number'&&key!=='price'))]));
function values(id,level,items){
 const s=stats({heroId:id,level,items:items?RECOMMENDED[id]:[]});
 return {...s,health:s.hp,mr:s.magicResist};
}
function scenario(id,level=4,items=false){
 const sim=new Drill(id);
 const {p,foes,allies}=sim;
 sim.foeActs=()=>{};sim.walls=[];
 const target=values('stapler',level,items),self=values(id,level,items);
 const place=(u,x,z=0)=>Object.assign(u,{x,z});
 Object.assign(p,{stats:self,max:self.hp,hp:self.hp,x:0,z:0,level,skillRanks:plan(level)});
 sim.meter=0;sim.mana=self.mana;
 for(const u of [...foes,...allies.slice(1)])Object.assign(u,{stats:target,max:target.hp,hp:target.hp,x:36,z:6});
 const victim=place(foes[0],3);
 sim.selected=victim;
 const impacts=[],cues=[];
 const damage=sim.harm.bind(sim),fx=sim.fx.bind(sim);
 sim.harm=(u,raw,type,why,...rest)=>{
  const n=damage(u,raw,type,why,...rest);
  impacts.push({t:sim.t,u,n,why,type});
  return n;
 };
 sim.fx=(type,...rest)=>{cues.push(type);return fx(type,...rest)};
 const run=n=>{for(let j=0;j<n;j++)sim.advance()};
 const cast=(key,n,point=null)=>{
  assert(sim.request(key,point),[id,key,sim.t,sim.note].join(' '));
  run(n);
 };
 const hit=(u=victim)=>points(impacts.filter(x=>x.u===u).reduce((n,x)=>n+x.n,0));
 return {sim,p,foes,allies,victim,place,run,cast,hit,impacts,cues};
}
const axis=(label,min,max,step,value,unit='格')=>({label,min,max,step,value,unit});
const option=(label,...options)=>({label,options,value:0});
const spec=(title,given,a,b,success,failure,unit,note,labels,play)=>
 ({title,given,inputs:[a,b],success,failure,unit,note,labels,play});
const trials={
 printer:spec('五枚印章会追谁？','对手静止，飞章使用相同的目标抽取顺序。只统计主目标接到的印章。',
  axis('距主目标',2,10,.25,4),option('附近的干扰','单独一人','身旁还有小兵'),
  '五章集中','没有打满','枚','每枚印章出手时分别选敌。走出八格半或借小兵分担，都能降低单体爆发。',
  ['进入选敌范围','至少中一次','渗透满三层'],
  ({foes,victim:u,place,cast,impacts},d,b)=>{
   place(u,d);if(b)place(foes[1],4,1.8).kind='minion';
   cast(3,48);const n=impacts.filter(e=>e.u===u).length;
   return [n,n===5,d<=8.5,n>0,u.perks.inkN===3];
  }),
 lecturer:spec('护盾破了，放映还能持续多久？','开始引导后让投影机受击一次。目标始终停在光束正中。',
  axis('引导中的受击量',0,1200,10,500,'点真实伤害'),option('随后受到','沉默','无控制'),
  '完整放映','提前中止','段放映','投影盾挡住冲击就能免控。盾破后仍可继续放映，但后续沉默会中断引导。',
  ['受击后有盾','没有被沉默','打足十二段'],
  ({sim,p,victim:u,cast,run,cues},d,b)=>{
   cast(3,23);sim.harm(p,d,'true','测试',u);const held=p.perks.lampHp>0;
   if(!b)sim.lock(p,'silence',.6);
   const ok=!(p.silence>sim.t);
   run(85);const n=cues.filter(e=>e==='radiance').length;
   return [n,n===12,held,ok,n===12];
  }),
 stapler:spec('架台后能打到多远？','从架台或快拆结束的位置计算距离。选中静止敌人，尝试一次普攻。',
  axis('到敌人的距离',4,17,.5,13),option('射击姿态','已经架台','刚刚快拆'),
  '重炮命中','未打出重炮','点伤害','架台时射程增加，炮弹命中还会向周围炸开。快拆后回到普通射程。',
  ['射程内','炮弹出膛','命中主目标'],
  ({sim,p,victim:u,place,cast,run,cues,hit},d,b)=>{
   cast(3,20,at(3,0));if(b)cast(1,6);
   place(u,p.x+d);const ok=sim.request(0,{target:u.id});run(41);
   return [hit(),cues.includes('burstBox'),ok,cues.includes('shell'),hit()>0];
  }),
 archer:spec('一次松弦，能射出几枚胶粒？','三个目标始终在正面射程内。先普攻积攒绞弦，单独计数下一次攻击。',
  axis('已命中的普攻',0,3,1,3,'次'),option('出手前','开启三叉弹弓','普通攻击'),
  '三路九发','没有打满','枚','满弦改变每路的发射次数。三叉弹弓增加两路，需要正面有额外目标。',
  ['叠满三层','攻击三人','主目标中三次'],
  ({foes,place,cast,impacts,victim:u},d,b)=>{
   place(foes[1],4.5,1.66);place(foes[2],5,-1.85);
   for(let i=0;i<d;i++)cast(0,30);
   if(!b)cast(1,6);
   impacts.length=0;cast(0,21);
   const n=impacts.length;
   return [n,n===9,d===3,new Set(impacts.map(e=>e.u)).size===3,impacts.filter(e=>e.u===u).length===3];
  }),
 courier:spec('砸到外沿会不会震飞？','向前方五格投送。移动目标改变它和落点的间隔，观察空投结束时的冷却。',
  axis('偏离落点',0,4,.1,1),option('瞄准对象','英雄','小兵'),
  '中心命中英雄','未震飞英雄','点伤害','落点外沿可以带电。只击中小兵会返还一半剩余冷却。',
  ['带电','被击飞','返还冷却'],
  ({sim,victim:u,place,cast,hit},d,b)=>{
   place(u,5,d);if(b)u.kind='minion';
   cast(3,22,at(5,0));const fly=u.liftUntil>sim.t;
   return [hit(),fly&&!b,u.perks.volt>sim.t,fly,sim.cooldown(3)<12];
  }),
 mechanic:spec('什么时候踩踏才有满额攻速？','改变距离，观察跺地时目标是否被波及。先前的控制决定逆压层数。',
  axis('敌人距离',1,6,.1,3),option('施法前状态','被定身','被减速','自由行动'),
  '两层逆压并过载','收益不完整','秒普攻间隔','解控获得逆压。踩中后获得满额攻速与命中回复，踩空仍有半效。',
  ['解除控制','逆压两层','过载满额'],
  ({sim,p,place,victim:u,cast},d,b)=>{
   place(u,d);if(b!==2)sim.lock(p,b?'slow':'root',.75,.3);
   cast(2,10);const full=sim.marks.overdrive.rate===2;
   return [short(sim.getCast(0).cd),full&&sim.gauge===2,sim.gauge>0,sim.gauge===2,full];
  }),
 guardian:spec('跳砸后谁还追得上？','铁卫先加速接一次跳砸。把同事放在目标另一侧，观察其追击加速。',
  axis('同事到目标',1,9,.25,4),option('跳砸','正常出手','抬手被打断'),
  '追击生效','同事未加速','点伤害','命中才有沉默和标记。标记能给六格内的友军提供追击加速。',
  ['打出强化普攻','沉默生效','同事加速'],
  ({sim,p,cast,run,victim:u,place,hit},d,b)=>{
   const buddy=place(sim.foes[1],4,d);sim.foes.splice(1,1);buddy.side='ally';sim.allies.push(buddy);
   place(u,4);cast(1,8);cast(0,2);if(b)sim.lock(p,'stun',.6);run(17);
   const speed=buddy.perks.chase>sim.t;
   return [hit(),speed,hit()>0,u.silence>sim.t,speed];
  }),
 custodian:spec('同一键，什么时候会冲出去？','直线行驶后按下滚刷。比较常态和车队生效时的蓄势距离。',
  axis('按键前行驶',0,26,.25,24.25),option('当前状态','常态','车队已开'),
  '冲锋重拍','原地旋扫','格技能位移','常态跑满约 24.24 格。车队期间只需四分之一的距离。原地旋扫不会改变站位。',
  ['车队生效','已经蓄满','出现重拍'],
  ({sim,p,place,cast,cues},d,b)=>{
   place(p,-d);if(b)cast(3,18);
   for(let left=d;left>0;left-=.25)sim.moveUnit(p,at(p.x+.25,0));
   const before=at(p.x,p.z),charged=sim.charged;
   cast(1,27,at(p.x+5,0));
   return [short(dist(before,p)),charged,!!sim.marks.fleet,charged,cues.includes('broom')];
  }),
 barista:spec('双钳能否让塔停火？','在正前方逐步拉开距离。选用可受伤的外塔，受保护的建筑仍遵守推线规则。',
  axis('目标距离',1,6,.1,3),option('正前方','外塔','英雄'),
  '停火并维修','未干扰外塔','秒控制','夹击英雄会眩晕。干扰机关还会回收零件，恢复自己的生命。',
  ['夹击命中','回收零件','外塔停火'],
  ({sim,p,place,victim:u,cast,hit},d,b)=>{
   p.hp-=300;place(u,d);if(!b)u.kind='tower';
   cast(2,8,at(5,0));const paused=u.jammedUntil>sim.t;
   return [Math.max(0,((paused?u.jammedUntil:u.stun)-sim.t)/HZ),paused,hit()>0,sim.stats.restored>0,paused];
  }),
 broadcaster:spec('队友离多远能一起解控？','同事刚被眩晕一秒，立刻按下技能。比较同事的控制、护盾和免控。',
  axis('队友距离',1,8,.25,5),option('选择技能','全台静默','降噪飞片'),
  '救援成功','队友未获救','点队友护盾','降噪飞片只让自己进入静音。救场要靠近队友，在六格内用全台静默。',
  ['眩晕已解','护盾出现','获得免控'],
  ({sim,allies,place,cast},d,b)=>{
   const buddy=place(allies[1],d);
   sim.lock(buddy,'stun',1);
   cast(b?1:3,8);
   const saved=buddy.stun<=sim.t;
   return [points(buddy.shield),saved,saved,buddy.shield>0,buddy.cleanUntil>sim.t];
  })
};
export function experiments(){
 return Object.fromEntries(Object.entries(trials).map(([id,{play,...set}])=>{
  const [axis,options]=set.inputs;
  const results=Array.from({length:Math.round((axis.max-axis.min)/axis.step)+1},(_,i)=>
   options.options.map((_,mode)=>{
    const row=play(scenario(id),short(axis.min+i*axis.step),mode);
    assert(Number.isFinite(row[0])&&row.slice(1).every(v=>typeof v==='boolean'),id+': '+row);
    return [row[0],row.slice(1).reduce((b,ok,j)=>b|Number(ok)<<j,0)];
   }));
  return [id,{...set,results}];
 }));
}

// Same-level, same-defence measurements. Each line starts with a fresh cast.
export function comparisons(){
 const output={};
 for(const v of [4,8,12,15])for(const equipped of [false,true]){
  const use=id=>scenario(id,v,equipped),target=values('stapler',v,equipped);
  const action=(id,slot,n,dist=3,setup=()=>{})=>{
   const b=use(id);b.place(b.victim,dist);setup(b);b.cast(slot,n);return b;
  };
  const solo=action('printer',3,49);
  const pair=action('printer',3,49,3,b=>{b.place(b.foes[1],4,1.8).kind='minion'});
  const full=action('lecturer',3,105,7);
  const early=action('lecturer',3,40,7);early.cast(3,65);
  const field=action('stapler',0,20,7);
  const platform=action('stapler',3,23,8);platform.cast(0,30);
  const archer=action('archer',0,30,5);
  archer.cast(0,30);archer.cast(0,30);
  archer.cast(1,7);archer.place(archer.foes[1],5,-2.4);archer.place(archer.foes[2],6,1.85);
  archer.impacts.length=0;archer.cast(0,25);
  const stab=action('courier',2,31);
  const charged=action('courier',2,31,3,b=>{b.p.hp=b.p.max*.35});
  const stomp=action('mechanic',2,13,2.8);
  const air=action('mechanic',2,13,6.1);
  const red=action('mechanic',3,26,5);
  const kettle=action('barista',1,9);
  const pinch=action('barista',2,15);
  const jam=action('barista',2,8,3,b=>{b.p.hp-=350;b.victim.kind='tower'});
  const call=action('broadcaster',3,7,3,b=>b.place(b.allies[1],5));
  const echo=action('broadcaster',1,14);echo.impacts.length=0;echo.cast(2,54);
  const files=action('guardian',2,157);
  const finish=action('guardian',3,30);
  const small=action('custodian',1,26,2.8);
  const ram=action('custodian',1,26,3,b=>{
   b.sim.runIn(24.25);
  });
  const dealt=b=>b.hit()+' 点',stride=b=>short(b.sim.getCast(0).cd)+' 秒';
  const pairOf=(a,b)=>a+' / '+b;
  const pen=echo.impacts.filter(q=>q.why==='同频合拍');
  assert.equal(pen.length,2);
  assert.equal(full.impacts.length,12);
  assert.equal(early.impacts.length,4);
  assert.equal(archer.impacts.length,9);
  assert.deepEqual([files.impacts.length,charged.impacts.length,ram.impacts.length],[5,5,2]);
  assert(solo.hit()>pair.hit()&&platform.hit()>field.hit()&&full.hit()>early.hit());
  assert(charged.hit()===stab.hit()&&charged.sim.shape(2)[1]===stab.sim.shape(2)[1]&&pen[1].n>pen[0].n&&ram.hit()>small.hit());
  const metrics={
   mid:['聚焦一个人，还是封住一整条通道？',[
    ['术师 · 五印集中',dealt(solo)],['术师 · 小兵在旁',dealt(pair)],
    ['讲师 · 转走前四段',dealt(early)],['讲师 · 全程十二段',dealt(full)]],
    '术师在三格外开大，右侧有兵时用同一抽取顺序，只统计主目标。讲师在七格外持续放映，比较第四段后停机和完整引导。'],
   farm:['第一发重炮，还是三路齐射？',[
    ['弩手 · 普通一发',dealt(field)],['弩手 · 架台首发',dealt(platform)],
    ['游侠 · 满弦分射主目标',dealt(archer)],['游侠 · 两个侧目标',pairOf(archer.hit(archer.foes[1]),archer.hit(archer.foes[2]))+' 点']],
    '弩手两次都从零增压出手。游侠先连续命中三次再开分射，只看下一次普攻。每路三枚，前方需有两个额外目标。'],
   jungle:['生命换档和踩中目标各改变什么？',[
    ['影客 · 满血五刺',dealt(stab)+' · '+short(stab.sim.shape(2)[1])+' 格'],['影客 · 35% 生命五刺',dealt(charged)+' · '+short(charged.sim.shape(2)[1])+' 格'],
    ['检修 · 跺地踩空的攻击间隔',stride(air)],['检修 · 命中后的攻击间隔',stride(stomp)],
    ['检修 · 跃砸真伤',dealt(red)]],
    '影客正面三格连续刺完五次，换档不改变五刺伤害与距离。检修分别在六格外和三格内跺地，再单独测一次锁定跃砸。'],
   roam:['谁开路，谁保人？',[
    ['茶水 · 冲锋自身护盾',points(kettle.p.shield)+' 点'],['茶水 · 夹击英雄',dealt(pinch)],
    ['茶水 · 干扰外塔自修复',points(jam.sim.stats.restored)+' 点'],['广播 · 单名队友护盾',points(call.allies[1].shield)+' 点'],
    ['广播 · 主动合拍和自动回拍',pairOf(...pen.map(x=>points(x.n)))+' 点']],
    '对可受击的外塔测试拆件自修复。广播让同事站在五格内救场。合拍一项先开降噪再按合拍，等静音结束再拍一次。'],
   clash:['贴身扫击和助跑入场差多少？',[
    ['铁卫 · 五次柜门扫击',dealt(files)],['铁卫 · 裁决落地和首跳',dealt(finish)],
    ['队长 · 常态旋扫',dealt(small)],['队长 · 冲锋推击加重拍',dealt(ram)]],
    '铁卫分别统计五秒柜门和裁决落地后一秒内的伤害。队长在同一方向按滚刷，对照静止与跑满约 24.24 格后出手。']
  };
  output[v+'-'+Number(equipped)]={v,equipped,rank:Object.values(plan(v)),target,metrics};
 }
 return output;
}
export function benchmarkScripts(){
 const header='/* Generated from real Drill inputs by tools/moba/sync-guide.mjs. */\n';
 const trials=header+'(() => {\nconst trials='+JSON.stringify(experiments()).replaceAll('},"','},\n"')+';\n'+
 'for(const q of Object.values(trials)){\n const a=q.inputs[0];\n q.solve=(value,mode)=>{\n'+
 '  const [n,bits]=q.results[Math.round((value-a.min)/a.step)][mode];\n'+
 '  const ok=!!(bits&1);\n  return {ok,fail:!ok,n:String(n),title:ok?q.success:q.failure,unit:q.unit,note:q.note,\n'+
 '   marks:q.labels.map((label,j)=>[label,!!(bits&(2<<j))])};\n };\n}\nglobalThis.O99_TRIALS={trials};\n})();\n';
 const balance=header+'(() => {\nconst items='+JSON.stringify(gear,null,1)+';\nconst rows='+JSON.stringify(comparisons(),null,1)+
 ';\nfunction compare(v=4,equipped=false){return rows[v+"-"+Number(equipped)]}\nglobalThis.O99_BALANCE={items,compare};\n})();\n';
 return {trials,balance};
}
