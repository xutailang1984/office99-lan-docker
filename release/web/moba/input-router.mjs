import {battlePointer} from "./battle-pointer.mjs";

// One physical input state across the DOM HUD and the embedded renderer.
// Commands still use native Godot events; this only reconciles held/released state.
export function guardRendererApi(api,current){
 const retiredControls=JSON.stringify({blocked:true,keys:[],pointer:{inside:false,overUI:false,buttons:0}});
 return Object.fromEntries(Object.entries(api).map(([key,fn])=>[key,(...args)=>current()?fn(...args):key==='poll'?'[]':key==='inputState'?retiredControls:key==='ready'?false:undefined]));
}

export function createInputRouter({frame,blocked,onRelease,onCanvasEnter,enabled,onDenied}) {
 const keys=new Set(),pointer={x:.5,y:.5,inside:false,overUI:false,buttons:0};
 const removers=[];let childRemove=()=>{},lock=null;
 const listen=(target,event,fn,bag=removers)=>{target.addEventListener(event,fn,true);bag.push(()=>target.removeEventListener(event,fn,true));};
 const release=()=>{keys.clear();pointer.buttons=0;pointer.inside=false;pointer.overUI=pointer.overMinimap=false;onRelease?.();};
 const clear=()=>{if(lock?.locked)lock.unlock();else release();};
 const move=(e,child=false)=>{
  const r=frame()?.getBoundingClientRect();if(!r?.width||!r.height)return;
  const x=e.clientX+(child?r.left:0),y=e.clientY+(child?r.top:0);
  pointer.x=(x-r.left)/r.width;pointer.y=(y-r.top)/r.height;pointer.width=r.width;pointer.height=r.height;
  pointer.inside=pointer.x>=0&&pointer.x<=1&&pointer.y>=0&&pointer.y<=1&&!document.hidden;
  pointer.overUI=!child&&!!e.target?.closest?.('button,input,select,textarea,dialog,canvas,#chat');
  pointer.overMinimap=!child&&e.target?.id==='minimap';
  pointer.buttons=e.buttons??0;
 };
 const bind=(doc,child,bag)=>{
  for(const event of ['pointermove','pointerdown','pointerup'])listen(doc,event,e=>{
   if(lock?.locked&&e.pointerType!=='touch')return;
   move(e,child);
   if(event==='pointerdown'&&!child&&pointer.overUI&&!pointer.overMinimap)clear();
  },bag);
  listen(doc,'keydown',e=>{if(!blocked()&&!e.isComposing)keys.add(e.code);},bag);
  listen(doc,'keyup',e=>keys.delete(e.code),bag);
  listen(doc,'pointercancel',clear,bag);
  listen(doc,'mouseout',e=>{if(!e.relatedTarget&&!lock?.locked)pointer.inside=false;},bag);
 };
 bind(document,false,removers);
 listen(window,'blur',()=>queueMicrotask(()=>{if(!document.hasFocus()){pointer.inside=false;clear();}}));
 listen(document,'visibilitychange',()=>{if(document.hidden){pointer.inside=false;clear();}});
 return {
  clear,unlock:()=>lock?.unlock(),
  attach(child){childRemove();const bag=[],canvas=child.document.querySelector('canvas');
   if(canvas)lock=battlePointer({canvas,host:frame(),enabled,blocked,release,onDenied,nativeGame:true,
    position:({target,...state})=>Object.assign(pointer,state,{inside:true,overMinimap:target?.id==='minimap'})});
   bind(child.document,true,bag);
   listen(child.document,'pointerover',e=>{if(e.target?.tagName==='CANVAS'&&!blocked())onCanvasEnter?.();},bag);
   listen(child,'blur',()=>{if(document.activeElement!==frame()&&!pointer.overMinimap)clear();},bag);
   const owned=lock;
   childRemove=()=>{owned?.dispose();if(lock===owned)lock=null;for(const fn of bag)fn();};return childRemove;
  },
  snapshot(){return{pointer:{...pointer,inside:pointer.inside&&!document.hidden,locked:!!lock?.locked,failed:!!lock?.state().failed},keys:[...keys]};},
  dispose(){childRemove();for(const fn of removers)fn();clear();}
 };
}
