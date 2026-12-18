// Generate player-readable tables from the actual versioned simulation data.
// The factual audit can also run offline on a local copy of the ten public
// data files. It never fetches or distributes art or third-party media.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {HEROES,ROLE_HEROES} from '../../server/moba/catalog.mjs';
import {HZ,KEYS,KITS,ticks,rankedCast} from '../../server/moba/kits.mjs';
import {natural,BODIES,parameters,skillLine,DISTANCE,WALK} from '../../server/moba/progression.mjs';
import {counters,timingCounters} from './counters.mjs';
import {descriptions} from './guide-notes.mjs';
import '../../docs/lineup/rivals.js';
import '../../docs/lineup/teams.js';

const ids=Object.values(ROLE_HEROES).flat();
const notes={
 stapler:'被动最多五层，1.5 秒失效。Q 加速 3.5 秒衰减。E 最多两枚，拦截先推约 1/3 秒，减速和破甲 1.5 秒，叠两次。护盾和揭示各 3 秒。R 滑步 0.23 秒，部署 15 秒，射程 15 格，普攻起手变成 10 帧，收台或用尽弹药退出。',
 archer:'普攻充三层，每次命中续 3 秒。Q 四秒内额外选择两名，分弹不再递归分裂。E 出手显形 2 秒，出手后 16 帧落雨，命中刷新 2 秒，边缘伤害和减速减半。R 发射后加速 5 秒，穿兵拦英雄，直击晕 1 至 3 秒，附近减速 1 秒。',
 courier:'失血及回复换档后可暂存一次 Q，4 秒内补用。越档治疗先转为可击碎的盾。Q 强化追击减速 2 秒。E 从第 0 帧到第 24 帧每 6 帧一刺，五次系数为 1、0.92、0.84、0.76、0.68。受硬控会中断。R 起跳后落地范围击飞，感电可接后续攻击。',
 mechanic:'硬控解除加两层，软控一层，最多六层。Q 3 秒内加速，下一击直接得到六层的距离，不再叠一份。E 减速 2 秒，强化 3 秒，空踩仍有半效。R 减速 3 秒，强化真伤 5 秒，跳砸不造成硬控。',
 lecturer:'被动最多十层。目标单独积热，讲师的移速按总命中叠加。3 秒后逐层消退，每次间隔 8 帧由本作设定。Q 五片共用首次命中记录。E 首次命中晕 1 秒，片盘前滚 3 秒，减速 1.5 秒。R 三秒内照射 12 次，可以转向，半秒后可手动结束。护盾有效时免控，破盾本身不中断，后续控制可以打断。',
 printer:'减法防 3 秒，上限三层。Q 正面推印。E 追踪并在到达时晕 1.5 秒。R 五次发射间隔 5 帧，附近其他目标可分走部分伤害。每个目标独立计算首次命中。',
 guardian:'Q 加速 3 秒或持续到跃砸，沉默 1.25 秒，标记 5 秒。附近队友追击加速 10%。E 柜门持续 5 秒，环绕期间可以普攻。R 落地击飞后留下 5 秒地印。',
 custodian:'平地或蓄势两套动作。满势需移动 24.24 格，向敌接近时另加速 20%。受控或折算移速低于 375 时每 0.1 秒掉 15% 势。未受减速且停在草旁时每半秒恢复 (40 至 80 + 0.6% 额外生命) × (2 − 冲势比例) 的生命，并蓄势 10%。Q 原地半径 3.7 格，满势前推接重拍。E 解控加速 2 秒，满势越障。R 加速蓄势 10 秒，满势时才推出车队。',
 broadcaster:'每 6 秒进入 2 秒静音。Q 主动进入静音，三片穿透减速 2 秒。E 连续命中五层封顶，移速增益 5 秒，静音结束自动合拍。R 半径 6 格，队友获得解控、免控和护盾 1.5 秒。',
 barista:'Q 3 秒衰减加速，跃砸击飞 1 秒。E 正面闭合，晕 1 秒。Q 与 E 撞击对英雄取目标生命上限的 10%，非英雄取自身生命上限的 10%。R 三秒六拍，减速每次半秒，仍可普攻或施放其他技能。'
};
const lines=['# Office99 十人属性与实战读数',''];
const para=s=>lines.push(s,'');
const table=(labels,rows)=>{
 const row=cells=>'| '+cells.join(' | ')+' |';
 lines.push(row(labels),row(labels.map(()=>'---')),...rows.map(row),'');
};
const number=v=>+v.toFixed(3),time=v=>Math.round(v*HZ);
const source=id=>{
 const [,code,name]=descriptions[id].ref;
 return '['+name+'各阶](https://pvp.qq.com/zlkdatasys/zsbd_herolist/'+code+'.json) · [一级面板](https://zl.hay7.cn/hero/'+code+')';
};
para('## 读数边界');
para('2026 年 12 月 18 日复核。公开英雄页、各阶数据、正式服公告和第三方整理的更新时间不同。下表列的是 Office99 实际生效值，可用于复查和试玩。暂不按机器人胜负回调英雄强度。[十人录像观察与局限](MOBA-REVIEW.md)另列。');
para('**直接可核对**　逐位列出腾讯各阶数据和 12 月 12 日的一级面板。十位同事的一级生命、资源、攻击、双防、移速、基础攻速、回复、暴击几率与倍率、近远程分类共 130 个面板值按人核对。保洁队长使用 0 至 100 冲势显示，无蓝耗。30 个技能共 150 个等级，按各阶核对冷却及消耗。公开字段有 56 列变动序列，共 282 项，含等值重复列和由首段推导的后续值。关羽冷却中的小数按公告修正。');
para('**补充和冲突**　成长优先参考 [S36 更新](https://www.wangyoushe.com/info/Ej6wc)，法力上限与消耗参考 [S39 正式服](https://www.taptap.cn/moment/653737754252807485)。后羿大招采用 1 至 3 秒及额外攻击加成。黄忠夹雷、典韦前两招区分额外攻击与总攻击，按一级面板和[黄忠](https://www.wangyoushe.com/info/Ejz3T)、[典韦](https://www.taptap.cn/moment/641395320898456586)调整核对。刘禅夹击数据里非英雄条件重复，按面板区分英雄和非英雄。');
para('赵云按[换档与连刺调整](https://www.taptap.cn/moment/707353336696800555)取感电的额外物理攻击系数，按[三月更新](https://news.17173.com/content/03142026/122502156.shtml)让突进随技能等级增加。[旧版距离讨论](https://m.hupu.com/bbs/636168604.html)和[追击范围记录](https://www.sohu.com/a/402864057_120493094)提供参考，350 起距、逐级加 20 以及实战碰撞宽度仍需校准。关羽 Q 的冷却首值在原表分裂为 6 与 5，按 [S41 正式服](https://www.taptap.cn/moment/719665013786150083)合为 6.5 秒，每级少 0.3 秒，伤害分支参照 [S45 更新](https://m.wywyx.com/news/202609/593179.html)。');
para('**本作校准**　距离每 '+DISTANCE+' 点换一格，速度每 '+WALK+' 点换一格每秒。格与建模时的体素尺寸无关。普攻列的“参考”来自公开射程，“估”是缺少可靠实测的六个近战起手距离。移速换算、转弯、引导速度、近战判定、技能宽度、弹体速度、施法与收招、减速叠加、离散取整及装备属于本作规则。目标以中心计，联机攻击建筑另计建筑半径。');
para('每秒 30 个逻辑帧，满级 15。按 Q、E、Q、R、Q、E、Q、R、Q、E、Q、R、E、E、E 自动学习或按联机规则手动加点。一级双防 150 / 75。法力、回血成长按线性插值到一级两倍，回蓝每秒为最大法力的 0.5%。战士的 2.9 点每秒在面板五秒回蓝显示为 14。未有完整资料的攻速成长等采用本表值。');
para('正防御采用 [602 减伤参考](https://news.17173.com/z/pvp/content/08092016/173757972.shtml)，扣减后最低为 0。物理或法术伤害乘 602 ÷ (602 + 对应有效防御)，真伤不经过防御。基础攻击周期为 1 ÷ (1 + 攻速加成)，加成上限 200%，到逻辑帧向上取整。一级面板基础暴击率 0%，暴击倍率 1.85。额外攻击和额外生命只计算超出同级基础值的部分。兵、塔、野怪与道具沿用本作生态，旧伤害与生命尺度统一换算。5V5 人机按实际收入和推荐顺序购买、升级装备，联机保留手动购买。');
para('在花园点开技能说明，进入「对位练习」。等级、间距、推荐三件与下方单挑表一致。实操从首次移动或出手开始，最多 18 秒，可定点试招或让对手在 0.3 秒后还击。保留被动和自然回复。5V5 局内打开同一面板只看数据，不修改当前对局。');
para('5V5 人机按收入自动购买，采用联机相同的单价、属性、推荐前三件和升级费用。再根据最近一分钟敌方英雄造成的物理和法术伤害选择防具，补足六件再升级。星号表示已经升级。人机局可随时自动购装，联机商店仍限基地或阵亡时使用，自动购装的顺序和回城时机可能不同。');
para('## 一级基础和成长');
table(['同事','生命 + 每级','法力','攻击 + 每级','双防成长','移速','攻速起点 + 每级','回血 / 5秒','射程点 / 格','十五级生命 / 攻击'],ids.map(id=>{
 const b=BODIES[id],end=natural(id,15);
 return [HEROES[id].name,b.hp+' + '+b.hpStep,b.mp|| (id==='custodian'?'蓄势':'无'),b.ad+' + '+b.adStep,b.armorStep+' / '+b.mrStep,b.move,b.as+'% + '+b.asStep+'%',b.hp5,(b.measured?'参考 ':'估 ')+b.reach+' / '+number(b.reach/DISTANCE),end.hp+' / '+end.attack];
}));
para('## 逐人逐阶');
para('起手、收招与锁定列为帧数。收招是回到静止姿势的动画长度，锁定才是出手后保护动作的基础时长，实际还受位移、连刺、持续引导及控制影响。飞行和持续伤害独立计时。技能表的距离与宽度是基础瞄准的参数，圆形技能给直径，点按增益没有伤害范围。每行数据直接读自实战模块。');
const geometry={self:'自身',dash:'滑步',dir:'朝向',pick:'锁定',place:'落点',leap:'跃进',beam:'引导',sweep:'冲锋',rush:'车队',fan:'扇面',global:'跨图'};
for(const id of ids){
 const k=KITS[id],a=k.attack,b=natural(id);
 para('### '+HEROES[id].name+' · '+descriptions[id].role);
 para(source(id));
 para('普攻「'+a.gesture+'」每次 '+number(ticks(b.interval)/HZ)+' 秒，起手 '+time(a.wind)+' 帧，收招 '+time(a.recovery)+' 帧，'+(a.speed?'弹体每秒 '+a.speed+' 格':'近身接触')+'。被动「'+k.passiveName+'」从一级到十五级，'+skillLine(id,0,0,1)+' → '+skillLine(id,0,0,15)+'。');
 para(notes[id]);
 const rows=[];
 for(const [i,key]of KEYS.entries()){
  for(let rank=1;rank<=(i===2?3:6);rank++){
   const q=rankedCast(id,key,rank),v=parameters(id,key,rank);
   assert(q.cd===v.cd&&q.cost===v.cost&&q.wind>0);
   const geo=q.shape==='global'?'跨图，宽 '+q.width:q.shape==='self'?q.width>2?'自身，直径 '+q.width:'自身':
     geometry[q.shape]+' '+number(q.range)+' × '+q.width;
   rows.push([key.toUpperCase()+rank+' '+(rank===1?q.name:''),q.cd,q.cost,geo,[q.wind,q.recovery,q.lock].map(time).join(' / '),skillLine(id,i+1,rank)]);
  }
 }
 table(['技能','冷却秒','消耗','格','起手 / 收招 / 锁定','单次基础公式或状态'],rows);
}

para('## 压力场景和反制');
const {n,totals,runIn,counterplay:c,record}=globalThis.O99_RIVALS;
assert.deepEqual(c,counters());
const {denied,free,early,late,hit,miss,deployed,walking}=timingCounters();
para('本作的连控规则中，定身、晕眩与击退间隔小于 0.35 秒共用 1.8 秒限时。首发长控如飞梭可延到 3 秒，用尽后有 0.75 秒硬控保护。减速和沉默单计。反制样例使用联机规则，四级、无装备。');
para(n+' 局直线对拼在联机规则下运行。45 组对位 × 4 个等级 × 2 档装备 × 3 种间隔 × 左右换边 × 先后手。控制器每 0.1 秒请求一次动作，先手早 0.3 秒。双方站到能打即停，无侧移、兵线或野怪，18 秒截止。每位同事 864 次。只测这套指令的风险，不能解释为玩家胜率。可在[战术室](lineup/index.html)切换间距、等级、装备和对手。');
table(['同事','击倒对手','被击倒','未决','普攻 / Q / E / R 起手次数'],ids.map(id=>{
 const p=totals[id];assert.equal(p.wins+p.losses+p.alive,864);
 return [HEROES[id].name,p.wins,p.losses,p.alive,p.acts.join(' / ')];
}));
para('投影讲师在固定直线输入下击倒对手 '+totals.lecturer.wins+' 次。四级同一站位，原地承受 '+c.beam.direct.n+' 段，横移后 '+c.beam.dodge.n+' 段，直接交控制仍吃 '+c.beam.stun.n+' 段，两人先破盾再控制是 '+c.beam.broken.n+' 段。印章术师大招同靶 '+c.stamps.solo.n+' 枚，旁边加入一名敌方小兵时此轮主目标收到 '+c.stamps.split.n+' 枚。控制效果以命中时的免控和护盾判断。');
para('广播搭子在队友身旁 4 格解掉控制并给 '+c.rescue.near.shield+' 盾，7 格外仍余 '+c.rescue.far.stun+' 帧硬控。检修斗士抢先踩地不加逆压，吃到硬控再解增加 '+c.anger.clean.layers+' 层，射程从 '+c.anger.waste.range+' 到 '+c.anger.clean.range+' 格。');
para('档案铁卫先 Q 接普攻，1.8 格外的外勤影客突进收到沉默反馈，解除后才到 '+denied.final+' 格坐标。未中沉默时首次就能抵达 '+free.x+' 格。茶水搭子和外勤影客相距 2.5 格，在对手按下连刺后第 3 或第 29 帧夹击，分别承受 '+early.hits+' 与 '+late.hits+' 刺。');
para('保洁队长冲向射手时，落雨命中带来 '+Math.round(hit.rate*100)+'% 减速。施法 29 帧后，冲势还剩 '+Math.round(hit.end*100)+'%，避开时仍有 '+Math.round(miss.end*100)+'%。速印弩手面对 6 格外的印章术师，架台增加双防 '+deployed.armor+'，同一记 Q 实际损血从 '+walking.damage+' 降到 '+deployed.damage+'。');
para('保洁队长从静止开局没有足够蓄势距离，不能据此给技能加伤。八级裸装相距 7 格、队长先手，对印章术师，前三秒伤害从 '+runIn.printer[0][0]+' 到助跑后的 '+runIn.printer[1][0]+'。与 9 名对手各补做冷启动、蓄满进场各 1 次，未并入大表。治疗保护、强开、转身撤退和拆塔价值须看五人对局。');
const {n:games,median,range,lv4,blue,byHero}=O99_TEAM;
para('## 五路成队换边');
para('三十二种五路互补阵容各跑四个种子，共 '+games+' 场。每对换边保留相同兵线与开野条件，按摧毁核心计胜。主视角轮换，各有 64 场蓝方和 64 场红方。蓝方赢 '+blue+' 场，中位 '+median+' 秒，最短 '+range[0]+' 秒，最长 '+range[1]+' 秒。四分钟时 '+lv4+' / '+games*10+' 个位置达到四级。');
table(['同事','随队胜场','蓝 / 红胜场','两边全胜 / 各胜一场 / 全败','总击杀 / 阵亡','均终局等级','普攻 / Q / E / R'],ids.map(id=>{
 const h=byHero[id];return [HEROES[id].name,h.wins,h.ally+' / '+h.bot,[h.both,h.either,h.neither].join(' / '),h.kills+' / '+h.deaths,number(h.level/games),h.acts.join(' / ')];
}));
para('## 同一批对位拆分');
para('下表只列实际击倒数。三个间距每档 288 次，先出手与后出手各 432 次，四个等级每档 216 次，裸装与推荐三件各 432 次。不同列是对相同 864 次记录的不同切法。未决局不计击倒。');
table(['同事','2.5 / 7 / 11 格','先 / 后出手','4 / 8 / 12 / 15 级','裸装 / 三件','5V5 胜场 / 128'],ids.map(id=>{
 const gaps=[0,0,0],lead=[0,0],levels=[0,0,0,0],gears=[0,0];
 let rounds=0;
 for(const [key,rows]of Object.entries(record)){
  const [level,gear]=key.split('-').map(Number);
  for(const [name,items]of Object.entries(rows)){
   const side=name.split('/').indexOf(id);
   if(side<0)continue;
   items.forEach((row,i)=>{
    rounds+=4;
    const wins=row[side],first=row[4+side];
    assert(wins>=first&&first>=0&&first<=2&&wins-first<=2);
    gaps[i]+=wins;lead[0]+=first;lead[1]+=wins-first;
    levels[[4,8,12,15].indexOf(level)]+=wins;gears[gear]+=wins;
   });
  }
 }
 assert.equal(rounds,864);
 const cells=[gaps,lead,levels,gears].map(q=>{
  assert.equal(q.reduce((a,b)=>a+b),totals[id].wins);return q.join(' / ');
 });
 return [HEROES[id].name,...cells,byHero[id].wins];
}));
para('## 试玩时值得换一个条件再试的五组');
para('**发育**　八级、7 格，速印弩手先架台，再试贴身起手。橡皮筋游侠换到 11 格先手，观察能否在近身前叠满。游侠在静态单挑里很吃亏，随队成绩却领先弩手。');
para('**打野**　外勤影客换档后留一段突进绕开夹击，再试起手交完突进。检修斗士等控制落下才解，检查追击范围和强攻持续时间。');
para('**中路**　四级、7 格，印章术师比较横移及原地接招，带兵线时观察印章分流。投影讲师开灯后要跟随目标转向。直线试招的优势在五人局没有延续。');
para('**对抗**　档案铁卫在对方突进前打出沉默。保洁队长在练习花园从路口远端跑入，和近身起手比较。直线单挑未取得足够冲势，不能衡量车队分割战场的效果。');
para('**游走**　茶水搭子试着在连刺刚开始时夹击，等兵线进入再压塔。广播搭子在队友身边与盾外分别解围，比较实控时间。两人单挑与随队成绩方向相反。');
para('对局有重复阵容、固定机器人策略和同场互相依赖，不能当独立玩家样本。此轮未因上述结果改动强度。');
para('五路复测依次运行 node tools/moba/paired.mjs 和 node tools/moba/team-summary.mjs。原始结果位于 CAMPUS_DIR 下的 evidence/paired.json。');
para('复现时先运行 '+String.fromCharCode(96)+'node tools/moba/rivals.mjs'+String.fromCharCode(96)+'，再运行 '+String.fromCharCode(96)+'node tools/moba/numbers.mjs'+String.fromCharCode(96)+'。两者支持 --check 比对。');
const path=new URL('../../docs/MOBA-NUMBERS.md',import.meta.url),body=lines.join('\n');
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(path,'utf8'),body);
else fs.writeFileSync(path,body);
console.log(ids.length,'bodies',ids.length*15,'skill ranks',n,'trials');
