import {decodeParts} from './rig.js';
import {combos} from './inputs.mjs';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const {book,stats,backup,audioTake,control,span,rosters}=globalThis.O99_COMPARE;
const sides=[globalThis.O99_BEFORE,globalThis.O99];
const set=(key,value)=>all(`button[data-${key}]`).forEach(el=>el.setAttribute('aria-pressed',String(el.dataset[key]===String(value))));
const on=(key,fn)=>all(`button[data-${key}]`).forEach(el=>el.addEventListener('click',()=>fn(el.dataset[key],el)));
const fmt=value=>value.toLocaleString('zh-CN');
const shell=$('#work'),panes=all('.pane');
const prompts={
 printer:['印面伸出袖口，手柄、压板和纸槽各有一层。','纸张留下副本，印章落下后，原身脚下再震一次。听纸边摩擦和木章落桌。'],
 lecturer:['转到侧面，看帽檐一层层挑出，放映机的镜头由几圈短方块收口。','架幕转向，看一排排曝光怎样推进。听支架落脚和放映机的节拍。'],
 stapler:['看侧面压杆和送纸槽的空隙，再转到背面看纸仓。','纸从工位一张张弹出。听压杆下压、卡住和回位的不同声响。'],
 archer:['发丛、夹口和护臂都保留了阶梯状的外轮廓。','夹子钉住位置，起跳后依次弹击。听每次弹动的粗细和停顿。'],
 courier:['从侧面看帽檐和围巾，背后三段飘带可以分别摆动。','回执留在原地，影客切入再折返。听鞋底擦地和纸张翻转。'],
 mechanic:['看护目镜两边的台阶和背后锅炉上的阀门。','贴墙借力，拳套排气。听活塞压紧、金属卡扣和最后的放气。'],
 barista:['看杯口和托盘的厚度，再转到背面看随身热水壶。','看杯子在队友间接力。听三次瓷杯落下，杯身的余音和杯底的轻碰。'],
 broadcaster:['耳机罩贴住两侧，扩音器从背包上伸出来。','锁扣在队友身上打开，音符随后弹出。听开扣和扩音的先后。'],
 guardian:['转到背面看两扇档案柜。柜顶、把手和侧板分别突出。','两列柜门打开再合拢。听沉重的柜体落地和合柜的顿挫。'],
 custodian:['车轮、挡板和前刷分层安装。俯看可以看到两侧履带。','看挡板弹起，泡沫向两侧分开。听拖把回收和水浪落地。']
};
const notes={
 printer:['收短双排礼服，手肘带动印台，掀起时仍能看见腰带和靴子。','看镜框里的眼窝和紧抿的嘴角，下巴短而方。'],
 lecturer:['塔形礼帽配不对称长衣，宽袖和窄腰之间留出空隙。','斜挑的眼尾、高鼻梁和长下巴，左侧颧骨有一颗痣。'],
 stapler:['短马甲、压纸袋和稳健的站距，手臂前方留出送纸的位置。','宽方下颌、浓眉、雀斑和露齿的偏笑。'],
 archer:['斜挎束带和单边衣摆，窄腰与轻靴让出跳转需要的空间。','上挑的绿眼睛、短鼻尖和偏向一边的笑，下巴收得更尖。'],
 courier:['十人中最窄的肩线，轻鞋和后飘的围巾顺着前倾方向。'],
 mechanic:['单侧机械臂承担重量，另一侧收紧。后背的气罐贴近躯干。'],
 barista:['杯花围裙向下展开，短袖和宽袖口衬出托盘接力的动作。','弯眉、圆眼和鼓起的脸颊，鼻尖短，笑时下巴也短。'],
 broadcaster:['短夹克、节拍灯和偏侧挂件，抬臂时露出腰侧。','麦克风让开嘴角。抬眉、颧侧星标和张口喊话连成一个表情。'],
 guardian:['肩甲横向展开，腰腹厚实，重靴撑住档案柜的重量。'],
 custodian:['反光围领、厚围兜和低重心站姿，搭配宽底清洁车。']
};
const lensList=['model','portrait','clay','bones','shape','ink','grid'];
const faceSet=new Set(['portrait','clay','bones','grid']);
const controls=new Map();
async function controlFace(id){
  if(!controls.has(id))controls.set(id,decodeParts(control[id]));
  return (await controls.get(id)).Face;
}
globalThis.O99_FaceControl=controlFace;
let lens='portrait',alternate=null;
const fixedGrid=()=>mode==='model'&&lens==='grid';
const heldTier=()=>fixedGrid()?'studio':tier;
const media=matchMedia('(max-width:710px)');
const tabs=['model','build','film','field'];
let mode='model',hero=rosters[1],tier='studio',spin=-.399,turning=false,peer='pair',bench=null;
let fraction=1,assembling=false,pair=null,field=null,onlyPictures=false,gen=0,done=0;
let seconds=0,ear=0,playing=false,clock=0,since=0,frame=0,previous=0,held=null,phase='rest';
let effects=null,audio=null,voices=[],started=0,soundId=0;
const hasGL=(()=>{
 try{
   const c=document.createElement('canvas'),g=c.getContext('webgl2');
   if(!g)return false;
   g.getExtension('WEBGL_lose_context')?.loseContext();
   return typeof DecompressionStream!=='undefined';
 }catch{return false}
})();
function notice(t=''){ $('#message').textContent=t }
function optics(){
 const id=hero.id,key=heldTier(),face=!!control[id];
 const v=stats[key];
 const spanText=span[key].bodies[id];
 const specs='本次　身体 '+v.gridMM+(face?' · 五官 '+v.faceMM:'')+' 毫米';
 const close=mode==='model';
 $('#lenses').hidden=!close;shell.dataset.lens=lens;
 for(const el of all('button[data-lens]'))el.disabled=!face&&['bones','grid'].includes(el.dataset.lens);
 set('lens',lens);
 const tags=all('.pane .tag');
 tags[0].textContent='上一版';tags[1].textContent='本次';
 $('#tierOption').hidden=fixedGrid();$('#stepPitch').textContent=specs;
 $('button[data-side=pair]').textContent=close&&(lens==='bones'||lens==='grid')?'并排看':'两版对照';
 if(!close)return;
 const s=notes[id];
 const path=faceSet.has(lens);
 $('#tip').textContent=path?(face?s[1]:'保留原来的面罩和头饰。切到「去道具」可以直接看身体的变化。'):s[0];
 $('#sub').textContent='左右拖动，同步旋转';
 $('#read').textContent=path?specs:
   `上臂外沿宽度　${(spanText.before.shoulderSpanMm/10).toFixed(1)} → ${(spanText.current.shoulderSpanMm/10).toFixed(1)} 厘米`;
 if(lens==='model')$('#read').textContent=specs;
 if(lens==='ink')$('#tip').textContent='遮住颜色和手持物，看看肩线、腰身和站距。'+s[0];
 if(lens==='bones'){
   tags[0].textContent='本次 · 正面';tags[1].textContent=onlyPictures?'本次 · 斜面':'本次 · 转面';
   $('#read').textContent='仅看新脸　'+v.faceMM+' 毫米';
   $('#tip').textContent='取下头发、帽子和配饰，保留五官的真实起伏。'+s[1];
   $('#sub').textContent='左侧固定正面，拖动任一侧可旋转右侧';
 }
 if(lens==='grid'){
   tags[0].textContent='本次 · 16 毫米';tags[1].textContent='本次 · 8 毫米';
   $('#read').textContent='仅改变五官格距';
   $('#tip').textContent='同一张新脸，发型、服装和光照保持一致。转到斜面，看看眼睑、鼻梁和嘴角的台阶。';
 }
 if(lens==='clay')$('#tip').textContent='拿掉颜色，转到侧面看实际起伏。'+(face?s[1]:'头部原样保留。');
}
function renderStudy(s,index){
 const newPair=lens==='bones'||lens==='grid';
 const actor=(newPair?pair[1]:s)?.main;
 if(!actor||actor.id!==hero.id||!s.main||!s.canvas.isConnected)return;
 const face=faceSet.has(lens);
 const turn=lens==='bones'&&index===0?0:spin===-.967?0:spin===.58?Math.PI/2:spin===2.61?Math.PI:spin+.967;
 s.snapshot=O99.study(s,{kind:lens==='grid'?'portrait':lens,look:face?.062:.086,turn,
  actor,flat:true,alternate:lens==='grid'&&index===0?alternate:null,
  zoom:face?lens==='bones'?1.03:1.09:1.017});
}
function light(b){shell.dataset.busy=String(b);shell.setAttribute('aria-busy',String(b))}
function text(){
 const part=hero.id,line=prompts[part];
 $('#title').textContent=hero.name;
 document.documentElement.style.setProperty('--tint',hero.color);
 $('#role').textContent=hero.lane+'　'+hero.role;
 $('#playLink').href='Office99.html#practice/'+part;
 $('#playLink').setAttribute('aria-label','进入'+hero.name+'训练场');
 $('#tip').textContent=mode==='model'?line[0]:mode==='film'?line[1]:mode==='field'?
   '按住「'+hero.ultimate+'」查看落点或受影响区域，松开看动作。按住时移出按钮再松开可取消。':
   '方块数按每个可动部件的实心格子相加。相邻同色表面会合并绘制，关节交叠处分别计数。';
 $('#sub').textContent=mode==='model'?'在任一画面左右拖动可同时旋转':mode==='build'?
   `${hero.name} · ${stats[tier].byId[part].parts} 个部件`:mode==='film'?'两版同步 · 纯音效 · 无配乐':'四级训练场 · 同一套输入';
 for(const t of tabs)$('#'+(t==='build'?'construct':t+'Actions')).hidden=mode!==t;
 $('#view').hidden=mode==='build';
 $('#mirror').hidden=mode==='build';
 $('#view').dataset.side=peer;
 shell.dataset.mode=mode;
 optics();
 set('hero',hero.id);set('tab',mode);set('tier',tier);set('side',peer);set('ear',ear);
 set('angle',spin);set('phase',phase);
}
for(const r of rosters){
 const el=document.createElement('button');
 el.style.setProperty('--tint',r.color);el.dataset.hero=r.id;
 el.innerHTML=`<img src="${r.portrait}" width="42" alt=""><span><small>${r.lane}</small>${r.name}</span>`;
 $('#pick').append(el);
}
function stopVoices(){
 ++soundId;
 if(!audio)return;
 const at=audio.currentTime;
 for(const {src,gain} of voices){
   ease(gain.gain,0,at,.013);src.stop(at+.017);
 }
 voices=[];
}
function ease(gain,target,at,duration){
 if(gain.cancelAndHoldAtTime)gain.cancelAndHoldAtTime(at);
 else {const now=gain.value;gain.cancelScheduledValues(at);gain.setValueAtTime(now,at)}
 gain.linearRampToValueAtTime(target,at+duration);
}
function earTo(i){
 ear=Number(i);set('ear',ear);
 voices.forEach(({gain},j)=>ease(gain.gain,j===ear?1:0,audio.currentTime,.021));
 if(!voices.length&&playing&&ear>=0)begin(seconds);
}
async function prime(){
 if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)({sampleRate:48000});
 await audio.resume();
 if(!effects)effects=Promise.all([audioTake].map(data=>{
   const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
   return audio.decodeAudioData(bytes.buffer);
 })).catch(e=>{effects=null;throw e});
 return effects;
}
function movieClock(){
 $('#scrub').value=String(Math.round(seconds*1000));
 $('#clock').textContent=seconds.toFixed(2)+' / 5.60 秒';
 $('#play').textContent=playing?'暂停':seconds>=5.598?'再看一遍':seconds>0?'继续播放':'播放连招';
}
function paintFilm(t){
 seconds=Math.max(0,Math.min(5.6,t));
 for(const s of pair)s.seek(seconds);
 movieClock();
}
async function begin(t){
 if(mode!=='film'||!loaded())return;
 stop();
 const key=soundId;
 seconds=t>5.58?0:t;paintFilm(seconds);
 let buffers;
 if(ear>=0){
   try{buffers=await prime()}
   catch(e){notice('浏览器无法播放这段音效，可以在放映室试听。');ear=-1;set('ear',ear)}
 }
 if(key!==soundId||mode!=='film'||!loaded()||document.hidden)return;
 since=seconds;playing=true;
 if(buffers&&ear>=0){
   started=audio.currentTime+.028;
   voices=buffers.map((b,j)=>{
     const src=audio.createBufferSource(),gain=audio.createGain();
     src.buffer=b;src.connect(gain);gain.connect(audio.destination);
     src.onended=()=>{src.disconnect();gain.disconnect()};
     gain.gain.setValueAtTime(0,started);
     gain.gain.linearRampToValueAtTime(j===ear?1:0,started+.006);
     src.start(started,hero.index*6+.16+seconds,5.6-seconds);
     return {src,gain};
   });
 }else clock=performance.now();
 movieClock();playNext();
}
function loaded(){return done===gen&&!onlyPictures}
function stop(){
 if(frame)cancelAnimationFrame(frame);
 frame=previous=0;turning=playing=assembling=false;
 stopVoices();
 $('#grow').textContent=fraction<1&&fraction>0?'继续搭建':'从脚下搭起';
 $('#rotate').textContent='同步转动';movieClock();
}
function playNext(){
 if(frame)cancelAnimationFrame(frame);
 frame=requestAnimationFrame(tick);
}
function tick(now){
 frame=0;
 if(!loaded()||document.hidden)return stop();
 if(!previous||now-previous>1000/45-1){
   const dt=Math.min(.079,(now-(previous||now))/1000);
   previous=now;
   if(playing){
     const p=since+Math.max(0,voices.length?audio.currentTime-started:(now-clock)/1000);
     paintFilm(p);
     if(p>=5.6)return stop();
   }
   if(turning)rotate(spin+dt*.78);
   if(assembling){
     progress(fraction+dt/4.6);
     if(fraction>=1)return stop();
   }
 }
 if(playing||turning||assembling)playNext();
}
function rotate(v){
 spin=v;set('angle',spin);
 for(const s of pair){s.spin=spin;s.render()}
}
function surface(){
 const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');return c;
}
function attach(views){
 panes.forEach((p,j)=>{
   p.querySelector('img,canvas')?.remove();
   p.prepend(views[j]);
 });
}
function createScene(){
 return sides.map((api,index)=>{
   const el=surface();let pointer,prior=0;
   el.addEventListener('pointerdown',e=>{
     if(mode!=='model'||!loaded()||e.button||pointer!=null)return;
     stop();pointer=e.pointerId;prior=e.clientX;
     el.setPointerCapture(pointer);
   });
   el.addEventListener('pointermove',e=>{
     if(e.pointerId===pointer&&mode==='model'&&loaded()){
       rotate(spin+.0075*(e.clientX-prior));prior=e.clientX;
     }
   });
   el.addEventListener('lostpointercapture',()=>{pointer=null});
   const s=new api.Theatre(el),normal=s.render.bind(s);
   s.render=()=>{
     if(!el.isConnected||!s.main)return;
     if(mode==='model'&&lens!=='model')return renderStudy(s,index);
     s.snapshot=null;normal();
   };
   return s;
 });
}
function count(s){
 if(s.lost){notice('三维视图暂时不可用，仍可以查看其余画面。');return}
 $('#count').textContent=fmt(s.count);$('#whole').textContent='/ '+fmt(s.total)+' 块';
 $('#slice').max=String(s.layers);$('#slice').value=String(s.step);
 $('#layer').textContent=s.step+' / '+s.layers;
 $('#zoom').value=String(s.zoom*100);$('#zoomValue').textContent=s.zoom.toFixed(2)+' ×';
}
function progress(value){
 fraction=Math.min(1,Math.max(0,value));
 bench.set(fraction);
 if(!assembling)$('#grow').textContent=fraction<1&&fraction>0?'继续搭建':'从脚下搭起';
}
// Both panels use the same fixed input stream. Rewind only for a scrub
// backwards or a new hero. Presentation must never advance a second clock.
function drill(index){
   const sim=new sides[index].Drill(hero.id);
   for(const [slot,ticks] of combos[hero.id]){
     if(slot===3)break;
     if(!sim.request(slot))throw Error('Bad input '+hero.id);
     for(let i=0;i<ticks;i++)sim.advance();
   }
   return {sim,tick:-1};
}
const passes=[];
function train(step){
 phase=step;set('phase',step);
 const {contact}=hero;
 const n=typeof step==='number'?step:step==='live'?contact.tick:step==='release'?0:-1;
 $('#sub').textContent=step==='live'?contact.label+' · 松手后 '+(n/O99.HZ).toFixed(2)+' 秒':'四级训练场 · 同一套输入';
 field.forEach((stage,index)=>{
   let pass=passes[index];
   if(pass?.sim.id!==hero.id||pass.tick>n)pass=passes[index]=drill(index);
   const {sim}=pass;
   if(n>=0&&pass.tick<0){
     if(!sim.request(3))throw Error('Cast rejected '+hero.id);
     pass.tick=0;
   }
   while(pass.tick<n){sim.advance();pass.tick++}
   stage.draw(sim,step==='aim'?sim.aimInfo(3):null,true);
 });
}
function pictureMode(){
 onlyPictures=true;
 if(mode==='build')mode='model';
 const frames=backup[hero.id];
 if(!frames.clay&&lens==='clay')lens='portrait';
 text();
 const source=mode!=='model'?frames[mode]:lens==='grid'?[frames.coarse,frames.portrait[1]]:frames[lens];
 attach(source.map((src,i)=>{
    const img=new Image();
    img.alt=hero.name+' · '+panes[i].querySelector('.tag').textContent;
    img.src=src;
    return img;
 }));
 $('#modelActions').hidden=$('#filmActions').hidden=$('#fieldActions').hidden=true;
 $('[data-lens=clay]').disabled=!frames.clay;
 $('#tip').textContent=mode==='model'?
   '可选择其他视角和同事，切换同机位静帧。':
   mode==='film'?'两版技能生效时的静帧。':'两版按住技能瞄准时的静帧。';
 $('#sub').textContent='静态预览';
 $('[data-tab=build]').disabled=true;
 notice('此浏览器暂时无法显示三维模型。这里保留了静帧对照，也可点上方的「看转身短片」。');
}
async function display({keep=false}={}){
 const key=++gen;
 stop();held=null;$('#hold').setAttribute('aria-pressed','false');
 const {id}=hero;
 if(!control[id]&&(lens==='bones'||lens==='grid'))lens='portrait';
 if(!keep){phase='rest';seconds=0}
 text();light(true);notice();
 const url='#'+(mode==='model'?lens:mode)+'/'+id;
 if(location.hash!==url){
   try{history.replaceState(null,'',url)}catch{}
 }
 try{
   if(!hasGL||onlyPictures){pictureMode();return}
   if(mode==='build'){
     if(!bench)bench=new O99_Workbench($('#bench'),book,stats,count);
     if(!keep)bench.reset();
     if(bench.tier!==tier||bench.id!==id||!bench.ready)await bench.choose(id,tier,fraction);
     else{bench.set(fraction,false);bench.resize()}
   }else if(mode==='field'){
     field??=sides.map(api=>new api.Rooftop(surface()));
     attach(field.map(s=>s.canvas));
     await Promise.all(field.map(s=>s.load(id,false)));
     if(key!==gen)return;
     train(phase);
   }else{
     if(fixedGrid()){
       const sample=await controlFace(id);
       if(key!==gen)return;
       alternate=sample;
     }
     pair??=createScene();
     attach(pair.map(s=>s.canvas));
     for(const s of pair){
       s.mode=mode==='model'?'close':'play';s.spin=spin;s.reduced=mode==='model'&&heldTier()==='light';
     }
     await Promise.all(pair.map(s=>s.choose(id,false,false,mode==='film'?seconds:.185)));
     if(key!==gen)return;
     if(mode==='film')movieClock();else if(lens!=='model')for(const s of pair)s.render();
   }
 }catch(e){
   if(key!==gen)return;
   console.error(e);pictureMode();
 }finally{
   if(key===gen){done=key;light(false)}
 }
}
on('hero',key=>{
  if(hero.id===key)return;
  hero=rosters.find(r=>r.id===key);display();
});
on('tab',v=>{if(v!==mode){mode=v;display()}});
on('lens',v=>{if(lens!==v){lens=v;display({keep:true})}});
on('tier',v=>{if(v!==tier&&loaded()){tier=v;display({keep:true})}});
on('side',v=>{
 peer=v;set('side',peer);$('#view').dataset.side=peer;resize();
});
on('angle',v=>{if(!loaded())return;stop();rotate(Number(v))});
$('#rotate').onclick=()=>{
 if(!loaded())return;
 if(turning)return stop();
 turning=true;$('#rotate').textContent='暂停转动';playNext();
};
function resize(){
 if(!loaded())return;
 if(mode==='field'){for(const s of field)s.resize();train(phase)}
 else if(mode==='build')bench.resize();
 else for(const s of pair){s.resize();s.render()}
}
new ResizeObserver(()=>{if(mode==='field')resize()}).observe($('#view'));
media.addEventListener('change',resize);
$('#slice').oninput=e=>{
 if(!loaded())return;
 stop();progress(+e.target.value/+e.target.max);
};
$('#zoom').oninput=e=>{if(loaded()){bench.zoom=+e.target.value/100;bench.render()}};
$('#half').onclick=()=>{if(!loaded())return;stop();bench.tilt=.93;progress(.51);bench.render()};
$('#reset').onclick=()=>{if(!loaded())return;stop();progress(1);bench.reset()};
$('#front').onclick=()=>{if(loaded()){bench.tilt=.057;bench.angle=-.568;bench.render()}};
$('#top').onclick=()=>{if(loaded()){bench.tilt=1.455;bench.render()}};
$('#grow').onclick=()=>{
 if(!loaded())return;
 if(assembling)return stop();
 if(fraction>=.999)progress(0);
 assembling=true;$('#grow').textContent='暂停搭建';playNext();
};
$('#play').onclick=()=>playing?stop():begin(seconds);
$('#replay').onclick=()=>begin(0);
$('#scrub').oninput=e=>{if(loaded()){const value=Number(e.target.value)/1000;stop();paintFilm(value)}};
on('ear',v=>{if(!loaded())return;earTo(v);if(!playing&&ear>=0)begin(seconds)});
function cancel(){
 if(!loaded()||mode!=='field')return;
 held=null;stop();$('#hold').setAttribute('aria-pressed','false');train('rest');
}
on('phase',v=>{if(!loaded())return;cancel();train(v)});
$('#cancel').onclick=cancel;
function press(pointer){
 if(!loaded()||mode!=='field'||held!==null)return;
 stop();held=pointer;train('aim');$('#hold').setAttribute('aria-pressed','true');
}
function launch(){
 held=null;$('#hold').setAttribute('aria-pressed','false');
 train('release');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const start=performance.now();
 const tick=at=>{
   if(!loaded()||mode!=='field')return;
   const n=Math.floor((at-start)*O99.HZ/1000);
   if(n>=hero.contact.tick){train('live');frame=0;return}
   if(n!==phase&&n>0)train(n);
   frame=requestAnimationFrame(tick);
 };
 frame=requestAnimationFrame(tick);
}
const key=$('#hold');
key.addEventListener('pointerdown',e=>{
 if(!loaded()||held!==null||e.button!==0)return;
 key.setPointerCapture(e.pointerId);press(e.pointerId);
});
key.addEventListener('pointermove',e=>{
 if(held!==e.pointerId)return;
 const b=key.getBoundingClientRect(),inBox=e.clientX>=b.left&&e.clientY>=b.top&&e.clientX<b.right&&e.clientY<b.bottom;
 if((phase==='aim')!==inBox)train(inBox?'aim':'rest');
 key.setAttribute('aria-pressed',String(inBox));
});
key.addEventListener('pointerup',e=>{
 if(held!==e.pointerId)return;
 const b=key.getBoundingClientRect();
 if(phase==='aim'&&e.clientX>=b.left&&e.clientY>=b.top&&e.clientX<b.right&&e.clientY<b.bottom)launch();else cancel();
});
for(const name of ['pointercancel','lostpointercapture'])key.addEventListener(name,e=>{if(held===e.pointerId)cancel()});
key.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)press('key')}});
key.addEventListener('keyup',e=>{if(['Enter',' '].includes(e.key)&&held==='key'){e.preventDefault();launch()}});
key.addEventListener('blur',()=>{if(held==='key')cancel()});
key.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){stop();cancel()}
});
function away(){stop();if(mode==='field'&&loaded())cancel()}
window.addEventListener('blur',away);
window.addEventListener('pagehide',away);
document.addEventListener('visibilitychange',()=>{if(document.hidden)away()});
function open(){
 const [target,name]=location.hash.slice(1).split('/');
 mode=tabs.includes(target)?target:'model';lens=lensList.includes(target)?target:'portrait';hero=rosters.find(r=>r.id===name)||rosters[1];
 display();
}
window.addEventListener('hashchange',open);
globalThis.O99_COMPARE_STATE=()=>({
 contact:mode==='field'?{...hero.contact,pair:passes.map(({tick,sim})=>({tick,events:sim.aura.map(v=>v.type),time:sim.t}))}:null,
 hero:hero.id,mode,lens,tier:heldTier(),details:mode==='model'?pair?.map(s=>s.snapshot):null,ready:loaded(),fallback:onlyPictures,gen,turning,spin,seconds,ear,playing,assembling,fraction,held,phase,
 audio:{state:audio?.state,active:voices.map(v=>v.gain.gain.value),frames:voices.map(v=>v.src.buffer.duration)},
 stage:mode==='build'?bench?.info():mode==='field'?field?.map(s=>s.info()):pair?.map(s=>s.inspect())
});
open();
