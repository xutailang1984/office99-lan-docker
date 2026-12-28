import {skillLine} from './sim/progression.mjs';
import {rankedCast} from './sim/kits.mjs';
import {HEROES,HERO_IDS,KEYS,ITEMS,RECOMMENDED,VERSION,LANES,ROLE_IDS,ROLE_HEROES,TACTICS,upgradePrice,RULES} from './sim/catalog.mjs';
import {MAP} from './sim/map.mjs';
import {canPurge} from './sim/combat.mjs';
import {landingDistance,openGround} from './sim/network-combat.mjs';
import {createInputRouter,guardRendererApi} from './input-router.mjs';
import {parsePacket} from './sim/wire.mjs';
import {localLane,tacticalMap,unproject} from './atlas.mjs';
import {createBrowserAudioSession} from '../platform/browser-audio-session.mjs';
const mapPings=[];
const inputTimes=new Map(),feedbackSamples=[],visualFeedbackSamples=[];let hudScheduled=false,scoreHeld=false;
function scheduleHUD(){if(hudScheduled)return;hudScheduled=true;requestAnimationFrame(()=>{hudScheduled=false;if(lastState)renderHUD();});}
const $=id=>document.getElementById(id),peers=new Map(),queue=[],chunks=new Map();
let socket,self,room,worker,frameReady=false,lastState=null,seq=0,eventId=0,epoch=0,toastTimer,chatCollapsed=false,aiming='',loadedURL=false,rtt=0,packetSerial=0,checkpointReceipt=0,rendererToken=0,unbindPointer=()=>{},rendererRetirement=Promise.resolve();
const icons={crosshair:'M12 3v4m0 10v4M3 12h4m10 0h4M8 8h8v8H8z',bolt:'M14 2 5 13h6l-1 9 9-13h-6z',paper:'M6 3h9l4 4v14H6zM9 10h7M9 14h7M9 18h4',shield:'m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6z',cup:'M4 6h12v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zm12 1h3a3 3 0 0 1 0 6h-3M8 2v2m5-2v2',boot:'M7 3h6v10l7 3v5H4v-8h3z',battery:'M8 2h8v3H8zM5 5h14v17H5zM12 8v11m-4-5h8',clock:'M12 8v5l4 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20',heart:'M12 21 3 12C-2 4 8-1 12 7c4-8 14-3 9 5z'};
Object.assign(icons,{pierce:'M3 12h18m-5-5 5 5-5 5M8 4v4m0 8v4',dash:'m11 4 8 8-8 8M4 6h4M2 12h7M4 18h4',hook:'M5 3h11v12a5 5 0 0 1-10 0v-3l3 3',execute:'M5 3 19 17m0-14L5 17M8 3h8M5 20h14',ink:'M12 2S5 10 5 14a7 7 0 0 0 14 0c0-4-7-12-7-12M8 15a4 4 0 0 0 4 4',waves:'m3 5 5-2 8 4 5-2M3 12l5-2 8 4 5-2M3 19l5-2 8 4 5-2',burst:'M12 3v6M5 5l4 4m10-4-4 4M3 12h6m6 0h6M5 19l4-4m10 4-4-4M12 15v6',heal:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',group:'M7 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6m10 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6M2 19v-4c0-5 10-5 10 0v4m0 0v-4c0-5 10-5 10 0v4',zone:'M4 16a8 4 0 1 0 16 0 8 4 0 1 0-16 0M12 3v10M7 8h10',rapid:'M3 6h14m-4-3 4 3-4 3M5 12h16m-3-3 3 3-3 3M3 18h14m-4-3 4 3-4 3'});
Object.assign(icons,{crossbow:'M3 8h18M7 4 3 8l4 4M17 4l4 4-4 4M12 4v17m-3-3 3 3 3-3',bow:'M6 2c16 3 16 17 0 20L12 12 6 2M3 12h17m-4-3 4 3-4 3',blades:'M4 3 16 17l-3 3L2 5zM20 3 8 17l3 3L22 5z',stamp:'M9 3h6v8l4 4v3H5v-3l4-4zM3 21h18',bind:'M7 4H4v16h3M17 4h3v16h-3M8 8l8 8m0-8-8 8',wrench:'M14 3 11 7l4 4 4-3a6 6 0 0 1-7 7l-7 7-3-3 7-7a6 6 0 0 1 5-9',projector:'M3 5h18v12H3zM12 17v5m-4 0h8M7 9l4 3-4 3m7-6h4',mop:'M16 2 8 14M4 13l11 5-2 4-11-5z',speaker:'M3 9h5l7-6v18l-7-6H3zM18 7q6 5 0 10',mute:'M3 9h4l6-5v16l-6-5H3zM17 9l5 6m0-6-5 6',sweep:'M3 18Q12 2 21 18M12 7v14m-4-4 4 4 4-4'});
function icon(name,color='currentColor'){return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]??icons.bolt}"/></svg>`;}
function text(tag,value,cls=''){const e=document.createElement(tag);e.textContent=value;e.className=cls;return e;}
function button(label,fn,cls='quiet'){const b=text('button',label,cls);b.type='button';b.onclick=fn;return b;}
function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,4000);}
function send(m){if(socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify({...m,...(room&&m.epoch===undefined?{epoch:room.epoch}: {}),...(room&&m.roomId===undefined?{roomId:room.id}: {})}));}
const seat=()=>room?.roster.find(s=>s.peerId===self?.peerId);
const hosting=()=>!!room&&room.hostPeerId===self?.peerId;
let leaving=null;
function transportReady(){return !leaving&&!runtimeFault&&connectionReady&&socket?.readyState===WebSocket.OPEN&&room?.status==='running'&&seat()?.connected&&seat()?.peerId===self?.peerId;}
function inputBlocked(){return [...document.querySelectorAll('dialog')].some(d=>d.open)||document.activeElement===$('chat-input')||!!room&&!transportReady();}
function controlState(){return{blocked:inputBlocked(),castMode:$('cast-mode').value,volume:Number($('volume').value),aimPan:$('aim-pan').checked,edgePan:$('edge-pan').checked,cameraSpeed:Number($('camera-speed').value),edgeWidth:24,...inputs.snapshot()};}
function block(){if(inputBlocked())inputs.unlock();push({type:'control',...controlState()});}
const lockOption=$('capture-cursor');
lockOption.checked=localStorage.getItem('moba-capture-cursor')!=='false';
const inputs=createInputRouter({frame:()=>$('game-frame'),blocked:inputBlocked,
 enabled:()=>lockOption.checked&&frameReady&&transportReady()&&lastState?.phase!=='finished',
 onDenied:()=>toast('浏览器未锁定鼠标，可用方向键移动镜头。'),
 onRelease:()=>{scoreHeld=false;$('score-preview').hidden=true;push({type:'focus_lost'});endMapDrag('cancel');},onCanvasEnter:focusGame});
lockOption.onchange=()=>{localStorage.setItem('moba-capture-cursor',String(lockOption.checked));if(!lockOption.checked)inputs.unlock()};
let reconnectTimer,reconnectAttempts=0,pageClosing=false,connecting=false,connectionReady=false,runtimeFault=false;
function push(m){if(m.type==='state'){const index=queue.findIndex(v=>v.type==='state');if(index>=0)queue.splice(index,1);}queue.push(m);if(queue.length>48)queue.splice(0,queue.length-48);}
function closePeers(){for(const p of peers.values())p.pc.close();peers.clear();chunks.clear();}
function focusGame(){if(!frameReady||document.querySelector('dialog[open]')||document.activeElement===$('chat-input'))return;const frame=$('game-frame');frame.contentWindow?.focus();frame.contentDocument?.querySelector('canvas')?.focus();}
function retireRenderer(old){
 const veil=text('div','正在退出对局…','retirement-cover');old.hidden=false;old.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:7;pointer-events:none';document.body.append(veil);
 const release=async()=>{let error;try{await Promise.race([old.contentWindow?.disposeTidalGame?.(),new Promise(resolve=>setTimeout(resolve,2500))]);}catch(e){error=e.message;}const exit=old.contentWindow?.mobaEngineExit;const receipt={exited:exit?.code===0,code:exit?.code??null,error:error??null};(window.mobaExitDiagnostics??=[]).push(receipt);old.remove();veil.remove();if(!loadedURL)$('game').hidden=true;if(!receipt.exited)toast('画面退出未完成，请刷新后继续。');return receipt;};
 rendererRetirement=Promise.all([rendererRetirement,release()]);
}
// Unlock on the user's click, but fetch the samples only once a room accepts us.
const soundDevice=createBrowserAudioSession();
let loadingFoley=false;
function unlockFoley(){
 if(pageClosing||!Number($('volume').value))return;
 const context=soundDevice.ensure();
 if(context&&context.state!=='running')void context.resume().catch(()=>{});
}
function requestRoom(message){
 if(socket?.readyState!==WebSocket.OPEN)return;
 unlockFoley();
 // Start the frame navigation with explicit room intent, never on a list view.
 prepareRoom(true);
 send(message);
}
function wakeFoley(){
 if(!room||pageClosing||!Number($('volume').value)||(!loadingFoley&&!window.officeFoley))return;
 unlockFoley();
 const context=soundDevice.context;
 if(!context||!window.officeFoley||window.officeFoley.inspect().on)return;
 window.O99_AUDIO.context(context);
 window.officeFoley.enable(true);
}
function loadFoley(){
 if(!Number($('volume').value)||loadingFoley)return;
 if(window.officeFoley){wakeFoley();return;}
 // Never gate the renderer on optional audio. Godot supplies fallback cues.
 const script=document.createElement('script');
 script.src='/combat-sound.js';
 loadingFoley=true;
 script.onload=script.onerror=()=>{
  loadingFoley=false;
  script.remove();
  if(window.officeFoley)wakeFoley();
  else void soundDevice.close();
 };
 document.head.append(script);
}
function closeFoley(){
 window.officeFoley?.enable(false);
 void soundDevice.close();
}
for(const event of ['pointerdown','keydown'])addEventListener(event,wakeFoley,true);
function finishLocal(){cancelRoomPreload();failedPreload=null;if(leaving){worker?.terminate();worker=null;leaving.finish(false)}window.officeFoley?.reset();runtimeFault=false;inputs.clear();hudHero=aiming='';skillPointer=null;$('hud').classList.remove('placing','dragging');mapPings.length=0;$('chat-lines').replaceChildren();$('chat-input').value='';unbindPointer();unbindPointer=()=>{};rendererToken++;worker?.terminate();worker=null;closePeers();const old=$('game-frame');if(old.hasAttribute('src')){const fresh=old.cloneNode(false);fresh.removeAttribute('src');fresh.hidden=true;old.id='retiring-frame-'+rendererToken;old.before(fresh);retireRenderer(old);}else old.hidden=true;loadedURL=false;frameReady=false;lastState=null;queue.length=0;eventId=0;seq=0;document.body.classList.remove('playing');$('game').hidden=!document.querySelector('[id^=retiring-frame-]');$('hud').hidden=true;for(const d of document.querySelectorAll('dialog'))d.close();}
function leave(){
 if(leaving)return leaving.done;
 const oldWorker=worker,oldEpoch=epoch,id=room?.id,connection=socket;
 const shouldDrain=oldWorker&&hosting()&&transportReady()&&room.roster.some(s=>s.connected&&!s.bot&&s.peerId!==self.peerId);
 const exit=()=>{send({type:'leave'});closeFoley();finishLocal();room=null;renderRoom();send({type:'list'});};
 if(!shouldDrain){exit();return Promise.resolve(true)}
 let settle,timeout;
 const done=new Promise(resolve=>{settle=resolve});
 function finish(acked){
  if(leaving?.done!==done)return;
  clearTimeout(timeout);leaving=null;
  if(oldWorker!==worker||oldEpoch!==epoch||id!==room?.id||socket!==connection||socket.readyState!==WebSocket.OPEN){
   settle(false);return;
  }
  exit();
  if(!acked)toast('交接未确认，队友将从最近的保存点继续。');
  settle(true);
 }
 leaving={finish,done};
 inputs.clear();block();
 timeout=setTimeout(()=>finish(false),4500);
 oldWorker.postMessage({type:'drain',epoch});
 return done;
}
function renderRooms(rows){$('room-count').textContent=rows.length;const box=$('room-list');box.replaceChildren();if(!rows.length){box.append(text('div','还没有房间，来创建第一场团建吧。','empty'));return;}for(const r of rows){const row=text('div','','room-row');row.append(text('strong',r.title),text('span',r.players+'/10','muted'),text('small',r.status==='waiting'?'等待中':r.status==='finished'?'已结束':'对战中','muted'),button('加入',()=>requestRoom({type:'join',roomId:r.id}),'action tool'));box.append(row);}}
// Keep each choice mounted as the roster changes, preserving scroll and focus.
function renderChoices(mine){
 const list=$('heroes');
 if(!list.childElementCount){
  for(const role of ROLE_IDS){
   const column=text('div','','hero-role');
   const heading=text('h3',HEROES[ROLE_HEROES[role][0]].role);
   heading.id='hero-role-'+role;
   column.append(heading);
   for(const id of ROLE_HEROES[role]){
    const hero=HEROES[id];
    const portrait=button('',()=>{const current=seat();if(current)send({type:'select',heroId:id,team:current.team});},'hero-choice');
    portrait.dataset.hero=id;
    portrait.dataset.uiKind='choice-card';
    portrait.setAttribute('aria-label',hero.name);
    const style=text('small',hero.style);
    style.id='hero-style-'+id;
    portrait.setAttribute('aria-describedby',heading.id+' '+style.id);
    portrait.append(text('b',hero.name),style);
    column.append(portrait);
   }
   list.append(column);
  }
 }
 const occupied=new Set(room.roster.filter(s=>s.id!==mine.id&&s.team===mine.team).map(s=>HEROES[s.heroId].roleId));
 for(const portrait of list.querySelectorAll('.hero-choice')){
  const id=portrait.dataset.hero,hero=HEROES[id],selected=mine.heroId===id;
  portrait.classList.toggle('selected',selected);
  portrait.setAttribute('aria-pressed',String(selected));
  portrait.disabled=occupied.has(hero.roleId);
  portrait.title=portrait.disabled?'同队已有这个定位':hero.weakness;
 }
}
function renderRoom(){
 $('lobby').hidden=!!room;$('room').hidden=!room||room.status!=='waiting';$('chat').hidden=!room;
 const chatParent=room&&room.status!=='waiting'?document.body:$('chat-slot');
 if($('chat').parentNode!==chatParent){
  chatParent.append($('chat'));
  if(chatParent===$('chat-slot')&&chatCollapsed)$('chat-toggle').click();
 }
 if(!room)return;const mine=seat();if(!mine)return;
 $('room-title').title=$('room-title').textContent=room.title;$('room-hint').textContent='每队各定位一位，双方可用相同英雄。空位由电脑补齐。';
 $('seat-count').textContent=room.roster.length+' / 10 人';
 for(let team=0;team<2;team++){
  const box=$('team-'+team),rows=room.roster.filter(s=>s.team===team);
  const join=document.querySelector('[data-team="'+team+'"]');
  join.disabled=mine.team===team||rows.length>=5;
  join.textContent=mine.team===team?'当前队伍':team?'加入橙队':'加入蓝队';
  $('count-'+team).textContent=rows.length+' / 5';
  box.replaceChildren();
  if(!rows.length)box.append(text('small','等待加入'));
  for(const s of rows){
   const row=text('div','','seat'),mark=text('span','','mini');
   mark.dataset.portrait=s.heroId;mark.title=HEROES[s.heroId].name;
   const label=text('b',s.name+(s.id===mine.id?' · 你':''));
   label.title=s.name+' · '+mark.title;
   row.append(mark,label,text('small',s.ready?'已准备':HEROES[s.heroId].role));box.append(row);
  }
 }
 renderChoices(mine);
 const h=HEROES[mine.heroId],detail=$('hero-detail');
 if(detail.dataset.detailFor!==mine.heroId||detail.dataset.side!==String(mine.team)){
  detail.dataset.side=String(mine.team);
  detail.dataset.detailFor=mine.heroId;
  const moves=text('div','','hero-skills');
  for(const [key,skill] of Object.entries(h.skills)){
   const chip=text('span',key.toUpperCase()+' '+skill.name);chip.title=skill.hint;moves.append(chip);
  }
  const tips=document.createElement('details');
  tips.className='hero-tactics';
  const label=text('summary','查看打法','action tool subtle');
  label.title='查看打法与应对';tips.append(label);
  tips.ontoggle=()=>{
   label.textContent=tips.open?'收起打法':'查看打法';
   label.title=tips.open?'收起打法与应对':'查看打法与应对';detail.scrollTop=0;
  };
  TACTICS[mine.heroId].forEach((tip,i)=>{
   const row=text('div','');row.append(text('b',['自己','配合','对手'][i]),document.createTextNode(tip));tips.append(row);
  });
  const heading=text('div','','hero-heading');
  heading.append(text('strong',h.name),text('span',localLane(LANES[mine.heroId],mine.team)));
  detail.replaceChildren(heading,text('div','被动 · '+h.passiveName+'　'+h.passive+' '+h.weakness),moves,tips);
  detail.scrollTop=0;
 }
 $('ready').classList.toggle('primary',!mine.ready);
 const waiting=room.roster.filter(s=>!s.ready).length;
 $('ready').textContent=mine.ready?'取消准备':'准备';
 $('begin').hidden=!hosting();
 $('begin').disabled=waiting>0;
 $('ready-hint').textContent=hosting()
   ? waiting ? '等待 '+waiting+' 人准备，空位由电脑补齐。' : '全员已准备，可以开始对战。'
   : mine.ready?'已准备，等待房主开始。':'准备好后，由房主开始。';
 if(!['waiting','finished'].includes(room.status)){loadGame();if(room.status==='migrating'){inputs.clear();push({type:'control',blocked:true});toast('主机正在交接，对局暂时暂停。');}if(room.status==='running'){block();$('loading').hidden=frameReady;}}
}
// Use the actual game frame as the owner of Godot's one-shot WASM response
// and preloaded files. No second navigation or renderer on a fast start.
let roomPreload=null,failedPreload=null;
function selectedPack(){
 const tier=window.office99Graphics?.resolve('moba');
 return window.office99Tiers?.[tier]?.packs?.moba;
}
function cancelRoomPreload(failed=false){
 const pending=roomPreload;
 if(!pending)return;
 roomPreload=null;
 if(failed)failedPreload=pending.pack;
 pending.release?.(false);
 // No engine has started, so there is no canvas to retire or quit to await.
 const frame=pending.frame;
 if(frame.hasAttribute('src')){
  const fresh=frame.cloneNode(false);
  fresh.removeAttribute('src');
  frame.replaceWith(fresh);
 }
}
function navigateRenderer(frame){
 const token=++rendererToken;
 void rendererRetirement.then(()=>{
  if(rendererToken!==token||(!loadedURL&&roomPreload?.frame!==frame))return;
  if(!loadedURL)frame.addEventListener('load',()=>{
   // A failed document or an older shell without the handshake cannot be reused.
   if(roomPreload?.frame===frame&&!roomPreload.release)cancelRoomPreload(true);
  },{once:true});
  frame.src='/moba-play.html?renderer='+token;
 });
}
function prepareRoom(intent=false){
 if(pageClosing||!connectionReady||loadedURL)return;
 if(room?(room.status!=='waiting'||!seat()?.connected):intent!==true)return;
 const network=navigator.connection;
 const pack=selectedPack();
 if(!pack||pack===failedPreload||network?.saveData||['slow-2g','2g','3g'].includes(network?.effectiveType)){
  cancelRoomPreload();
  return;
 }
 if(roomPreload?.pack===pack)return;
 cancelRoomPreload();
 const frame=$('game-frame');
 roomPreload={frame,pack};
 navigateRenderer(frame);
}
window.addEventListener('office99:quality',prepareRoom);
window.addEventListener('resize',prepareRoom);
navigator.connection?.addEventListener?.('change',prepareRoom);
function loadGame(){if(loadedURL)return;
 if(roomPreload&&roomPreload.pack!==selectedPack())cancelRoomPreload();
 if(!chatCollapsed)$('chat-toggle').click();
 loadedURL=true;
 document.body.classList.add('playing');$('game').hidden=false;$('loading').hidden=false;
 $('loading-title').textContent='正在准备战场';$('loading-note').textContent='首次进入需要加载游戏资源。';
 const frame=$('game-frame');frame.hidden=false;
 if(roomPreload){
  const pending=roomPreload;
  roomPreload=null;
  pending.release?.(true);
 }else navigateRenderer(frame);
}
function onRoom(next,reason){
 const changedEpoch=next&&next.epoch!==epoch;
 if(!next){closeFoley();finishLocal();room=null;epoch=0;if(reason)toast(reason);renderRoom();send({type:'list'});return;}
 const entering=room?.id!==next.id;
 if(entering){
  // Adopt the speculative frame only on the initial accepted waiting room.
  if(room||!roomPreload||loadedURL||next.status!=='waiting')finishLocal();
  checkpointReceipt=0;
 }
 if(changedEpoch){worker?.terminate();worker=null;leaving?.finish(false);closePeers();queue.length=0;eventId=0;lastState=null;push({type:'transport_reset'});}
 room=next;epoch=room.epoch;if(entering)loadFoley();renderRoom();if(room.status==='waiting'){if(loadedURL||$('result').open)finishLocal();renderRoom();prepareRoom();return;}
 const activePeers=new Set(room.roster.filter(s=>s.connected&&s.peerId!==self.peerId&&(hosting()||s.peerId===room.hostPeerId)).map(s=>s.peerId));for(const[id,p]of peers)if(!activePeers.has(id)){p.pc.close();peers.delete(id);for(const key of chunks.keys())if(key.startsWith(id+':'))chunks.delete(key);}
 if(hosting()){for(const s of room.roster)if(s.connected&&s.peerId!==self.peerId)void ensurePeer(s.peerId,true).catch(()=>{});worker?.postMessage({type:'membership',epoch,roster:room.roster});}
 if(changedEpoch&&frameReady){send({type:'loaded'});block();}
 if(room.status==='finished')showResult();
}
async function ensurePeer(id,offer=false){
 if(peers.has(id))return peers.get(id);const pc=new RTCPeerConnection({iceServers:[]}),p={pc,channel:null,candidates:[],epoch,roomId:room.id,mode:'relay'};peers.set(id,p);const current=()=>peers.get(id)===p&&room?.id===p.roomId&&epoch===p.epoch;p.current=current;
 pc.onicecandidate=e=>{if(current()&&e.candidate)send({type:'signal',to:id,signal:{candidate:e.candidate},epoch:p.epoch,roomId:p.roomId});};
 pc.onconnectionstatechange=()=>{if(['failed','closed','disconnected'].includes(pc.connectionState))p.mode='relay';};
 const channel=dc=>{p.channel=dc;dc.onopen=()=>{if(current())p.mode='direct';};dc.onclose=()=>{p.mode='relay';};dc.onmessage=({data})=>{if(current())receiveWire(id,data,p.epoch);};};pc.ondatachannel=e=>{if(current())channel(e.channel);else e.channel.close();};
 if(offer){channel(pc.createDataChannel('moba',{ordered:true}));const description=await pc.createOffer();if(!current())return p;await pc.setLocalDescription(description);if(current())send({type:'signal',to:id,signal:{description:pc.localDescription},epoch:p.epoch,roomId:p.roomId});}return p;
}
async function signal(m){if(!room||m.epoch!==epoch||m.roomId!==room.id)return;const p=await ensurePeer(m.from);if(!p.current())return;if(m.signal.description){await p.pc.setRemoteDescription(m.signal.description);if(!p.current())return;for(const c of p.candidates.splice(0)){if(!p.current())return;await p.pc.addIceCandidate(c);}if(m.signal.description.type==='offer'){const answer=await p.pc.createAnswer();if(!p.current())return;await p.pc.setLocalDescription(answer);if(p.current())send({type:'signal',to:m.from,signal:{description:p.pc.localDescription},epoch:p.epoch,roomId:p.roomId});}}if(m.signal.candidate&&p.current()){if(p.pc.remoteDescription)await p.pc.addIceCandidate(m.signal.candidate);else p.candidates.push(m.signal.candidate);}}
function transmit(id,data){
 const p=peers.get(id);if(p?.channel?.readyState==='open'&&p.channel.bufferedAmount<256*1024){
  try{if(data.length<=12000)p.channel.send(JSON.stringify({epoch,data}));else{const count=Math.ceil(data.length/12000),key=++packetSerial;for(let i=0;i<count;i++)p.channel.send(JSON.stringify({epoch,chunk:key,index:i,count,data:data.slice(i*12000,(i+1)*12000)}));}return;}catch{p.mode='relay';}
 }
 send({type:'relay',to:id,data});
}
function receiveWire(from,raw,wireEpoch){
 if(wireEpoch!==epoch)return;let wrapper;try{wrapper=JSON.parse(raw);}catch{return;}if(wrapper.epoch!==epoch)return;
 if(wrapper.chunk!==undefined){if(!Number.isInteger(wrapper.count)||wrapper.count<1||wrapper.count>32||wrapper.index<0||wrapper.index>=wrapper.count||typeof wrapper.data!=='string'||wrapper.data.length>12000)return;const key=from+':'+wrapper.chunk;let entry=chunks.get(key);if(!entry){if(chunks.size>=16)chunks.clear();entry={parts:new Array(wrapper.count),at:performance.now()};chunks.set(key,entry);}entry.parts[wrapper.index]=wrapper.data;if(entry.parts.filter(x=>x!==undefined).length===wrapper.count){chunks.delete(key);receive(from,entry.parts.join(''));}for(const[k,v]of chunks)if(performance.now()-v.at>3000)chunks.delete(k);return;}
 if(typeof wrapper.data==='string')receive(from,wrapper.data);
}
function receive(from,raw){
 if(!room)return;let m;try{m=parsePacket(raw);}catch{return;}
 if(hosting()){
  if(!room.roster.some(s=>s.peerId===from&&s.connected))return;
  if(m.type==='input')worker?.postMessage({type:'command',epoch,peerId:from,command:m.command});
  else if(m.type==='ping')transmit(from,JSON.stringify({type:'pong',at:m.at}));return;
 }
 if(from!==room.hostPeerId)return;
 if(m.type==='pong'){rtt=Math.max(0,performance.now()-m.at);return;}deliver(m);
}
function deliver(m){
 if(m.type==='state'){if(!hosting())runtimeFault=false;if(lastState&&m.tick<lastState.tick)return;lastState=m;seq=Math.max(seq,m.self?.lastSeq??0);push(m);scheduleHUD();}
 else if(m.type==='result'){if(!m.ok)toast(({COOLDOWN:'技能还在冷却',NO_MANA:'法力不足',LEVEL_REQUIRED:'先升级技能，大招'+RULES.ultimateEvery+'级可学',CASTING:'正在出招',INVALID_POINT:'落点超距或被阻挡',NO_SKILL_POINT:'暂无可用技能点',INVALID_SKILL_RANK:'还不能升级这招',WARD_COOLDOWN:'侦查灯还在冷却',SHOP_AT_BASE:'回到基地才能购买',NO_GOLD:'金币不足',INVALID_TARGET:'请选择范围内可见的目标',BLOCKED:'这里无法到达',CONTROLLED:'正在被控制',ROOTED:'定身中，暂时不能移动',SILENCED:'沉默中，仍可移动和普攻',SLOTS_FULL:'最多六件，同类不重复'})[m.code]??'这次操作暂时无法执行');}
}
function command(m){if(!transportReady()||!frameReady)return;const cmd={...m,seq:++seq};inputTimes.set(cmd.seq,{at:performance.now(),type:m.type});while(inputTimes.size>128)inputTimes.delete(inputTimes.keys().next().value);if(hosting())worker?.postMessage({type:'command',epoch,peerId:self.peerId,command:cmd});else transmit(room.hostPeerId,JSON.stringify({type:'input',command:cmd}));}
window.makeMobaTransport=(child,token)=>{
const ownsFrame=()=>String(rendererToken)===String(token)&&child===$('game-frame').contentWindow;
const current=()=>ownsFrame()&&loadedURL;
const api={
 ready:()=>!!room,
 freshMatch:()=>room?.status==='loading',
 beforePointer:callback=>{unbindPointer();
  child.addEventListener('pointerdown',wakeFoley,true);child.addEventListener('keydown',wakeFoley,true);
  const detachInput=inputs.attach(child),canvas=child.document.querySelector('canvas'),events=['mousedown','mouseup','mousemove','wheel'];let flushing=false;const flush=()=>{if(!current()||flushing)return;flushing=true;try{callback();}finally{flushing=false;}};for(const event of events)canvas?.addEventListener(event,flush,{capture:true,passive:true});unbindPointer=()=>{detachInput();for(const event of events)canvas?.removeEventListener(event,flush,true);};},
 poll:()=>JSON.stringify(queue.splice(0)),
 inputState:()=>JSON.stringify(controlState()),
 reach:(x,z,arrow)=>landingDistance(lastState,x,z,arrow),
 openGround:(x,z,shape)=>openGround(lastState,x,z,shape),
 material:(name,gain,pitch,pan,owner)=>!!window.officeFoley?.play(name,gain,pitch,pan,owner),
 localFeedback:raw=>{try{visualFeedbackSamples.push(JSON.parse(raw));if(visualFeedbackSamples.length>256)visualFeedbackSamples.shift();}catch{}},
 send:raw=>{try{command(JSON.parse(raw));}catch{}},
 feedback:seq=>{const sent=inputTimes.get(Number(seq));if(sent){feedbackSamples.push({type:sent.type,ms:performance.now()-sent.at,at:performance.now()});if(feedbackSamples.length>256)feedbackSamples.shift();inputTimes.delete(Number(seq));}},
 loaded:()=>{frameReady=true;$('hud').hidden=false;send({type:'loaded'});if(lastState)push(lastState);push({type:'map',map:MAP,heroes:HEROES});block();if(room?.status==='running')$('loading').hidden=true;else{$('loading-title').textContent='等待队友';$('loading-note').textContent='大家加载完成后，一起开始。';}},
 ui:action=>{if(action==='score_hold'){scoreHeld=true;renderScore($('score-preview-rows'));$('score-preview').hidden=false;return;}if(action==='score_hide'){scoreHeld=false;$('score-preview').hidden=true;return;}if(action==='menu')openDialog('menu');if(action==='shop')openDialog('shop');if(action==='score')openDialog('scoreboard');if(action==='chat'){inputs.unlock();$('chat-body').hidden=false;chatCollapsed=false;$('chat-toggle').setAttribute('aria-expanded','true');$('chat-toggle').querySelector('span').textContent='收起';$('chat-input').focus();block();}},
 aim:key=>{aiming=String(key);$('hud').classList.toggle('placing',!!aiming);updateSkills();},
 ping:(kind,x,z)=>send({type:'map_ping',kind:String(kind),x:Number(x),z:Number(z)}),
 diagnostic:raw=>{
  try{
   const row=JSON.parse(raw);
   window.mobaRenderDiagnostics={...window.mobaRenderDiagnostics,...row};
   if(row.cameraLocked!=null){
    const hint=$('camera-hint'),label=row.cameraLocked?'跟随英雄　Y 自由查看':'自由视角　Y 跟随英雄';
    if(hint.textContent!==label)hint.textContent=label;
   }
  }catch{}
 },
 loading:m=>{
  if(m.phase!=='error')return;
  frameReady=false;
  inputs.clear();
  $('hud').hidden=true;
  $('loading').hidden=false;
  $('loading-title').textContent='战场加载失败';
  $('loading-note').textContent='请返回大厅重试。';
 }
};
const guarded=guardRendererApi(api,current);
return {...guarded,
 holdForMatch:(file,bytes)=>{
  if(!ownsFrame())return false;
  if(loadedURL)return;
  // A hidden viewport can pick a different automatic tier. Never warm that
  // pack or reuse a manifest from a different deployment.
  if(!roomPreload||file!==roomPreload.pack.file||bytes!==roomPreload.pack.bytes){
   cancelRoomPreload(true);
   return false;
  }
  return new Promise(resolve=>{roomPreload.release=resolve;});
 },
 loading:message=>{
  if(ownsFrame()&&!loadedURL&&message.phase==='error')cancelRoomPreload(true);
  else guarded.loading(message);
 }
};
};
function openDialog(id){inputs.unlock();for(const d of document.querySelectorAll('dialog'))if(d.open)d.close();if(id==='shop')renderShop();if(id==='menu')settingsPage('controls');if(id==='scoreboard')renderScore($('score-rows'));$(id).showModal();block();}
function closeDialog(id){$(id).close();block();focusGame();}
// A tap arms the next battlefield tap. Drag from a skill to preview a single
// landing point, release to cast or bring it back over the dock to cancel.
let skillPointer=null;
function wireSkill(b,key){
 let suppressUntil=0;
 function arm(){push({type:'aim',key:key===aiming?'':key});focusGame();}
 b.onclick=e=>{if(e.detail===0||performance.now()>suppressUntil)arm()};
 b.onpointerdown=e=>{
  if(!['touch','pen'].includes(e.pointerType)||inputBlocked()||skillPointer)return;
  e.preventDefault();
  skillPointer={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false,armed:key===aiming};
  b.setPointerCapture(e.pointerId);
 };
 function point(e){
  const r=$('game-frame').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  const el=document.elementFromPoint(e.clientX,e.clientY);
  const cancel=x<=0||y<=0||x>=1||y>=1||!!el?.closest('.skill-dock,.map-card,#chat,button,dialog');
  return {x,y,cancel};
 }
 b.onpointermove=e=>{
  const a=skillPointer;
  if(a?.id!==e.pointerId)return;
  if(!a.drag&&Math.hypot(e.clientX-a.x,e.clientY-a.y)<12)return;
  a.drag=true;
  const spot=point(e);
  $('hud').classList.toggle('dragging',!spot.cancel);
  if(queue.at(-1)?.type==='aim_drag')queue.pop();
  push(spot.cancel?{type:'aim',key:''}:{type:'aim_drag',key,...spot});
 };
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
  const a=skillPointer;
  if(a?.id!==e.pointerId)return;
  skillPointer=null;
  $('hud').classList.remove('dragging');suppressUntil=performance.now()+600;
  if(e.type!=='pointerup'||inputBlocked()){push({type:'aim',key:''});return}
  if(a.drag){
   const spot=point(e);
   // Keep the final sample even if two finger events share a render frame.
   if(!spot.cancel)push({type:'aim_drag',key,...spot});
   push({type:'aim_drop',key,...spot});
  }else push({type:'aim',key:a.armed?'':key});
  focusGame();
 };
}
function updateSkills(){
 if(!lastState?.self)return;
 const mine=lastState.self,hero=HEROES[mine.heroId],status=mine.combat??{};
 $('passive-label').textContent=status.label||hero.passiveName;
 $('passive').title='被动 · '+hero.passiveName+'　'+hero.passive+'\n'+skillLine(mine.heroId,0,0,mine.level)+(status.label?'\n'+status.label:'');
 $('passive').classList.toggle('active',!!status.label);
 for(const k of KEYS){
  const b=$('skill-'+k);if(!b)continue;
  const rank=mine.skills[k],skill=rankedCast(mine.heroId,k,rank),recast=status.recast?.[k];
  const cd=recast?0:Math.max(0,mine.cooldowns[k]-lastState.time);
  b.classList.toggle('aiming',aiming===k);
  b.classList.toggle('recast',!!recast);
  b.querySelector('b').textContent=recast||skill.name;
  const timer=b.querySelector('.cooldown');
  timer.hidden=cd<=0&&rank>0;
  timer.textContent=!rank?'未学':cd>0&&cd<1?cd.toFixed(1):Math.ceil(cd);
  b.parentElement.querySelector('.learn').hidden=!mine.learnable?.includes(k);
  b.parentElement.querySelector('.rank').textContent='●'.repeat(rank);
  b.title=skill.name+' · '+(rank?rank+' 级':'未学 · 预览 1 级')+'\n'+skill.hint+'\n'+skillLine(mine.heroId,KEYS.indexOf(k)+1,rank,mine.level)+'\n出手 '+skill.windup.toFixed(2)+' 秒 · 收势 '+skill.recovery.toFixed(2)+' 秒\n冷却 '+Number((skill.cooldown*(1-mine.stats.haste)).toFixed(2))+' 秒'+(skill.mana?' · 法力 '+skill.mana:' · 无消耗')+((status.shapes?.[k]?.[0]??skill.shape)==='self'?' · 自身':skill.shape==='global'?' · 跨图':' · 射程 '+Number((status.shapes?.[k]?.[1]??skill.range).toFixed(2)))+(mine.learnable?.includes(k)?'\n可升级，提升招式效果':'');
  b.classList.toggle('locked',!rank);
  b.classList.toggle('unavailable',!rank||(!recast&&mine.mana<skill.mana)||(mine.silenced&&!canPurge(mine.heroId,KEYS.indexOf(k)+1))||mine.hp<=0);
  b.setAttribute('aria-label',k.toUpperCase()+' '+(recast||skill.name)+'　'+skill.hint);
 }
 for(const k of ['d','f','ward']){
  const b=$('skill-'+k),cd=((k==='ward'?mine.wardAt:mine.summoners?.[k])??0)-lastState.time;
  b.classList.toggle('aiming',aiming===k);
  b.querySelector('.cooldown').hidden=cd<=0;b.querySelector('.cooldown').textContent=Math.ceil(Math.max(0,cd));
 }
 $('skill-f').querySelector('b').textContent=hero.roleId==='jungle'?'惩戒':'治疗';
}
let hudHero='';
function renderHUD(){
 const s=lastState,m=s.self;if(!m)return;const h=HEROES[m.heroId];
 if(hudHero!==m.heroId){hudHero=m.heroId;$('self-icon').dataset.hero=m.heroId;$('self-name').textContent=h.name;const box=$('skill-buttons');box.dataset.presenting=$('passive').dataset.presenting=m.heroId;box.replaceChildren();for(const k of KEYS){const b=button('',null,'skill');wireSkill(b,k);b.id='skill-'+k;b.title=h.skills[k].name+' · '+h.skills[k].hint;b.innerHTML=`<span class="key">${k.toUpperCase()}</span><span class="skill-symbol">${icon(h.skills[k].icon,h.color)}</span><b>${h.skills[k].name}</b><span class="cooldown" hidden></span>`;const cell=text('div','','skill-cell'),learn=button('+',()=>{command({type:'learn',skill:k});focusGame();},'learn');learn.title='升级 '+k.toUpperCase()+'（Ctrl+'+k.toUpperCase()+'）';learn.setAttribute('aria-label','升级 '+k.toUpperCase());cell.append(learn,b,text('small','','rank'));box.append(cell);}}
 $('clock').textContent=String(Math.floor(s.time/60)).padStart(2,'0')+':'+String(Math.floor(s.time%60)).padStart(2,'0');const kills=[0,1].map(t=>s.score.filter(h=>h.team===t).reduce((sum,h)=>sum+h.kills,0));$('score').textContent=kills[0]+' : '+kills[1];
 $('net').textContent=hosting()?'本地主机':(peers.get(room.hostPeerId)?.mode==='direct'?'直连 ':'中转 ')+Math.round(rtt)+'ms';$('self-level').textContent='Lv.'+m.level+' · '+h.role+' · 补刀 '+(m.cs??0);$('economy-note').textContent=h.roleId==='support'?'协作收入 '+Math.floor(m.supportGold??0)+' 金':'末击得金币 · 附近共享经验';$('self-card').title='累计收入 '+Math.floor(m.totalGold??m.gold)+' 金 · 护甲 '+Math.round(m.stats.armor)+' · 魔抗 '+Math.round(m.stats.magicResist??0);
 $('hp-fill').style.width=(m.hp/m.maxHp*100)+'%';$('hp-label').textContent=Math.ceil(m.hp)+' / '+m.maxHp;
 const energy=m.heroId==='custodian',mp=energy?Math.floor((m.combat?.charge||0)*100):Math.floor(m.mana),cap=energy?100:m.maxMana;
 $('mana-fill').style.width=(cap?mp/cap*100:0)+'%';$('mana-label').textContent=energy?'蓄势 '+mp+'%':cap?mp+' / '+cap:'无消耗';
 $('xp-fill').style.width=(m.level===RULES.maxLevel?100:m.xp/m.nextXp*100)+'%';$('gold').textContent=m.gold+' 金';updateSkills();
 const equipment=$('equipped'),equipmentKey=JSON.stringify([m.items,m.itemRanks]);if(equipment.dataset.key!==equipmentKey){equipment.dataset.key=equipmentKey;equipment.replaceChildren();for(let i=0;i<RULES.itemSlots;i++){const id=m.items[i],slot=text('span','','equipped-slot');if(id){slot.innerHTML=icon(ITEMS[id].icon);slot.title=ITEMS[id].name+(m.itemRanks?.[id]?' · 强化':'');if(m.itemRanks?.[id])slot.classList.add('upgraded');}else slot.title='空装备位';equipment.append(slot);}}
 const objective=s.objective;$('objective-status').textContent=(s.objectives??[]).map(o=>{const secs=Math.max(0,Math.ceil(o.nextAt-s.time));return o.name+' '+(o.alive?'可争夺':Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'));}).join(' · ');
 $('lane-hint').textContent=m.combat?.channel?'移动指令转向 · 再按 R 停机':m.combat?.deployed?'点击敌人换靶 · Q 或 R 撤台':s.time<35?localLane(LANES[m.heroId],s.team):(m.skillPoints>0?'有技能点 · 点技能上方＋':m.level<RULES.ultimateEvery?'发育到'+RULES.ultimateEvery+'级，解锁大招':'推塔破基地 · G集合 V撤退');
 $('phase-hint').textContent=s.time<RULES.firstWave?'出兵倒计时 '+Math.ceil(RULES.firstWave-s.time):s.time<RULES.firstWave+5?'兵线出发！':s.time>=RULES.objectiveStart-30&&s.time<RULES.objectiveStart?'河道首领即将出现':'巨蟹助战 · 巨像强化兵线';
 $('death').hidden=m.hp>0;const recap=m.deathRecap;const totals=new Map();for(const hit of recap?.damage??[]){const key=hit.source+'|'+hit.type,entry=totals.get(key)??{name:hit.name,type:hit.type,amount:0};entry.amount+=hit.amount;totals.set(key,entry);}const cause=[...totals.values()].sort((a,b)=>b.amount-a.amount).slice(0,2).map(d=>(d.name??'敌方单位')+' '+Math.round(d.amount)+' '+({physical:'物理',magic:'法术',true:'真实'}[d.type]??'')).join(' / ');$('death').replaceChildren(text('b',Math.max(0,Math.ceil(m.respawnAt-s.time))+' 秒后归队'),text('small',recap?'击败你的：'+(recap.killer?.name??'敌方单位'):'等待队友，留意小地图'),text('small',cause?'主要承伤：'+cause:'可在基地商店调整装备'));$('death').title=(recap?.controls??[]).map(c=>({stun:'眩晕',root:'定身',silence:'沉默',slow:'减速'}[c.type]??c.type)+' '+Number(c.duration).toFixed(1)+'秒').join(' / ');if(m.recallAt>s.time){$('recall').querySelector('b').textContent=Math.ceil(m.recallAt-s.time)+'秒';}else $('recall').querySelector('b').textContent='回城';
 drawMap(s,window.mobaRenderDiagnostics,mapPings);if(scoreHeld)renderScore($('score-preview-rows'));if($('scoreboard').open)renderScore($('score-rows'));if($('shop').open)renderShop();
 for(const e of s.events){if(e.id<=eventId)continue;eventId=e.id;if(e.kind==='death'&&e.kindOf==='hero'){const a=s.score.find(h=>h.id===e.source),b=s.score.find(h=>h.id===e.target),row=text('div',(a?.name??'防御设施')+' 击败 '+(b?.name??'英雄'));$('killfeed').prepend(row);while($('killfeed').childNodes.length>4)$('killfeed').lastChild.remove();setTimeout(()=>row.remove(),4500);}}
 if(s.phase==='finished')showResult();
}
const drawMap=tacticalMap($('minimap'),MAP,HEROES);
function renderShop(){
 const m=lastState?.self;if(!m)return;const root=$('items'),own=lastState.entities.find(e=>e.id===lastState.selfId),base=MAP.spawn[lastState.team],atBase=m.hp<=0||own&&Math.hypot(own.x-base.x,own.z-base.z)<7;
 const labels={speed:'移速',attack:'攻击',power:'技能强度',armor:'护甲',magicResist:'魔抗',hp:'生命',mana:'法力',haste:'冷却缩减',attackSpeed:'攻速',regen:'回血',healing:'治疗'};
 for(const[id,item]of Object.entries(ITEMS)){
  let row=root.querySelector('[data-item="'+id+'"]');
  if(!row){
   row=text('div','','item');row.dataset.item=id;
   const i=text('span');i.innerHTML=icon(item.icon);i.title=item.hint??'';
   const desc=text('div','','item-info');desc.append(text('b',''),text('small',''));
   const cost=text('div','','item-cost');
   cost.append(text('span','','item-price'),text('small','','purchase-note'),text('small','','refund'));
   const actions=text('div','','item-actions');
   const purchase=button('购买',()=>command({type:lastState.self.items.includes(id)?'upgrade':'buy',item:id}),'action trade');
   const sell=button('卖出',()=>command({type:'sell',item:id}),'action trade quiet');
   purchase.dataset.action='purchase';sell.dataset.action='sell';
   actions.append(sell,purchase);row.append(i,desc,cost,actions);root.append(row);
  }
  const bought=m.items.includes(id),upgraded=m.itemRanks?.[id]===1,price=bought?upgradePrice(id):item.price;
  row.title=item.hint??'';row.dataset.branch=item.branch??'utility';row.hidden=shopBranch!=='all'&&row.dataset.branch!==shopBranch;row.querySelector('b').textContent=item.name+(upgraded?' ★':RECOMMENDED[m.heroId].includes(id)?' · 推荐':'');
  row.querySelector('small').textContent=Object.entries(labels).filter(([k])=>item[k]).map(([k,l])=>{const value=item[k]*(upgraded?1.5:1);return l+' +'+(item[k]<1?Math.round(value*100)+'%':Math.round(value*10)/10);}).join(' / ');
  row.querySelector('.item-price').title=item.hint??'';row.querySelector('.item-price').textContent=upgraded?'已完成强化':price+' 金'+(bought?' · 属性 +50%':'');
  const purchase=row.querySelector('[data-action="purchase"]'),sell=row.querySelector('[data-action="sell"]');purchase.textContent=upgraded?'已强化':bought?'强化':'购买';purchase.disabled=upgraded||(!bought&&m.items.length>=RULES.itemSlots)||m.gold<price||!atBase;purchase.title=upgraded?'已完成强化':!atBase?'回基地或复活时操作':!bought&&m.items.length>=RULES.itemSlots?'装备已满':m.gold<price?'金币不足':'';
  const note=row.querySelector('.purchase-note'),reason=upgraded?'':purchase.title;
  if(note.textContent!==reason)note.textContent=reason;
  const refund=bought?'卖出返还 '+Math.floor((item.price+(upgraded?upgradePrice(id):0))*.7)+' 金':'';
  sell.hidden=!bought;sell.disabled=!atBase;sell.title=atBase?refund:'回基地或复活时才能卖出';
  const refundNote=row.querySelector('.refund');
  if(refundNote.textContent!==refund)refundNote.textContent=refund;
 }
 $('shop-hint').textContent=(atBase?'基地补给':'回到基地购买')+' · '+m.gold+' 金 · '+m.items.length+'/'+RULES.itemSlots+' 件';
}
function renderScore(root){root.replaceChildren();if(!lastState)return;for(let team=0;team<2;team++){const column=text('section','',team?'red':'blue');root.append(column);column.append(text('h3',team===0?'蓝队':'橙队'));for(const h of lastState.score.filter(h=>h.team===team)){const row=text('div','','score-row');row.title=h.name;const avatar=text('span','','score-icon');avatar.dataset.portrait=h.heroId;avatar.title=HEROES[h.heroId]?.name||h.name;row.append(avatar,text('span',h.name),text('small',HEROES[h.heroId].role+' · '+h.level+'级'),text('b',h.kills+'/'+h.deaths+'/'+h.assists),text('small','补刀 '+(h.cs??0)+(Number.isFinite(h.totalGold)?' · 收入 '+Math.floor(h.totalGold)+' 金':'')+(h.supportGold?' · 协作 '+Math.floor(h.supportGold):'')));if(lastState.phase==='finished')row.append(text('small','伤害 '+Math.round(h.damage)+' · 治疗 '+Math.round(h.healing)+' · 推塔 '+h.towers));column.append(row);}}}
function showResult(){if(!lastState||lastState.phase!=='finished')return;inputs.unlock();const won=lastState.winner===lastState.team;$('result-title').textContent=won?'团建胜利！':'下局再战';$('result-note').textContent='用时 '+Math.floor(lastState.time/60)+'分'+Math.floor(lastState.time%60)+'秒 · 摧毁基地获胜';renderScore($('result-stats'));$('rematch').hidden=!hosting();if(!$('result').open){for(const d of document.querySelectorAll('dialog'))d.close();$('result').showModal();block();}}
async function connect(){
 if(connecting||pageClosing)return;connecting=true;clearTimeout(reconnectTimer);
 $('connection').textContent='正在确认登录…';
 const auth=await fetch('/api/platform/me',{credentials:'same-origin',signal:AbortSignal.timeout(8000)}).catch(()=>null);
 if(pageClosing)return;
 if(auth?.status===401){connecting=false;location.replace('/');return;}
 const session=auth?.ok?await auth.json().catch(()=>null):null;
 if(pageClosing)return;
 if(!session?.account?.id){
  connecting=false;
  $('connection').textContent='连接异常，请点重连';
  $('reconnect').hidden=false;
  if(room||!auth)scheduleReconnect();
  return;
 }
 connectionReady=false;
 const activeSocket=socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/moba/socket');
 socket.onopen=()=>{if(socket===activeSocket)$('connection').textContent='连接大厅…';};
 socket.onmessage=({data})=>{if(socket!==activeSocket)return;let m;try{m=JSON.parse(data);}catch{return;}
  if(m.type==='welcome'){connecting=false;connectionReady=!room;reconnectAttempts=0;$('reconnect').hidden=true;self=m.self;$('create').disabled=false;$('refresh').disabled=false;$('connection').textContent='已连接 · '+self.name;renderRooms(m.rooms);const previous=sessionStorage.getItem('moba-room');if(previous)send({type:'join',roomId:previous});}
  if(m.type==='rooms')renderRooms(m.rooms);
  if(m.type==='room'){connectionReady=true;const resumed=frameReady&&m.room&&m.room.id===room?.id&&socket===activeSocket;if(m.room)sessionStorage.setItem('moba-room',m.room.id);else sessionStorage.removeItem('moba-room');onRoom(m.room,m.reason);if(resumed){send({type:'loaded'});block();}}
  if(m.type==='final_state'&&m.epoch===epoch)deliver(m.state);
  if(m.type==='error'){if(!room){cancelRoomPreload();closeFoley();}toast(m.message);if(m.code==='NOT_FOUND'){sessionStorage.removeItem('moba-room');connectionReady=true;onRoom(null,'原对局已结束，请重新创建或加入。');}}
  if(m.type==='signal')void signal(m).catch(()=>{});
  if(m.type==='relay'&&m.epoch===epoch&&m.roomId===room?.id)receive(m.from,m.data);
  if(m.type==='host_init'){
   if(m.epoch!==epoch||!hosting())return;
   runtimeFault=false;worker?.terminate();worker=new Worker('/moba/host-worker.mjs',{type:'module'});
   const active=worker,activeEpoch=epoch;
   worker.onmessage=({data:v})=>{if(worker!==active||epoch!==activeEpoch)return;if(v.type==='drained'){if(v.epoch===epoch&&v.revision===checkpointReceipt)leaving?.finish(true);return}if(v.type==='packet'){if(v.peerId===self.peerId)deliver(parsePacket(v.data));else transmit(v.peerId,v.data);if(v.frameId)active.postMessage({type:'frame_ack',epoch:activeEpoch,frameId:v.frameId});}else if(v.type==='fatal'){runtimeFault=true;toast(v.message);push({type:'control',blocked:true});}else send(v);};
   worker.onerror=()=>{if(worker!==active||epoch!==activeEpoch)return;runtimeFault=true;toast('对局主机出现异常，正在等待恢复。');push({type:'control',blocked:true});active.terminate();};
   worker.postMessage({...m,type:'init'});
  }
  if(['resume','membership','checkpoint_ack'].includes(m.type)){if(m.type==='checkpoint_ack')checkpointReceipt=m.revision;worker?.postMessage(m);}
  if(m.type==='map_ping'){mapPings.push({...m,until:performance.now()+3500});if(mapPings.length>8)mapPings.shift();push(m);toast(m.name+'：'+({go:'这里集合',danger:'小心，撤退',help:'需要支援'})[m.kind]);}
  if(m.type==='chat'){const line=text('div');line.append(text('b',m.name+'：'),document.createTextNode(m.text));$('chat-lines').append(line);while($('chat-lines').childNodes.length>80)$('chat-lines').firstChild.remove();$('chat-lines').scrollTop=$('chat-lines').scrollHeight;}
 };
 socket.onclose=()=>{if(socket!==activeSocket||pageClosing)return;cancelRoomPreload();if(!room)closeFoley();connecting=false;connectionReady=false;inputs.clear();$('create').disabled=true;$('refresh').disabled=true;for(const b of $('room-list').querySelectorAll('button'))b.disabled=true;worker?.terminate();worker=null;leaving?.finish(false);closePeers();$('connection').textContent='连接已断开';push({type:'control',blocked:true});toast('连接中断，正在尝试回到本局。');scheduleReconnect();};
 socket.onerror=()=>{if(socket===activeSocket)$('connection').textContent='正在重新连接…';};
}
function scheduleReconnect(){clearTimeout(reconnectTimer);if(pageClosing)return;$('reconnect').hidden=false;$('reconnect').textContent='重连';if(reconnectAttempts>=6){toast('暂未连上，可点重连；原对局会尝试保留。');return;}const wait=Math.min(500*2**reconnectAttempts++,5000);reconnectTimer=setTimeout(()=>connect().catch(()=>{connecting=false;scheduleReconnect();}),wait);}
function settingsPage(name){
 for(const button of document.querySelectorAll('.settings-tabs button')){
  const current=button.dataset.page===name;
  button.classList.toggle('active',current);button.setAttribute('aria-pressed',String(current));
 }
 $('settings-controls').hidden=name!=='controls';$('settings-keys').hidden=name!=='keys';
 $('menu').querySelector('.dialog-body').scrollTop=0;
}
for(const b of document.querySelectorAll('.settings-tabs button'))b.onclick=()=>settingsPage(b.dataset.page);
for(const input of document.querySelectorAll('.setting-value input')){
 const update=()=>{
  if(input.type==='checkbox')input.previousElementSibling.textContent=input.checked?'开启':'关闭';
  else input.nextElementSibling.textContent=input.id==='volume'?Math.round(input.value*100)+'%':input.value;
 };
 input.addEventListener('input',update);
 queueMicrotask(update);
}
let shopBranch='all';for(const b of document.querySelectorAll('[data-branch]'))b.onclick=()=>{shopBranch=b.dataset.branch;for(const t of document.querySelectorAll('#shop-tabs button')){
  t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b));
 }$('items').scrollTop=0;for(const item of $('items').children)item.hidden=shopBranch!=='all'&&item.dataset.branch!==shopBranch;};
$('reconnect').onclick=()=>{reconnectAttempts=0;void connect().catch(()=>{connecting=false;scheduleReconnect();});};
$('create').onclick=()=>requestRoom({type:'create',title:'办公室团建'});$('refresh').onclick=()=>send({type:'list'});$('ready').onclick=()=>send({type:'ready'});$('begin').onclick=()=>send({type:'begin'});
for(const b of document.querySelectorAll('[data-team]'))b.onclick=()=>{const team=Number(b.dataset.team),heroId=HERO_IDS.find(id=>!room.roster.some(s=>s.team===team&&HEROES[s.heroId].roleId===HEROES[id].roleId&&s.id!==seat()?.id));if(heroId)send({type:'select',team,heroId});else toast('这支队伍已满');};
for(const id of ['leave','loading-back','exit-match','result-leave'])$(id).onclick=leave;
$('back').onclick=async()=>{if(room&&!await leave())return;await rendererRetirement;location.href='/';};$('rematch').onclick=()=>send({type:'rematch'});
for(const id of ['menu','shop'])$(id+'-open').onclick=()=>openDialog(id);
// Score button uses a shorter visible name; dialog remains a separate stable panel.
$('score-open').onclick=()=>openDialog('scoreboard');
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>closeDialog(b.dataset.close);
for(const d of document.querySelectorAll('dialog')){d.addEventListener('close',()=>{block();focusGame();});d.addEventListener('cancel',e=>{if(d.id==='result'&&lastState?.phase==='finished')e.preventDefault();setTimeout(block,0);});}
$('recall').onclick=()=>{command({type:'recall'});focusGame();};$('cast-mode').onchange=()=>{localStorage.setItem('moba-cast-mode',$('cast-mode').value);block();};$('cast-mode').value=localStorage.getItem('moba-cast-mode')??'normal';$('volume').oninput=()=>{
 block();
 if(!room)return;
 if(!Number($('volume').value))window.officeFoley?.enable(false);
 else{unlockFoley();loadFoley();}
};
$('edge-pan').onchange=()=>{localStorage.setItem('moba-edge-pan',String($('edge-pan').checked));block();};$('edge-pan').checked=localStorage.getItem('moba-edge-pan')!=='false';$('camera-speed').value=String(Math.max(24,Math.min(100,Number(localStorage.getItem('moba-camera-speed'))||56)));$('camera-speed').oninput=()=>{localStorage.setItem('moba-camera-speed',$('camera-speed').value);block();};$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{toast('浏览器未开启全屏，可使用 F11。');}};document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'退出全屏':'全屏';block();});window.addEventListener('resize',block);
$('chat-toggle').onclick=()=>{
 chatCollapsed=!chatCollapsed;
 $('chat-body').hidden=chatCollapsed;
 const verb=chatCollapsed?'展开':'收起';
 $('chat-toggle').setAttribute('aria-expanded',String(!chatCollapsed));
 $('chat-toggle').querySelector('span').textContent=verb;
 $('chat-toggle').setAttribute('aria-label',verb+'队伍聊天');
 block();focusGame();
};
$('chat-input').onfocus=block;$('chat-input').onblur=block;
$('chat-input').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();$('chat-input').blur();$('game-frame').contentWindow?.focus();}};
$('chat-form').onsubmit=e=>{e.preventDefault();send({type:'chat',text:$('chat-input').value});$('chat-input').value='';$('chat-input').blur();$('game-frame').contentWindow?.focus();block();};
const mapPosition=e=>unproject(MAP,lastState?.team,$('minimap').getBoundingClientRect(),e.clientX,e.clientY);
$('aim-pan').checked=localStorage.getItem('moba-aim-pan')!=='false';
$('aim-pan').onchange=()=>{localStorage.setItem('moba-aim-pan',String($('aim-pan').checked));block()};
let mapDragging=false;
function endMapDrag(phase='end'){if(!mapDragging)return;mapDragging=false;push({type:'camera',phase});}

$('minimap').addEventListener('pointerdown',e=>{e.preventDefault();const p=mapPosition(e);if(e.button===2){command({type:'move',...p});focusGame();return;}if(e.shiftKey){send({type:'map_ping',kind:'go',...p});focusGame();return;}if(e.button!==0)return;mapDragging=true;if(e.isTrusted)e.currentTarget.setPointerCapture(e.pointerId);push({type:'camera',phase:'start',...p});});
$('minimap').addEventListener('pointermove',e=>{
 if(!mapDragging)return;
 // Pointer capture continues outside the minimap. Keep the last valid
 // preview there instead of teleporting a free camera to a map corner.
 const r=e.currentTarget.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
 push({type:'camera',phase:'move',...mapPosition(e)});
});
$('minimap').addEventListener('pointerup',()=>{endMapDrag();focusGame();});
for(const event of ['pointercancel','lostpointercapture'])$('minimap').addEventListener(event,()=>endMapDrag('cancel'));
$('minimap').addEventListener('contextmenu',e=>e.preventDefault());
for(const k of ['d','f','ward'])wireSkill($('skill-'+k),k);
window.addEventListener('keyup',e=>{if(e.key==='Tab'&&scoreHeld){scoreHeld=false;$('score-preview').hidden=true;focusGame();}});
window.addEventListener('blur',()=>setTimeout(()=>{if(document.hasFocus())return;skillPointer=null;$('hud').classList.remove('dragging');scoreHeld=false;$('score-preview').hidden=true;push({type:'focus_lost'});},0));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&loadedURL&&room?.status==='running')openDialog('menu');});
window.addEventListener('blur',()=>setTimeout(()=>{if(!document.hasFocus()&&loadedURL&&room?.status==='running')openDialog('menu');},0));
window.addEventListener('keydown',e=>{if(e.target instanceof HTMLInputElement)return;if(e.key==='Escape'&&loadedURL&&!document.querySelector('dialog[open]')){e.preventDefault();openDialog('menu');}});
window.addEventListener('pagehide',()=>{pageClosing=true;cancelRoomPreload();closeFoley();clearTimeout(reconnectTimer);inputs.dispose();unbindPointer();worker?.terminate();closePeers();socket?.close();});
setInterval(()=>{if(room?.status==='running'&&!hosting())transmit(room.hostPeerId,JSON.stringify({type:'ping',at:performance.now()}));},1500);
window.mobaDiagnostics=()=>({version:VERSION,inputFeedback:feedbackSamples,visualFeedback:visualFeedbackSamples,input:controlState(),room:room?{status:room.status,epoch:room.epoch,slots:room.roster.length}:null,hosting:hosting(),frameReady,checkpointReceipt,transport:hosting()?'local':peers.get(room?.hostPeerId)?.mode??'relay',rtt,state:lastState?{phase:lastState.phase,tick:lastState.tick,time:lastState.time,self:lastState.self,entities:lastState.entities,zones:lastState.zones,team:lastState.team,selfId:lastState.selfId}:null});
void connect().catch(()=>{connecting=false;scheduleReconnect();});
