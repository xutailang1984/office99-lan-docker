// Interactive inspection uses the same wounds, rig and return timing as the field.
// Hold health between test pulses so passive regeneration cannot move the comparison.
import {table} from './soundstage.js';
import {localLink} from './visits.js';
import {at,clamp,HZ} from '../lineup/practice.js';
import {exhibits,choice,fixtureHp,placeExhibit,sizeExhibit,dent,groundFor} from './exhibits.js';
import {Campus,ids,wound,hpStage} from './battle.js';
import {CampusView} from './view.js';
import {$,glyph,modes} from './ui.js';
const {max,min,abs}=Math;
export async function closeup(initial,tier,aid,notify){
 document.title='Office99 · 受击与复原';
 const gl=$('world'),stage=$('play'),pad=document.createElement('section');
 $('hud').hidden=$('overlay').hidden=true;
 gl.setAttribute('aria-label','拖动旋转，滚轮缩放，方向键改变视角');
 gl.classList.add('rotor');pad.id='clinic';
 stage.append(pad);
 const crew=ids();
 pad.innerHTML=`<header class="web-header"><div class="rail">
 <div class="brand"><strong aria-hidden="true">99</strong><span>办公室的99夜<small>OFFICE / 99N</small></span></div>
 <span class="context">模型预览</span><div class="top-right"><span id="quality-name" aria-live="polite"></span><button class="action tool" id="detail" title="切换画质" aria-describedby="quality-name">切换画质</button>
 <a class="action quiet" id="back-garden" href="${localLink({})}">返回花园</a></div></div></header>
 <div class="inspect-grid">
  <div class="inspect-title"><div><h1>受击近景</h1><div class="spin">拖动旋转　·　每次变化 17% 生命</div></div>
  <a class="action" id="to-garden" title="前往花园试招">花园试招</a></div>
  <section class="plate">
   <div class="subject"><small id="job"></small><select class="quality-select" id="identity" aria-label="切换英雄、建筑、小兵、野怪和道具"></select></div>
   <div class="pulse"><div><b>生命值　<span id="percent"></span></b><span id="status" role="status"></span></div>
    <div id="gauge"><span></span><em id="bank"></em><i></i><i></i><i></i><i></i></div></div>
   <div class="doses"><button class="action tool" id="knock">重击一次</button><button class="action tool" id="mend">治疗一次</button><button class="action tool" id="renew">全部复原</button></div>
   <div class="audio-control"><span>音效</span><button class="action icon-action" type="button" id="dose-snd" title="切换音效" aria-label="音效" aria-pressed="false">${glyph('mute')}</button></div>
  </section>
  <div id="portrait-stage"><div id="dial"><button class="action icon-action" id="minus" aria-label="缩小">−</button><button class="action icon-action" id="pivot" title="还原视角" aria-label="还原视角">${glyph('reset')}</button><button class="action icon-action" id="plus" aria-label="放大">＋</button></div></div>
  <div id="lineup" role="group" aria-label="选择测试英雄">${crew.map(id=>`<button type="button" class="portrait" data-ui-kind="choice-card" data-art="${id}"
   aria-label="${O99_ROSTER.heroes[id].name}" title="${O99_ROSTER.heroes[id].name}"><img alt="" draggable="false" src="${O99_FACES[id]}"><b>${O99_ROSTER.heroes[id].name}</b></button>`).join('')}</div>
 </div>`;
 $('portrait-stage').prepend(gl);
 const v=new CampusView(gl),stand=table(v);
 const list=(label,entries)=>'<optgroup label="'+label+'">'+entries.map(([key,title])=>'<option value="'+key+'">'+title+'</option>').join('')+'</optgroup>';
 $('identity').innerHTML=list('英雄',crew.map(id=>[id,O99_ROSTER.heroes[id].name]))+
  ['蓝方','红方','野区','道具'].map(area=>list(area,exhibits.filter(v=>v.area===area).map(v=>[v.key,v.title]))).join('');
 let fixture=null,subject,extent,activeKey=initial;
 const near=v.near.bind(v);
 v.near=obj=>obj?.kind&&fixture?obj===subject:near(obj);
 const rigOptions=Array.from(pad.querySelectorAll('[data-art]'));
 let s,busy=true,volume=false,steps=0,pan=null,yaw=.67,pitch=.31,zoom=1,acc=0,last=0,signal='';
 function show(){
  if(!s||busy)return;
  const a=subject,ar=v.aspect;
  const span=max(extent.wide,extent.height*ar)/zoom;
  const dy=.24*extent.height/5.33;
  v.draw(s,null,[a.x,a.z,span,(fixture?extent.top/2:1.26)-dy,yaw,pitch,true]);
  const rank=fixture?hpStage(a):v.model.damageRank;
  const shield=fixture?0:Math.round(100*(a.perks?.reserve||0)/a.max);
  const str=shield+'/'+steps+'/'+rank+'/'+!!v.returns;
  if(signal===str)return;
  signal=str;
  const pct=fixture?fixtureHp[steps]:Math.round(100*a.hp/a.max);
  $('gauge').firstElementChild.style.width=pct+'%';$('percent').textContent=pct+'%';
  $('bank').style.width=shield+'%';$('bank').style.left=pct+'%';
  $('status').textContent=shield?'护盾 +'+shield+'%':fixture?['外壳完整','局部缺损','重度破损','已击破'][rank]:rank>wound(a)?'正在回填':rank?'缺损 '+rank+' 层':'肩部与道具完整';
  $('knock').disabled=steps>=(fixture?3:4);$('mend').disabled=$('renew').disabled=steps===0;
 }
 function resize(){v.resize();show()}
 function updateSound(event){if(volume)aid.play(event.name,event.volume,event.pitch,0)}
 async function load(id,level=v.tier){
  busy=true;pan=null;signal='';
  const piece=choice(id);
  if(!!piece!==!!fixture||(piece&&fixture&&steps===3&&id!==activeKey))steps=0;
  const next=new Campus(piece?'printer':id,{place:piece?at(20.2,10):at(11,10),settle:false,bots:false,emit:updateSound});
  next.rescue=0;next.p.d=at(0,1);
  Object.assign(next.dummies[0],at(24,11));
  if(!piece){
   if(id===activeKey&&s){
    next.p.hp=s.p.hp;
    if(s.p.perks?.reserve)next.p.perks={reserve:s.p.perks.reserve};
   }else next.p.hp=next.p.max*(100-steps*17)/100;
  }
  const actor=piece?placeExhibit(next,piece,at(11,10),steps):next.p;
  await v.prepare(next,level);
  v.model.angle= -Math.PI;
  s=next;subject=actor;fixture=piece;activeKey=id;
  const rig=v.rigs.get(actor.id);
  if(piece)rig.face=undefined;
  extent=piece?sizeExhibit(rig,subject):{wide:3.48,height:5.33};
  stand.visible=!!piece;
  stand.extent=max(extent.height*.93,extent.wide*1.2);
  pad.classList.toggle('fixture',!!piece);
  pad.querySelector('.spin').textContent=piece?'拖动旋转　·　连续重击三次可击破':id==='courier'?'治疗跨档先充盾 · 每次 17%':'拖动旋转　·　每次变化 17% 生命';
  for(const btn of rigOptions)btn.setAttribute('aria-pressed',btn.dataset.art===id?'true':'false');
  $('job').textContent=(piece?piece.area:O99_ROSTER.roles.find(r=>r.pair.includes(s.id)).name)+'　/　切换对象';
  $('identity').value=id;
  $('mend').textContent=piece?'退回一层':'治疗一次';
  $('quality-name').textContent=modes[v.tier];
  $('to-garden').href=localLink(piece?groundFor(piece):{hero:id});
  busy=false;last=0;acc=0;
  resize();
 }
 function dose(n){
  if(busy)return;
  if(fixture){
   const target=clamp(steps+n,0,3);
   if(target===steps)return;
   steps=target;
   if(n>0){dent(s,subject,steps);show()}
   else{switchTo(activeKey);if(volume)aid.play('latch',.45,.78)}
   return;
  }
  const target=clamp(steps+n,0,4);
  if(target===steps)return;
  const p=s.p,amount=p.max*abs(target-steps)*.17;
  if(n>0)s.harm(p,amount,'true','陪练重击',s.dummies[0]);
  else{s.heal(p,amount);s.sound('sip',p,.67,.82)}
  steps=target;
  show();
 }
 function adjust(k){zoom=clamp(zoom*k,.72,1.68);show()}
 function reset(){yaw=.67;pitch=.31;zoom=1;show()}
 function switchTo(id,tier){if(!busy)load(id,tier).catch(notify)}
 for(const btn of rigOptions)btn.onclick=()=>switchTo(btn.dataset.art);
 $('identity').onchange=e=>switchTo(e.currentTarget.value);
 $('detail').onclick=()=>switchTo(activeKey,(v.tier+1)%3);
 $('plus').onclick=()=>adjust(1.16);$('minus').onclick=()=>adjust(1/1.16);$('pivot').onclick=reset;
 $('dose-snd').onclick=()=>{
  volume=!volume;aid.enable(volume);aid.run(volume&&!document.hidden);
  $('dose-snd').innerHTML=glyph(volume?'loud':'mute');
  $('dose-snd').setAttribute('aria-pressed',String(volume));
  if(volume)aid.play('latch',.52,.92);
 };
 $('knock').onclick=()=>dose(1);$('mend').onclick=()=>dose(-1);$('renew').onclick=()=>dose(-4);
 gl.oncontextmenu=e=>e.preventDefault();
 gl.onwheel=e=>{e.preventDefault();adjust(Math.exp(-clamp(e.deltaY,-210,210)*.0017))};
 gl.onpointerdown=e=>{if(pan||busy)return;pan={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};gl.setPointerCapture(e.pointerId)};
 gl.onpointermove=e=>{
  if(!pan||pan.id!==e.pointerId)return;
  yaw=pan.yaw-(e.clientX-pan.x)*5/min(v.w,v.h);
  pitch=clamp(pan.pitch+(e.clientY-pan.y)*2.8/v.h,.18,1.18);show();
 };
 gl.onlostpointercapture=gl.onpointercancel=gl.onpointerup=e=>{if(pan?.id===e.pointerId)pan=null};
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||busy||e.target.tagName==='SELECT')return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?.105:-.105;
  if(e.key==='ArrowUp'||e.key==='ArrowDown')pitch=clamp(pitch+(e.key==='ArrowUp'?.05:-.05),.18,1.18);
  if(e.repeat)return;
  if(e.code==='KeyQ')dose(1);if(e.code==='KeyE')dose(-1);if(e.code==='KeyR')dose(-4);
 });
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{last=0;aid.run(volume&&!document.hidden)});
 gl.addEventListener('webglcontextlost',e=>{e.preventDefault();busy=true;$('load').hidden=false;$('state').textContent='正在等待显卡恢复'});
 gl.addEventListener('webglcontextrestored',()=>{busy=false;resize();$('load').hidden=true;last=0});
 if(location.protocol!=='file:')for(const id of ['to-garden','back-garden']){
  $(id).onclick=e=>{e.preventDefault();history.pushState(null,'',e.currentTarget.href);location.reload()};
 }
 await load(initial,tier);
 $('load').hidden=true;
 window.office99={get sim(){return s},view:v,snapshot:()=>({id:activeKey,hp:subject.hp/subject.max,reserve:(subject.perks?.reserve||0)/subject.max,yaw,pitch,zoom,steps,rank:fixture?hpStage(subject):v.model.damageRank,render:v.inspect(),busy})};
 function frame(t){
  if(!busy&&!document.hidden){
   acc+=min(.18,last?(t-last)/1000:0);
   let render=false;
   while(acc>=1/HZ){
    if(fixture){s.t++;s.cleanup();s.hits=s.hits.filter(h=>s.t-h.t<32)}
    else{
     // Hold both parts of the battery. Idle regen must not silently fill
     // a shield between two manually requested seventeen-percent pulses.
     const p=s.p,prev=p.hp,reserve=p.perks?.reserve||0;s.advance();p.hp=prev;
     if(p.perks)p.perks.reserve=reserve;
    }
    acc-=1/HZ;render=true;
   }
   if(render)show();
  }
  last=t;requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
