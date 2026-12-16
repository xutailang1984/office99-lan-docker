/* Shared numeric examples. Pure formulas with no effects on the playable server. */
(() => {
'use strict';
const {unit}=O99_TRIALS,{heroes}=O99_ROSTER;
const {ranks}=O99_PACE;
// These are the unupgraded items from the Office99 catalog. verify.mjs compares every item.
const items={
 '轻便鞋':{speed:1},'强力钉':{attack:22},'备用电':{power:45,mana:100},'计时器':{haste:.15,mana:100},
 '连发器':{attack:12,attackSpeed:.2},'防护衣':{armor:22,hp:100},'保温杯':{magicResist:22,hp:100},'协作章':{power:25,hp:120,healing:.15}
};
function build(id,v,withItems){
 const x={attackSpeed:0,healing:0,haste:0,...unit(id,v)};
 if(withItems)for(const name of heroes[id].build){
   for(const [field,value] of Object.entries(items[name]))x[({magicResist:'mr',hp:'health'})[field]||field]+=value;
 }
 return x;
}
const round=x=>Math.round(x),percent=(x,y)=>+(100*x/y).toFixed(1);
function compare(v=4,equipped=false){
 const u=id=>build(id,v,equipped);
 const target=u('stapler'),tank=u('guardian'),m=u('printer'),l=u('lecturer'),r=u('archer'),knife=u('courier'),w=u('mechanic'),b=u('barista'),sound=u('broadcaster'),c=u('custodian');
 const rank=[1,2,3].map(k=>ranks.slice(0,v).filter(j=>j===k).length);
 const [q,e,a]=rank.map(n=>n-1);
 const phys=(x,t=target)=>x*100/(100+t.armor),magic=(x,t=target)=>x*100/(100+t.mr);
 // The lecturer's first two strips overlap at depth 1.4..2.6. Requires a moving target or turning.
 const copyBase=105+22*q+.55*m.power+62+14*e+.25*m.power;
 const screen=110+21*q+.5*l.power+86+19*e+.4*l.power;
 const focus=48+.3*l.power,strip=128+32*a+.45*l.power;
 const amounts=[copyBase+545+143*a+1.8*m.power,copyBase+260+64*a+.9*m.power,copyBase,screen+2*strip+focus,screen+strip+focus];
 const burst=amounts.map(raw=>({raw:+raw.toFixed(2),hp:round(magic(raw)),pct:percent(magic(raw),target.health),tankPct:percent(magic(raw,tank),tank.health)}));
 const shots=(hero,extra,seconds)=>1+Math.floor((Math.round(30*seconds)-5)/Math.ceil(30*hero.interval/(1+hero.attackSpeed+extra)));
 const n=shots(target,.21+.3+.08*a,3.2),main=phys(n*(target.attack+12+3*q+.1*target.attack)),back=phys(n*target.attack*.46);
 const rn=shots(r,0,3.2);
 // Equal uninterrupted attack time, stationary or repositioned. Show the sweep as a separate conditional. Clip and ultimate damage are excluded.
 const plain=shots(target,0,3.2),archer=phys(rn*r.attack),bonus=phys(.55*r.attack);
 const farm={n,main:round(main),back:round(back),nAway:plain,away:round(phys(plain*target.attack)),rn,still:round(archer+bonus),mobile:round(archer+2*bonus),sweep:round(archer+2*bonus+phys(65+15*e+.4*r.attack)),edge:round(phys((125+35*a+.7*r.attack)*1.5))};
 const loss=.36*target.health;
 function engage(isolated){
  const before=phys(82+18*q+.42*knife.attack+knife.attack+(isolated?44+5*v:0)+64+16*e+.36*knife.attack+72+.38*knife.attack);
  const hit=phys(154+46*a+.75*knife.attack+Math.min(195,(loss+before)*.18));
  let low=0,high=1;
  for(let i=0;i<30;i++){
   const f=(low+high)/2;
   const damage=before+phys(154+46*a+.75*knife.attack+Math.min(195,((1-f)*target.health+before)*.18));
   if(damage>=f*target.health)low=f;else high=f;
  }
  return {left:round(Math.max(0,target.health-loss-before-hit)),total:round(before+hit),threshold:Math.floor(low*1000)/10};
 }
 const jungle={solo:engage(true),guarded:engage(false),wall:round(phys(165+42*a+.68*w.attack+116)),open:round(phys(165+42*a+.68*w.attack))};
 const cup=145+36*a+.48*b.power;
 const roam={one:round(cup*(1+b.healing)),three:round(cup*3.6*(1+b.healing)),echo:round(magic(Math.min(115+35*a+.25*sound.power,500*(.28+.04*a))))};
 const shield=phys(720,tank);
 const clash={front:round(shield*(1-.32-.03*e)),behind:round(shield),repair:round(.09*tank.health),guardHP:tank.health,cleanHP:c.health};
 return {v,equipped,rank,target,burst,farm,jungle,roam,clash};
}
globalThis.O99_BALANCE={items,build,compare};
})();
