/* Isolated playback for A/B listening. The strip atlas is shared with action and training. */
(()=>{
const clips=[
 ['printer','先听纸张离开底板，再听章面压实。副本作废时只留撕纸声。','揭开副本 压下留底 抽回退件 双棘轮 终审重落 副本回响 纸张撕断'],
 ['lecturer','支架落地是短响，三次曝光音高逐次上移，第二次曝光后才有定格。','三脚架 快门 滑片 启灯 第一排 第二排 第三排 定格'],
 ['stapler','出纸的机械节拍和落在对手身上的纸响分开处理。','铺开纸台 进纸 回纸命中 滚轮 撤台'],
 ['archer','夹耳先合拢，侧跳时绷紧。三条边各有一个弹音。','夹耳闭合 蓄张 侧跳 第一弹 第二弹 第三弹 弹带松脱'],
 ['courier','去程和返程的风向不同，击中后再听拆包声。','撕下回执 出发 折返 装盒 加急'],
 ['mechanic','留意扳手转动、气门轻响和放气时的低频。','拧动 卡扣 气门 蓄压 排气'],
 ['barista','倒茶后等队友出手，热茶的第二口和接龙分开。','杯碟 咖啡豆 第一杯 第二杯 第三杯 饮茶 接力中断'],
 ['broadcaster','成功解控才出现断扣声，扩音要等搭档命中。','开麦 调台 上锁 解扣 同步频道 命中回声'],
 ['guardian','大柜先锁、再推、最后合拢。收件存档用轻一些的纸响。','双门锁合 存档 抵肩 滚轮 合柜'],
 ['custodian','两翼从中间分开。路牌立起和确实拦住对手有两种声响。','拖洗 警示板 截停 分流 水花'],
 ['shared','这些声音只用于走动、动作补强和短片转场。','脚步 挥动 碰击 翻页转场']
];
const {index}=O99_SOUND,keys=Object.keys(index),heroes=O99_ROSTER.heroes;
const score=O99_SOUND.score;
const $=s=>document.querySelector(s),root=$('#listening');
let context,active,source,mix,seq=0,built=false,songOn=false;
const time=sec=>Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0');
function halt(){
 if(!built)return;
 seq++;
 if(source){source.stop();source=null}
 if(active){active.setAttribute('aria-pressed','false');active=null}
 if(mix&&!mix.paused)mix.pause();
 $('#listenTag').textContent='选择下方任一声音';
}
async function listen(el){
 const same=active===el;
 halt();
 if(same)return;
 const token=seq;active=el;active.setAttribute('aria-pressed','true');
 const k=el.dataset.listen,label=el.querySelector('span').textContent;
 $('#listenTag').textContent=label;
 try{
  context??=O99_AUDIO.context();
  if(context.state!=='running')await context.resume();
  const audio=await O99_AUDIO.decode('fx');
  if(seq!==token||document.hidden)return;
  const [start,length]=index[k];
  const s=source=context.createBufferSource();
  s.buffer=audio;const v=context.createGain();v.gain.value=.85;
  s.connect(v).connect(context.destination);
  s.onended=()=>{if(s===source)halt()};
  s.start(0,start,length);
 }catch{
  halt();$('#listenTag').textContent='此浏览器暂时无法试听单个声音，可试上方配乐。';
 }
}
function table(){
 let i=0;
 const groups=clips.map(([id,desc,text])=>{
  const h=heroes[id],title=h?.name||'通用动作';
  const boxes=text.split(' ').map(v=>{
   const name=keys[i++],len=index[name][1];
   return `<button data-listen="${name}" aria-pressed="false" title="${name} · ${len} 秒"><i></i><span>${v}</span><small>${len.toFixed(2)} 秒</small></button>`;
  });
  return `<article class="track-row" style="--tone:${h?.color||'#6d788c'}"><div class="track-story"><div>${h?`<img width="52" height="52" alt="" src="${O99_PHOTOS[id]}">`:'<b>99</b>'}<div><h2>${title}</h2>${h?`<a href="#heroes/${id}">配画面听 →</a>`:''}</div></div><p>${desc}</p></div><div class="samples">${boxes.join('')}</div></article>`;
 });
 if(i!==64)throw Error('Sound count mismatch');
 const lists=O99_ROSTER.roles.map((r,j)=>`<button data-song="${14*j}"><b>${time(j*14)}</b> ${r.name}</button>`);
 root.innerHTML=`<div class="listening-title">
  <div><div class="eyebrow">OFFICE99　/　原创配乐</div><h1>九点的天台</h1><p>70 秒 · 五路各八小节</p></div>
  <div class="song-pick"><audio id="listenSong" aria-label="九点的天台，纯音乐" controls preload="metadata"></audio>
  <div class="jump-box">${lists.join('')}</div></div></div>
  <div class="track-intro"><h2>单独听动作</h2><span id="listenTag" role="status">选择下方任一声音</span><button id="listenStop">停止</button></div>
  <div class="track-grid">${groups.join('')}</div>
  <p class="fine">64 个声音按动作分组。同一个声音可以在分镜和实操中以不同音量、位置和速度触发。<a href="SOUND.md">乐器、拟音和混音说明 →</a></p>`;
 mix=$('#listenSong');mix.src='data:audio/mpeg;base64,'+score;mix.volume=.83;
 mix.addEventListener('play',()=>{
  if(mix.paused||root.hidden||document.hidden){mix.pause();return}
  seq++;if(source){source.stop();source=null}
  active?.setAttribute('aria-pressed','false');active=null;songOn=true;
  $('#listenTag').textContent='正在播放 · 纯音乐';
 });
 mix.addEventListener('pause',()=>{if(songOn&&!active)$('#listenTag').textContent='选择下方任一声音';songOn=false});
 root.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.hasAttribute('data-listen'))listen(el);
  if(el.id==='listenStop')halt();
  if(el.hasAttribute('data-song')){
   halt();mix.currentTime=Number(el.dataset.song);
   mix.play().catch(e=>{if(e.name!=='AbortError')$('#listenTag').textContent='请点击播放键重试'});
  }
 });
 built=true;
}
function open(){if(!built)table()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
window.addEventListener('pagehide',halt);
document.addEventListener('click',e=>{if(e.target.closest('a')&&built)halt()});
window.O99_LISTEN={open,halt};
})();
