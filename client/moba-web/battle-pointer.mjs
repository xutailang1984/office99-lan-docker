// One pointer for a native WebGL canvas and a DOM HUD, including the same-origin
// Godot frame. Only a real mouse gesture can start or resume capture.
export function battlePointer({canvas,host=canvas,enabled,blocked,position,release,onDenied,nativeGame=false}){
 const doc=canvas.ownerDocument,win=doc.defaultView,ui=host.ownerDocument,outer=ui.defaultView;
 const bag=[],held=new Map();
 const listen=(obj,event,fn)=>{obj.addEventListener(event,fn,true);bag.push(()=>obj.removeEventListener(event,fn,true))};
 let active=false,pending=false,disposed=false,armed=false,failed=false,closing=false;
 let id=1,x=.5,y=.5,buttons=0,flipX=false,flipY=false;
 const cursor=ui.createElement('span');
 cursor.id='battle-cursor';
 cursor.setAttribute('aria-hidden','true');
 cursor.style.cssText='position:fixed;left:0;top:0;width:23px;height:27px;z-index:2147483646;pointer-events:none;filter:drop-shadow(0 1px 2px #041723a8);will-change:transform;transform-origin:2px 2px;display:none';
 cursor.innerHTML='<svg viewBox="0 0 23 27" width="23" height="27"><path d="M2 2 20 15 12 16 8 24Z" stroke="#112838" stroke-width="3.5" stroke-linejoin="round" fill="#89ffe2"/><path d="M2 2 20 15 12 16 8 24Z" stroke="#fffdfa" stroke-width="1.5" stroke-linejoin="round" fill="currentColor"/></svg>';
 ui.body.append(cursor);
 const bounds=()=>host.getBoundingClientRect();
 const canLock=()=>!disposed&&enabled()&&!blocked()&&!doc.hidden&&!ui.hidden&&canvas.isConnected&&host.isConnected;
 const reset=()=>{
  const was=active;active=armed=pending=closing=false;held.clear();buttons=0;
  cursor.style.display='none';
  if(was)release();
 };
 function unlock(){
  // Cancel casts and the whole chord synchronously. A keyup may arrive
  // before the asynchronous pointerlockchange notification.
  armed=false;
  if(active){active=false;held.clear();buttons=0;cursor.style.display='none';release()}
  closing=pending||doc.pointerLockElement===canvas;
  if(doc.pointerLockElement===canvas)doc.exitPointerLock();
  else if(!pending)reset();
 }
 const show=(dx=0,dy=0)=>{
  const r=bounds();
  if(!r.width||!r.height){unlock();return}
  x=Math.min(1-1/r.width,Math.max(0,x+dx/r.width));
  y=Math.min(1-1/r.height,Math.max(0,y+dy/r.height));
  const clientX=r.left+x*r.width,clientY=r.top+y*r.height;
  const hit=ui.elementFromPoint(clientX,clientY);
  const target=hit===host?canvas:hit?.closest('button,a,input,textarea,select,label,canvas,#stick,#chat')||canvas;
  // The tip stays on the input coordinate. Turn the tail inward at the
  // lower/right edges, with hysteresis to avoid flipping on every pixel.
  flipX=clientX>r.right-(flipX?32:21);
  flipY=clientY>r.bottom-(flipY?36:25);
  cursor.style.transform='translate3d('+Math.round(clientX-2)+'px,'+Math.round(clientY-2)+'px,0) scale('+(flipX?-1:1)+','+(flipY?-1:1)+')';
  cursor.style.color=target===canvas?'#78f5d6':'#ffcb65';
  position?.({x,y,width:r.width,height:r.height,buttons,target,overUI:target!==canvas});
  return {clientX,clientY,target};
 };
 function changed(){
  if(doc.pointerLockElement!==canvas){reset();return}
  pending=false;
  if(!canLock()||closing){unlock();return}
  active=true;failed=false;cursor.style.display='block';show();
 }
 function denied(){
  // Browsers may report one refusal through both the event and the promise.
  if(active||disposed||!pending)return;
  const hint=!failed&&!closing&&canLock();
  failed=true;pending=closing=armed=false;
  if(hint)onDenied?.();
 }
 // Waiting for the corresponding up lets the first press complete on its
 // original target. A drag from a menu or leaving the canvas never captures.
 listen(win,'pointerdown',e=>{
  if(!e.isTrusted||e.pointerType!=='mouse'||active)return;
  armed=e.target===canvas&&canLock();
 });
 listen(win,'pointerup',e=>{
  if(!e.isTrusted||e.pointerType!=='mouse'||active)return;
  const request=armed&&e.target===canvas;
  armed=false;
  if(!request||!canLock()||pending||doc.pointerLockElement)return;
  const r=canvas.getBoundingClientRect();
  if(!r.width||!r.height)return;
  x=(e.clientX-r.left)/r.width;y=(e.clientY-r.top)/r.height;
  id=e.pointerId;pending=true;closing=false;
  if(!canvas.requestPointerLock){denied();return}
  try{canvas.requestPointerLock()?.catch(denied)}catch{denied()}
 });
 listen(doc,'pointerlockchange',changed);
 listen(doc,'pointerlockerror',denied);
 listen(win,'keydown',e=>{
  if(e.key==='Escape'&&(active||pending)){
   e.stopImmediatePropagation();unlock();
  }
 });
 // Pointer Lock reports a frozen clientX/Y. Consume *one* stream of deltas,
 // even on browsers which emit both mousemove and pointermove.
 for(const type of ['pointermove','pointerdown','pointerup','pointercancel','click','auxclick','contextmenu']){
  listen(win,type,e=>{
   if(!e.isTrusted||e.pointerType&&e.pointerType!=='mouse')return;
   if(type==='pointercancel')armed=false;
   if(!active&&pending&&doc.pointerLockElement===canvas&&!closing)changed();
   if(!active)return;
   e.stopImmediatePropagation();
   if(type==='contextmenu')e.preventDefault();
  });
 }
 function forward(e,type,point,to){
  const Event=to.ownerDocument.defaultView.PointerEvent;
  to.dispatchEvent(new Event(type,{pointerId:id,pointerType:'mouse',isPrimary:true,
   clientX:point.clientX,clientY:point.clientY,button:e.button,buttons,shiftKey:e.shiftKey,altKey:e.altKey,
   ctrlKey:e.ctrlKey,metaKey:e.metaKey,bubbles:true,cancelable:true}));
 }
 function mouse(e){
  if(!e.isTrusted)return;
  if(!active&&pending&&doc.pointerLockElement===canvas&&!closing)changed();
  if(closing){e.stopImmediatePropagation();return}
  if(!active)return;
  if(!canLock()||closing){e.stopImmediatePropagation();if(!closing)unlock();return}
  buttons=e.buttons;
  const move=e.type==='mousemove',down=e.type==='mousedown';
  const p=show(move?e.movementX:0,move?e.movementY:0);
  if(!p)return;
  const from=held.get(e.button),target=move?(held.get(0)||p.target):down?p.target:from||p.target;
  if(down)held.set(e.button,target);
  else if(!move)held.delete(e.button);
  if(target===canvas&&nativeGame)return;
  e.stopImmediatePropagation();
  if(!move)e.preventDefault();
  if(target===canvas||target.id==='minimap'||target.id==='stick'||target.hasAttribute('data-slot')){
   forward(e,move?'pointermove':down?'pointerdown':'pointerup',p,target);
   return;
  }
  if(!move&&!down&&e.button===0&&target===p.target&&target===from&&target.isConnected){
   if(target.matches('input,textarea,select')){unlock();target.focus()}
   else if(target.matches('button,a,label'))target.click();
  }
 }
 for(const type of ['mousemove','mousedown','mouseup'])listen(win,type,mouse);
 listen(outer,'resize',()=>{if(active)show()});
 listen(outer,'blur',()=>queueMicrotask(()=>{if(!ui.hasFocus())unlock()}));
 listen(ui,'visibilitychange',()=>{if(ui.hidden)unlock()});
 listen(win,'pagehide',unlock);
 return {unlock,get locked(){return active},state:()=>({locked:active,pending,failed,x,y,buttons}),
  dispose(){
   disposed=true;unlock();
   for(const fn of bag)fn();
   reset();cursor.remove();
  }};
}
