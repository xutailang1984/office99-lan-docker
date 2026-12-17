/* Shared numeric examples. Pure formulas with no effects on the playable server. */
(() => {
'use strict';
const {unit}=O99_TRIALS,{heroes}=O99_ROSTER;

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
 // Keep skill ranks fixed to isolate stats and gear across levels.
 const rank=[1,1,1];
 const phys=(x,t=target)=>x*100/(100+t.armor),magic=(x,t=target)=>x*100/(100+t.mr);
 // Two adjacent exposures with one passive, excluding the final frame.
 const copyBase=127+.55*m.power+62+.25*m.power;
 const screen=131+.5*l.power+86+.4*l.power;
 const focus=48+.3*l.power,strip=91+.34*l.power;
 const amounts=[copyBase+545+1.8*m.power,copyBase+260+.9*m.power,copyBase,screen+2*strip+focus,screen+strip+focus];
 const burst=amounts.map(raw=>({raw:+raw.toFixed(2),hp:round(magic(raw)),pct:percent(magic(raw),target.health),tankPct:percent(magic(raw,tank),tank.health)}));
 const shots=(hero,extra,wind)=>{
  const factor=(1+hero.attackSpeed)*(1+extra),first=Math.max(3,Math.round(wind/factor));
  return 1+Math.floor((96-first)/Math.ceil(30*hero.interval/factor));
 };
 const n=shots(target,.21+.3,6),main=phys(n*(target.attack+15+.1*target.attack)),back=phys(n*target.attack*.46);
 const rn=shots(r,0,9);
 // Equal uninterrupted attack time. Initial clip damage and the long shot are separate.
 const plain=shots(target,0,6),archer=phys(rn*r.attack),bonus=phys(.45*r.attack);
 const farm={n,main:round(main),back:round(back),nAway:plain,away:round(phys(plain*target.attack)),rn,still:round(archer+bonus),mobile:round(archer+2*bonus),sweep:round(archer+2*bonus+phys(65+.4*r.attack)),edge:round(phys(145+.76*r.attack+1.5*(125+.7*r.attack)))};
 const loss=.36*target.health;
 function engage(isolated){
  const before=phys(100+.42*knife.attack+knife.attack+(isolated?44+5*v:0)+64+.36*knife.attack+72+.38*knife.attack);
  const hit=phys(154+.75*knife.attack+Math.min(195,(loss+before)*.18));
  let low=0,high=1;
  for(let i=0;i<30;i++){
   const f=(low+high)/2;
   const damage=before+phys(154+.75*knife.attack+Math.min(195,((1-f)*target.health+before)*.18));
   if(damage>=f*target.health)low=f;else high=f;
  }
  return {left:round(Math.max(0,target.health-loss-before-hit)),total:round(before+hit),threshold:Math.floor(low*1000)/10};
 }
 const jungle={solo:engage(true),guarded:engage(false),wall:round(phys(165+.68*w.attack+116)),open:round(phys(165+.68*w.attack))};
 const cup=145+.48*b.power;
 const roam={one:round(cup*(1+b.healing)),three:round(cup*3.6*(1+b.healing)),echo:round(magic(Math.min(115+.25*sound.power,500*.28)))};
 const shield=phys(720,tank);
 const clash={front:round(shield*(1-.32)),behind:round(shield),repair:round(.09*tank.health),guardHP:tank.health,cleanHP:c.health};
 return {v,equipped,rank,target,burst,farm,jungle,roam,clash};
}
globalThis.O99_BALANCE={items,build,compare};
})();
