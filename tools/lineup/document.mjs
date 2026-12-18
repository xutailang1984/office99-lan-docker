// Keep the reading copy in step with the browser examples and the original catalog.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {strict as assert} from 'node:assert';
import {ITEMS} from '../../server/moba/catalog.mjs';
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
const K=json('kpl'),M=json('geometry'),checks=json('checks');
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
 return `### ${h.name} · ${h.role}

> ${h.headline}　${entry(h,k)}　｜　[放进五人队](index.html#draft/${k})

**${h.motto}**　${h.labels.join(' · ')}　｜　${difficulty[h.difficulty]}　｜　专属状态为${h.resource}。

${h.answer} ${h.choice}

${contrast(k)}

${table(['生命','法力','移速','攻击','射程','攻击间隔（秒）','护甲','法抗'],[h.stats.map(n=>Number(n.toFixed(2)))])}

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

- **操作**　${s.gesture}${i?'。'+s.reach+'，前摇 '+Number(s.wind.toFixed(2))+' 秒，收势 '+Number(s.recovery.toFixed(2))+' 秒，冷却 '+s.cd+' 秒，消耗 '+s.cost+' 法力。':'。无需额外按键。'}
- **结算**　${s.rule}
- **分级**　${s.ranks.map(([cd,desc],j)=>(i?j+1:j?15:1)+' 级 '+(i?cd+' 秒，':'')+desc).join('。')}。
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

天台花园　｜　技能设计　｜　[交互预览](index.html) · [整局规则](RULES.md) · [调研](RESEARCH.md) · [验收](README.md)

十个人保留姓名、办公室身份和职业笑点。每人有一个自动被动、两个小技能和一个大招。把判断留给玩家，把升级和状态计数交给游戏。在[战术室](index.html)选一位同事，点“亲自上场”可按四级规则实操。演示分镜突出动作和反制，训练场根据实际输入结算。整局成长和时间取自独立分析样本。三种对局和展示厅共享当前技能定义。

${table(['分路','英雄','交战方式','一技能','二技能','大招','自动被动'],roles.flatMap(r=>r.pair.map(k=>{const h=H[k],n=h.skills.map(s=>s.name);return [r.name,'['+h.name+'](index.html#heroes/'+k+')',h.pattern,n[1],n[2],n[3],n[0]]})))}

## 如何读数值

- 基础属性按一级、无装备列出。距离是世界坐标单位，格与毫米体素独立。矩形首边若写“长”或“前方”则沿朝向，余下为宽。百分比的加法按百分点相加。
- 攻击指总物理攻击，法强指总法术强度。额外生命和额外攻击按超过同级裸装的增量计算。没学会的技能不能释放。被动从一级可用。
- 普攻为物理伤害。飞章、投影、声瓣等造成法术伤害，茶水搭子的双钳造成物理伤害，破拆跳砸造成真实伤害。每段独立按对应防御计算。冷却是未计装备的基础秒数。
- 文中的互动题统一以四级裸装、一技能二级、二技能与大招一级为例。未另标时敌方是四级满血速印弩手。可改输入，计算结果与上方动作分镜独立。
- 分镜按比例缩放整段实操，方便同路对比。展示厅保留原始出招节拍，训练场和三种对局按每秒 30 步计算。
- 训练时按住技能可见柔和的落点或受影响区域。松手、取消或失去焦点后立即收掉瞄准提示。生效位置靠飞章、夹雷、镜片或杯子等实物和局部光影辨认。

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

## 五路技能实测

每档都在独立练习场输入相同的操作，记录命中、扣血、控制和回复。技能和基础属性随等级变化，自动按同一顺序加点。三件装允许提前买齐推荐基础装。对手采用同级速印弩手属性，站定且不反击。可在[战术室](index.html)切换变量。[完整数据](checks.json)随版本生成。

${multiple(roles.map(r=>{
 const [name,rows,why]=checks.comparison[0].metrics[r.id];
 return '### '+r.name+' · '+name+'\n\n'+why+'\n\n'+table(['等级','装备',...rows.map(a=>a[0])],checks.comparison.map(x=>[x.v,x.equipped?'三件':'裸装',...x.metrics[r.id][1].map(a=>a[1])]));
}))}`;
produce('SPEC.md',spec);
const x=K.benchmark;
const research=`# Office99 · 分路、英雄和标准场节奏

[交互页](index.html#research) · [十人技能稿](SPEC.md) · [整局规则](RULES.md)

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
