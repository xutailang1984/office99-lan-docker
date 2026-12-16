// These helpers run inside the test page in an isolated browser context.
// Reuse the real input handlers, fixed-step loop, WebGL renderer and HUD.
// Never use this synthetic clock to measure device throughput.
export function useClock(){
 const o=window.office99,s=o.sim,v=o.view;
 o.freeze();
 const raf=window.requestAnimationFrame.bind(window);
 let now=performance.now(),loop,next;
 performance.now=()=>now;
 window.requestAnimationFrame=fn=>{
  if(!loop||fn===loop){loop=next=fn;return 9981}
  return raf(fn);
 };
 function draw(ms){
  const run=next;next=null;now+=ms;
  if(!run)throw Error('Missing game frame callback');
  run(now);
  if(o.app.errors.length)throw Error(o.app.errors.join(' / '));
 }
 function key(code,on){
  document.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,key:code.slice(3).toLowerCase(),bubbles:true,cancelable:true}));
 }
 function at(zone){
  s.jump(zone,false);o.step(0);
 }
 function pose(){
  const a=v.model.root.position,q=v.point(a);
  return {t:s.t,x:s.p.x,z:s.p.z,drawX:a.x,drawZ:a.z,screenX:q.x,screenY:q.y,
   yaw:v.model.angle,scene:v.point({x:0,z:0}).x,shown:v.frame?.time??s.t};
 }
 if(s.t<30)o.step(30-s.t);
 o.resume();
 window.lab={s,v,key,at,pose,draw};
 return s.t;
}
