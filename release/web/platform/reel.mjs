// Short, silent in-game highlights. Keep the poster usable even when playback is blocked.
const root=document.querySelector('.film');
const video=root.querySelector('video'),toggle=root.querySelector('#toggle');
const submit=document.querySelector('#auth-submit');
const chapters=[
  [0,'合作守夜　/　第一人称合作生存','一起，守到天亮。','白天搜物资，夜里和同事守住协作灯。'],
  [6.2,'练习花园　/　挑战首领','小心，巨蟹要盖章了。','看准它举起双钳的时机，躲开重击再还手。'],
  [9.6,'天台花园　/　十位英雄','把投影仪变成光炮。','切换英雄、试练连招，不用登录就能上手。'],
  [16,'办公室争霸　/　5V5','兵线到了，一起推塔。','和同事组队，沿三路推进，攻破对方核心。'],
  [21.85,'合作守夜　/　保存进度','明天，还在这里集合。','创建账号，保存冒险进度，下次接着玩。']
];
const bars=root.querySelectorAll('.meter i');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let wanted=!motion.matches&&!navigator.connection?.saveData,visible=false,current=-1,frame;
function draw(time=video.currentTime) {
  let i=chapters.findLastIndex(([start])=>time>=start);
  if(i<0)i=0;
  if(current!==i){
    current=i;
    ['chapter','headline','scene'].forEach((id,j)=>root.querySelector('#'+id).textContent=chapters[i][j+1]);
  }
  const end=chapters[i+1]?.[0]||video.duration||24;
  bars.forEach((bar,j)=>bar.style.setProperty('--k',i===j?(time-chapters[i][0])/(end-chapters[i][0]):Number(j<i)));
}
function tick(){
  draw();
  if(!video.paused)frame=requestAnimationFrame(tick);
}
function update(){
  cancelAnimationFrame(frame);
  const playing=!video.paused;
  root.classList.toggle('running',playing);
  toggle.title=playing?'暂停玩法集锦':'播放玩法集锦';
  toggle.setAttribute('aria-label',toggle.title);
  if(playing)tick();
}
// Let the cover, session check and first keystrokes take priority over the movie.
let startTimer;
function play(){
  if(!video.src)video.src=innerWidth<=740?'/platform/reel-640.mp4':'/platform/reel-960.mp4';
  video.muted=true;
  video.play().catch(error=>{if(error.name!=='AbortError'){wanted=false;update();}});
}
function reconcile(manual=false){
  clearTimeout(startTimer);
  if(document.body.dataset.view!=='auth-view'||submit.disabled){
    // pause() alone keeps the media request alive while the lobby is loading.
    if(video.hasAttribute('src')){
      video.pause();
      video.removeAttribute('src');
      video.load();
      root.classList.remove('hasframe');
      draw(0);
      update();
    }
    return;
  }
  if(!visible||!wanted||document.hidden||document.activeElement?.matches('#auth-form input')){
    video.pause();
    return;
  }
  if(manual===true)play();
  else if(video.paused&&document.readyState==='complete'&&document.body.dataset.sessionReady==='true'){
    startTimer=setTimeout(play,450);
  }
}
video.onplaying=()=>{root.classList.add('hasframe');update();};
video.onpause=update;
video.onseeked=()=>draw();
video.onerror=()=>{
  wanted=false;
  cancelAnimationFrame(frame);
  root.classList.remove('hasframe','running');
  toggle.hidden=true;
  draw(0);
};
// A pointer press can blur an input and resume playback before click.
let playOnClick;
toggle.onpointerdown=()=>{playOnClick=video.paused;};
toggle.onpointercancel=()=>{playOnClick=undefined;};
toggle.onclick=event=>{
  wanted=event.detail>0?(playOnClick??video.paused):video.paused;
  playOnClick=undefined;
  reconcile(true);
};
const observer=new MutationObserver(()=>reconcile());
observer.observe(document.body,{attributes:true,attributeFilter:['data-view','data-session-ready']});
observer.observe(submit,{attributes:true,attributeFilter:['disabled']});
window.addEventListener('load',reconcile,{once:true});
document.addEventListener('visibilitychange',reconcile);
root.closest('#auth-view').addEventListener('focusin',reconcile);
root.closest('#auth-view').addEventListener('focusout',()=>queueMicrotask(reconcile));
motion.addEventListener('change',()=>{if(motion.matches){wanted=false;reconcile();}});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;reconcile();}).observe(root);
