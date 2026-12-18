/* Offline design review, loaded by relative script tags to support file:// and HTTP. */
(() => {
'use strict';
const {heroes:H,roles}=O99_ROSTER,{beats,fail,phases,plan,icons}=O99_DESIGN,{reading,cases}=O99_RESEARCH,P=O99_PACE;
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const roleOf=id=>roles.find(r=>r.pair.includes(id));
const img=id=>`<img alt="" width="76" height="76" src="${window.O99_PHOTOS?.[id]||'../../tools/nightshift/web/portraits/'+id+'.webp'}">`;
const icon=id=>`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`;
const ext=(u,n)=>`<a target="_blank" rel="noopener noreferrer" href="${u}">${n}<sup>↗</sup></a>`;
const names=['被动','一技能','二技能','大招'],grades=['被','一','二','大'],difficulties=['','容易上手','需要练习','需要预判'];
const stats=['生命','法力','移速','攻击','普攻距离','攻击间隔','护甲','法抗'];
const chooser=Object.fromEntries(roles.map(r=>[r.id,r.pair[0]]));
let id='printer',bad=false,pair=false,selected=-1,view='play',slow=false,mono=false,low=false,stamp=0,main=null,peer=null,available=true;
low=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=4||Number.isFinite(navigator.hardwareConcurrency)&&navigator.hardwareConcurrency<=4;
let currentPage='',loaded=false,activeChapter=-1;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let audioOn=false,musicOn=false;
const foley=O99_AUDIO.player();
if(!window.AudioContext&&!window.webkitAudioContext)$('#music').hidden=$('#sound').hidden=true;
document.addEventListener('visibilitychange',()=>{if(document.hidden)foley.clear()});
const describe=()=>view==='close'?'拖动画面旋转人物。近景只看身体动作，切回全景看技能落点和命中。':'分镜放慢，距离和血条仅示意。'+(audioOn?(pair?'左右声道对应两位同事。':'动作音效已开启。'):'点喇叭听动作。')+(musicOn?' ♪ 九点的天台':'');
const playGlyph=`<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>`;
const pauseGlyph=`<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z" fill="currentColor"/></svg>`;
const companion=()=>roleOf(id).pair.find(x=>x!==id);
const pressed=(btn,on)=>btn.setAttribute('aria-pressed',String(on));
const panelLead=(eyebrow,title,desc)=>`<div class="panel-lead"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${desc}</p></div>`;
const statGrid=h=>`<div class="stats">${h.stats.map((v,i)=>`<div><dt>${stats[i]}</dt><dd>${Number(v.toFixed(2))}${i===5?' 秒':i===4?' 格':''}</dd></div>`).join('')}</div>`;
const note=(key,val)=>`<div class="textrow"><b>${key}</b><p>${val}</p></div>`;
function laneView(){
 $('#screens').classList.toggle('close',view==='close');
 const r=roleOf(id);
 $('#lanes').innerHTML=roles.map((v,i)=>`<button data-lane="${v.id}" aria-pressed="${r===v}">${icon(v.id)}<b>${v.name}</b><small>${v.job}</small></button>`).join('');
 $('#switcher').innerHTML=(pair?[id,companion()]:r.pair).map((v,i)=>`<button class="person" data-hero="${v}" aria-pressed="${id===v&&!pair}" style="--character:${H[v].color}">
  ${img(v)}<span><b>${H[v].name}</b><small>${H[v].role}</small></span>
 </button>`).join('')+`<button class="compare" data-pair aria-pressed="${pair}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h6v14H3zM15 5h6v14h-6zM12 2v20"/></svg><span>${pair?'退出对比':'同路对比'}</span></button>`;
 $('#sheet').style.setProperty('--tint',H[id].color);
 $('#sheet').classList.toggle('dual',pair);
 $('#screenB').hidden=!pair;
 $('#screenA .overlay').textContent=H[id].name;$('#screenB .overlay').textContent=H[companion()].name;
 $('#stage').setAttribute('aria-label',H[id].name+'连招分镜');$('#peerStage').setAttribute('aria-label',H[companion()].name+'连招分镜');
 all('[data-outcome]').forEach(b=>pressed(b,(b.dataset.outcome==='bad')===bad));
 all('[data-mode]').forEach(b=>pressed(b,b.dataset.mode===view));
 pressed($('#mono'),mono);pressed($('#slow'),slow);pressed($('#light'),low);$('#light').textContent=low?'省电中':'省电';
 $('#screens').classList.toggle('mono',mono);
 document.documentElement.style.setProperty('--hero',H[id].color);
}
function match(id,index=-1){
 const g=O99_GUIDE[id],s=g.slots[index],ref=cases[s?s[0]:g.primary];
 return `<div class="blueprint"><b>《王者荣耀》 · ${ext(s?ref[1]:g.url,ref[0])}</b><p>${s?s[1]:g.job}</p><p><strong>${H[id].short}</strong>　${s?s[2]:g.decision}</p></div>`;
}
function readout(){
 const h=H[id],r=roleOf(id),s=h.skills[selected];
 if(pair){
  $('#readout').innerHTML=`<div class="eyebrow">同一路，两个解法　 /　${r.name}</div>
   <h2>${r.question}</h2>
   <div class="versus">${[id,companion()].map(v=>`<div class="duo">
    <h3><i style="background:${H[v].color}"></i>${H[v].name}</h3>
    <b>${H[v].motto}</b><p>${bad?H[v].counter:H[v].answer}</p>
    <button class="textlink" data-hero="${v}">拆解${H[v].short}的技能 ↗</button>
   </div>`).join('')}</div><p class="fine">同步的是连招阶段。两人各自演示代表场面，实际前摇和冷却见技能详情。</p>`;return;
 }
 const strip=`<div class="tabs" role="group" aria-label="查看技能并跳到对应分镜">
  <button data-skill="-1" aria-pressed="${!s}"><em>▶</em>连招</button>
  ${h.skills.map((a,j)=>`<button data-skill="${j}" aria-label="${names[j]} · ${a.name}" title="${names[j]} · ${a.name}" aria-pressed="${j===selected}"><em>${O99_GLYPHS.glyph(id,j)}<i>${grades[j]}</i></em>${a.name}</button>`).join('')}</div>`;
 const header=`<div class="eyebrow">${r.place}　/　${h.role}</div><div class="identity"><h1>${h.name}</h1><span class="difficulty" title="操作难度"><i>${'◆'.repeat(h.difficulty)}${'◇'.repeat(3-h.difficulty)}</i> ${difficulties[h.difficulty]}</span></div>`;
 $('#readout').innerHTML=header+strip+(s?`<div class="move">
   <h2 class="move-title">${names[selected]} · ${s.name}</h2><p class="intro">${s.summary}</p>
   <div class="chips"><span>${s.gesture}</span>${selected?`<span>冷却 ${s.cd} 秒</span><span>法力 ${s.cost}</span><span>前摇 ${s.wind.toFixed(2)} 秒</span><span>收势 ${s.recovery.toFixed(2)} 秒</span>`:''}</div>
   ${note('对手能看到',s.tell)}${note('怎么破解',s.counter)}
   ${match(id,selected)}
   <details class="fold"><summary>判定、动作与音效</summary>
     ${note('范围',s.reach)}${note('判定',s.rule)}
     ${s.ranks.map(([cd,line],j)=>note((i?j+1:j?15:1)+' 级', (i?cd+' 秒 · ':'')+line)).join('')}<p class="fine">距离按场内格数计算。出手后可在短暂锁定结束时走位或衔接下一招。</p>
     ${note('动作',s.art)}${note('拟音',s.sound)}
   </details></div>`:
   `<div class="summary"><h2>${h.motto}</h2>
   <div class="sequence">${h.combo.split(' → ').map((v,i)=>`<span>${i?'<i>›</i>':''}${v}</span>`).join('')}</div>
   ${note('关键取舍',h.choice)}${note(bad?'反制成功':'对手怎么破',h.counter)}
   <div class="decision"><b>${bad?'对手做对了什么':'值得记住的一幕'}</b><p>${bad?h.result[1]:h.moment}</p></div>${match(id)}</div>`);
}
const probeValues={};
function trial(reset=false){
 const q=O99_TRIALS.trials[id];
 if(reset||!probeValues[id])probeValues[id]=q.inputs.map(o=>o.value);
 const inputs=probeValues[id];
 const controls=q.inputs.map((o,i)=>o.options?
 `<div class="test-field"><b>${o.label}</b><div class="plain-tabs">
 ${o.options.map((x,j)=>`<button data-test="${i}" data-pick="${j}" aria-pressed="${inputs[i]===j}">${x}</button>`).join('')}</div></div>`:
 `<div class="test-field"><label for="trial${i}">${o.label}</label><strong data-meter="${i}">${inputs[i]} ${o.unit}</strong><input type="range" id="trial${i}" data-slider="${i}" min="${o.min}" max="${o.max}" step="${o.step}" value="${inputs[i]}"></div>`).join('');
 $('#probe').innerHTML=`<section class="panel probe"><div class="above"><div><div class="eyebrow">${H[id].name}　 /　动手试一条规则</div>
  <h2>${q.title}</h2></div><button class="textlink" data-zero>恢复示例 ↶</button></div>
  <div class="playtest"><div><p>${q.given}</p>${controls}</div>
  <div id="score" aria-live="polite"></div></div>
  <p class="fine">每档输入都用训练场跑过一次。四级裸装，技能均为一级，默认对手是同级速印弩手。这里调整条件不会改变上方分镜。</p>
  </section>`;
 solve();
}
function solve(){
 const q=O99_TRIALS.trials[id],inputs=probeValues[id];
 const r=q.solve(...inputs);
 const out=$('#score');out.classList.toggle('broken',r.fail);
 out.innerHTML=`<div class="result-num"><b>${r.n}</b><span>${r.unit}</span><strong>${r.title}</strong></div><p>${r.note}</p>
  <div class="marks">${r.marks.map(([label,y])=>`<span class="${y?'yes':''}">${y?'✓':'–'} ${label}</span>`).join('')}</div>`;
 $('#probe [data-meter]').textContent=inputs[0]+' '+q.inputs[0].unit;
 for(const b of all('#probe [data-test]'))pressed(b,+b.dataset.pick===inputs[+b.dataset.test]);
}
document.addEventListener('input',ev=>{
 if(ev.target.matches('[data-slider]')){
  probeValues[id][+ev.target.dataset.slider]=Number(ev.target.value);solve();
 }
});
let levelTest=4,withItems=false;
let versus='',rangeTest=1;
function compareRivals(){
 const {openings,record,ids,counterplay:cp,runIn,n}=O99_RIVALS;
 if(!versus||versus===id)versus=companion();
 const group=record[levelTest+'-'+Number(withItems)];
 const row=group[id+'/'+versus],mirror=!row;
 const data=(row||group[versus+'/'+id])[rangeTest];
 const side=Number(mirror),foe=1-side,us=H[id],them=H[versus];
 const all=4,live=all-data[0]-data[1];
 const score=(unit,i)=>`<div class="rival-person">${img(unit)}<div><b>${H[unit].name}</b><strong>${data[i]} <small>次击倒</small></strong>
 <span>先手 ${data[4+i]} / 2　后手 ${data[i]-data[4+i]} / 2</span>
 <span>前三秒伤害　${data[2+i]}</span></div></div>`;
 const {duel,n:games,byHero}=O99_TEAM;
 const [victories,meetings]=duel[id][versus];
 const summary=k=>H[k].short+'入队时赢了 '+byHero[k].wins+' 场';
 const notes=[];
 if([id,versus].includes('custodian')){
  const target=id==='custodian'?versus:id,[cold,hot]=runIn[target];
  notes.push('队长另测 · 8 级裸装，隔 7 格先手对 '+H[target].name+'。站定起跑前三秒造成 '+cold[0]+' 点，提前蓄满进场造成 '+hot[0]+' 点。');
 }
 const {beam:b,anger:g,stamps:s,rescue:r}=cp;
 const checks=[
  ['对付投影放映','起手横移',b.direct.n+' → '+b.dodge.n+' 段','第 14 帧离开正面，讲师固定朝向。提前眩晕撞盾会吃到 '+b.stun.n+' 段。'],
  ['中断持续施法','先打盾再控',b.direct.n+' → '+b.broken.n+' 段','落雨和推印打掉投影盾，挂号急件接眩晕，放映中止。'],
  ['化解追踪控制','保留踏板',g.waste.range+' → '+g.clean.range+' 格','检修斗士受控后再跺地，解除眩晕并叠 '+g.clean.layers+' 层。提前用掉只比较这一个技能。'],
  ['避开集中爆发','靠近己方小兵',s.solo.n+' → '+s.split.n+' 枚','同样的飞章抽取顺序，主目标所受伤害从 '+s.solo.lost+' 降到 '+s.split.lost+'。'],
  ['团队保护','靠近广播搭子',r.far.shield+' → '+r.near.shield+' 护盾','隔 7 格没有救到，隔 4 格解除眩晕并获得护盾。']
 ];
 return `<section class="panel matchlab" id="rivals">
  <div class="eyebrow">十人对位　 /　45 组交手</div><h2>${us.name} 对 ${them.name}</h2>
  <div class="matchpick" role="group" aria-label="选择对手">${ids.filter(k=>k!==id).map(k=>`<button data-vs="${k}" aria-pressed="${k===versus}">${img(k)} ${H[k].short}</button>`).join('')}</div>
  <div class="experiments"><div><b>间隔</b><div class="plain-tabs">${openings.map((d,i)=>`<button data-gap="${i}" aria-pressed="${i===rangeTest}">${d} 格</button>`).join('')}</div></div>
  <div><b>双方</b><div class="plain-tabs">${[4,8,12,15].map(v=>`<button data-rlevel="${v}" aria-pressed="${v===levelTest}">${v} 级</button>`).join('')}</div><div class="plain-tabs">${['裸装','前三件'].map((label,i)=>`<button data-rgear="${i}" aria-pressed="${i===Number(withItems)}">${label}</button>`).join('')}</div></div></div>
  <div class="faceoff">${score(id,side)}${score(versus,foe)}</div>
  <p class="match-end">四局平均观察 ${(data[6]/30).toFixed(1)} 秒　·　${live} 局未分胜负</p>
  ${notes.map(text=>'<p>'+text+'</p>').join('')}
  <p class="fine">联机规则的 ${n.toLocaleString('zh-CN')} 次固定指令演练。每项互换左右与先手，先手提前 0.3 秒。直线接近，不躲技能，开场无蓄势、野怪与兵线。出现击倒或到 18 秒结束。伤害取四局实际扣血均值。结果只适用于这套输入，不能推算玩家胜率。等级和装备与上方同路对照联动。</p>
  <div class="teampair"><div class="eyebrow">5V5 人机　 /　换边对局</div>
  <h3>${us.short}所在队 ${victories} 胜　·　${them.short}所在队 ${meetings-victories} 胜</h3>
  <p>两人分属对手的 ${meetings} 场。双方阵容换边再打，胜负以摧毁核心为准。</p>
  <p class="fine">全部 ${games} 场里，${summary(id)}，${summary(versus)}。各场从一级开局，包含发育、推塔、野区和支援，不随上方单挑选项改变。</p></div>
  <details><summary>看五种反制操作 · 四级裸装</summary><div class="readouts">${checks.map(([context,move,value,text])=>`<div><small>${context}</small><b>${move}</b><strong>${value}</strong><p>${text}</p></div>`).join('')}</div></details></section>`;
}
function compareNums(){
 const role=roleOf(id),x=O99_BALANCE.compare(levelTest,withItems);
 const t=x.target,[title,rows,why]=x.metrics[role.id];
 $('#numbers').innerHTML=`<section class="panel"><div class="eyebrow">同路对照　 /　训练场实测</div><h2>${title}</h2>
 <div class="experiments"><div><b>双方等级</b><div class="plain-tabs">${[4,8,12,15].map(v=>`<button data-level="${v}" aria-pressed="${levelTest===v}">${v} 级</button>`).join('')}</div></div>
 <div><b>购买</b><div class="plain-tabs">${['裸装','各自前三件'].map((n,i)=>`<button data-buy="${i}" aria-pressed="${withItems===!!i}">${n}</button>`).join('')}</div></div></div>
 <div class="outcomes">${rows.map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('')}</div>
 <p>${why}</p>
 <p class="fine">和下方对位同步。按当前等级加点，技能等级为 ${x.rank.join(' / ')}。${role.id==='clash'?'':'伤害目标为速印弩手，生命 '+t.health+'，护甲 '+Number(t.armor.toFixed(1))+'，法抗 '+t.mr+'。'}${withItems?'按各自推荐三件基础装计算，不升级。此处允许提前买齐，以便隔离装备差异。':'无装备。'} 目标静止且不反击。每组独立开局，伤害按实际扣血累计。</p>
 </section>`+compareRivals();
}

function details(){
 trial();compareNums();
 const h=H[id],r=roleOf(id),other=companion();
 const guide=`<div class="above"><div><span class="eyebrow">${r.name}　 /　${r.job}</span>
  <h2>${r.question}</h2></div><button class="outline" data-pair>${pair?'回到单人':'同步看两人的连招'} ↗</button></div>
  <div class="two">${r.pair.map(v=>`<article class="answer">
   <button data-hero="${v}" class="avatar">${img(v)}</button>
   <div><button data-hero="${v}" class="who">${H[v].name} <i>·</i> ${H[v].pattern}</button><p>${H[v].answer}</p><small>代价　${H[v].bad}</small></div>
  </article>`).join('')}</div>
  <div class="verdict">${icon(r.id)}<p><b>${r.name}职责</b>　${r.task} ${r.economy}</p></div>`;
 $('#pair').innerHTML=`<section class="panel">${guide}</section>`;
 const skills=h.skills.map((s,i)=>`<details class="fold big">
   <summary aria-label="${names[i]} · ${s.name}"><b>${O99_GLYPHS.glyph(id,i)}</b><strong>${s.name}</strong><span>${s.summary}</span></summary>
   <div class="fullmove">
    <div>${note('操作',s.gesture)}${note('范围',s.reach)}${i?note('消耗',`${s.cost} 法力，冷却 ${s.cd} 秒，前摇 ${s.wind.toFixed(2)} 秒</span><span>收势 ${s.recovery.toFixed(2)} 秒。`):''}${note('判定',s.rule)}
     ${s.ranks.map(([cd,line],j)=>note((i?j+1:j?15:1)+' 级', (i?cd+' 秒 · ':'')+line)).join('')}</div>
    <div>${note('前兆',s.tell)}${note('反制',s.counter)}${note('动作',s.art)}${note('拟音',s.sound)}${match(id,i)}</div>
   </div><button class="textlink" data-jump="${i}">看这一拍 ↗</button>
  </details>`).join('');
 const ref=h.ref.map(key=>{let [name,u,what,why,kind]=cases[key];return `<li><div>${ext(u,name)} <small>${kind}</small></div><p>${what} ${why}</p></li>`}).join('');
 $('#detail').innerHTML=`<section class="panel" id="every">
   <div class="above"><div><div class="eyebrow">${h.name}　 /　技能卡</div><h2>“${h.headline}”</h2></div><button data-hero="${other}" class="textlink">切到${H[other].name} →</button></div>
   ${skills}
   <p class="fine">普攻前摇 ${h.basic.wind.toFixed(2)} 秒，收势 ${h.basic.recovery.toFixed(2)} 秒。展开技能查看每级冷却与减免前数值。分镜默认静音。喇叭控制动作音效，配乐可以独立开关。</p>
  </section>
  <section class="panel halves">
   <div><div class="eyebrow">成长曲线　 /　一级裸装</div><h2>${h.name}的取舍</h2>
    <dl class="stat-list">${statGrid(h)}</dl>
    ${note('先买什么',h.build.join(' → '))}${note('适合搭档',h.ally)}${note('谁能限制',h.enemy)}
    <a class="textlink" href="#draft/${id}">把${h.short}放进五人队 →</a></div>
   <div><div class="eyebrow">从对线到决胜</div><h2>这局该做什么</h2>
    <ol class="timeline-list">${beats[id].map((b,i)=>`<li><b>${phases[i][0]}</b><p>${b}</p></li>`).join('')}</ol>
    <a class="textlink" href="#pace/${id}">查看全局时间表 →</a></div>
  </section>
  <section class="panel halves">
   <div><div class="eyebrow">造型提案　 /　Blender 重做职业道具，保留同事原貌</div>
   <h2>${h.shape}</h2><p>${h.body}</p>
   ${note('危险信号',h.read)}${note('低配保留',h.low)}${note('高光记录',h.credit)}
   </div><div><div class="eyebrow">分路与协作</div><h2>${h.role} · ${h.name}</h2><p>${h.choice}</p>
   <ul class="refs">${ref}</ul><a class="textlink" href="#research/${id}">全部调研和边界 →</a>
   </div>
  </section>`;
}
function chapterFor(hero,t){
 const beats=O99.cuts[hero][1];return t<beats[0]?0:t<beats[1]?1:t<4.85?2:3;
}
function frame(t,paused){
 const list=pair?[id,companion()]:[id];
 if(!available||currentPage!=='heroes'||$('#dojo').open)return;
 if(loaded)foley.tick(list,bad,t,paused,slow);
 const chapter=list.map(v=>chapterFor(v,t)),key=list.join()+chapter.join()+bad+view;
 if(key!==activeChapter){
  activeChapter=key;
  $('#chapterNo').textContent=chapter[0]===3?'结果':'0'+(chapter[0]+1)+' / 03';
  $('#now').innerHTML=list.map((v,i)=>{
   const j=chapter[i],s=H[v];
   return `<span>${pair?'<b>'+s.short+'</b>　':''}${j===3?s.result[+bad]:(bad?fail[v]:s.demo)[j]}</span>`;
  }).join('');
 }
 $('#timeline').value=Math.round(t*100);
 $('#timeline').style.setProperty('--done',(t/O99.length*100)+'%');
 if($('#play').dataset.paused!==String(paused)){
  $('#play').dataset.paused=String(paused);$('#play').setAttribute('aria-label',paused?'继续播放':'暂停');$('#play').title=paused?'继续播放':'暂停';
  $('#play').innerHTML=paused?playGlyph:pauseGlyph;
 }
 if(pair&&peer?.loaded&&peer.id===companion()&&peer.bad===bad){peer.time=t;peer.render()}
}
function fallback(){
 $('#enterTraining').hidden=true;
 $('#waiting').hidden=true;
 $('#transport').hidden=true;$('.mini').hidden=true;
 for(const [j,v] of [id,companion()].entries()){
  const screen=j?$('#screenB'):$('#screenA');
  const pic=screen.querySelector('img');
  screen.querySelector('canvas').hidden=true;
  pic.hidden=false;pic.src=window.O99_STILLS[v][+bad];pic.alt=H[v].name+' · '+H[v].result[+bad];
 }
 $('#chapterNo').textContent='定格';$('#now').innerHTML=(pair?[id,companion()]:[id]).map(v=>`<span>${pair?H[v].short+'　':''}${H[v].result[+bad]}</span>`).join('');
 $('#notice').textContent='当前显示分镜定格图。可切换同路对比和两种结果，展开技能查看完整规则。';
 loaded=true;
}
async function load(play=!reduce,seek=0){
 loaded=false;foley.clear();const seq=++stamp;
 if(!available)return fallback();
 $('#waiting').hidden=false;
 try{
  if(typeof DecompressionStream==='undefined'||!window.O99||!window.O99_MESH)throw Error('Offline viewer unsupported');
  if(!main)main=new O99.Theatre($('#stage'),{onFrame:frame,onAway:()=>{if(!$('#dojo').open)foley.clear()}});
  if(pair&&!peer)peer=new O99.Theatre($('#peerStage'));
  if(peer&&!pair)peer.seek(0);
  for(const s of [main,...(pair?[peer]:[])]){s.mode=view;s.slow=slow;s.reduced=low}
  await Promise.all([main.choose(id,bad,play,seek),pair?peer.choose(companion(),bad,false,seek):null]);
  if(seq!==stamp)return;
  main.render();
  $('#notice').textContent=describe();
  $('#waiting').hidden=true;loaded=true;
 }catch(error){
  if(seq!==stamp)return;
  console.warn('Using static frames',error);stopPreview();
 }
}
function draw({keep=false,seek,play}={}){
 laneView();readout();details();
 if(currentPage==='heroes')return load(play??!reduce,seek??(keep&&main?main.time:reduce&&window.O99?O99.cuts[id][bad?3:2]:0));
}
function modeChange(){
 laneView();
 if(!main||!available)return;
 for(const s of [main,...(pair?[peer]:[])])if(s){
  s.mode=view;s.slow=slow;s.reduced=low;s.resize();s.render();
 }
 $('#notice').textContent=describe();
}
function chooseSkill(which){
 if(pair){pair=false;selected=which;draw({seek:window.O99?.cuts[id][0][which]??0,play:true});remember();return}
 selected=which;readout();
 if(available&&!loaded){load(true,which<0?0:O99.cuts[id][0][which]);return}
 if(available&&main){
  const click=which<0?0:O99.cuts[id][0][which];
  main.seek(click,true);
 }
 $('#readout [aria-pressed="true"]')?.focus({preventScroll:true});
}
let phase=1;
function draft(){
 const pairs=plan(chooser);
 const groups=roles.map(r=>`<div class="pick"><div>${icon(r.id)}<b>${r.name}</b></div>
   ${r.pair.map(v=>`<button data-slot="${r.id}" data-value="${v}" aria-pressed="${chooser[r.id]===v}">${img(v)}<span><strong>${H[v].name}</strong><small>${H[v].role}</small></span></button>`).join('')}</div>`).join('');
 const combos=pairs.map(({pair:[a,b],lines:[headline,what,risk]})=>`<article class="duet">
   <small>${H[a].name} × ${H[b].name}</small><h3>${headline}</h3><p>${what}</p><p class="cost"><b>留意</b>　${risk}</p>
  </article>`).join('');
 $('#draft').innerHTML=panelLead('02　/　五人配队','换一人，打法怎么变？','每路选一位，共 32 种阵容。先看射手和辅助能不能配合，再看中野怎么进场、前排往哪推。')+
 `<div class="draft-layout"><div class="picker panel">${groups}
  <div class="splitline"><button class="textlink" data-flip>五路全部换人 ⇄</button><button class="textlink" data-reset>恢复首组</button></div></div><div class="panel duo-list"><div class="eyebrow">三组需要说好的配合</div>${combos}</div></div>
  <div class="panel">
   <div class="above"><div><small class="eyebrow">同一时刻　 /　五个人</small><h2>${phases[phase][1]}</h2></div>
   <div class="plain-tabs">${phases.map(([name],i)=>`<button data-phase="${i}" aria-pressed="${phase===i}">${name}</button>`).join('')}</div></div>
   ${roles.map(r=>{const v=chooser[r.id];return `<div class="assignment"><a href="#heroes/${v}">${img(v)}${H[v].name}</a><small>${r.name}</small><p>${beats[v][phase]}</p></div>`}).join('')}
   <p class="fine">配合说明以技能条件推演，不预报胜率。点名字回到这个人的分镜。</p>
  </div>`;
}
const pad=n=>String(n).padStart(2,'0');
const clock=sec=>pad(Math.floor(Math.round(sec)/60))+':'+pad(Math.round(sec)%60);
let missed=false,road=0;
let pit='crab',departure=202,hasShoes=false,side=0;
const later=()=>`<section class="panel"><div class="eyebrow">等级与对局　 /　不计击败和推塔</div><h2>大招的三次升级，赶得上哪次争夺？</h2>
<div class="level-matrix"><b>位置</b>${['4 级','8 级','12 级','满级'].map(s=>`<b>${s}</b>`).join('')}
${[['solo','中路'],['farm','下路双人 · 射手'],['wild','打野 · 检修'],['roam','下路双人 · 辅助'],['top','对抗路']].map(([k,n])=>`<b>${n}</b>${P.endgame[k].gates.map(v=>`<span>${v===null?'—':clock(v)}</span>`).join('')}`).join('')}</div>
<p>打到十分钟，吃满经验的对抗路刚好有机会升级第三次大招。一直和射手分线的辅助则更依赖技能本身的解控、控塔和站位。</p>
<p class="fine">单独验算成长开销。线上一直吃满，4 分钟后下路继续两人同行，各取约 70.7%。打野首轮用检修路线，后续假设每 105 秒完成相同一轮。无资源奖励、无抓人、无回城或死亡损失，仅用于检查升级门槛。表中时刻四舍五入，独立于上方的局部试算。</p></section>`;
function drawMap(){
 const atlas=P.chart;
 const ro=roleOf(id),base=H[id].stats[2],speed=base+Number(hasShoes);
 const camp=side===0?'camp-0-c':'camp-0-f';
 const key=({jungle:camp,roam:'farm'})[ro.id]||ro.id;
 const r=atlas.paths[key][pit],d=r.d;
 const travel=Math.ceil(30*d/speed)/30,arrival=departure+travel,reserve=240-arrival;
 const start=ro.id==='jungle'?(side===0?'蓝方档案侧野区':'蓝方茶水侧野区'):ro.id==='roam'?'发育路交汇点':ro.name+'交汇点';
 const pos=p=>p.map(t=>t+150).join(',');
 const poly=(arr,stroke,width,extra='')=>`<polyline fill="none" points="${arr.map(pos).join(' ')}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
 const dot=([x,z],clr,radius,w,stroke)=>`<circle cx="${x+150}" cy="${z+150}" r="${radius}" fill="${clr}" stroke="${stroke}" stroke-width="${w}"/>`;
 const label=([x,z],word,text,offset=-10)=>`<text x="${x+150}" y="${z+150+offset}" fill="${text}" style="font:bold 10px system-ui;paint-order:stroke;stroke:#12223b;stroke-width:3px" text-anchor="middle">${word}</text>`;
 const pin=r.line[0],mark=reserve>=0?'#8cf1c8':'#ffc275';
 const arrivalLabel=reserve>=0?'提前 '+reserve.toFixed(1)+' 秒':'迟到 '+Math.abs(reserve).toFixed(1)+' 秒';
 const tabs=(tag,opts,key)=>`<div class="plain-tabs">${opts.map(([v,n])=>`<button data-map="${tag}" data-opt="${v}" aria-pressed="${key===v}">${n}</button>`).join('')}</div>`;
 $('#atlas').innerHTML=`<div class="eyebrow">第一场资源团　 /　现版地图寻路</div><h2>清完这波，四分钟来得及吗？</h2>
 <div class="map-grid"><div class="map-img">
 <svg viewBox="0 0 300 300" aria-label="${start}前往${pit==='crab'?'加单巨蟹':'档案巨像'}的行走路线" role="img">
 <rect width="300" height="300" rx="10" fill="#13253d"/>
 ${poly([[-111,-111],[111,111]],'#264e62',14)}
 ${atlas.lanes.map(l=>poly(l,'#354461',12)+poly(l,'#526883',1,'stroke-dasharray="4 4"')).join('')}
 ${atlas.walls.map(([x,z,w,h])=>`<rect x="${150+x-w/2}" y="${150+z-h/2}" width="${w}" height="${h}" fill="#455e7e" rx="1.5"/>`).join('')}
 ${atlas.towers.map(([x,z,team,type])=>dot([x,z],team?'#fa8b72':'#7ab4ff',type==='tower'?2.7:4,1,'#25344f')).join('')}
 ${atlas.camps.map(t=>dot(t,'#93a9ad',2,.9,'#203046')).join('')}
 ${poly(r.line,'#14253b',6.8)+poly(r.line,mark,3)+poly(r.line,'#15334d',.55,'stroke-dasharray="2 4"')}
 ${Object.entries(atlas.objective).map(([k,pt])=>dot(pt,k===pit?mark:'#5b7287',6.6,1.8,'#16293f')+label(pt,k==='archive'?'档案巨像':'加单巨蟹',k===pit?mark:'#95aaba',k==='archive'?17:-11)).join('')}
 ${dot(pin,'#13253d',5.8,2.3,'white')+label(pin,'起点','white',pin[1]<0?-11:17)}
 </svg></div>
 <div><label class="traveller">选择同事 <select id="traveller">${roles.map(g=>`<optgroup label="${g.name}">${g.pair.map(h=>`<option value="${h}" ${id===h?'selected':''}>${H[h].name}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="map-switch"><b>目标</b>${tabs('pit',[['crab','加单巨蟹'],['archive','档案巨像']],pit)}</div>
 ${ro.id==='jungle'?`<div class="map-switch"><b>营地</b>${tabs('side',[[0,'档案侧'],[1,'茶水侧']],side)}</div>`:''}
 <div class="map-switch"><b>装备</b>${tabs('shoes',[[0,'无鞋'],[1,'轻便鞋']],+hasShoes)}</div>
 <div class="map-switch"><b>离开</b>${tabs('when',[[202,'03:22'],[220,'03:40'],[235,'03:55']],departure)}</div>
 <div id="arrival" class="${reserve<0?'tardy':''}"><strong>${arrivalLabel}</strong><span>步行 ${travel.toFixed(1)} 秒</span><p>从${start}出发，路程约 ${d} 格，移速 ${+speed.toFixed(2)} 格每秒。</p></div>
 <p>${reserve<0?'赶不上首秒。提前出发，或和队友换另一侧资源。':reserve<4?'能在出现前到，但很难先占视野。':'能提前布置。'+O99_DESIGN.beats[id][1]}</p></div></div>
 <p class="fine">按原地图静态墙和完整防御塔寻路，到资源点中心为止。第六、第七波预计 03:22、03:55 收完。打野起点选蓝方某一营地，只问从那里要走多久。野怪活动、技能位移、沿路威胁和视野均不参与这个步行比较。选人只调整本图及个人提示。</p>`;
}
document.addEventListener('change',ev=>{
 if(ev.target.id==='traveller'){id=ev.target.value;selected=-1;pair=false;bad=false;view='play';drawMap();$('#traveller').focus({preventScroll:true});$('#pace .target').innerHTML='<b>'+H[id].name+'</b>　'+beats[id].join(' ');$('#pace a[href^="#research"]').href='#research/'+id;}
});

function pace(){
 const K=P.kpl,ts=road===1?P.slower:road===2?P.withoutRoad:P.trials.map(v=>v.seconds);
 const at=v=>P.lanes[v][missed?'minusOne':'first4'];
 const windows=[['10 分钟前',K.windows[0]+K.windows[1]],['10 到 15 分',K.windows[2]],['15 到 20 分',K.windows[3]],['20 到 25 分',K.windows[4]],['25 分钟起',K.windows[5]+K.windows[6]]];
 const track=(label,time,comment)=>`<div class="track"><b>${label}</b><div class="rule"><i style="width:${time/2.4}%"></i></div><strong>${clock(time)}</strong><small>${comment}</small></div>`;
 const chart=`<div class="schedule">
 ${track('外勤影客',ts[0],'六营后抓边')}
 ${track('检修斗士',ts[4],'靠墙一侧进场')}
 ${track('中路',at('solo'),'抢线再游走')}
 ${track('对抗路',at('top'),'换血逼先手')}
 ${track('发育路',at('farm'),'射手吃全额')}
 ${track('游走',at('roam'),'陪线拿四分之三')}
 <div class="track caption"><b></b><div class="rule"><span>开局</span><span>01:00</span><span>02:00</span><span>03:00</span><span>04:00</span></div><b></b><small>双点开始争夺</small></div>
 </div>`;
 $('#pace').innerHTML=panelLead('03　/　标准 5V5','先抢四级，再争两处资源','采用《王者荣耀》标准场的阶段目标。十位同事在 4、8、12 级学习大招，15 级满级。下方把现版实测、设计推算和比赛样本分别标出。')+
 `<section class="panel dark">
  <div class="above"><h2>把一局分成四段</h2><span>摧毁对方核心取胜　·　无强制倒计时</span></div>
  <div class="periods">
   <article><b>00:00</b><h3>抢四、抓边</h3><p>10 秒出兵，30 秒交线和开野。三线为经验争位置，打野从第六营带着大招出来。</p></article>
   <article><b>04:00</b><h3>拿巨蟹还是巨像</h3><p>巨蟹帮下一场团战，巨像送一波推线机会。两侧同时开放，人数吃亏可以换另一边。</p></article>
   <article><b>10:00</b><h3>把优势变成塔</h3><p>资源升级，兵线提速。巨蟹提高打人能力，巨像让队伍有连续两波攻坚的机会。</p></article>
   <article><b>20:00</b><h3>决胜加班单</h3><p>两坑合为一个争夺点。获胜队伍选一路强化推进，阵亡仍会掉增益，防守方能反打。</p></article>
  </div>
  <div class="target"><b>${H[id].name}</b>　${beats[id].join(' ')}</div>
 </section>
 <section class="panel"><div class="eyebrow">Office99 提案　 /　条件推算</div>
  <h2>漏一波兵，谁还赶得上？</h2>
  <p>每次只改开局的损失。进度条终点是 4 分钟，色条终点是学会大招的预计时间。</p>
  <div class="experiments"><div><b>线上</b><div class="plain-tabs">
    <button data-miss="0" aria-pressed="${!missed}">吃满兵线</button><button data-miss="1" aria-pressed="${missed}">漏掉第二波</button>
   </div></div><div><b>打野</b><div class="plain-tabs">
    ${['顺利转场','每次慢 2 秒','去掉转场加速'].map((n,i)=>`<button data-road="${i}" aria-pressed="${road===i}">${n}</button>`).join('')}
  </div></div></div>
  ${chart}
  <p class="fine">均按裸装、无击杀、无干扰计算。三路每 33 秒一波，交线后 7 秒收完。打野走现有地图的六个营地，普攻与技能按 30 帧计算，未模拟敌人走位、入侵或网络。参团仍要留出走到坑口的时间。</p>
  <details class="fold"><summary>展开看经验、转场与实际地图距离</summary>
   ${note('经验','升四共要 810 点。前三波各 270 点，对抗路有 8% 额外经验。前四分钟，游走不分走射手经验，自己拿 75%。六营各 135 点，不能少刷一营就白拿大招。')}
   ${note('开局','出门前 26 秒跑速提高 60%，攻击、受击或进入敌方半场立即消失。按路网估算，最慢无鞋约 25.1 秒到线。中路半程约 170，边路约 232，调兵线速度使三线同时接触。')}
   ${note('野区','首轮己方六营之间路程约 343。打完一营后，朝下一处己方未清营地的路线获得 35% 跑速，最多 9 秒。遇敌交战、离开野区或清完第六营立即结束，不能带去追人。')}
   ${note('升级','小技能各 6 级，大招 3 级。自动升级顺序为 '+P.ranks.map(x=>['','一','二','大'][x]).join(' → ')+'。被动自带。')}
  </details>
 </section>
 <section class="panel" id="atlas"></section>
 ${later()}
 <section class="panel halves">
  <div><div class="eyebrow">天台花园　 /　对局练习</div><h2>从分路练到第一场团战</h2>
   <p>在练习花园里熟悉英雄的射程和动作，再进入人机对局。观察升级、清线和队友到场的先后，决定何时离开兵线。</p>
   <a class="textlink" href="#practice/printer">进入训练场 →</a>
  </div>
  <div><div class="eyebrow">赛事参照　 /　2026 年 KPL 春夏季</div>
   <h2>中位时长 ${clock(K.p50)}</h2>
   <p>共 ${K.n.toLocaleString('zh-CN')} 局，中间一半在 ${clock(K.p25)} 到 ${clock(K.p75)} 之间。${K.after20} 局打到 20 分钟，约 ${(100*K.after20/K.n).toFixed(1)}%。</p>
   <div class="barlist alt">${windows.map(([name,x])=>`<div><span>${name}</span><div><i style="width:${x*100/K.n}%"></i></div><b>${x} 局</b></div>`).join('')}</div>
   <p class="fine">分段含下限、不含上限。按公开赛事逐局时长独立计算。正式对战要另测人类玩家的时长分布。</p>
   ${ext(reading[2][1].at(-1)[1],'逐局来源')}　<a class="textlink" href="kpl.json">统计摘要 ↗</a>
  </div>
 </section>
 <div class="panel"><h2>怎样算节奏合适</h2><p>无干扰开局，打野在 01:20 到 01:40 升四，单线在第三波左右、辅助在第四波左右有大招。第一波双点开打前，双方应有完整阵容选择。首轮真人标准场先看时长中位数是否接近 15 分钟，再看 20 分钟以后是否仍然有明显拖局。</p>
 <a href="#research/${id}" class="textlink">查看版本依据和测量口径 →</a></div>`;
 drawMap();
}
function research(){
 $('#research').innerHTML=panelLead('04　/　研究与取舍','先定玩法，再定动作','参考《王者荣耀》的五路分工和技能联动，保留办公室的职业与道具。下方按每位同事列出具体借鉴和变化，链接可核对原始资料。')+
 `<section class="panel"><div class="eyebrow">10 位同事　 /　10 位参考英雄 · 40 项机制</div><h2>逐人对照 · 按技能拆开看</h2><p class="fine">每人选一位主要参照，按 Office99 各按钮核对操作、取舍与反制。资料涵盖不同版本，用于对比玩法。数值和时间均按本站设计。</p>
 ${Object.entries(H).map(([v,h])=>`<details class="fold big" ${id===v?'open':''}><summary>${img(v)}<strong>${h.name}</strong><span>${h.ref.map(k=>cases[k][0]).join('　/　')}</span></summary>
 <p>${h.origin}</p>${match(v)}<div class="bykey">${h.skills.map((skill,index)=>`<article><h3>${names[index]} · ${skill.name}</h3>${match(v,index)}</article>`).join('')}</div>${note('验证局面',O99_GUIDE[v].test)}<ul class="refs">${h.ref.map(k=>{const [n,url,src,choice,kind]=cases[k];return `<li><div>${ext(url,n)}　<small>${kind}</small></div><p>${src} ${choice}</p></li>`}).join('')}</ul>
 <a href="#heroes/${v}" class="textlink">看${h.name}的分镜 →</a></details>`).join('')}</section>
 ${reading.map(([title,sources])=>`<section class="panel"><h2>${title}</h2><ul class="refs wide">${sources.map(([n,u,p])=>`<li><div>${ext(u,n)}</div><p>${p}</p></li>`).join('')}</ul></section>`).join('')}
 <p class="fine">官方历史公告用于理解设计动机。第三方技能页仅用作机制交叉检查，不引用其强度排行。网络资料是文本参照，页面上的角色模型来自 Office99。</p>`;
}
function navigate(){
 const [page,v,style]=location.hash.slice(1).split('/');
 const mode=['heroes','draft','pace','research','listening'].includes(page)?page:'heroes';
 const incoming=Object.hasOwn(H,v);
 if(incoming&&mode==='heroes'){
   id=v;pair=style==='pair';selected=-1;bad=false;view='play';
 }else if(incoming&&mode==='draft')chooser[roleOf(v).id]=v;
 if(incoming&&(mode==='pace'||mode==='research')){id=v;selected=-1;pair=false;bad=false;view='play'}
 if(currentPage==='listening')O99_LISTEN.halt();
 currentPage=mode;
 for(const tab of all('nav a')){
   const active=tab.dataset.page===mode;
   $('#'+tab.dataset.page).hidden=!active;
   if(active)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');
 }
 if(mode!=='heroes'){
   stamp++;loaded=false;foley.clear();
   for(const s of [main,peer])if(s){s.gen++;s.paused=true;s.plan()}
 }
 if(mode==='heroes'){
   const direct=page==='practice'&&incoming;
   const pending=draw(direct?{play:false,seek:0}:{});
   const seq=stamp;
   if(direct)pending.then(()=>{
    if(seq!==stamp||currentPage!=='heroes'||!available||!loaded)return;
    remember();$('#enterTraining').click();
   });
 }
 if(mode==='draft')draft();
 if(mode==='pace')pace();
 if(mode==='research')research();
 if(mode==='listening')O99_LISTEN.open();
 window.scrollTo(0,0);
 requestAnimationFrame(()=>{if(window.scrollY<160)window.scrollTo(0,0)});
}
function remember(){
 const hash='#heroes/'+id+(pair?'/pair':'');
 if(location.hash!==hash){
   try{history.replaceState(null,'',hash)}catch{}
 }
}
function toHero(next,preserve=false){
 id=next;selected=-1;pair=false;if(!preserve){view='play';bad=false}
 draw();remember();
 if($('#sheet').getBoundingClientRect().top<-18)window.scrollTo(0,Math.max(0,$('#lanes').offsetTop-4));
}
let dragX=0,spin=0;
function stopPreview(){
 stamp++;available=false;foley.clear();
 for(const scene of [main,peer])if(scene){
   scene.gen++;scene.paused=true;scene.plan();
   scene.visibility.disconnect();scene.onResize.disconnect();
 }
 main=null;peer=null;
 fallback();
}
for(const target of [$('#stage'),$('#peerStage')]){
 target.addEventListener('webglcontextlost',ev=>{
  ev.preventDefault();if(available)stopPreview();
 });
 target.addEventListener('pointerdown',ev=>{
  if(view!=='close'||!main)return;
  target.setPointerCapture(ev.pointerId);
  dragX=ev.clientX;spin=main.spin??-.43;
 });
 target.addEventListener('pointermove',ev=>{
  if(!target.hasPointerCapture(ev.pointerId)||!main)return;
  if(pair&&peer)peer.spin=spin+(ev.clientX-dragX)*.017;
  main.spin=spin+(ev.clientX-dragX)*.017;main.render();
 });
}
$('#timeline').addEventListener('input',ev=>{if(main)main.seek(Number(ev.target.value)/100);});
document.addEventListener('click',ev=>{
 if($('#dojo').open)return;
 const btn=ev.target.closest('button');if(!btn)return;
 const a=btn.dataset,key=btn.id;
 const testKey=['vs','gap','rlevel','rgear'].find(k=>k in a);
 if(testKey){
  if(testKey==='vs')versus=a.vs;
  if(testKey==='gap')rangeTest=+a.gap;
  if(testKey==='rlevel')levelTest=+a.rlevel;
  if(testKey==='rgear')withItems=!!(+a.rgear);
  const top=btn.getBoundingClientRect().top;
  compareNums();
  const anchor=$('#rivals [data-'+testKey+'="'+a[testKey]+'"]');
  anchor.focus({preventScroll:true});window.scrollBy(0,anchor.getBoundingClientRect().top-top);return;
 }
 if('lane'in a){
  const r=roles.find(v=>v.id===a.lane);if(r===roleOf(id))return;
  id=r.pair[0];bad=false;selected=-1;draw();remember();
 }else if('hero'in a){toHero(a.hero,true)}
 else if('test'in a){probeValues[id][+a.test]=+a.pick;solve()}
 else if('level'in a){levelTest=+a.level;compareNums();$('#numbers [data-level="'+levelTest+'"]').focus({preventScroll:true})}
 else if('buy'in a){withItems=!!(+a.buy);compareNums();$('#numbers [data-buy="'+a.buy+'"]').focus({preventScroll:true})}
 else if('zero'in a){trial(true)}
 else if('pair'in a){
  pair=!pair;selected=-1;draw({keep:true,play:main?(!main.paused):!reduce});remember();
  if($('#sheet').getBoundingClientRect().top<-25)window.scrollTo(0,$('#sheet').offsetTop);
 }else if('outcome'in a){
  const was=bad;bad=a.outcome==='bad';
  const showSameMoment=main?.paused&&was!==bad&&loaded;
  if(available)draw({seek:showSameMoment?main.time:0,play:!showSameMoment});else draw();
 }else if('mode'in a){
  view=a.mode;$('#screens').classList.toggle('close',view==='close');
  if(main){main.spin=-.43;if(peer)peer.spin=-.43}modeChange();
 }else if('skill'in a)chooseSkill(+a.skill);
 else if('jump'in a){chooseSkill(+a.jump);window.scrollTo(0,$('#sheet').offsetTop)}
 else if(key==='play'&&loaded)main?.seek(main.time>=O99.length?0:main.time,main.paused);
 else if(key==='replay'&&loaded)main?.seek(0,true);
 else if(key==='sound'){
  try{
   foley.enable(!audioOn);audioOn=!audioOn;pressed(btn,audioOn);$('#notice').textContent=describe();
   if(audioOn&&main?.paused&&loaded)main.seek(main.time>=O99.length?0:main.time,true);
  }catch{btn.hidden=true;$('#notice').textContent='此设备暂时无法播放拟音。'}
 }
 else if(key==='music'){
   try{
    foley.tune(!musicOn);musicOn=!musicOn;pressed(btn,musicOn);$('#notice').textContent=describe();
    if(musicOn&&main?.paused&&loaded)main.seek(main.time>=O99.length?0:main.time,true);
   }catch{btn.hidden=true;$('#notice').textContent='此设备暂时无法播放配乐。'}
 }
 else if(key==='slow'){slow=!slow;modeChange()}
 else if(key==='light'){low=!low;draw({seek:main?.time??0,play:!main?.paused})}
 else if(key==='mono'){mono=!mono;modeChange()}
 else if('slot'in a){chooser[a.slot]=a.value;draft();$('#draft [data-value="'+a.value+'"]').focus({preventScroll:true})}
 else if('phase'in a){phase=+a.phase;draft()}
 else if('flip'in a||'reset'in a){for(const r of roles)chooser[r.id]='flip'in a?r.pair.find(v=>v!==chooser[r.id]):r.pair[0];draft()}
 else if('miss'in a){missed=Boolean(+a.miss);pace()}
 else if('road'in a){road=+a.road;pace()}
 else if('map'in a){
  if(a.map==='pit')pit=a.opt;
  if(a.map==='when')departure=+a.opt;
  if(a.map==='side')side=+a.opt;
  if(a.map==='shoes')hasShoes=!!(+a.opt);
  drawMap();$('#atlas [data-map="'+a.map+'"][aria-pressed=true]').focus({preventScroll:true});
 }
});
document.addEventListener('keydown',ev=>{
 if($('#dojo').open||!loaded||!available||currentPage!=='heroes'||ev.target.closest('input,button,summary,a')||ev.altKey||ev.ctrlKey||ev.metaKey)return;
 if(ev.code==='Space'){ev.preventDefault();main.seek(main.time>=O99.length?0:main.time,main.paused)}
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();main.seek(Math.min(O99.length,main.time+(ev.key==='ArrowLeft'?-.1:.1)))}
});
const practice=window.O99_TRAINING?.connect(foley,()=>{
 audioOn=foley.inspect().on;musicOn=foley.inspect().music;pressed($('#sound'),audioOn);pressed($('#music'),musicOn);
 if(available&&loaded){main?.render();$('#notice').textContent=describe()}
});
$('#enterTraining').addEventListener('click',()=>{
 if(!practice||!available||!window.O99)return;
 if(main){main.paused=true;main.plan();main.render()}
 foley.clear();practice.open(id,low);
});
window.addEventListener('hashchange',()=>{if($('#dojo').open)practice.close();navigate()});
window.O99_ROOM={training:()=>practice?.inspect(),inspect:()=>({page:currentPage,id,selected,loaded,available,pair,bad,view,mono,low,slow,audio:foley.inspect(),main:main?.inspect(),peer:pair?peer?.inspect():null})};
navigate();
})();
