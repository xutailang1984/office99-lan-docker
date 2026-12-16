// Pure lane rules shared by the browser practice build and authoritative matches.
// Randomize once per wave and slot. A replay never depends on frames or wall time.
export function formation(seed,wave,lane,side,slot){
 let h=Math.imul(seed+11,0x9e3779b1)^Math.imul(wave,0x85ebca6b)^Math.imul(lane+3,0xc2b2ae35)^Math.imul(side+1,0x27d4eb2f);
 function noise(){
  h=Math.imul(h^(h>>>16),0x7feb352d);
  h=Math.imul(h^(h>>>15),0x846ca68b);
  return ((h^(h>>>16))>>>0)/4294967296;
 }
 const flip=noise()<.5?1:-1;
 h^=Math.imul(slot+1,0x517cc1b7);
 const x=[0,-1.97,1.97,-1.7,1.7,0,0][slot];
 const behind=[0,1.13,1.54,4.13,4.45,6.04,8.52][slot];
 return {offset:flip*(x+(noise()-.5)*.74),delay:behind+(noise()-.5)*.62,phase:noise()*Math.PI*2};
}
export const drift=(phase,progress)=>.24*Math.sin(progress*.155+phase);
// A shield that absorbs the entire hit never calls for help. A tower holds the
// first assailant until target loss. The core may answer a different attacker.
export const defend=(kind,basic,holding)=>kind==='minion'?basic:kind==='core'||!holding;
export const towerScale=streak=>1+.18*Math.min(5,streak);
export const towerSlow=tier=>[.3,.6,.9][tier]??0;
export const helpSeconds=1.35;
export const priority=(kind,distance)=>distance+(kind==='minion'?-2.75:kind==='hero'?0:.9);
