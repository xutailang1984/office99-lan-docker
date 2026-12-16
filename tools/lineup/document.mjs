// Keep the reading copy in step with the browser examples and the original catalog.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {strict as assert} from 'node:assert';
import {HEROES,ITEMS} from '../../server/moba/catalog.mjs';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/decisions.js';
import '../../docs/lineup/sources.js';
import '../../docs/lineup/matchups.js';
import '../../docs/lineup/pace.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/balance.js';
const dir=new URL('../../docs/lineup/',import.meta.url);
function produce(f,data){
 const dest=new URL(f,dir),body=data.trim()+'\n';
 if(process.argv.includes('--check'))assert.equal(read(dest,'utf8'),body,f+' is out of date');else write(dest,body);
 console.log(f,body.length);
}
const json=name=>JSON.parse(read(new URL(name+'.json',dir)));
const K=json('kpl'),B=json('baseline'),M=json('geometry'),checks=json('checks');
const {roles,heroes:H}=O99_ROSTER,ids=Object.keys(H),P=O99_PACE;
const {beats,phases,fail,links}=O99_DESIGN,{cases,reading}=O99_RESEARCH,{trials}=O99_TRIALS;
const clock=v=>[Math.floor(Math.round(v)/60),Math.round(v)%60].map(x=>String(x).padStart(2,'0')).join(':');
const table=(header,rows)=>[header,header.map(()=>'---'),...rows].map(line=>'| '+line.join(' | ')+' |').join('\n');
const cost=h=>h.build.map(n=>Object.values(ITEMS).find(i=>i.name===n).price).reduce((x,y)=>x+y);
const difficulty=['','容易上手','需要练习','需要预判'];
const title=['被动','一技能','二技能','大招'];
const entry=(h,k)=>`[看${h.name}分镜](index.html#heroes/${k})`;
const multiple=data=>data.join('\n\n');
const refs=h=>h.ref.map(k=>`[${cases[k][0]}](${cases[k][1]})`).join('、');
function contrast(id,long=false){
 const g=O99_GUIDE[id],h=H[id];
 const a='**主要参照**　['+cases[g.primary][0]+'打法资料]('+g.url+')。'+g.job+' '+g.decision;
 return a+(long?'\n\n'+table(['按钮','参照','原型操作','Office99 的决定'],g.slots.map(([which,b,c],j)=>[title[j]+' · '+h.skills[j].name,'['+cases[which][0]+']('+cases[which][1]+')',b,c])):'')+'\n\n**验证局面**　'+g.test;
}
function hero(k){
 const h=H[k],q=trials[k],base=q.solve(...q.inputs.map(x=>x.value));
 const clip=s=>s.endsWith('。')?s:s+'。';
 const metric=n=>n.byId[k].triangles.toLocaleString('zh-CN');
 const names=Object.values(HEROES[k].skills).map(s=>s.name);
 return `### ${h.name} · ${h.role}

> ${h.headline}　${entry(h,k)}　｜　[放进五人队](index.html#draft/${k})

**${h.motto}**　${h.labels.join(' · ')}　｜　${difficulty[h.difficulty]}　｜　专属状态为${h.resource}。

${h.answer} ${h.choice}

${contrast(k)}

旧版四键为${names.join('、')}。${h.old}

${table(['生命','法力','移速','攻击','射程','攻击间隔（秒）','护甲','法抗'],[h.stats])}

- **起步**　${h.start}
- **购买顺序**　${h.build.join(' → ')}，三件基础装合计 ${cost(h)} 金币。
- **搭档**　${h.ally}
- **应对**　${h.enemy} ${h.counter}
- **代价**　${h.bad}
- **后期**　${h.late}

${table(['阶段','该做什么'],beats[k].map((b,i)=>[phases[i][0],b]))}

**练一遍**　${h.combo}

${table(['看这一拍','顺利打成','对方看懂了'],[...h.demo.map((d,i)=>[i+1,d,fail[k][i]]),['结果',h.result[0],h.result[1]]])}

${multiple(h.skills.map((s,i)=>`#### ${title[i]} · ${s.name}

${s.summary}

- **操作**　${s.gesture}${i?'。'+s.reach+' 格，前摇 '+s.wind+' 秒，冷却 '+s.cd+' 秒，消耗 '+s.cost+' 法力。':'。无需额外按键。'}
- **结算**　${s.rule}
- **前兆**　${s.tell}
- **破解**　${s.counter}
- **动作**　${s.art} **声音**　${clip(s.sound)}`.replace(/秒 格/g,'秒').replace(/° 格/g,'°').replace(/单体 格/g,'单体')))}

#### ${h.short}的美术与验收

**${h.shape}。** ${h.body}

- **战斗识别**　${h.read}
- **低配仍需保留**　${h.low}
- **几何**　精细档 ${metric(M.studio)} 三角面，省电档 ${metric(M.light)}，两档均为 ${M.studio.byId[k].parts} 个网格分件。此处是预览模型，动作由程序驱动。
- **关键一幕**　${h.moment}
- **可记录事件**　${h.credit}

**可试的判定**　${q.title} ${q.given}

${q.inputs.map(o=>o.label+'取'+(o.options?o.options[o.value]:o.value+o.unit)).join('，')}，得到 **${base.n} ${base.unit}**。${clip(base.title)} ${base.note} [切换条件](index.html#heroes/${k})

参考 ${refs(h)}。${h.origin}`;
}
const spec=`# Office99 · 五路十人设计稿

2026-12-13　｜　PVP 标准场首轮提案　｜　[交互预览](index.html) · [整局规则](RULES.md) · [调研](RESEARCH.md) · [验收](README.md)

十个人保留姓名、办公室身份和职业笑点。每人有一个自动被动、两个小技能和一个大招。把判断留给玩家，把升级和状态计数交给游戏。在[战术室](index.html)选一位同事，点“亲自上场”可按四级规则实操。演示分镜突出动作和反制，训练场根据实际输入结算。下文的整局成长和时间按候选方案列出。现有可玩版保持原状。

${table(['分路','英雄','交战方式','一技能','二技能','大招','自动被动'],roles.flatMap(r=>r.pair.map(k=>{const h=H[k],n=h.skills.map(s=>s.name);return [r.name,'['+h.name+'](index.html#heroes/'+k+')',h.pattern,n[1],n[2],n[3],n[0]]})))}

## 如何读数值

- 基础属性按一级、无装备列出。距离是世界坐标单位，格与毫米体素独立。矩形首边若写“长”或“前方”则沿朝向，余下为宽。百分比的加法按百分点相加。
- n 为该技能当前等级减一。攻击指总物理攻击，法强指总法术强度，额外生命只取装备与永久加成。没学会的技能不能释放。被动从一级可用。
- 普攻为物理伤害。默认法师和辅助主动技能为法伤，其他角色为物伤。每段独立按对应防御计算。冷却是未计装备的基础秒数。
- 文中的互动题统一以四级裸装、技能 2 / 1 / 1 为例。未另标时敌方是四级满血速印弩手。可改输入，计算结果与上方动作分镜独立。
- 动作、声音、经济和联动以技能设计为目标。三维样片突出代表动作，压缩路程、拉长准备动作并简化血条。实际判定以训练场为准。
- 训练时按住技能可见柔和的落点或受影响区域。松手、取消或失去焦点后立即收掉瞄准提示。生效位置靠纸张、夹子、票根或杯子等实物和局部光影辨认。

${multiple(roles.map((r,i)=>`## ${i+1}　${r.name} · ${r.place}

**${r.question}** ${r.split} [同屏对比](index.html#heroes/${r.pair[0]}/pair)

- **分工**　${r.task} ${r.special}
- **发育**　${r.economy}
- **现版依据**　${r.evidence}
- **验收**　${r.check}

${multiple(r.pair.map(hero))}`))}

## 双人配合手册

[自由换人，查看四个阶段的五人任务](index.html#draft)。每个位置从两位里选一位。32 种阵容用三组关键配合解释，不用相加的面板值预测胜率。

${table(['组合','目标','先后手','风险'],Object.entries(links).map(([pair,v])=>[pair.split(' ').map(k=>H[k].name).join(' × '),...v]))}

## 用数值查同质化

每个等级都比较裸装和各自前三件基础装。三件装行是刻意控制变量，四级买齐仅用于比较加成。表内保留小数到最后一步再取整，收割线向下截到 0.1%。详见 [逐项计算](checks.json)。

${table(['等级','装备','术师副本 / 地面','讲师两排','弩手连印 / 离台','游侠站稳 / 跳扫','外勤孤立 / 被保护','茶水三杯','广播扩音','铁卫正 / 背'],checks.comparison.map(x=>[x.v,x.equipped?'三件':'无',x.burst[0].pct+'% / '+x.burst[1].pct+'%',x.burst[3].pct+'%',x.farm.main+' / '+x.farm.away,x.farm.still+' / '+x.farm.sweep,x.jungle.solo.threshold+'% / '+x.jungle.guarded.threshold+'%',x.roam.three,x.roam.echo,x.clash.front+' / '+x.clash.behind]))}

- 法师两小招均命中，打同级弩手。讲师转幕并让目标落在前两带的重叠纵深 1.4 至 2.6，触发一次被动。四级两排打一个目标约 422 点，若三人全中可以分别触发，敌人有足够动机主动散开。一次精准副本优先打单人。
- 射手取 3.2 秒有效普攻，弩手从满齿连印生效时起算，离台一栏每发之间都走出保齿距离。游侠站稳有一次拉满，侧跳一栏有两次拉满并命中一次扫带。未把落夹和三角弹边算进普攻。若三件装只换位却没扫到，游侠仍可能输给离台弩手。
- 外勤的一、二技能、未拆包、一次普攻与大招均命中，收割线是击败所允许的最高起始血量，未计回复。等级越高收割线越低，需重点测试满级进场收益。检修的墙、气压与退路是另一套条件。
- 辅助两列分别是三名缺血者总有效治疗和一次 500 原始伤害的追加法伤，不互作强弱排名。铁卫正背两列分别承受 720 原始物伤。保洁的检验标准是截住一次突进后后排能否脱离追击。
- 这些条件只检验技能是否给出有意义的不同决策。对手能否做出反应、视野与延迟、资源竞争、真人时长和胜率留到对战版本评估。`;
produce('SPEC.md',spec);
const team=[['mage','中路'],['marksman','发育路'],['jungle','打野'],['support','游走'],['tank','对抗路']];
const x=K.benchmark;
const research=`# Office99 · 分路、英雄和标准场节奏

2026-12-13 版本。 [交互页](index.html#research) · [十人技能稿](SPEC.md) · [整局规则](RULES.md)

## 先把“像同一套”拆开查

| 观察 | 依据 | 这轮怎么验证 |
| --- | --- | --- |
| 操作重复 | [技能表](../../server/moba/catalog.mjs)里两位射手一技能都是距离 15、耗蓝 35、冷却 7 秒的穿透。讲师和广播的第二个主动均选友方加盾，[世界逻辑](../../server/moba/world.mjs)还共用一个分支。 | 逼弩手离开工位与拆游侠夹子会导致不同后果。讲师保的是入口，广播保的是操作机会。 |
| 视觉重复 | [展示厅](../../client/nightshift/showcase.gd)的 40 个旧主动槽位共 24 种标签。其中 24 个槽位至少和另一槽共用标签。护盾 6 个、加速 5 个。 | 去色后辨认印面、逐排曝光、夹子回弹、票根、合柜与分流。相同标签只代表共用了部分表演，不能据此断定伤害或整套玩法完全相同。 |
| 模型复用 | [原角色关节](../../client/moba/hero_rig.gd)和[灯光与外观](../../client/nightshift/look.gd)是一套可复用的底子。 | Blender 分别制作纸槽、灯头、抽屉、气缸等道具。按分路重搭身形，保留四个面罩头部，六张脸独立细化。身体和五官在精细档为 16 和 8 毫米，省电档为 32 和 16 毫米。操作信号与时序保持一致。 |
| 可用时机太晚 | [数值配置](../../server/moba/catalog.mjs)和[地图](../../server/moba/map.mjs)中原大招在 6/11/16 级，巨蟹 3 分钟出现、巨像 8 分钟出现。 | 同一张图先跑原版，再独立核算新开局。大招改在 4/8/12 级，第一轮两点争夺放到 04:00。 |

### 旧技能重合的位置

${table(['表现标签','槽位数','旧版同事及技能'],Object.entries(B.grouped).filter(([,group])=>group.length>1).sort((a,b)=>b[1].length-a[1].length).map(([tag,group])=>[tag,group.length,group.map(s=>{const [id,k]=s.split('.');return HEROES[id].name+'·'+HEROES[id].skills[k].name}).join('，')]))}

## 五个位置与十个决策

逐项对应的是交手时的选择。每位同事选一位主要英雄核对分工，再给每一键分别列出参考。资料含不同赛季和国际服，技能页不作为国服现行数值表。十篇打法资料用于核对操作，技能链接用于核对机理，表内顺序按 Office99 的按键排列。保留一项被动和三项主动，不复制现成角色、技能文本、外观或声音。

每组给两人同一个局面。让两位英雄可互相替换上场，又让队友和对手必须改变走法。分路、定位与操作分开记录，便于区分在野区发育的战士与单线承伤的前排。参见[分路与职业介绍](https://www.honorofkings.com/zh-CN/experience.html)和[策划谈英雄诞生](https://www.taptap.cn/moment/285785882991005243)。

${table(['位置','同一个问题','两种选择','如何认出区别'],roles.map(r=>[r.name,r.question,r.split,r.check]))}

${multiple(ids.map(id=>{const h=H[id];return `### ${h.name}　｜　${h.verb}

${h.origin} ${entry(h,id)}

${contrast(id,true)}

${table(['参考与来源','参考中的选择','在 Office99 里如何改变'],h.ref.map(k=>{const [n,u,w,y,kind]=cases[k];return ['['+n+']('+u+') · '+kind,w,y]}))}

**表演决定**　${h.read} **对方可做**　${h.counter}`}))}

## 一局何时该做什么

- **00:00–04:00**　对线、抢四级、第一轮抓边，争取先到河口的权利。
- **04:00–10:00**　分两处资源，一处支持打人，一处支持推线。倒计时相同，选坑要看谁能到。
- **10:00–20:00**　资源和推进加速。拿下团战后要有足够的兵线和时间推到塔前。
- **20:00 起**　集中争夺一处能帮助终结的资源。可以早赢，也可能在对方防守成功后再争一次。

分段参考[战场节奏说明](https://www.taptap.cn/moment/211899934817913754)，大资源首刷取[正式服调整记录](https://k.sina.cn/article_5999379731_16597451300101tb14.html)。[2026 年夏季赛的一局](https://www.sina.cn/news/detail/5313360212003559.html)记录了第 4 分钟的暴君、第 10 分钟的升级资源和第 13 分钟向上路高地推进。时间说明何时出现机会，开团仍取决于玩家。公开版本、赛事与快速赛不能共用一整套数表。

### 现版实测

[复现实验](../../tools/lineup/baseline.mjs)读 Office99 ${B.version} 的原始世界状态机，五个位置各两选一，另一队选剩余同事。32 组包含镜像换边，在每个位置上共 64 个观测值。每位同事出场 32 次。现有机器人按每秒 30 步运行到 180 秒，不插入金币、经验或路点，不进入正式服务。[逐席记录与 6 份源码摘要](baseline.json)

${table(['分路','英雄样本','至少 2 级','至少 3 级','至少 4 级','至少 6 级','等级中位数'],team.map(([key,n])=>{const s=B.perRole[key];return[n,s.n,...[2,3,4,6].map(k=>s.levels[k]),s.median]}))}

320 人次有 284 达到二级、189 达到三级、7 达到四级、0 达到六级。无论英雄大招设计多精细，这些局在首次巨蟹出现时都使不出来。机器人走位、抢兵、死亡也在影响结果。互补阵容有关联，不能视为 320 个独立玩家样本。

旧版每 30 秒发一波，首波在第 45 秒发出。中路与边路按兵线路径和 4.4 移速计算，理论交汇点分别约 ${P.routes[1].oldMeet} 秒、${P.routes[0].oldMeet} 秒。旧版前三波包括一辆攻城兵，经验为 3 × (3 × 60 + 3 × 30) + 90 = ${B.grid.first3}。两人全程同行时每人约 ${B.grid.duo.toFixed(1)}。六营只给 ${B.grid.sixCamps}。四级要 ${B.grid.level4}，六级要 ${B.grid.level6}。只提前大招等级，仍然没有解决分线与第一轮清野问题。

### 对局总时长的独立参照

[逐局资料](https://github.com/Fire-Phoenixs/kpl-bp-dataset/blob/main/data/battles.csv)由第三方公开整理，采用 ${K.read} 读到的文件，Git 对象为 \`${K.blob}\`。只留 [聚合摘要](kpl.json) 和 [计算脚本](../../tools/lineup/kpl.mjs)。没有保存逐局赛事或选手资料到项目。

${table(['样本','局数','25%','中位数','75%','90%','达到 20 分钟'],[...Object.entries(K.seasons).sort(),['2025–2026 春夏合计',K.combined],['2026 春夏合计',x],['2026 春夏仅完整标志为 1',K.completeOnly]].map(([n,g])=>[n,g.n,...[g.p25,g.p50,g.p75,g.p90].map(clock),g.after20+' 局，'+(100*g.after20/g.n).toFixed(1)+'%']))}

1. 全文件 ${K.rows.toLocaleString('zh-CN')} 行数据，按首列比赛记录编号去重后 ${K.unique.toLocaleString('zh-CN')} 行，均含 26 列且第 17 列 duration_sec 为正。按赛事名称精确选取春夏季，不混入挑战杯、世界赛和其他项目。
2. 主参照为 ${x.start} 至 ${x.end} 的两个赛季共 ${x.n} 局，包含有效短局与长局。最短 ${clock(x.min)}，最长 ${clock(x.max)}，均值 ${clock(x.mean)}，中位数 ${clock(x.p50)}。完整标志不为 1 的 13 局也有时长，移除后中位数未变。
3. 排序后用 (N − 1) × p 的相邻值线性插值，表中四舍五入到秒。达到 20 分钟指时长 ≥ 1200 秒。20 分钟以上不等于一定拖沓，需要结合是否还会产生有效推进。
4. 赛事参照的用途是给首轮实验一个可查的分布。没有核实到同版本、同地区、同分段普通排位的完整官方时长分布。不能把 15:10 写作普通排位平均时长或 Office99 已达到的实测时长。

## 资料索引与适用边界

以下为针对决策的转述，未采用对方的角色资产、技能贴图、地图或音频。英雄页属于第三方时只用于核对机制，不依据推荐排名决定平衡性。不同历史版本可能给出不同的出兵和资源时间，已明确选用的节点和本项目的独立取值。

${multiple(reading.map(([title,group])=>`### ${title}

${group.map(([n,u,p])=>'- ['+n+']('+u+')　'+p).join('\n')}`))}

共 ${checks.summary.references} 条分路、可读性与时间资料，另有 ${checks.summary.cases} 个去重后的英雄参照条目及十篇打法资料，逐项核对四十个技能。多条可以指向同一来源。`;
produce('RESEARCH.md',research);
