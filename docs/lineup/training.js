/* Local practice controls. No input, telemetry, account or storage is sent anywhere. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const modal=$('#dojo'),map=$('#dojoMap'),canvas=$('#dojoCanvas'),tray=$('#arenaKeys'),stick=$('#stick');
const {heroes:H,roles}=O99_ROSTER,{glyph}=O99_GLYPHS,ids=roles.flatMap(r=>r.pair);
const plain=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4m-8 4v10M8 5l8 4"/></svg>`;
const burst=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M13 2 5 14h6l-1 8 9-13h-7z"/></svg>`;
const keynames=['空格','Q','E','R','F'];
const actions=['Space','KeyQ','KeyE','KeyR','KeyF'];
const moves=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD','KeyW','KeyS'];
const set=(el,v)=>{if(el.textContent!==String(v))el.textContent=v};
const pressed=(el,b)=>el.setAttribute('aria-pressed',String(b));

function connect(foley,onReturn){
 const keyboard=new Set(),bars=[],textPool=[],voice=()=>foley.inspect();
 let failedSwitch=false,run,view,quality='auto',zoom='auto',adapted=false,lean=false;
 let paused=false,help=false,raf=0,prev=null,lastPaint=0,carry=0,loading=false,token=0,activeId,drag,joy,holding,tapped=null,needsAim=false;
 let rate=null,frameCosts=[],measureAt=0;
 let buffered=null,frameN=0,stamp=0,lowRuns=0,reduced=false,forcedHint=false,statsStamp=-1,soundWarn='';
 const options={mobileEnemy:false,assist:false};
 const input={x:0,z:0},buttons=[],floatLayer=$('#dojoWords');
 const htmlNames=ids.map(id=>`<option value="${id}">${H[id].name}</option>`).join('');
 $('#dojoHero').innerHTML=htmlNames;
 function enabled(){return modal.open&&run&&!help&&!paused&&!run.ended&&!loading&&!document.hidden}
 function alive(){return modal.open&&!document.hidden&&!loading&&!!run}
 function cancelInputs(){
  const wasAiming=!!drag;
  keyboard.clear();input.x=input.z=0;
  if(run){run.dir={x:0,z:0};run.held=false}
  drag=joy=tapped=holding=buffered=null;needsAim=false;
  stick.classList.remove('active');stick.querySelector('i').style.transform='';
  for(const b of buttons)b.el.classList.remove('press','targeting');
  if(wasAiming)clearAim();
 }
 function stop(){
  if(raf)cancelAnimationFrame(raf);raf=0;prev=null;lastPaint=0;carry=0;
  foley.clear();cancelInputs();
 }
 function resume(){
  if(raf||!enabled())return;
  prev=null;lastPaint=0;carry=0;stamp=0;frameN=0;frameCosts=[];measureAt=0;lowRuns=0;
  foley.run(true);raf=requestAnimationFrame(frame);
 }
 function gauge(){
  const el=$('#dojoRate');
  const label=(reduced?'省电':'精细')+'　'+canvas.width+' × '+canvas.height;
  const current=rate&&rate.w===canvas.width&&rate.h===canvas.height&&rate.light===reduced;
  set(el,loading?'准备训练画面…':label+'　'+(current?'约 '+rate.fps+' 帧/秒　95% 帧间隔 ≤ '+rate.p95+' 毫秒':'连续训练约 2 秒后可查看帧率'));
 }
 function mode(){
  gauge();
  const sound=voice();
  pressed($('#liveFx'),sound.on);pressed($('#liveSong'),sound.music);
  for(const [selector,value]of [['#dojoFx',sound.on],['#dojoMusic',sound.music],['#dojoBot',options.mobileEnemy],['#dojoCd',options.assist]])pressed($(selector),value);
  $('#dojoLevel').value=quality;$('#dojoZoom').value=zoom;
  const info=run?.stats;
  if(info){
   const parts=Object.entries(info.damageBy).map(([k,v])=>`${k} ${Math.round(v)}`);
   $('#dojoBreakdown').textContent=[info.badges.length?'已达成　'+info.badges.join('、'):'本轮还没有完成挑战',parts.join('　'),'治疗 '+Math.round(info.restored)+'　格挡 '+Math.round(info.blocked)+'　受到 '+Math.round(info.received)].filter(Boolean).join('\n');
  }
 }
 function updateOptions(nextOn=false){
  const wait=run?.ended||paused;
  const mask=$('#dojoMask');
  mask.hidden=!wait||help;
  if(wait){
   set(mask.querySelector('strong'),run?.ended?(run.stats.finished?'完成 · '+run.task[0]:run.p.hp?'已清场':'本轮倒下'):'已暂停');
   set(mask.querySelector('p'),[run.task[2],run.stats.badges.length?'已达成　'+run.stats.badges.join(' · '):''].filter(Boolean).join('　'));
   set($('#dojoAgain'),run.ended?'再练一轮':'继续训练');
  }
  const b=$('#dojoPause');set(b,paused?'继续':'暂停');b.setAttribute('aria-label',paused?'继续训练':'暂停训练');
  b.disabled=!!run?.ended;
  $('#dojoConfig').hidden=!help;
  modal.classList.toggle('in-config',help);
  for(const el of all('.arena-head,.dojo-task,#dojoPanel,#dojoMap'))el.inert=help;
  if(help){mode();$('#dojoCloseCfg').focus({preventScroll:true})}
  if(enabled()&&nextOn)resume();
 }
 function pause(value){
  if(!modal.open||!run||run.ended||loading)return;
  paused=value;
  if(value)stop();
  updateOptions(!value);
 }
 function menu(open){
  help=open;
  if(open)stop();
  updateOptions(!open);
  if(open)$('#dojoConfig').scrollTop=0;
  if(!open)$('#dojoMenu').focus({preventScroll:true});
 }
 function setup(){
  const {id,h}=run;
  $('#dojoHero').value=id;$('#dojoFace').src=O99_PHOTOS[id];
  modal.style.setProperty('--accent',h.color);
  const role=roles.find(r=>r.pair.includes(id));
  set($('#dojoTitle'),'四级 · '+role.name);
  set($('#dojoGoal'),run.task[0]);set($('#dojoCombo'),run.task[1]);set($('#dojoAbout'),h.name+' · '+h.role);
  $('#dojoMoves').innerHTML=h.skills.map((v,i)=>`<div><span>${glyph(id,i)}</span><div><b>${v.name}</b> <em>${i===0?'被动':keynames[i]+'　'+v.cd+' 秒　'+v.cost+' 法力'}</em><p>${v.summary}</p></div></div>`).join('');
  $('#dojoTrait').innerHTML=glyph(id,0)+'<b>'+h.skills[0].name+'</b>';
  tray.innerHTML='';buttons.length=0;
  for(const slot of [4,1,2,3,0]){
   const skill=run.getCast(slot),el=document.createElement('button');
   el.className='cast-key cast-'+slot;el.dataset.cast=slot;el.type='button';
   el.setAttribute('aria-label',skill.name+'（'+keynames[slot]+'）');
   el.title=skill.name+(slot>0&&slot<4?' · '+skill.summary:'');
   el.innerHTML=`<span class="medal">${slot===4?burst:slot===0?plain:glyph(id,slot)}<em></em><b>${keynames[slot]}</b></span><strong></strong>`;
   tray.append(el);buttons[slot]={el,text:el.querySelector('strong'),timer:el.querySelector('em'),name:skill.name,slot};
   bindSkill(el,slot);
  }
  frameN=0;statsStamp=-1;tapped=null;soundWarn='';
 }
 function soundCue(e){
  const pan=Math.max(-.84,Math.min(.84,((e.x??0)-(view?.cx||0))*.106));
  foley.play(e.name,e.volume,e.pitch,pan);
 }
 function currentLow(){return quality==='light'||quality==='auto'&&(lean||adapted)}
 // Prepare the smaller mesh while the simulation, held inputs and score continue.
 async function downshift(){
  const request=token;
  adapted=true;lowRuns=0;
  try{
   const applied=await view.load(activeId,true);
   if(!applied||token!==request||!modal.open)return;
   reduced=true;
   if(!currentLow()){build(false);return}
   rate=null;forcedHint=true;render(true);
  }catch(e){
   if(token!==request||!modal.open)return;
   adapted=false;failedSwitch=true;
   run.info('省电模型载入失败，继续使用原画质',2);
   console.warn('Quality change skipped',e);
  }
 }
 async function build(reset=true){
  const request=++token;
  stop();loading=true;
  if(reset){
   rate=null;
   run=new O99.Drill(activeId,{...options,emit:soundCue});
   paused=false;setup();mode();
  }
  $('#dojoMask').hidden=true;
  set($('#dojoCaption'),'准备天台…');
  if(!modal.open)return;
  try{
   view??=new O99.Rooftop(canvas);view.zoom=zoom;view.trackAim=true;
   const low=currentLow();
   const ok=await view.load(activeId,low);
   if(!ok||request!==token||!modal.open)return;
   reduced=low;loading=false;rate=null;
   render(true);updateOptions(true);
  }catch(e){
   if(!modal.open||request!==token)return;
   console.error('Training view unavailable',e);loading=false;paused=true;
   set($('#dojoCaption'),'此设备无法启动实操，可返回查看技能定格图');
   $('#dojoMask').hidden=true;
  }
 }
 function open(id,low){
  if(modal.open)return;
  activeId=id;help=false;paused=false;
  lean=!!low;adapted=failedSwitch=false;lowRuns=0;forcedHint=false;
  document.body.classList.add('dojo-open');
  modal.showModal();modal.focus({preventScroll:true});
  build();
 }
 function close(){
  if(!modal.open)return;
  token++;stop();help=paused=loading=false;
  modal.close();document.body.classList.remove('dojo-open');onReturn();
 }
 function updateDir(){
  if(!run)return;
  const f=k=>Number(keyboard.has(k));
  const x=f('KeyD')+f('ArrowRight')-f('KeyA')-f('ArrowLeft'),z=f('KeyS')+f('ArrowDown')-f('KeyW')-f('ArrowUp');
  run.dir=x||z?{x,z}:{x:input.x,z:input.z};
  if(Math.hypot(run.dir.x,run.dir.z)>.05){run.start();run.goal=null}
 }
 function frame(ts){
  raf=0;if(!enabled())return;
  const delta=Math.max(0,Math.min(225,ts-(prev??ts)));prev=ts;carry+=delta;
  while(carry+1e-5>=1000/O99.HZ&&!run.ended){
   if(buffered){run.held=false}
   run.advance();
   if(buffered){
    if(run.t>buffered.until){buffered=null;run.info('等待时间过长，请再次按下')}
    else if(!run.active&&!run.p.motion&&!run.marks.show){
     const {slot,aim}=buffered;buffered=null;fire(slot,aim);
    }
    if(!buffered)run.held=holding!=null||keyboard.has('Space');
   }
   carry-=1000/O99.HZ;
  }
  if(!lastPaint||ts-lastPaint>=(reduced?1000/30:1000/60)-1.2||run.ended){
   render();lastPaint=ts;
   if(!stamp)stamp=ts;
   if(measureAt){frameCosts.push(ts-measureAt);frameN++}
   measureAt=ts;
   if(ts-stamp>1900&&frameN>0){
    const fps=1000*frameN/(ts-stamp);
    frameCosts.sort((a,b)=>a-b);
    rate={w:canvas.width,h:canvas.height,light:reduced,fps:Math.round(fps*10)/10,p95:Math.round(frameCosts[Math.ceil(.95*frameN)-1]*10)/10};
    frameCosts.length=0;
    if(quality==='auto'&&!adapted&&!failedSwitch&&!reduced&&fps<25)lowRuns++;else lowRuns=0;
    if(lowRuns>=2)downshift();
    frameN=0;stamp=ts;
   }
  }
  if(run.ended){stop();updateOptions();return}
  if(enabled())raf=requestAnimationFrame(frame);
 }
function floaters(){
  let n=0;
  const show=(x,y,title,className,alpha=1)=>{
   if(x<0||y<0||x>view.w||y>view.h)return;
   if(!textPool[n]){
    const el=document.createElement('b');floatLayer.append(el);textPool[n]=el;
   }
   const v=textPool[n++];v.hidden=false;v.className=className;
   v.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-50%)';
   v.style.opacity=alpha;set(v,title);
  };
  let i=0,barCount=0;
  const arrange=[];
  for(const u of run.everyone){
   if(u.hp<=0)continue;
   const ally=u.side==='ally',camp=u.kind==='camp',self=u===run.p;
   const coord=view.pixel(u,camp?2.53:self?3.13:2.84);
   const label=run.status(u);
   if(!self&&ally)i++;
   if(!camp&&!self&&coord.x>=-5&&coord.x<view.w+5){
    let row=bars[barCount];
    if(!row){
     row=document.createElement('span');row.innerHTML='<i></i>';
     floatLayer.append(row);bars[barCount]=row;
    }
    barCount++;
    const w=Math.max(32,Math.min(74,view.w/view.span*1.59));
    let y=coord.y-4;
    const x=Math.max(w/2+6,Math.min(view.w-w/2-4,coord.x));
    const ground=view.pixel(u,0);
    row.hidden=ground.y<-4||ground.y>view.h+65;
    y=Math.max(10,Math.min(view.h-7,y));
    for(let j=0;j<4;j++){
     if(!arrange.some(p=>Math.abs(x-p.x)<w+10&&Math.abs(y-p.y)<10))break;
     y=y>21?y-11:y+12;
    }
    arrange.push({x,y});
    row.className='life-strip '+(ally?'friend':'foe')+(run.selected===u||run.preferred===u?' focus':'');
    row.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-50%)';
    row.style.width=Math.round(w)+'px';
    row.firstElementChild.style.transform='scaleX('+Math.min(1,u.hp/u.max)+')';
    row.firstElementChild.style.background=run.t-u.hit<3?'#fff':'';
    coord.y=y-16;coord.x=x;
   }
   if(label)show(coord.x,coord.y,label,'state '+(ally?'ours':'theirs'));
   else if(!run.started&&!self){
    const desc=ally?'队友 '+i:camp?'纸堆':'';
    if(desc)show(coord.x,coord.y-3,desc,ally?'ours state':'neutral state');
   }
  }
  for(let j=barCount;j<bars.length;j++)bars[j].hidden=true;
  const seen={};
  for(const f of run.aura){
   if(f.type!=='text')continue;
   const x=(run.t-f.from)/(f.to-f.from),idx=seen[f.target]||0;
   seen[f.target]=idx+1;
   const coord=view.pixel(f.a,2.05+.57*x);
   show(coord.x+Math.sin(f.from+f.target)*14+(idx%2?22:-18),coord.y-22-25*x-19*(idx>>1),f.text,'amount '+f.kind,Math.min(1,(1-x)*4));
  }
  for(;n<textPool.length;n++)textPool[n].hidden=true;
 }
 function clearAim(){
  // A release can precede the next tick, including when the tab has just
  // become hidden. Update the back buffer and both captions together.
  statsStamp=-1;
  if(!view||!modal.open||loading||!run||view.renderer.getContext().isContextLost())return;
  render(false,true);
 }
 function render(reset=false,clearing=false){
  if(!clearing&&!alive())return;
  let preview=null;
  if(drag&&drag.slot>0&&!drag.cancel)preview=run.aimInfo(drag.slot,drag.aim);
  // The second tap to choose a third corner is armed in the HUD only.
  if(view.zoom!==zoom)view.zoom=zoom;
  view.lockCamera=!!(preview&&drag.onMap);
  view.draw(run,preview,reset);floaters();
  if(statsStamp!==run.t||reset||drag||needsAim){
   statsStamp=run.t;hud(preview);
  }
 }
 function hud(preview=null){
  const {stats:st,p,marks:m,t}=run;
  const meter=(q,x,cap)=>{
   $(q+' i').style.width=100*x/cap+'%';set($(q+' span'),Math.ceil(x)+' / '+Math.round(cap));
  };
  meter('.vitals .hp',p.hp,p.max);meter('.vitals .mp',run.mana,run.self.mana);
  const totals=all('#totals b');[st.hurt,st.restored,st.blocked].forEach((v,i)=>set(totals[i],Math.round(v)));

  set($('#dojoBadge'),st.finished?'✓ 已完成':'训练目标');
  modal.classList.toggle('completed',st.finished);
  set($('#dojoState'),run.label().replace('连线','同频'));
  set($('#dojoCC'),run.status(p));
  let hint=run.task[2];

  if(m.ticket)hint='按一技能回到票根，控制期间无法返程。';
  if(m.corner)hint='借力点已亮，排气之后再按二技能折出。';
  if(m.show)hint='保持站立，走动会打断下一排。';
  if(m.pin&&!m.heel)hint='拉开后侧跳，脚印会自动成为第三个点。';
  if(m.desk&&!m.belt)hint='站在工位里按住普攻，攒满三齿再开大。';
  if(m.guard)hint='保持正面，存档后前顶可以回血。';
  if(st.finished)hint='本轮达成　'+st.badges.join(' · ');
  if(drag){
   const ally=preview?.type==='friend'&&preview.target;
   const who=ally?(ally===p?'选中自己':'选中队友 '+ally.id)+'，':'';
   hint=drag.cancel?'松开取消施法':drag.moved?who+'松手施放，拖回圆心取消。':run.getCast(drag.slot).summary||'向场地方向拖动，松手使用。';
  }
  const cap=run.noteEnd>t?run.note:'';
  // A valid target needs only its light. Keep instructions beside the controls.
  const text=soundWarn||(drag?preview?.reason||'':cap);
  set($('#dojoCaption'),text);
  set($('#dojoMessage'),hint);
  const gap=options.assist?'快冷':'标准';
  set($('#dojoAssist'),(options.mobileEnemy?'移动':'定点')+' · '+gap+' · '+(reduced?'省电':'精细'));
  for(const it of buttons){
   const {slot,el,name,text:tag,timer}=it,cd=run.cooldown(slot),rec=run.reCast(slot);
   const n=run.getCast(slot);
   set(tag,drag?.slot===slot&&drag.cancel?'松手取消':rec||name);el.classList.toggle('again',!!rec);
   const blocked=slot>0&&(cd>0||!rec&&run.mana<n.cost);
   el.classList.toggle('unavailable',blocked);
   const active=slot>0&&run.active?.slot===slot;
   el.classList.toggle('wind',active);
   set(timer,blocked?cd>0?cd>=10?Math.ceil(cd):cd.toFixed(1):'缺蓝':'');
   el.style.setProperty('--wait',slot===0?'0%':Math.min(100,cd/(options.assist?3.3:n.cd||1)*100)+'%');
  }
  if(forcedHint){run.info('已按流畅度切换到省电档',2);forcedHint=false}
 }
 function fire(slot,aim=null,quiet=false){
  if(!enabled())return;
  needsAim=false;
  if(slot>0&&(run.active||run.p.motion)&&!run.marks.show&&!run.p.motion?.forced){
   buffered={slot,aim,until:run.t+O99.ticks(.36)};return true;
  }
  const accepted=run.request(slot,aim,quiet);
  if(!accepted&&slot===3&&activeId==='archer'&&run.marks.pin&&!run.marks.heel&&!aim)needsAim=true;
  if(accepted&&slot>0)run.goal=null;
  statsStamp=-1;return accepted;
 }
 function hold(state){
  if(!run)return;
  run.held=state;
  if(state)fire(0);
 }
 function dragSkill(e){
  if(!drag||drag.id!==e.pointerId)return;
  const x=e.clientX-drag.x,z=e.clientY-drag.y,r=Math.hypot(x,z);
  if(!drag.moved&&r>=10)drag.moved=true;
  const saved=run.aimInfo(drag.slot,null);
  if(!drag.moved)return;
  const wasCancelled=drag.cancel;
  drag.cancel=r<12;drag.el.classList.toggle('targeting',!drag.cancel);
  if(drag.cancel){drag.aim=null;if(!wasCancelled)render();return}
  const gain=Math.min(1,r/(e.pointerType==='mouse'?136:92))*saved.n;
  const point=map.getBoundingClientRect();
  drag.onMap=e.clientY>=point.top&&e.clientY<=point.bottom&&e.clientX>=point.left&&e.clientX<=point.right&&r>174;
  if(drag.onMap)drag.aim=view.ground(e.clientX,e.clientY);
  else drag.aim={x:saved.a.x+x/r*gain,z:saved.a.z+z/r*gain};
  if(wasCancelled)render();
 }
 function bindSkill(el,slot){
  el.addEventListener('contextmenu',e=>e.preventDefault());
  el.addEventListener('pointerdown',e=>{
   if(!enabled()||e.button!==0)return;
   e.preventDefault();needsAim=false;
   if(holding!=null&&slot===0||drag&&slot!==0)return;
   el.setPointerCapture(e.pointerId);el.classList.add('press');
   if(slot===0){holding=e.pointerId;hold(true);return}
   drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,slot,aim:null,moved:false,cancel:false};
   render();
  });
  el.addEventListener('pointermove',e=>dragSkill(e));
  const release=(e,abort=false)=>{
   el.classList.remove('press','targeting');
   if(holding===e.pointerId&&slot===0){holding=null;hold(keyboard.has('Space'));return}
   if(!drag||drag.id!==e.pointerId)return;
   const {aim,cancel}=drag;drag=null;
   if(!abort&&!cancel)fire(slot,aim);
   clearAim();
  };
  el.addEventListener('pointerup',e=>release(e));
  el.addEventListener('lostpointercapture',e=>release(e,true));
  el.addEventListener('pointercancel',e=>release(e,true));
  el.addEventListener('click',e=>{if(e.detail===0)fire(slot)});
 }
 function moveStick(e){
  if(!joy||joy.id!==e.pointerId)return;
  const dx=e.clientX-joy.x,dz=e.clientY-joy.y,size=Math.hypot(dx,dz);
  const max=joy.r,factor=Math.max(max,size,1);
  input.x=dx/factor;input.z=dz/factor;
  stick.querySelector('i').style.transform='translate('+max*input.x+'px,'+max*input.z+'px)';
  updateDir();
 }
 stick.addEventListener('pointerdown',e=>{
  if(!enabled()||joy)return;
  const b=stick.getBoundingClientRect();
  joy={id:e.pointerId,x:b.left+b.width*.5,y:b.top+b.height*.5,r:.307*b.width};
  stick.setPointerCapture(e.pointerId);stick.classList.add('active');moveStick(e);
 });
 stick.addEventListener('pointermove',moveStick);
 for(const n of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(n,e=>{
  if(e.pointerId!==joy?.id)return;
  joy=null;input.x=input.z=0;updateDir();stick.querySelector('i').style.transform='';stick.classList.remove('active');
 });
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('pointerdown',e=>{
  if(!enabled()||drag)return;
  canvas.setPointerCapture(e.pointerId);
  const ground=view.ground(e.clientX,e.clientY);
  const p=canvas.getBoundingClientRect(),x=e.clientX-p.left,y=e.clientY-p.top;
  if(needsAim){fire(3,ground);return}
  const hits=run.everyone.filter(u=>u.hp>0).map(u=>{
   const v=view.pixel(u,u===run.p?1.2:1);
   return {u,r:Math.hypot(x-v.x,(y-v.y)*.8)};
  }).sort((a,b)=>a.r-b.r);
  const nearest=hits[0],actor=nearest?.u;
  if(e.button===0&&nearest?.r<Math.max(19,view.w/view.span*.83)){
   if(actor.side==='ally'){
    if(actor===run.p){run.goal=null;run.selected=null;run.info('取消锁定');return}
    run.preferred=actor===run.preferred?null:actor;
    run.info(run.preferred?'优先队友 '+actor.id:'自动选择队友');return;
   }
   run.selected=run.selected===actor?null:actor;
   run.info(run.selected?'锁定目标':'取消锁定',.9);return;
  }
  run.start();run.goal=ground;tapped=e.pointerId;
 });
 canvas.addEventListener('pointermove',e=>{
  if(tapped===e.pointerId&&enabled())run.goal=view.ground(e.clientX,e.clientY);
 });
 canvas.addEventListener('lostpointercapture',()=>{tapped=null});
function toggleAudio(which){
  try{
   if(which==='fx')foley.enable(!voice().on);
   else foley.tune(!voice().music);
   soundWarn='';mode();
  }catch{soundWarn='音频无法播放，可继续练习';set($('#dojoCaption'),soundWarn)}
 }
 function next(){
  activeId=ids[(ids.indexOf(activeId)+1)%ids.length];build();
 }
 $('#leaveDojo').onclick=close;
 $('#dojoAgain').onclick=()=>run.ended?build():pause(false);
 $('#dojoReset').onclick=()=>build();
 $('#dojoNext').onclick=next;
 $('#dojoHero').onchange=e=>{activeId=e.target.value;e.target.blur();build()};
 $('#dojoPause').onclick=()=>pause(!paused);
 $('#dojoMenu').onclick=()=>menu(true);
 $('#dojoCloseCfg').onclick=$('#dojoApply').onclick=()=>menu(false);
 $('#liveFx').onclick=$('#dojoFx').onclick=()=>toggleAudio('fx');
 $('#liveSong').onclick=$('#dojoMusic').onclick=()=>toggleAudio('music');
 $('#dojoBot').onclick=()=>{options.mobileEnemy=!options.mobileEnemy;mode();build()};
 $('#dojoCd').onclick=()=>{options.assist=!options.assist;mode();build()};
 $('#dojoLevel').onchange=e=>{
  quality=e.target.value;adapted=failedSwitch=false;lowRuns=0;
  if(currentLow()!==reduced||loading)build(false);
 };
 $('#dojoZoom').onchange=e=>{zoom=e.target.value;render(true)};
 $('#dojoConfig').onclick=e=>{if(e.target.id==='dojoConfig')menu(false)};
 modal.addEventListener('cancel',e=>{e.preventDefault();if(help)menu(false);else close()});
 document.addEventListener('visibilitychange',()=>{
  if(!modal.open||!run||loading)return;
  if(document.hidden){if(!paused&&!help)pause(true)}
  else if(view){render();if(enabled())resume()}
 });
 window.addEventListener('blur',()=>{if(modal.open)cancelInputs()});
 // Closing the pause sheet or blurring the hero picker can return
 // focus to the document body while the modal is still active.
 document.addEventListener('keydown',e=>{
  if(!modal.open||e.altKey||e.metaKey||e.ctrlKey||help||e.target.tagName==='SELECT')return;
  if(e.code==='KeyP'){if(!e.repeat)pause(!paused);e.preventDefault();return}
  if(e.code==='KeyT'){if(!e.repeat&&!loading)build();e.preventDefault();return}
  if(!enabled())return;
  const index=actions.indexOf(e.code);
  if(index<0&&!moves.includes(e.code))return;
  e.preventDefault();if(e.repeat)return;
  keyboard.add(e.code);
  if(index===0)hold(true);
  else if(index>0)fire(index);
  else updateDir();
  if(index>=0)buttons[index].el.classList.add('press');
 });
 window.addEventListener('keyup',e=>{
  if(!modal.open||!keyboard.has(e.code))return;
  keyboard.delete(e.code);
  const slot=actions.indexOf(e.code);
  if(slot>=0)buttons[slot].el.classList.remove('press');
  if(slot===0)hold(holding!=null);
  if(moves.includes(e.code))updateDir();
 });
 const resize=new ResizeObserver(()=>{
  if(!view||!alive())return;
  view.resize();render(true);rate=null;stamp=measureAt=frameN=lowRuns=0;frameCosts=[];if(help)gauge();
 });
 resize.observe(map);
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();if(modal.open){pause(true);set($('#dojoCaption'),'图形环境已断开，正在等待恢复')}
 });
 canvas.addEventListener('webglcontextrestored',()=>{if(modal.open)build(false)});
 const inspect=()=>({open:modal.open,paused,help,loading,quality,zoom,rate,options:{...options},audio:voice(),view:view?.info(),game:run?.snapshot()});
 return {open,close,inspect};
}
window.O99_TRAINING={connect};
})();
