/* Isolated playback for A/B listening. The strip atlas is shared with action and training. */
(()=>{
const clips=[
 ['printer','推印先听纸响，挂号送到才会听见锁扣。五章分别落印。','揭页 封签 掷件 双棘轮 章面压实 连印 撕纸'],
 ['lecturer','五枚镜片共用一次启灯，撞上对手才有快门声。持续放映有三档音高。','支架 快门 片盘 启灯 开场 中段 收束 定格'],
 ['stapler','抬弩、落夹和架台分开听。重炮落地才有闷响。','出夹 进纸 纸响 齿轮 快拆'],
 ['archer','满弦后的三次弹击共用一次拉弓动作，飞梭撞上英雄才展开。','弦扣 拉弓 抛射 第一弹 第二弹 第三弹 弹带松脱'],
 ['courier','起跳、落地和换档分开。连刺的短音随动作加快。','回执 落地 换档 签收 突进'],
 ['mechanic','成功解控才有断扣声，听跺地和挥锤的重量差。','扳手 卡扣 气门 重踏 泄压'],
 ['barista','开盾、合杯、旋转的瓷响各有音高。控塔时另有机械声。','杯碟 咖啡豆 开盾 夹击 转身 补给 瓷片'],
 ['broadcaster','入梦有一次调台声。免控护盾和成功解控有不同的反馈。','开麦 调台 上锁 解扣 同步频道 回拍'],
 ['guardian','启动时听滚轮，三扇柜门绕身时听滑轨，跃击落地时听重响。','双门锁合 抽屉 抵肩 滚轮 裁决'],
 ['custodian','原地横扫只有刷头声，跑满后听飞轮和车队的水花。','拖洗 拍板 截停 分流 水花'],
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
