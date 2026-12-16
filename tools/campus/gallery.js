const $=id=>document.getElementById(id);
const duo=n=>String(n).padStart(2,'0');
const time=t=>duo(Math.floor(t/60))+':'+duo(Math.floor(t%60))+(t%1===.5?'.5':'');
const game=data=>'Office99-campus.html?'+new URLSearchParams(data);
const again=$('repeat'),video=$('film');
let active=-1,selected=-1,bound=-1;
const loop=()=>again.getAttribute('aria-pressed')==='true';
const play=()=>video.play().catch(e=>{if(e.name==='NotSupportedError')$('problem').hidden=false});
const tabs=film.map((f,i)=>{
 const b=document.createElement('button');
 b.innerHTML=`${f.title}<em>${time(f.duration)}</em>`;
 b.onclick=()=>{
  window.history.replaceState(null,'','#'+f.name);
  if(active!==i)show(i);
 };
 $('choices').appendChild(b);
 return b;
});
function chapter(j,scroll=false){
 const f=film[active],c=f.chapters[j];
 selected=j;
 $('counter').textContent=duo(j+1)+' / '+duo(f.chapters.length)+'　'+time(c.start)+' – '+time(c.end);
 $('chapters').querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===j));
 const rail=$('chapters'),el=rail.children[j];
 if(scroll){
  if(el.offsetTop<rail.scrollTop||el.offsetTop+el.offsetHeight>rail.scrollTop+rail.clientHeight)rail.scrollTop=el.offsetTop-rail.clientHeight/3;
  if(el.offsetLeft<rail.scrollLeft||el.offsetLeft+el.offsetWidth>rail.scrollLeft+rail.clientWidth)rail.scrollLeft=el.offsetLeft-20;
 }
 const actor=film[0].chapters.find(h=>h.id===c.id);
 const casting=active===0||active===4;
 $('comparison').hidden=!casting;
 $('tempo').textContent=active===4?'原速 · 练习冷却':'模型近景 · 连招慢放 0.8 倍';
 $('compare').textContent=active===4?'看同一人的模型和慢放 ↗':'看同一人的原速连招 ↗';
 $('badge').textContent=casting?c.area+'　/　'+c.own:c.area+(active===1&&!c.match?'　/　'+actor.title:'');
 $('title').textContent=c.title;
 $('description').textContent=c.line;
 $('zoom').href=game({hero:c.id,demo:'repair'});
 $('zoom').textContent=active===2?'换人看近景':'受击近景';
 const option=c.match?{mode:'match'}:c.repair?{zone:0}:{zone:c.zone};
 if(c.shot)option.shot=c.shot;
 $('try').href=game({hero:c.repair?'barista':c.id,...option});
 $('try').textContent=(c.match?'开始人机局':c.repair?'试用茶水搭子':active===1?'到这里试招':'上场试招')+' ↗';
 if(c.a){
  const goals=(key)=>game({demo:'repair',subject:key});
  $('zoom').href=goals(c.a);$('zoom').textContent='查看左侧';
  $('try').href=goals(c.b);$('try').textContent='查看右侧 ↗';
 }
 $('skills').hidden=!c.skills;
 $('skills').innerHTML=(c.skills||[]).map(([name,path,info],i)=>
  `<button aria-expanded="false" data-skill="${i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="${path}"></path></svg><span><small>${['被动','Q','E','R'][i]}</small>${name}</span></button>`).join('')+'<div id="about" role="status" hidden></div>';
 for(const b of $('skills').querySelectorAll('button')){
  b.onclick=()=>{
   const open=b.getAttribute('aria-expanded')==='false';
   for(const el of $('skills').querySelectorAll('button'))el.setAttribute('aria-expanded',el===b&&open);
   $('about').hidden=!open;$('about').textContent=open?c.skills[+b.dataset.skill][2]:'';
  };
 }
}
function show(i){
 if(i===active)return;
 active=i;bound=0;
 const f=film[i];
 video.pause();$('watch').hidden=false;$('problem').hidden=true;
 tabs.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
 $('download').href=f.fn;
 video.poster=f.cover;video.defaultPlaybackRate=Number($('rate').value);video.src=f.fn;video.playbackRate=video.defaultPlaybackRate;
 video.setAttribute('aria-label',f.title+' · '+time(f.duration));
 $('chap-title').textContent=['英雄选段','地图选段','近景选段','受击对照','原速选段'][i];
 const rail=$('chapters');
 rail.className='rail r'+i;
 rail.innerHTML=f.chapters.map((c,j)=>`<button data-chapter="${j}" aria-label="${c.title}，从 ${time(c.start)} 播放"><img alt="" src="${c.still||faces[c.id]}"><span><strong>${c.title}</strong><small>${c.area}</small></span><time>${time(c.start)}</time></button>`).join('');
 rail.scrollLeft=0;rail.scrollTop=0;
 rail.querySelectorAll('button').forEach((b,j)=>{
  b.onclick=()=>{bound=j;chapter(j);video.currentTime=f.chapters[j].start;play()};
 });
 chapter(0);
}
$('compare').onclick=()=>{
 const actor=selected,index=active===4?0:4;
 video.pause();
 $('rate').value='1';
 window.history.replaceState(null,'','#'+film[index].name);
 show(index);
 bound=actor;chapter(actor,true);
 video.currentTime=film[index].chapters[actor].start;
 play();
 if(video.getBoundingClientRect().top<0)video.scrollIntoView({block:'start'});
};
function follow(){
 if(active<0||video.seeking||!video.readyState)return;
 const chapters=film[active].chapters,t=video.currentTime,c=chapters[bound];
 if(loop()&&!video.paused&&t>=c.end-.007){
  video.currentTime=c.start;
  if(video.ended)play();return;
 }
 let j=0;
 while(j<chapters.length-1&&t+.003>=chapters[j].end)j++;
 if(j!==selected&&!loop()){bound=j;chapter(j,true)}
}
function tick(){
 if(video.paused)return;
 follow();requestAnimationFrame(tick);
}
again.onclick=()=>{
 bound=selected;again.setAttribute('aria-pressed',String(!loop()));follow();
};
video.addEventListener('play',()=>{$('watch').hidden=true;requestAnimationFrame(tick)});
video.addEventListener('error',()=>{$('problem').hidden=false});
video.addEventListener('timeupdate',follow);
video.addEventListener('seeked',()=>{
 if(loop()&&Math.abs(video.currentTime-film[active].chapters[bound].start)>.02){
  const j=film[active].chapters.findIndex(c=>video.currentTime>=c.start&&video.currentTime<c.end);
  if(j!==-1&&j!==bound){bound=j;chapter(j,true)}
 }
 follow();
});
video.addEventListener('ended',()=>{
 if(loop()){video.currentTime=film[active].chapters[bound].start;play()}
 else $('watch').hidden=false;
});
$('watch').onclick=()=>play();
$('rate').onchange=()=>video.playbackRate=Number($('rate').value);
function hash(){
 const index=film.findIndex(f=>'#'+f.name===location.hash);
 if(index>=0||active<0)show(Math.max(0,index));
 if(index>=0)window.scrollTo(0,0);
}
window.addEventListener('hashchange',hash);
document.querySelectorAll('a[href="#heroes"]').forEach(a=>a.onclick=e=>{e.preventDefault();history.replaceState(null,'','#heroes');hash()});
document.querySelector('a[href="#map"]').onclick=()=>video.pause();
window.addEventListener('pagehide',()=>video.pause());
for(const a of document.querySelectorAll('a[target="_blank"]'))a.addEventListener('click',()=>video.pause());
hash();
function flag(index){
 $('readout').textContent=stops[index].title+'　·　'+stops[index].note;
 for(const el of document.querySelectorAll('[data-zone]'))el.classList.toggle('chosen',+el.dataset.zone===index);
}
for(const [i,s] of stops.entries()){
 for(const group of ['zones','pins']){
  const el=document.createElement('a');el.href=game({hero:s.id,zone:i});el.target='_blank';el.rel='noopener';
  el.dataset.zone=i;el.title=s.title+' · '+s.note;el.setAttribute('aria-label','前往'+s.title);el.innerHTML=`<b>${duo(i+1)}</b>`;
  if(group==='pins'){
   const dx=i===0?-2:i===10?-3.5:i===9?1.65:i===11?3.25:0;
   const dy=i===0?2.8:i===10?-1.9:i===9?-2.65:i===11?2.55:0;
   el.style.left=(s.x+dx)+'%';el.style.top=(s.y+dy)+'%';
  }else el.innerHTML+=s.title;
  el.onpointerenter=el.onfocus=()=>flag(i);el.onclick=()=>video.pause();$(group).appendChild(el);
 }
}
flag(10);
