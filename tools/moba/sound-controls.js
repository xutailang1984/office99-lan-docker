(() => {
 'use strict';
 const player=O99_AUDIO.player(),last=new Map();
 let active=false;
 function clear(){
  last.clear();player.clear();
 }
 function enable(next){
  active=next;
  if(!active||document.hidden)clear();
  if(active&&!document.hidden){
   player.enable(true);
   player.run(true);
  }else player.enable(false);
 }
 function play(name,level,pitch,pan,owner){
  if(!active||document.hidden||!Object.hasOwn(O99_SOUND.index,name)||!(level>0))return false;
  const tag=String(owner)+'/'+name,now=performance.now();
  if(now-(last.get(tag)??-Infinity)<63)return true;
  if(last.size>=128)last.delete(last.keys().next().value);
  last.set(tag,now);
  player.play(name,Math.min(1,level),Math.min(1.55,Math.max(.68,pitch||1)),pan||0);
  return true;
 }
 window.addEventListener('pagehide',clear);
 document.addEventListener('visibilitychange',()=>enable(active));
 window.officeFoley={enable,play,reset(){clear();if(active)player.run(true)},inspect:player.inspect};
})();
