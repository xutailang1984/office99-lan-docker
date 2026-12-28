import {ITEMS} from '../../server/moba/catalog.mjs';
import {comparePanel,resultPanel} from './opponents.js';
import {skillLine,parameters} from '../../server/moba/progression.mjs';
import {drills,dist,at,HZ,ticks,clamp} from '../lineup/practice.js';
import {page} from './atlas.js';
import {chart,countdown} from './cartography.js';
import {activeGate} from './connections.js';
import {region} from './plan.js';
import {clockLabel,unlocked} from './match.js';
import {drawRadar} from './overlay.js';
export const $=id=>document.getElementById(id);
export const glyph=name=>{
 const body={
  chart:'M4 20H21 M5 16V11H8V16Z M11 16V5H14V16Z M17 16V8H20V16Z',
  swap:'M3 8H21L16 3 M21 16H3L8 21',close:'M5 5L19 19M19 5L5 19',down:'M5 8L12 15L19 8',
  mute:'M3 9V15H7L13 20V4L7 9Z M17 10L22 15 M17 15L22 10',
  loud:'M3 9V15H7L13 20V4L7 9Z M16 8Q20 12 16 16 M19 5Q26 12 19 19',
  gear:'M9 3L8 5L6 6L4 6L2 10L4 12L3 15L4 18L7 18L9 21H15L17 18L20 18L22 14L20 12L22 9L20 6L17 6L15 3Z M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0',
  reset:'M4 9A8.5 8.5 0 1 1 4 15M4 3V9H10',book:'M2 5Q7 3 12 6Q17 3 22 5V19Q16 17 12 20Q8 17 2 19Z M12 6V20',
  flash:'M12 2L3 14H10L9 22L21 9H14L15 2Z',camp:'M12 3L21 7V13L12 21L3 13V7Z M3 7L12 13L21 7M12 13V21',
  attack:'M12 2L20.6 7V17L12 22L3.4 17V7Z M3.4 7L12 12L20.6 7 M12 12V22 M8 4.5L16.7 9.5'
 }[name];
 return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.92" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${body}"/></svg>`;
};
export function initIcons(){for(const i of document.querySelectorAll('i[data-icon]'))i.innerHTML=glyph(i.dataset.icon)}
const list=(a,sel,fn)=>a.map((n,i)=>`<button class="${sel===i?'on':''}" data-${fn}="${i}" aria-pressed="${sel===i}">${n}</button>`).join('');
export const modes=['流畅','均衡','精细'];
const lane=id=>O99_ROSTER.roles.find(v=>v.pair.includes(id)).name;
const row=(k,val)=>`<div class="row"><b>${k}</b><div class="segments" role="group" aria-label="${k}">${val}</div></div>`;
const toggle=(name,key,checked)=>`<div class="row"><b>${name}</b>
 <div class="switch-state"><button role="switch" aria-label="${name}" data-${key}="${+!checked}" aria-checked="${!!checked}"><i></i></button><span aria-hidden="true">${checked?'开启':'关闭'}</span></div></div>`;
const tags=['被动','一技能','二技能','大招'];
const keys=['空格','Q','E','R','F'];
const heroes=()=>O99_ROSTER.heroes;
const tip=s=>`<p class="tip">${s}</p>`;
const line=(s,k)=>`<h2>${k}</h2><p>${s}</p>`;
export const bindings={KeyQ:1,KeyE:2,KeyR:3,KeyF:4,Digit1:1,Digit2:2,Digit3:3,Digit4:4,Space:0};
export function barFor(s){
 const {h,id}=s;
 const flag=s.match;
 $('hud').classList.toggle('league',flag);
 $('match').classList.toggle('action',!flag);
 $('match').classList.toggle('tool',!flag);
 const pickAction=flag||s.duel?'查看技能':'切换英雄';
 $('pick-action').textContent=pickAction;
 $('pick').title=h.name+' · '+pickAction;
 $('pick').setAttribute('aria-label',pickAction+'，'+h.name);
 $('reset').title=flag?'回城 T':'复原附近道具和陪练 T';
 $('reset').setAttribute('aria-label',$('reset').title);
 $('reset').querySelector('span').textContent=flag?'回城':'复原';
 $('map').title=flag?'全图导航 M':'打开全图与快速抵达 M';$('map').setAttribute('aria-label',$('map').title);
 $('match').setAttribute('aria-label',flag?'查看对局战绩':'5 对 5 人机对局');
 $('match').title=flag?'查看对局战绩':'5 对 5 人机对局';
 $('format').hidden=flag||!!s.duel;
 $('match').innerHTML=flag?'<b></b><small></small>':'<span>人机对战</span>';
 if(s.duel){
  for(const [key,text]of [['map','对位条件'],['reset','重练 T'],['match','对位成绩与返回']]){
   $(key).title=text;$(key).setAttribute('aria-label',text);
  }
  $('match').innerHTML='<span>对位成绩</span>';
  $('reset').querySelector('span').textContent='重练';
 }
 $('avatar').src=O99_FACES[id];$('pname').textContent=h.name;$('profession').textContent=lane(id)+' · '+h.role;
 $('combo-hint').textContent=h.combo;
 document.documentElement.style.setProperty('--hero',h.color);
 $('cast').innerHTML=[1,2,3,4].map(i=>{
  const def=s.getCast(i),icon=i===4?glyph(s.jungle?'camp':'flash'):O99_GLYPHS.glyph(id,i);
  return `<button data-slot="${i}" aria-label="${def.name}" title="${def.name} · ${keys[i]}${i<4?'　'+def.summary:''}">${icon}<span>${def.name}</span><kbd>${keys[i]}</kbd><em></em></button>`;
 }).join('');
}
function lineup(id,enter=false){
 const roster=heroes();
 const card=k=>{
  const h=roster[k],active=!enter&&id===k;
  return `<button type="button" data-ui-kind="choice-card" data-${enter?'enter':'hero'}="${k}" class="portrait${active?' on':''}"
   aria-label="${h.name}，${enter?'选择并开局':'切换英雄'}" aria-describedby="role-${k}"${active?' aria-current="true"':''}>
   <img alt="" draggable="false" src="${O99_FACES[k]}"><b>${h.name}</b><small id="role-${k}">${h.role}</small></button>`;
 };
 return `<div class="heroes">${O99_ROSTER.roles.map(r=>`<div class="hero" role="group" aria-label="${r.name}"><h3>${r.name}</h3>${r.pair.map(card).join('')}</div>`).join('')}</div>`;
}
function personal(s){
 const rows=Object.values(s.scores);
 const high=field=>Math.max(0,...rows.map(r=>r[field]));
 const goals=[['多件直击',high('targets')>=3,'印章术师 · 整页推印打中三件道具'],['送往下一站',high('push')>=1.5,'速印弩手 · 夹雷击退文件车 1.5 格'],['一递四件',high('chain')>=3,'投影讲师 · 五色聚焦打碎分拣机，连锁三件']];
 const challenges=`<h2>花园挑战　${goals.filter(t=>t[1]).length} / 3</h2>
  <div class="goals">${goals.map(([name,check,hint],j)=>{
    const key=['boxes','cart','relay'][j],action=check?'再次挑战':'开始挑战';
    return `<div class="challenge"><div><b>${check?'✓　':''}${name}</b><small id="goal-${key}">${hint}</small></div>
     <button data-trial="${key}" class="action tool" aria-label="${action}，${name}" aria-describedby="goal-${key}">${action}</button></div>`;
  }).join('')}</div>`;
 return `${s.duel?'':challenges}
  ${rows.length?`<h2>各项最佳</h2><table class="records"><thead><tr><th>同事</th><th>直击件数</th><th>连锁件数</th><th>推移格数</th><th>击碎件数</th></tr></thead><tbody>
   ${rows.map(r=>`<tr><td>${heroes()[r.id].name} · ${r.assist?'练习':'正常'}</td><td>${r.targets}</td><td>${r.chain}</td><td>${r.push.toFixed(1)}</td><td>${r.objects}</td></tr>`).join('')}</tbody></table>`:''}
  ${tip((s.duel?'':'选择挑战后，自动切换英雄并前往目标位置。')+'两次命中间隔超过 2.5 秒算下一轮。各项分别取最高值，换人保留，刷新页面清空。连锁仅影响附近道具。')}`;
}
const equipment=u=>u.items.map(k=>ITEMS[k].name+(u.itemRanks[k]?'★':'')).join(' · ')||'裸装';
const fmt=v=>Number(v.toFixed(2));
function liveBook(s){
 const {h,id,self,p}=s,level=p.level,aa=s.getCast(0);
 const rows=h.skills.map((sk,j)=>{
  const rank=j?s.learned(j):0,cast=j?s.getCast(j):null;
  const [type,n,w]=j?s.shape(j):[];
  const range=!j?'':type==='self'?w>2?'半径 '+fmt(w/2)+' 格':'自身':type==='global'?'跨图':fmt(n)+' 格';
  const cd=cast?fmt(cast.cd):0,raw=cast?parameters(id,'qer'[j-1],rank||1).cd:0;
  const practice=s.assist&&cd>3.3;
  const timing=cast?(practice?'练习 3.3 秒 · 正常 ':'冷却 ')+cd+' 秒'+(cd!==raw?'（基础 '+raw+'）':'')+
   (cast.cost?' · '+cast.cost+' 法力':' · 无消耗')+' · 前摇 '+fmt(cast.wind)+' 秒 · 收势 '+fmt(cast.recovery)+' 秒':'';
  return '<div class="skill"><i>'+O99_GLYPHS.glyph(id,j)+'</i><div><b>'+sk.name+'</b><small>'+tags[j]+
   (j?'　'+(rank?rank+' 级':'未解锁 · 预览 1 级')+'　'+sk.gesture+' · '+range:'')+'</small>'+
   '<p>'+sk.summary+'</p><div class="formula">'+skillLine(id,j,rank,level)+'</div>'+
   (timing?'<div class="timing">'+timing+'</div>':'')+'</div></div>';
 }).join('');
 return '<div class="book-title"><p class="kicker">'+h.combo+'</p><button data-open="duel">对位练习</button></div><div class="statsheet">'+
  '<b>'+level+' 级</b>　生命 '+p.max+' · 攻击 '+Math.round(self.attack)+' · 法强 '+Math.round(self.power)+' · 物防 '+Math.round(self.armor)+' · 法防 '+Math.round(self.mr)+
  '<div>普攻 '+fmt(s.attackRange())+' 格 · 间隔 '+fmt(ticks(aa.cd)/HZ)+' 秒 · 前摇 '+fmt(aa.wind)+' 秒 · 收势 '+fmt(aa.recovery)+' 秒</div></div>'+
  (s.match?'<p class="timing">当前装备　'+equipment(p)+' · 剩余 '+(p.gold-p.spent)+' 金币</p>':'')+
  rows+'<p class="timing">伤害按减免前显示。收势为完整动作时长中的回位部分，走位或连招可提前接入。</p>';
}
function detail(s,what){
 const {h,id}=s;
 if(what==='result'&&s.duel)return resultPanel(s);
 if(what==='leave')return ['结束本局？','<p>当前对局的进度会清除，你将回到试验花园。</p><div class="menu"><button data-open="match">返回战绩</button><button data-leave="1">结束本局</button></div>'];
 if(what==='match'&&s.match){
  const ended=s.result,team=(so,n)=>{
   const counts=s.forts.filter(u=>u.kind==='tower'&&u.side===so&&u.hp>0).length;
   const clocks=Object.entries(s.buff[so]).filter(([k,v])=>k!=='pushThrough'&&v>s.t).map(([k,v])=>(k==='crab'?'巨蟹':k==='storm'?'风暴':'锅炉')+Math.ceil((v-s.t)/HZ)+'秒');
   return `<div class="squad ${so}"><h2>${n}方　${s.tally[so]} 击败　·　剩 ${counts} 塔</h2>
   ${s.teams[so].map(u=>`<div class="who ${u===s.p?'mine':''}"><img src="${O99_FACES[u.art]}" alt=""><div><b>${u.title}</b><small>${lane(u.art)}　${u.level} 级</small></div><div><b>${u.kills}  /  ${u.deaths}</b><small>${u.gold} 总金币</small></div><small class="loadout">${equipment(u)}</small></div>`).join('')}<p>${clocks.join('　')}</p></div>`;
  };
  const text=ended?ended==='ally'?'胜利 · 红方核心已摧毁':'惜败 · 蓝方核心已摧毁':'5 对 5 · 本局已暂停';
  return [text,`<div class="kicker">${clockLabel(s.finishAt||s.t)}　·　第 ${s.wave} 波　·　装备 ${s.p.gear} / 6　·　${s.p.farm} 补刀</div>
   <div class="teams">${team('ally','蓝')+team('bot','红')}</div>
   ${ended?'':tip('击败 / 倒下。按顺序自动购装，星号表示升级。金币显示整场累计收入。回城需要 5 秒，受击、移动或施法都会打断。')}
   <div class="menu">${ended?`<b class="destination-note">返回地点 · 试验花园</b><button data-enter="${id}" class="on">再来一局</button><button data-leave="1">返回花园</button>`:'<button data-open="map">全图导航</button><button data-open="book">查看技能</button><button data-open="leave">退出本局</button>'}</div>`];
 }
 if(what==='match'){
  return ['5 对 5 · 人机对局',`<p class="kicker">选一位英雄立即开局。你在蓝方，其余九位由电脑操控。</p>
    ${lineup(id,true)}<p>每条路从外往内依次拆塔，打通任意一路即可进攻核心。2 级解锁二技能，4 级解锁大招。河道首领在第 4 分钟出现。打开面板暂停本局。</p>
    ${tip('正式冷却，自动购装。道具可用于试招，没有金币、经验或阻挡效果。加时从第 20 分钟开始，兵线增强，取消无兵线保护。')}`];
 }
 if(what==='pick'){
  return ['换一位同事',`${lineup(id)}<p>切换英雄保留当前地点，重置双方状态和本轮记录。</p>`];
 }
 if(what==='book'){
  return [h.name+' · '+h.role,liveBook(s)+`${tip('连招提示　'+(id==='custodian'?'跑满约 24.24 格蓄势，花园陪练区可横向往返两趟。开车队后只需四分之一的距离。':drills[id][2]))}<div class="menu">${s.match?'<button data-open="match">查看战绩</button>':'<button data-open="pick">切换英雄</button><button data-clinic="1" title="新窗口打开受击近景">受击近景</button>'}<button data-open="map">选择地点</button><button data-open="settings">游戏设置</button></div>`];
 }
 if(what==='map')return [s.match?'天台花园 · 全图导航':'天台花园 · 快速抵达',page(s)];
 if(what==='log'){
  const recent=s.log.slice(0,32),batch=s.batch;
  const stat=batch?`<div class="totals">${[['直接伤害',batch.damage],['命中次数',batch.count],['直接目标',batch.directTargets.size],['有效控制',batch.cc]].map(([title,n])=>`<div><strong>${n}</strong><br>${title}</div>`).join('')}</div>`+
    `<p class="substats">${[batch.indirect?'连锁 '+batch.links+' 次，另造成 '+batch.indirect+' 伤害':'',batch.objects?'击碎 '+batch.objects+' 件道具':'',batch.healing?'实际治疗 '+batch.healing:'',...Object.entries(batch.controls).map(([name,n])=>name+' '+n+' 次')].filter(Boolean).join('　')}</p>`:'<p>点选金色标记的道具，再试一招。</p>';
  return ['命中记录',`${stat}${recent.length?'<p class="note">上方仅计最近一轮，间隔超过 2.5 秒另计。下表保留最近 32 项，伤害以实际损失为准。</p>':''}
   <div class="record-tools"><h2>最近命中</h2><button data-clean="1" class="action tool danger-quiet">清空记录</button></div>
   <table class="records"><thead><tr><th>秒</th><th>对象</th><th>来源</th><th>反馈</th><th>结果</th></tr></thead>
   <tbody>${recent.map(e=>`<tr><td>${(e.t/HZ).toFixed(1)}</td><td>${e.subject}</td><td>${e.reason}</td><td>${e.what}</td><td>${e.value||'✓'}${e.what==='控制'?' 秒':e.what==='位移'?' 格':''}</td></tr>`).join('')}</tbody></table>
   ${s.match?'':personal(s)}
   <div class="menu"><button data-open="settings">游戏设置</button></div>`];
 }
}
export function panel(app,what){
 const {s,v,options:o}=app;
 $('dialog').hidden=false;
 let title='',body='';
 if(what==='duel')[title,body]=comparePanel(app);
 else if(what==='settings'){
  title='游戏设置';
  body='<h2 class="setting-group">画面与声音</h2>'+row('画质',list(['自动',...modes],o.tier+1,'tier'))+`<p>当前${modes[v.tier]}。装饰、阴影与碎块数量随画质变化，命中范围相同。自动档会按实际帧率调整。</p>`+
   row('视野',list(['近看','标准','远看'],o.zoom,'zoom'))+
   row('受击反馈',list(['简短','仅动作','详细'],o.feedback,'feedback'))+
   row('音效与音乐',list(['关闭','仅音效','全部开启'],o.audio,'audio'))+
   (s.match||s.duel?'':'<h2 class="setting-group">练习条件</h2>'+row('练习等级',list(['1','4','8','12','15'],[1,4,8,12,15].indexOf(s.p.level),'level'))+
   row('技能冷却',list(['练习','正常'],s.assist?0:1,'cd'))+
   row('场上对手',list(['行动','静止'],s.activeBots?0:1,'bots')))+
   '<h2 class="setting-group">显示与鼠标</h2>'+
   toggle('帧率显示','perf',o.perf)+
   (matchMedia('(any-pointer:fine)').matches?toggle('点击战场锁定鼠标','capture',o.capture)+tip('靠近边缘看远处，移回跟随英雄。Esc 释放鼠标，再点战场恢复。'):'')+
   tip(s.duel?'对位练习使用正常冷却，按 T 或点重练恢复本轮的初始条件。点对位成绩回到原来的花园。':s.match?'本局使用正常冷却。2 级开放二技能，4 级开放大招。点击上方比分查看战绩或退出本局。':'练习时法力自动补满，主动技能冷却最多 3.3 秒。普通道具 7 秒后复原，不阻挡通行，不提供金币或经验。')+
   line('点地面自动绕墙，点敌人或金色标记选中目标，按住普攻连续攻击。点技能自动瞄准，按住拖动可选落点，松手施放。队友可以接治疗、加速与解控。','鼠标与触屏')+
   line('W A S D 或方向键移动，空格普攻。Q、E、R 按顺序释放技能，F 闪现或惩戒。按住技能键用鼠标瞄准，按 Esc 取消。M 打开全图，T 在试验花园复原道具或在对局中回城，滚轮调整视野。','键盘')+
   `<div class="menu"><button data-open="book">查看技能</button><button data-open="map">查看地图</button></div>`;
 }else [title,body]=detail(s,what);
 $('title').textContent=title;$('content').innerHTML=body;
 $('card').dataset.panel=what;
 $('card').classList.toggle('atlas-open',what==='map');
 if(s.duel&&['settings','book','log'].includes(what)){
  $('content').querySelectorAll('[data-open="pick"],[data-open="map"],[data-clinic]').forEach(el=>el.remove());
  $('content').insertAdjacentHTML('afterbegin','<div class="menu"><button class="on" data-open="result">本轮成绩</button><button data-practice="back">返回练习</button></div>');
 }
 // Map locations, hero cards and gear keep their selection geometry.
 const content=$('content');
 for(const b of content.querySelectorAll('.menu > button,.book-title > button')){
  const flow=b.matches('[data-practice=back],[data-leave],[data-enter],[data-open=leave]')||what==='leave';
  b.classList.add('action',flow?'quiet':'tool');
  if(b.matches('[data-open=leave]'))b.classList.add('danger-quiet');
  if(b.matches('[data-leave]')&&what==='leave')b.classList.add('danger');
  else if(b.classList.contains('on'))b.classList.add('primary');
 }
 if(what==='map')drawRadar($('atlas'),s,true);
}
// Avoid rebuilding unchanged HUD text nodes at the simulation rate.
function writeText(el,value){
 const text=String(value);
 if(el.textContent!==text)el.textContent=text;
}
export function sync(app){
 const {s,v,options:o,buttons,aim}=app;
 const t=s.t;
 writeText($('zone'),s.duel?'对位条件':region(s.p));writeText($('resource'),s.p.level+' 级 · '+s.label()+(s.objective?' · '+s.objective.name:''));
 let prompt=s.noteEnd>t?s.note:'';
 const pill=[];
 if(s.duel){
  writeText($('profession'),s.liveRound?(s.returnFire?'还击':'静止')+' · '+(s.t/HZ).toFixed(1)+' 秒':'移动或出手开始');
  if(s.outcome)prompt=s.outcome+' · 查看对位成绩';
 }
 for(const k of ['blue','red'])if(s.p.hp&&s.p[k+'Until']>t)pill.push((k==='blue'?'冷萃 ':'烘焙 ')+Math.ceil((s.p[k+'Until']-t)/HZ)+'秒');
 const g=activeGate(s,s.p);
 if(g&&dist(g.entry,s.p)<4.3)pill.push('向右穿过员工通道');
 $('shuttle').hidden=!(s.match&&s.canRide()&&!s.result);
 if(s.match){
  const rate=s.shelter(s.p);
  if(rate&&s.p.hp)pill.push('敌方保护 −'+Math.round(rate*100)+'%');
  if(s.track&&s.jungle&&s.p.level<4&&s.seconds<160){
   const next=chart(s).find(v=>s.seconds<30||!countdown(s,v));
   if(next)pill.push((s.seconds<30?'首站 ':'下一站 ')+next.title);
  }
  if(s.shuttle?.side==='ally'&&s.shuttle.end>t&&dist(s.p,s.bell.home)<13&&$('shuttle').hidden)pill.push('靠近换乘钟');
 }
 writeText($('bonus'),pill.join('　'));
 if(s.match){
  writeText($('match').firstElementChild,s.tally.ally+' ∶ '+s.tally.bot);
  writeText($('match').lastElementChild,clockLabel(s.finishAt||t));
  if(s.recall>t)prompt='回城中　'+((s.recall-t)/HZ).toFixed(1)+' 秒';
  if(!s.p.hp)prompt='等待重组　'+Math.ceil((s.p.resetAt-t)/HZ)+' 秒';
  if(s.result)prompt=s.result==='ally'?'胜利 · 红方核心已摧毁':'惜败 · 蓝方核心已摧毁';
  writeText($('profession'),lane(s.id)+' · '+(s.self.mana?Math.floor(s.mana)+' 法力':s.id==='custodian'?'蓄势 '+Math.floor(s.meter*100)+'%':'无消耗'));
 }
 let toast=aim?.hint||prompt;
 for(let j=0;j<5;j++){
  const node=buttons[j],remain=s.cooldown(j),name=s.reCast(j)||s.getCast(j).name;
  const lock=!unlocked(s.p,j);node.classList.toggle('locked',lock);
  const on=remain>.05&&(j!==0||remain>.67);
  node.classList.toggle('wait',on);
  if(on)node.style.setProperty('--leftCD',min100(remain/Math.max(.1,s.assist?Math.min(s.getCast(j).cd,3.3):s.getCast(j).cd))+'%');
  writeText(node.querySelector('em'),lock?(j===2?'2 级':'4 级'):on?(remain>=1?Math.ceil(remain):remain.toFixed(1)):'');
  if(j!==0){writeText(node.querySelector('span'),name);node.classList.toggle('recast',!!s.reCast(j))}
 }
 const elapsed=t-s.playerStamp;
 const detail=o.feedback===2,brief=o.feedback===0;
 const current=s.preferred||s.selected;
 let line='';
 if(s.batch&&s.log.length&&(detail||brief&&elapsed<47)){
  const b=s.batch,head=s.log[0];
  const other=head.what==='位移'?'推移 '+head.value+' 格':head.what==='控制'?head.reason+(detail?' '+head.value+' 秒':''):head.what==='固定'?'目标固定':head.what==='联动'?head.reason:head.what.startsWith('击')?head.what+' · '+head.subject:head.what==='治疗'?'恢复 · '+head.subject:head.subject+' · '+head.reason;
  if(detail){
   const stats=[b.damage?b.damage+' 伤害':'',b.indirect?'连锁 '+b.links+' 次':'',b.healing?'+'+b.healing+' 治疗':'',b.cc?b.cc+' 控制':''].filter(Boolean);
   line=`<b>${stats.join('　')||other}</b>${stats.length?'<br>'+other:''}<br><small>${b.count} 次直接命中 · ${b.directTargets.size} 个目标 · 击碎 ${b.objects} 件</small>`;
  }else if(!aim){
   if(!s.match&&b.objects&&prompt)toast='';
   const effect=b.links?'连锁击碎 '+b.objects+' 件':b.objects?'击碎 '+b.objects+' 件':other;
   line=`<b>${effect}</b><i aria-hidden="true"> ›</i>`;
  }
 }else if(current?.hp&&s.known(current)&&dist(s.p,current)<14&&(detail||brief&&t-s.pickTime<36&&!aim&&!prompt)){
  const action=current.kind==='prop'?current.art==='cart'?'可推移':current.art==='relay'?'可连锁':'可击碎':current.helper?'可治疗':'已选中';
  line=`<b>${current.title}</b>`+(detail?`　${Math.ceil(current.hp)} / ${current.max}<br><small>${action}</small>`:' · '+action);
 }
 writeText($('toast'),toast);
 if(app.report!==line){app.report=line;$('report').innerHTML=line}
 if(o.perf)writeText($('perf'),Math.round(v.fps)+' 帧 · '+modes[v.tier]+' · '+v.chips+' 碎块');
 drawRadar($('mini'),s);
}
const min100=x=>clamp(x*100,0,100).toFixed(1);
