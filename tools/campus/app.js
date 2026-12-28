import {battlePointer} from '../../client/moba-web/battle-pointer.mjs';
import {choice} from './exhibits.js';
import {layers} from './atlas.js';
import {hitMap} from './cartography.js';
import {approach} from './connections.js';
import {localLink,visit,restart,sightPoint} from './visits.js';
import {closeup} from './closeup.js';
import {Sparring,comparison} from './duels.js';
import {League,unlocked} from './match.js';
import {Campus,ids,solid} from './battle.js';
import {at,norm,clamp,dist,pos,HZ,shift,towards} from '../lineup/practice.js';
import {jumps,region,deck} from './plan.js';
import {CampusView} from './view.js';
import {pavingTarget} from './terrain.js';
import {MotionFrames} from './motion.js';
import {drawRadar,bars} from './overlay.js';
import {$,initIcons,barFor,sync,panel,glyph,bindings,modes} from './ui.js';
const {min,max,abs,hypot,round}=Math;
const step=1/HZ;
const motion=new MotionFrames();
const isTouch=()=>matchMedia('(pointer:coarse)').matches;
const startTier=()=>v?.software||navigator.deviceMemory<=3||navigator.hardwareConcurrency<5?0:isTouch()||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=8?1:2;
const aid=O99_AUDIO.player();
const params=new URLSearchParams(location.search||location.hash.slice(1));
let pointer;
const conf={capture:true,tier:-1,zoom:1,feedback:0,audio:0,perf:false};
const app={options:conf,scores:{},paused:false,busy:false,aim:null,stick:null,actions:new Set(),buttons:[],errors:[],menu:'',reports:0};
let v,s,overlay,last,acc=0,raf=null,perfN=0,perfS=0,manual=false,nextAdapt=0,pending=false,animToken=0;
const view={x:NaN,y:NaN};
const keyDown=new Set();
const prefs='office99.roof.garden.v1';
try{
 const old=JSON.parse(localStorage.getItem(prefs)||'{}');
 conf.capture=old.capture!==false;
 for(const [k,m]of Object.entries({zoom:2,tier:2,feedback:2}))if(Number.isInteger(old[k])&&old[k]>=(k==='tier'?-1:0)&&old[k]<=m)conf[k]=old[k];
}catch{}
function save(){try{localStorage.setItem(prefs,JSON.stringify({capture:conf.capture,tier:conf.tier,zoom:conf.zoom,feedback:conf.feedback}))}catch{}}
function notify(e){
 console.error(e);app.errors.push(String(e?.stack||e));
 $('load').hidden=false;$('state').textContent='画面暂时无法加载。请用支持 WebGL 2 的新版浏览器打开。'+String(e?.message||'').slice(0,150);
}
function audio(option){
 conf.audio=option;aid.enable(option>0);aid.tune(option===2);aid.run(!app.menu&&!document.hidden);
 $('sound').setAttribute('aria-pressed',option>0?'true':'false');
 $('sound').firstElementChild.innerHTML=glyph(option?'loud':'mute');
 if(option&&s){aid.play('cut',.58,.96)}
}
const emit=event=>{if(conf.audio)aid.play(event.name,event.volume,event.pitch,clamp((event.x-s.p.x)/14,-.65,.65))};
const repaint=(frame=null)=>{
 if(!s||!v||app.busy)return;
 const b=app.aim,preview=b?.slot&&!b.cancel&&b.show?s.aimInfo(b.slot,b.point):null;
 if(b)b.hint=(b.cancel?'松手取消':preview?.reason||'');
 v.draw(s,preview,null,false,frame);
 overlay.clearRect(0,0,v.w,v.h);bars(overlay,v,s,{stats:conf.feedback===2});
 if(s.t!==app.lastTick||app.nowHud){sync(app);app.lastTick=s.t;app.nowHud=false}
};
function resize(){
 if(!v)return;
 v.resize();
 const c=$('overlay'),r=Math.min(devicePixelRatio||1,2);
 c.width=round(v.w*r);c.height=round(v.h*r);overlay=c.getContext('2d');
 overlay.setTransform(r,0,0,r,0,0);v.zoom=[.79,1,1.3][conf.zoom];app.nowHud=true;
}
// Attack and an aimed spell belong to different fingers. Pause repeats
// while aiming, and resume only if the original press is still down.
function releaseAttack(){
 if(!app.attack)return;
 app.attack=null;app.buttons[0]?.classList.remove('aimed');
 if(s)s.held=false;
}
function stopAim(){
 if(app.aim){app.buttons[app.aim.slot]?.classList.remove('aimed');app.aim=null}
 $('cancel').style.display='none';$('aimknob').style.display='none';if(v)v.fixed=false;
 if(s){s.aim=null;s.held=!!app.attack;app.nowHud=true}
}
function stop(keepRoute=false){
 if(v)v.look=null;
 releaseAttack();stopAim();keyDown.clear();app.stick=null;app.tap=null;
 $('knob').style.transform='';if(s){s.dir=at(0,0);if(keepRoute!==true){s.goal=null;s.paths=[];s.walkTo=null}}
}
async function setHero(id,where=0,ranked=false){
 if(!ids().includes(id))throw Error('Unknown colleague');
 if(app.busy)return;
 stop();app.busy=true;
 if(!s?.match&&s&&!s.duel)app.training={bots:s.activeBots,assist:s.assist,level:s.p.level};
 const next=ranked?new League(id,{emit,seed:Math.floor(Math.random()*32)}):new Campus(id,{...app.training,scores:app.scores,emit,place:where});
 app.comparison=null;
 await adopt(next);
}
async function spar(action){
 if(app.busy||s.match)return;
 if(!s.duel&&!['still','fight'].includes(action))return;
 stop(true);app.busy=true;
 if(!s.duel)app.garden=s;
 if(action==='back'){
  await adopt(app.garden);
  app.garden=null;
  if(app.comparison?.id!==s.id)app.comparison=null;
 }else{
  const fresh=['still','fight'].includes(action);
  const cfg=fresh?app.comparison:s.duel;
  const duel=action==='switch'?{...cfg,id:cfg.foe,foe:cfg.id}:cfg;
  app.comparison={...duel};
  await adopt(new Sparring(duel,fresh?action==='fight':s.returnFire,emit));
 }
 menu('');
}
async function adopt(next){
 app.settled=false;
 const tier=conf.tier<0?(v.model?v.tier:startTier()):conf.tier;
 await v.prepare(next,tier);
 app.s=s=next;motion.reset();acc=0;last=0;barFor(s);app.report=null;
 app.buttons=Array.from({length:5},(_,k)=>document.querySelector('button[data-slot="'+k+'"]'));
 for(const btn of app.buttons)btn.onpointerdown=down;
 app.busy=false;app.lastTick=-1;resize();repaint();
}
function menu(name,refresh=false){
 if(s?.duel){
  if(name==='map')name='duel';
  if(name==='pick')name='book';
  if(name==='match')name='result';
 }
 if(!refresh&&name){pointer?.unlock();stop(true)}
 app.menu=name;app.paused=!!name;
 aid.run(!name&&!document.hidden);
 if(name){
  if(name==='map'&&s.mapLayer==='jungle'&&!s.track)s.track='blue';
  const scroll=$('content').scrollTop;
  panel(app,name);
  $('content').scrollTop=refresh?scroll:0;
  if(!refresh)$('close').focus({preventScroll:true});
  $('hud').inert=true;
 }else{
  $('dialog').hidden=true;$('hud').inert=false;$('world').focus({preventScroll:true});
  app.nowHud=true;last=0;acc=0;motion.reset();
 }
}
function freeze(){return document.hidden||app.busy||!!app.menu}
async function setTier(n,auto=false){
 if(app.busy||pending||!s)return;
 if(!auto){conf.tier=clamp(n,-1,2);v.scale=1;v.helped=0;save()}
 const tier=n<0?startTier():n;
 pending=true;
 try{
  const active=s;
  if(v.tier!==tier&&await v.prepare(s,tier)&&s===active){
   app.nowHud=true;
   if(!auto)s.info('画质 · '+modes[tier],1);
  }
  resize();nextAdapt=performance.now()+4200;
 }finally{pending=false}
}
function reach(id){
 const u=s.wild.find(q=>q.id===+id);if(!u)return;
 tryJump(approach(u.site));
 if(!s.match&&u.hp)s.select(u,true);
 s.info((s.match?'前往':'抵达')+u.title,1.56);
}
function tryJump(pt){
 stop();
 if(s.match){if(s.p.hp&&!s.result){s.go(typeof pt==='number'?jumps[pt][1]:pt);s.info('前往'+(jumps[pt]?.[0]||'已选地点'))}}
 else {s.trialEntry=null;s.jump(pt)}
 app.lastTick=-1;menu('');
}
async function action(e){
 const button=e.target.closest('button'),city=e.target.closest('.city');
 if(city){
  const b=city.getBoundingClientRect(),x=(e.clientX-b.left)*136/b.width-68,z=(e.clientY-b.top)*136/b.height-68;
  const p=at(x,z),hit=hitMap(s,p);
  if(hit?.camp!=null)reach(hit.camp);
  else tryJump(hit?.port??pavingTarget(p));return;
 }
 if(!button)return;
 const data=button.dataset;
 if(app.busy)return;
 if(data.compare){
  const changed={...app.comparison,[data.compare]:data.compare==='foe'?data.value:Number(data.value)};
  app.comparison=comparison(s.id,s.p.level,changed);
  menu('duel',true);
  $('content').querySelector('[data-compare="'+data.compare+'"].on')?.focus({preventScroll:true});
  return;
 }
 if(data.practice){await spar(data.practice);return}
 if(s.duel&&!data.open&&['jump','trial','goto','hero','camp','enter','level','cd','bots'].some(k=>data[k]!=null))return;
 if(data.layer&&Object.hasOwn(layers,data.layer)){
  s.mapLayer=data.layer;menu('map',true);$('content').scrollTop=0;
  document.querySelector('[data-layer].on').focus({preventScroll:true});return;
 }
 if(data.path==='blue'||data.path==='red'){
  s.track=data.path;menu('map',true);document.querySelector('[data-path].on').focus({preventScroll:true});return;
 }
 if(data.camp!=null){reach(data.camp);return}
 if(data.goto&&sightPoint(data.goto)){tryJump(sightPoint(data.goto));return}
 if(data.enter){await setHero(data.enter,0,true);menu('');return}
 if(data.leave){await setHero(s.id,0);menu('');return}
 if(data.hero&&!s.match){
  const zone=s.lastStop,where=zone===0&&dist(s.p,deck)<7.8?0:zone>=0&&dist(s.p,jumps[zone][1])<.5?zone:pos(s.p);await setHero(data.hero,where);
  s.info(s.h.name+' · '+s.h.pattern,1.6);menu('');return;
 }
 if(data.clinic){window.open(localLink({demo:'repair',hero:s.id}),'_blank','noopener');return}
 if(data.open){menu(data.open);return}
 if(data.jump!=null){tryJump(+data.jump);return}
 if(data.trial&&!s.match){
  stop();
  const partner={boxes:'printer',relay:'lecturer',cart:'stapler'}[data.trial];
  if(partner&&partner!==s.id)await setHero(partner,0);
  if(data.trial==='relay'){s.trialEntry=null;s.jump(10,false);s.resetLocal();s.info('分拣机已选中 · 试试五色聚焦',2.1)}
  else if(visit(s,data.trial)){
   const tip=s.note;restart(s);s.info(tip,2.1);
  }
  app.lastTick=-1;menu('');return;
 }
 if(data.clean){s.log=[];s.batch=null;menu('log',true);return}
 if(data.tier!=null)await setTier(+data.tier-1);
 if(data.zoom!=null){conf.zoom=+data.zoom;resize()}
 if(data.feedback!=null)conf.feedback=+data.feedback;
 if(data.capture!=null)conf.capture=!!+data.capture;
 if(!s.match&&data.level!=null){s.trainAt([1,4,8,12,15][+data.level]);app.lastTick=-1}
 if(!s.match&&data.cd!=null){s.assist=+data.cd===0;s.ready.fill(0);s.mana=s.self.mana}
 if(data.audio!=null)audio(+data.audio);
 if(data.perf!=null){conf.perf=!!+data.perf;$('perf').hidden=!conf.perf}
 if(!s.match&&data.bots!=null)s.activeBots=!+data.bots;
 save();
 if(app.menu){
  const key=Object.keys(data)[0],restore=button===document.activeElement;
  menu(app.menu,true);
  if(restore&&key)$('content').querySelector(`[data-${key}][aria-pressed=true],[data-${key}][role=switch]`)?.focus({preventScroll:true});
 }
}
function pickAt(x,y){
 let best=null,minScore=Infinity;
 for(const u of v.visible){
  if(u===s.p||!u.hp||!s.known(u))continue;
  const rig=v.rigs.get(u.id),high=rig.top||2.52;
  const top=v.point(u,high),toe=v.point(u,0);
  const k=v.w/v.span;
  const width=Math.max(solid(u)||u.boss?1.52*k:u.kind==='prop'?.74*k:.83*k,isTouch()?21:13);
  const d=max(0,Math.abs(y-(top.y+toe.y)/2)-abs(top.y-toe.y)*.53);
  const score=hypot((x-toe.x)/width,d/(.77*width));
  if(score<1&&score<minScore){minScore=score;best=u}
 }
 return best;
}
function clickWorld(e){
 if(!s.p.hp||s.result)return;
 const x=e.clientX,y=e.clientY,unit=pickAt(x,y);
 if(unit){
  if(s.marks.show){
   s.steer(towards(s.p,unit));s.paths=[];s.goal=null;s.walkTo=null;
   return;
  }
  s.select(unit,true);s.paths=[];s.goal=null;s.walkTo=null;
  if(unit.side==='ally'){s.info(unit.title+' · 已选为搭档');return}
  const distance=dist(s.p,unit);
  if(s.marks.belt&&distance>s.attackRange()+.04){s.info('目标在炮台射程外',.92);return}
  if(distance>s.attackRange()+.04){
   const dir=towards(s.p,unit);
   s.go(shift(unit,dir,-Math.max(.96,s.attackRange()*.71)));
   s.walkTo=unit;
   s.info('靠近'+unit.title,1.14);
  }else s.info('已选中'+unit.title,.67);
 }else{
  const dest=pavingTarget(v.ground(x,y));
  s.walkTo=null;s.go(dest);if(s.selected&&dist(dest,s.selected)>10)s.select(null);
 }
}
function moveJoystick(e){
 const a=app.stick;if(!a)return;
 const b=$('stick').getBoundingClientRect(),r=b.width*.375;
 const dx=e.clientX-a.x,dz=e.clientY-a.y,h=hypot(dx,dz);
 const mag=h<5?0:min(h,r)/r;
 const d=norm(at(dx,dz));
 a.dir=at(d.x*mag,d.z*mag);
 $('knob').style.transform='translate('+a.dir.x*r+'px,'+a.dir.z*r+'px)';
 s.paths=[];s.walkTo=null;s.goal=null;
}
function activate(slot,code,key,x,y){
 if(!s.p.hp||app.aim||s.result)return;
 if(!slot){
  if(app.attack)return;
  app.attack={code,key};app.buttons[0].classList.add('aimed');
  s.held=true;s.request(0,null,false);return;
 }
 if(s.match&&!unlocked(s.p,slot)){s.request(slot,null);return}
 s.held=false;
 const a=app.aim={slot,code,key,x,y,show:false,point:null,started:performance.now(),cancel:false};
 app.buttons[slot].classList.add('aimed');
 a.info=s.aimInfo(slot);a.show=!key||slot>0;
 if(!key)$('cancel').style.display='block';
}
function moveAim(e){
 const a=app.aim;
 if(!a||!a.slot)return;
 if(!a.key&&e.pointerId!==a.code)return;
 const dx=e.clientX-a.x,dz=e.clientY-a.y;
 const n=hypot(dx,dz);a.show=true;
 if(!a.key){
  const b=$('cancel').getBoundingClientRect();a.cancel=(e.clientX>=b.left-12&&e.clientX<=b.right+12&&e.clientY>=b.top-16&&e.clientY<=b.bottom+16);
  $('cancel').classList.toggle('bad',a.cancel);
 }
 if(!a.key&&n<8){a.point=null;$('aimknob').style.display='none';v.fixed=false;return}
 if(a.key||e.pointerType==='mouse'){
  v.fixed=true;
  if(e.clientX<0||e.clientX>v.w||e.clientY<0||e.clientY>v.h)a.cancel=true;
  // Direction and ground casts must stay at the cursor even beside a target.
  const u=['pick','camp','aa'].includes(a.info.type)&&pickAt(e.clientX,e.clientY);
  a.point=u?pos(u):v.ground(e.clientX,e.clientY);
 }else{
  const w=Math.min(93,Math.max(52,v.w*.109)),f=Math.min(1,n/w);
  const aim=norm(at(dx,dz*1.12)),r=a.info.n||6;
  a.point=shift(s.p,aim,f*r);
  const node=$('aimknob');
  node.style.display=a.cancel?'none':'block';
  node.style.left=a.x+aim.x*f*w*.63+'px';node.style.top=a.y+aim.z*f*w*.63+'px';
 }
}
function release(){
 const a=app.aim;if(!a)return;
 if(!a.cancel&&a.slot){if(s.request(a.slot,a.point)){s.paths=[];s.walkTo=null}}
 stopAim();app.nowHud=true;
}
// Mouse movement and release already belong to window. Immediately after
// a first click the browser can have pointer lock before pointerlockchange
// runs. Native capture is then illegal. Only fingers and pens need it.
function captureFinger(e){
 if(!e.isTrusted||e.pointerType==='mouse'||document.pointerLockElement)return;
 try{e.currentTarget.setPointerCapture(e.pointerId)}
 catch(err){if(!['NotFoundError','InvalidStateError'].includes(err.name))throw err}
}
function down(e){
 if(freeze()||e.button!==0||app.aim)return;
 e.preventDefault();captureFinger(e);
 activate(+e.currentTarget.dataset.slot,e.pointerId,false,e.clientX,e.clientY);
}
function reset(){if(s.duel){spar('again').catch(notify);return}stop();if(s.match)s.recallHome();else {restart(s);motion.reset()}}
function keydown(e){
 if(e.metaKey||e.altKey||e.ctrlKey||!s)return;
 if(e.code==='Escape'){e.preventDefault();if(app.menu)menu('');else if(app.aim)stopAim();else stop();return}
 if(e.code==='KeyM'){if(!e.repeat&&!app.busy)menu(app.menu===(s.duel?'duel':'map')?'':'map');return}
 if(freeze())return;
 const action=bindings[e.code];
 if(action!=null){
  e.preventDefault();if(e.repeat||app.aim)return;
  activate(action,e.code,true,view.x,view.y);return;
 }
 if(e.code==='KeyT'){if(!e.repeat)reset();return}
 if(['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
  keyDown.add(e.code);s.walkTo=null;s.goal=null;s.paths=[];e.preventDefault();
 }
}
// Move focus without changing a selection until Enter or Space confirms it.
function focusOption(e){
 const group=e.target.closest('.segments,.layers,.test-picks,.heroes');
 if(!group||e.metaKey||e.ctrlKey||e.altKey)return;
 const vertical=e.key==='ArrowUp'||e.key==='ArrowDown',roster=group.matches('.heroes');
 if(vertical?!roster:!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 let options=[...group.querySelectorAll('button:not(:disabled)')];
 if(roster&&e.key.startsWith('Arrow')){
  // A lane changes from a column to a row on narrow screens.
  const sameLine=vertical?'offsetLeft':'offsetTop';
  options=options.filter(b=>b[sameLine]===e.target[sameLine]);
  options.sort((a,b)=>vertical?a.offsetTop-b.offsetTop:a.offsetLeft-b.offsetLeft);
 }
 const index=options.indexOf(e.target);
 if(index<0)return;
 e.preventDefault();
 const step=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1;
 const next=e.key==='Home'?0:e.key==='End'?options.length-1:(index+step+options.length)%options.length;
 options[next].focus();
}
function listen(){
 const canvas=$('world');
 // Also follow ordinary mouse coordinates after an unsuccessful capture.
 // A real pointer may leave the canvas. Never keep the last edge direction.
 const look=(x,y,width,height,blocked)=>{
  const edge=val=>clamp((val-26)/26,-1,0);
  v.look=blocked?null:at(edge(x)-edge(width-x),edge(y)-edge(height-y));
 };
 pointer=battlePointer({canvas,enabled:()=>conf.capture&&!!s&&!s.result,blocked:freeze,
  position:({x,y,width,height,overUI,buttons})=>{
   view.x=x*width;view.y=y*height;
   if(overUI&&app.aim?.key)moveAim({clientX:view.x,clientY:view.y,pointerType:'mouse'});
   look(view.x,view.y,width,height,overUI||buttons);
  },
  onDenied:()=>s.info('鼠标未锁定 · 靠近窗口内侧移镜',2.4),
  release:()=>stop(true)
 });
 const leave=()=>{if(v&&!pointer.locked)v.look=null};
 canvas.addEventListener('pointerleave',leave);
 canvas.addEventListener('pointercancel',leave);
 canvas.addEventListener('pointerdown',leave);
 document.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('keydown',keydown);
 document.addEventListener('keyup',e=>{
  keyDown.delete(e.code);if(app.attack?.key&&app.attack.code===e.code)releaseAttack();
  if(app.aim?.key&&app.aim.code===e.code)release();
 });
 canvas.addEventListener('pointerdown',e=>{
  if(freeze()||e.button!==0||app.aim)return;
  captureFinger(e);app.tap={id:e.pointerId,x:e.clientX,y:e.clientY};
  canvas.focus({preventScroll:true});
 });
 const stick=$('stick');
 stick.addEventListener('pointerdown',e=>{
  if(freeze()||app.stick)return;
  e.preventDefault();captureFinger(e);
  const b=stick.getBoundingClientRect();app.stick={id:e.pointerId,x:b.left+b.width*.5,y:b.top+b.height*.5,dir:at(0,0)};moveJoystick(e);
 });
 window.addEventListener('pointermove',e=>{
  if(freeze())return;
  view.x=e.clientX;view.y=e.clientY;
  if(!pointer.locked&&e.pointerType==='mouse'&&conf.capture&&pointer.state().failed){
   look(view.x,view.y,v.w,v.h,e.target!==canvas||e.buttons||s.result);
  }
  if(app.aim)moveAim(e);
  if(app.stick?.id===e.pointerId)moveJoystick(e);
 });
 const done=(e,cancel)=>{
  if(app.stick?.id===e.pointerId){app.stick=null;$('knob').style.transform='';s.dir=at(0,0)}
  if(app.attack&&!app.attack.key&&app.attack.code===e.pointerId)releaseAttack();
  if(app.aim&&!app.aim.key&&app.aim.code===e.pointerId)cancel?stopAim():release();
  if(app.tap?.id===e.pointerId){
   if(!cancel&&!app.aim&&!freeze()&&hypot(app.tap.x-e.clientX,app.tap.y-e.clientY)<14)clickWorld(e);
   app.tap=null;
  }
 };
 window.addEventListener('pointerup',e=>done(e,false));window.addEventListener('pointercancel',e=>done(e,true));
 window.addEventListener('blur',stop);
 canvas.addEventListener('wheel',e=>{
  if(freeze())return;e.preventDefault();conf.zoom=clamp(conf.zoom+Math.sign(e.deltaY),0,2);v.zoom=[.79,1,1.3][conf.zoom];save();
 },{passive:false});
 for(const id of ['map','log','settings','pick','book','match'])$(id).onclick=()=>menu(s.match&&id==='pick'?'book':id);
 $('guidebtn').onclick=()=>menu('book');
 $('dismiss').onclick=()=>$('hud').classList.add('compact');
 $('reset').onclick=reset;
 $('shuttle').onclick=()=>{if(s.match&&!freeze()&&s.ride()){stop();motion.reset();repaint()}};
 $('sound').onclick=()=>audio(conf.audio>0?0:1);
 $('close').onclick=()=>menu('');
 $('report').onclick=()=>menu('log');
 $('dialog').onclick=e=>{if(e.target===$('dialog'))menu('')};
 $('content').onclick=e=>action(e).catch(notify);
 $('content').addEventListener('keydown',focusOption);
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{
  stop();last=0;acc=0;perfN=perfS=0;motion.reset();aid.run(!freeze());
 });
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();app.busy=true;$('load').hidden=false;$('state').textContent='正在等待显卡恢复'});
 canvas.addEventListener('webglcontextrestored',()=>{app.busy=false;motion.reset();acc=0;resize();repaint();$('load').hidden=true;last=0});
}
function move(){
 const pressed=(a,b)=>keyDown.has(a)||keyDown.has(b);
 const dx=+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft'),dz=+pressed('KeyS','ArrowDown')-pressed('KeyW','ArrowUp');
 s.dir=app.stick?.dir||at(dx,dz);
 if(s.walkTo&&s.walkTo.hp>0&&dist(s.p,s.walkTo)<s.attackRange()*.93&&s.visible(s.p,s.walkTo)){
  s.paths=[];s.goal=null;s.walkTo=null;
 }
 s.advance();
 if(!s.p.hp||s.result){releaseAttack();if(app.aim)stopAim()}
}
function loop(now){
 if(freeze()){last=0;raf=requestAnimationFrame(loop);return}
 const seconds=last?(now-last)/1000:1/60;last=now;
 try{
 acc+=clamp(seconds,0,.19);
 // A refresh can land a floating-point ulp before a tick. Use the
 // same 1 ns tolerance for both the step and the last-pair capture.
 const eps=1e-9;
 while(acc+eps>=step){
  if(acc+eps<2*step)motion.capture(s);
  move();acc=max(0,acc-step);
 }
 if(app.aim?.key&&app.aim.slot&&!app.aim.point&&isFinite(view.x)&&now-app.aim.started>145)moveAim({clientX:view.x,clientY:view.y});
 repaint(motion.sample(s,acc/step,seconds));
 if(s.outcome&&!app.settled){
  app.settled=true;releaseAttack();if(app.aim)stopAim();menu('result');
 }
 if(s.result&&!app.settled&&s.t>=s.finishAt+30){app.settled=true;menu('match')}
 }catch(e){notify(e);return}
 if(seconds>0&&seconds<1.2){
  perfS+=seconds;perfN++;
  if(perfS>=2.35){
   v.fps=perfN/perfS;
   if(conf.tier<0&&!pending&&!app.aim&&!s.active&&now>nextAdapt){
    const fps=v.fps;
    if(fps<39&&v.tier>0){
     setTier(v.tier-1,true).catch(notify);v.helped=0;
    }else if(fps<29&&v.tier===0&&v.scale>.72){v.scale*=.87;resize();nextAdapt=now+6400}
    else if(fps>56){v.helped++;if(v.helped>=4){v.helped=0;if(v.scale<.999){v.scale=min(1,v.scale/.87);resize();nextAdapt=now+6400}else if(v.tier<startTier())setTier(v.tier+1,true).catch(notify)}}
    else v.helped=0;
   }
   perfS=perfN=0;
  }
 }
 raf=requestAnimationFrame(loop);
}
async function start(){
 initIcons();const hero=ids().includes(params.get('hero'))?params.get('hero'):'printer';
 if(params.get('demo')==='repair')return closeup(choice(params.get('subject'))?.key||hero,conf.tier<0?startTier():conf.tier,aid,notify);
 const where=clamp(parseInt(params.get('zone'),10)||0,0,jumps.length-1);
 $('state').textContent='装配十位同事与两侧兵线';
 v=app.v=new CampusView($('world'));listen();
 await setHero(hero,where,params.get("mode")==="match");
 const camp=s.wild.find(q=>q.site.code===params.get('camp')&&q.site.owner!=='bot');
 if(!s.match&&camp){s.jump(approach(camp.site),false);s.select(camp,true);app.lastTick=-1;repaint()}
 else if(visit(s,params.get('shot'))){app.lastTick=-1;repaint()}
 if(['red','blue'].includes(params.get('route')))s.track=params.get('route');
 if(Object.hasOwn(layers,params.get('layer'))){s.mapLayer=params.get('layer');menu('map')}
 if(ids().includes(params.get('duel'))&&params.get('duel')!==hero){
  app.comparison=comparison(hero,s.p.level,{foe:params.get('duel'),level:Number(params.get('level')),gap:Number(params.get('gap')),gear:Number(params.get('gear'))});
  menu('duel');
 }
 $('load').hidden=true;
 if(!s.match&&!isTouch())$('combo-hint').textContent='点地移动　空格普攻　Q E R 施法　查看技能学连招';
 nextAdapt=performance.now()+4600;
 window.office99={get sim(){return s},view:v,app,step:n=>{motion.reset();acc=0;for(let j=0;j<n;j++)move();repaint()},
  freeze:()=>{cancelAnimationFrame(raf);raf=null},resume:()=>{if(!raf){last=0;raf=requestAnimationFrame(loop)}},
  snapshot:()=>({pointer:pointer.state(),id:s.id,p:pos(s.p),hp:s.p.hp,t:s.t,label:s.label(),acts:s.stats.acts,aim:v.held,menu:app.menu,
   selected:s.selected?.title,log:s.log.slice(0,5),render:v.inspect(),options:{...conf},audio:aid.inspect(),errors:app.errors})};
 raf=requestAnimationFrame(loop);
}
start().catch(notify);
