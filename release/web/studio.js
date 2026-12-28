'use strict';
(() => {
const $ = id=>document.getElementById(id);
const heroes=window.officeHeroes;
const bosses={
  boss_crab:{name:'加单巨蟹',color:'#ff7143',style:'双钳 · 重击',detail:'两只巨钳依次收紧，跟着身体的下沉，看清重击的节奏。'},
  auditor:{name:'审计巨蟹',color:'#ff476b',style:'红印 · 三连盖章',detail:'头顶的印章开始抬升。观察三处红印，从蓄力、落印到火花散开。'},
  overload:{name:'过载巨蟹',color:'#4ebae5',style:'线圈 · 电流环',detail:'看两侧电圈和扩散的电流。切到侧面，可以看清钳臂的回弹。'},
  boss_shredder:{name:'暴走碎纸机',color:'#ea5e45',style:'齿轮 · 碎纸',detail:'旋转侧身，看进纸口、滚齿与底盘如何配合。'},
  boss_printer:{name:'堵塞打印机',color:'#4ac8c8',style:'出纸口 · 纸浪',detail:'注意顶部纸张和后盖，转到背面查看弱点。'},
  boss_coffee_boiler:{name:'暴走咖啡炉',color:'#ef9653',style:'黄铜 · 咖啡浪',detail:'看铜壶表面随角度变化的高光，以及正面仪表。'},
  boss_stamp_press:{name:'打卡冲压机',color:'#b680ea',style:'打卡 · 冲压',detail:'沿侧面看印章升起，下压后底盘会短暂回弹。'}
};
const staff=Object.fromEntries(['stapler','barista','printer','broadcaster'].map((id,i)=>[id,{
  name:heroes[id].name,color:heroes[id].color,style:'协作守夜 · '+(i+1)+' / '+(i+5)+' 号工位',
  detail:'组队时的队员外观。选择「受击与恢复」，观察肩部方块如何随生命值掉落、拼回。'
}]));
const scenes={
  staff:{items:staff,initial:'stapler',motion:'idle',angle:-.32,label:'PVE  /  守夜队员',hint:'守夜中使用第一人称视角。队友看到的是这套造型。'},
  heroes:{items:heroes,initial:'lecturer',motion:'idle',angle:-.32,label:'联机争霸  /  英雄'},
  bosses:{items:bosses,initial:'auditor',motion:'windup',angle:-.26,label:'PVE  /  首领'},
  camp:{initial:'',motion:'cycle',angle:.41,label:'PVE  /  协作灯广场',name:'守夜营地',style:'倒计时 · 日夜交替',detail:'绕协作灯转一圈，看看夜色下的补给台和文件柜防线。',hint:'昼夜循环已加速，仅演示光照变化。'},
  arena:{initial:'',motion:'cast',angle:0,label:'联机争霸  /  本地压力演示',name:'十人同屏',style:'10 位英雄 · 24 个小兵',detail:'中路有 4 处持续道具和 6 个飞行物。可以关闭技能或切换画质，观察帧率。',hint:'本机驱动角色和特效，不连接房间。帧率不包含对局网络开销。'}
};
const actions={staff:{idle:'待机',run:'奔跑',repair:'受击演示'},heroes:{idle:'待机',run:'奔跑',attack:'普攻',chain:'连招',hit:'受击',q:'Q',e:'E',r:'R'},bosses:{idle:'待机',run:'移动',windup:'蓄力',weak:'弱点',hit:'受击'},camp:{cycle:'循环',day:'白天',night:'深夜'},arena:{cast:'开启技能',run:'关闭技能'}};
const quality=$('quality');
const policy=window.office99Graphics;
const query=new URLSearchParams(location.search);
const start=Object.hasOwn(scenes,query.get('view'))?query.get('view'):'heroes';
const state={view:'',selected:'',action:'',stamp:0,slow:false,yaw:0,zoom:1,spinning:false,closeup:false};
let dirty=true,drag=null,ready=false;
function push(){dirty=true}
window.addEventListener('resize',push);
function pressed(el,on){el.setAttribute('aria-pressed',String(on))}
function move(key) {
  if(!Object.hasOwn(actions[state.view],key))return;
  if(state.view==='heroes'&&state.closeup&&!['idle','hit'].includes(key))focusFace(false);
  window.officeFoley.reset();
  state.action=key;state.stamp++;
  const overlay=$('skills-overlay');
  if(overlay){
    overlay.setAttribute('aria-checked',String(key==='cast'));
    overlay.dataset.move=key==='cast'?'run':'cast';
    overlay.title=key==='cast'?'关闭技能，仅保留移动':'开启技能，展示持续道具和飞行物';
  }else for(const btn of document.querySelectorAll('[data-move]'))pressed(btn,btn.dataset.move===key);
  const h=heroes[state.selected],skill=state.view==='heroes'&&h?.skills[key];
  const solo=state.view==='heroes'&&(key==='attack'||skill);
  const contact=key==='repair'||key==='hit';

  $('hint').textContent=key==='hit'?'左右交替受击，转动展台可以观察侧面动作。':skill?skill.hint:state.view==='heroes'?
    key==='attack'?h.basic.gesture+' · 连续三次出手，看身体和道具的收势。':
    key==='chain'?window.officeChains[state.selected].hint:'按 Q、E、R 试招，选「连招」查看技能配合。':
    scenes[state.view].hint||'首领动作循环展示，印记按展台等比缩小。';
  $('timing').hidden=!solo&&key!=='chain';
  $('beat').hidden=$('timing').hidden&&!contact;
  $('phase').textContent='';
  $('phase').dataset.hit='false';
  $('timing').textContent=solo?'':
    key==='chain'?window.officeChains[state.selected].keys:'';
  push();
}
function centerActor(){
  const rail=$('actors'),active=rail.querySelector('[aria-pressed=true]');
  if(!active||rail.clientWidth>=rail.scrollWidth)return;
  // Keep whole cards on both edges, including rails with an even number of slots.
  const step=active.offsetWidth+parseFloat(getComputedStyle(rail).columnGap);
  const offset=active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2;
  rail.scrollLeft=Math.round(offset/step)*step;
}
function render(scene,id) {
  const current=scenes[scene],table=current.items||{};
  const item=table[id]||current;
  const num=Object.keys(table).indexOf(id)+1;
  document.body.dataset.scene=scene;
  document.body.dataset.presenting=scene==='heroes'?id:'';
  for(const b of document.querySelectorAll('nav button')){
    const active=b.dataset.scene===scene;pressed(b,active);b.classList.toggle('active',active);
    if(active)b.parentElement.scrollLeft=b.offsetLeft-(b.parentElement.clientWidth-b.clientWidth)/2;
  }
  $('info').scrollTop=0;
  $('action-label').hidden=scene==='arena';
  $('action-label').textContent=({heroes:'动作',staff:'受击与恢复',bosses:'动作',camp:'光照',arena:'技能叠加'})[scene];
  $('counter').textContent=current.label;
  $('index').textContent=num?String(num).padStart(2,'0')+' / '+Object.keys(table).length:'';
  $('name').textContent=item.name;
  $('special').textContent=(item.role?item.role+' · ':'')+item.style;
  $('detail').textContent=item.detail||'被动 · '+item.passiveName+'　'+item.passive;
  $('actors').replaceChildren();
  document.querySelector('footer').hidden=!current.items;
  $('closeup').hidden=!current.items;
  for(const [key,h] of Object.entries(table)){
    const b=document.createElement('button'),img=new Image(),label=document.createElement('b');
    b.dataset.actor=key;pressed(b,key===id);b.style.setProperty('--color',h.color);
    img.src='portraits/'+key+'.webp';img.alt='';img.draggable=false;
    b.dataset.uiKind='choice-card';
    label.textContent=h.name;
    b.append(img,label);b.onclick=()=>{
      const keepFocus=document.activeElement===b;
      choose(scene,key);
      if(keepFocus)$('actors').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
    };
    $('actors').append(b);
  }
  centerActor();
  $('action-set').replaceChildren();
  if(scene==='arena'){
    const line=document.createElement('div');
    line.className='setting';
    line.innerHTML='<span id="overlay-label">技能叠加</span><button class="switch" id="skills-overlay" type="button" role="switch" aria-labelledby="overlay-label"></button>';
    $('action-set').append(line);
    $('skills-overlay').onclick=()=>move(state.action==='cast'?'run':'cast');
    return;
  }
  for(const [key,label] of Object.entries(actions[scene])){
    if(key==='q'){const br=document.createElement('h3');br.textContent='技能';$('action-set').append(br)}
    const b=document.createElement('button');b.dataset.move=key;b.textContent=label;b.className='action tool';
    const skill=item.skills?.[key];
    if(skill){
      b.title=skill.name+' · '+skill.hint;b.setAttribute('aria-label',label+' '+skill.name);
      b.className='preview-skill';
      b.dataset.uiKind='choice-card';
      const name=document.createElement('span'),keycap=document.createElement('kbd');
      name.textContent=skill.name;keycap.textContent=label;
      b.replaceChildren(keycap,name);
    }
    b.onclick=()=>move(key);$('action-set').append(b);
  }
}
// The base pack renders all heroes. Load the other exhibits in parallel on
// demand. Only the latest selection may reach Godot, even during a tab race.
let exhibits,waitingHint='',partFailed=false;
const loadingHint='正在载入展区…';
function openExhibits(engine,started,parts){
  const jobs=new Map(),queue=[],mounted=new Set();
  let required=[];
  function request(key){
    if(jobs.has(key))return jobs.get(key);
    const {file,bytes}=parts[key];
    const job=(async()=>{
      const response=await (window.office99Local?window.office99Local(file):fetch(file));
      if(!response.ok)throw Error('Missing gallery part '+key);
      const data=await response.arrayBuffer();
      if(data.byteLength!==bytes)throw Error('Incomplete gallery part '+key);
      await started;
      engine.copyToFS('/office99-'+key+'.pck',data);
      await new Promise((resolve,reject)=>queue.push({key,resolve,reject}));
      mounted.add(key);
    })().catch(error=>{jobs.delete(key);throw error});
    jobs.set(key,job);
    return job;
  }
  return {
    select(view){
      waitingHint='';
      if(!parts)return;
      const cast=parts.rigs?['cast','rigs']:['cast'];
      const keys=required=view==='heroes'?[]:view==='staff'||view==='bosses'?cast
        :[...cast,'world','font',...(parts.shared?['shared','wild']:[])];
      if(keys.every(k=>mounted.has(k)))return;
      waitingHint=$('hint').textContent;
      $('hint').textContent=loadingHint;
      Promise.all(keys.map(request)).catch(error=>{
        if(required!==keys)return;
        console.error(error);
        waitingHint='';
        $('hint').textContent='请再次点击当前展区重试。';
        if(!ready){
          partFailed=true;
          $('loading').textContent='展区加载失败，请刷新重试。';
          $('load').hidden=true;$('back').hidden=false;
        }
      });
    },
    poll(){
      if(queue.length)return JSON.stringify({mount:queue[0].key});
      if(required.some(key=>!mounted.has(key)))return '';
      return null;
    },
    mounted(key,ok){
      const job=queue.shift();
      if(job?.key!==key)throw Error('Unexpected gallery mount');
      if(ok)job.resolve();else job.reject(Error('Cannot mount gallery part '+key));
    }
  };
}
function choose(scene,selected,action){
  const tab=scenes[scene];
  const keepClose=scene===state.view&&state.closeup;
  state.view=scene;state.selected=Object.hasOwn(tab.items||{},selected)?selected:tab.initial;
  focusFace(keepClose);
  render(scene,state.selected);
  move(Object.hasOwn(actions[scene],action)?action:tab.motion);
  exhibits?.select(scene);
}
function spin(on){state.spinning=on;pressed($('spin'),on);push()}
function focusFace(on) {
  state.closeup=on&&!!scenes[state.view].items;
  const front=state.view==='heroes'&&['lecturer','archer'].includes(state.selected);
  state.yaw=state.closeup?-.18:front?-.10:scenes[state.view].angle;
  state.zoom=1;spin(false);
  pressed($('closeup'),state.closeup);
  $('closeup').textContent=state.closeup?'全身':'特写';
  $('closeup').title=state.closeup?'回到全身视角':'查看眼睛、发丝与材质';
}
function reset(){focusFace(false)}
$('closeup').onclick=()=>focusFace(!state.closeup);
function scale(step){state.zoom=Math.max(.79,Math.min(1.44,state.zoom+step));push()}
$('spin').onclick=()=>spin(!state.spinning);
let audible=false;
$('foley').onclick=()=>{
  audible=!audible;
  window.officeFoley.enable(audible);pressed($('foley'),audible);
  if(audible)move(state.action);
};
$('slow').onclick=()=>{state.slow=!state.slow;pressed($('slow'),state.slow);push()};
$('reset').onclick=reset;
$('more').onclick=()=>scale(.12);
$('less').onclick=()=>scale(-.12);
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>choose(b.dataset.scene);
const canvas=$('canvas');
// Leave the Godot drawing buffer, resize policy and device test intact. Only
// fit the projected viewport into the stage, with one scale for both axes.
const stage=$('stage');
function fitStage(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!(w&&h))return;
  const x=stage.clientWidth/w,y=stage.clientHeight/h;
  const scale=Math.min(Math.max(x,y),Math.min(x,y)*1.08);
  canvas.style.setProperty('--fit',String(scale));
}
const stageLayout=new ResizeObserver(fitStage);
stageLayout.observe(stage);stageLayout.observe(canvas);
new ResizeObserver(centerActor).observe($('actors'));
fitStage();
canvas.addEventListener('pointerdown',e=>{if(e.isPrimary){spin(false);drag={id:e.pointerId,x:e.clientX,yaw:state.yaw};canvas.setPointerCapture(e.pointerId)}});
canvas.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId){state.yaw=drag.yaw+(e.clientX-drag.x)*.011;push()}});
canvas.addEventListener('lostpointercapture',()=>{drag=null});
canvas.addEventListener('wheel',e=>{if(!e.ctrlKey){e.preventDefault();scale(-Math.sign(e.deltaY)*.064)}},{passive:false});
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target===quality)return;
  const key=e.key.toLowerCase();
  if(['q','e','r'].includes(key)&&state.view==='heroes')move(key);
  if(key==='arrowleft'||key==='arrowright'){
    const keys=Object.keys(scenes[state.view].items||{});
    if(!keys.length)return;
    e.preventDefault();
    const inRail=$('actors').contains(document.activeElement);
    choose(state.view,keys[(keys.indexOf(state.selected)+(key==='arrowleft'?-1:1)+keys.length)%keys.length]);
    if(inRail)$('actors').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  }
});
policy.bind(quality,'index',()=>{
  const params=new URLSearchParams({quality:quality.value,view:state.view,id:state.selected,action:state.action,closeup:state.closeup?'1':'0',yaw:state.yaw.toFixed(3),zoom:state.zoom.toFixed(2)});
  const next=new URL(location.href);
  next.search=params.toString();next.hash='';
  location.replace(next.href);
});
choose(start,query.get('id'),query.get('action'));
if(query.get('closeup')==='1')focusFace(true);
if(query.has('yaw')&&Number.isFinite(+query.get('yaw')))state.yaw=Number(query.get('yaw'))%(2*Math.PI);
if(query.has('zoom')&&Number.isFinite(+query.get('zoom')))scale(Number(query.get('zoom'))-1);
window.officeStudio={
  sound(name,gain,pitch,stamp){
    if(audible&&Number(stamp)===state.stamp)window.officeFoley.play(name,gain*.87,pitch,0,state.selected);
  },
  mounted(key,ok){exhibits.mounted(key,ok)},
  poll(){
    const packet=exhibits?.poll();
    if(packet!=null)return packet;
    if(!dirty)return '';
    dirty=false;
    return JSON.stringify({...state,slow:state.slow&&!$('beat').hidden,width:innerWidth,height:innerHeight});
  },
  note(raw){
    const result=JSON.parse(raw);window.lastStudio=result;
    const current=state.view===result.view&&state.selected===result.selected&&state.action===result.action;
    if(current&&(result.action==='repair'||result.action==='hit')){
      const {rank,side,glint}=result.contact;
      const label=glint>.01||Math.abs(side)>.01?'受击':rank>0?'局部缺损':'完整';
      if($('phase').textContent!==label){
        $('phase').textContent=label;
        $('phase').dataset.hit=String(label==='受击');
      }
    }else if(current&&result.beat){
      const key=result.beat;
      const name=key==='attack'?heroes[state.selected].basic.gesture:heroes[state.selected].skills[key].name;
      $('phase').textContent=result.cue?name+' · '+result.cue:name;
      $('phase').dataset.hit=String(['命中','治疗'].includes(result.cue));
      const g=result.gesture;
      if(g?.key===key&&state.action!=='chain'){
        const phase='出手 '+(g.wind/30).toFixed(2)+' 秒　收势 '+(g.recovery/30).toFixed(2)+' 秒';
        const detail=g.repeat||(!g.rank?'普攻间隔 '+(Math.ceil(g.cd*30-1e-7)/30).toFixed(2)+' 秒　射程 '+g.reach+' 格':
          key.toUpperCase()+' '+g.rank+' 阶　冷却 '+g.cd+' 秒'+(g.cost?'　法力 '+g.cost:''));
        const line=phase+'\n'+g.level+' 级　'+detail;
        if($('timing').textContent!==line)$('timing').textContent=line;
      }
    }
    if(state.spinning&&!dirty)state.yaw=result.yaw;
    if(!current)return;
    if(waitingHint&&$('hint').textContent===loadingHint)$('hint').textContent=waitingHint;
    waitingHint='';
    if(!ready){ready=true;$('splash').hidden=true}
    $('fps').textContent=result.fps>1?result.fps:'—';
    $('meter').textContent=result.draw.toLocaleString('zh-CN')+' 次绘制\n'+(result.faces/10000).toFixed(1)+' 万图元';
  }
};
const config=window.officeConfig;
config.args=['--audio-driver','Dummy','--','--showcase'];
policy.configure('index',config,query.get('quality'));
function reportGrid(){
  const s=policy.state();
  $('active-grid').textContent=s.grid+' mm · '+(s.relief?'动态减负':policy.forMenu(s.active).split(' · ')[0]);
  $('quality').title=policy.describe()+'。手动选择后锁定画质。';
}
window.addEventListener('office99:quality',reportGrid);
reportGrid();
function failure(err){
  console.error(err);
  $('splash').hidden=false;
  $('loading').textContent='无法启动三维画面。请使用支持 WebGL 2 的浏览器，打开图形加速后重试。';
  $('load').hidden=true;$('back').hidden=false;
}
try{
  const engine=new Engine(config);
  const started=engine.startGame({canvas,onProgress:(a,b)=>{if(b>0&&!partFailed){$('load').value=a*100/b;$('loading').textContent=a>=b?'正在预热角色和材质…':'载入展示厅 · '+Math.floor(a*100/b)+'%'}}});
  started.catch(failure);
  exhibits=openExhibits(engine,started,window.office99Gallery?.[config.mainPack]);
  exhibits.select(state.view);
}catch(e){failure(e)}
})();
