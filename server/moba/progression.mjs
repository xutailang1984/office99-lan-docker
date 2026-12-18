// Shared rules for the garden, both match simulators and the studio.
// Values and provenance, including discrepancies, are in MOBA-NUMBERS.md.
// Health, mana and damage use the public point scale, including in snapshots.
// Geometry, movement and the base swing clock are Office99 calibration.
export const LEVEL_CAP=15;
export const STUDY=[1,2,1,3,1,2,1,3,1,2,1,3,2,2,2];
export const DISTANCE=82.5;
export const WALK=55;
export const CHARGE_DISTANCE=2000/DISTANCE;
export const RAMP_RATE=.15;
export const DEFENSE=602;
// Convert legacy scenery, summons and minion point values once at creation.
export const WORLD_POINTS=3;
export const smiteDamage=level=>WORLD_POINTS*(600+level*30);
const tidy=n=>Math.round(n*1e6)/1e6;
export const growth=(level,a,b)=>tidy(a+(b-a)*(Math.min(LEVEL_CAP,Math.max(1,level))-1)/(LEVEL_CAP-1));
export const plan=level=>{
 const ranks={q:0,e:0,r:0};
 for(let i=0;i<level&&i<LEVEL_CAP;i++)ranks['qer'[STUDY[i]-1]]++;
 return ranks;
};
const body=(hp,hpStep,mp,ad,adStep,armorStep,mrStep,move,as,asStep,hp5,reach,measured=false)=>({
 hp,hpStep,mp,ad,adStep,armorStep,mrStep,move,as,asStep,hp5,reach,measured
});
// 'measured' distinguishes published ranges from local melee footprints.
export const BODIES={
 stapler:body(3318,203.3,600,175,16.1,12.8,8,365,12,2,39,825,true),
 archer:body(3362,226.7,600,166,13.7,13.3,8,370,10,2,41,825,true),
 courier:body(3468,263,580,175,14.6,17.5,6.5,385,5,1.5,50,200),
 mechanic:body(3475,289,580,171,12.8,18.5,7.5,385,5,2,52,225),
 printer:body(3295,200.8,640,172,9.4,15,11,360,5,1.5,46,650,true),
 lecturer:body(3328,195.9,640,172,9.4,15,11,360,5,1.5,47,650,true),
 guardian:body(3628,316.9,0,175,13.2,19.5,8,385,0,1,55,225),
 custodian:body(3547,279.9,0,176,12.6,18.7,8,380,0,1,53,240),
 broadcaster:body(3504,322.1,600,174,9.8,20,8.6,380,0,1.5,78,250),
 barista:body(3539,362.7,600,180,9.2,20,7.4,375,0,1.5,84,225)
};
export const period=bonus=>1/(1+Math.min(2,bonus));
export function natural(id,level=1){
 const b=BODIES[id],n=level-1;
 const hp=Math.round(b.hp+b.hpStep*n),attack=Math.round(b.ad+b.adStep*n);
 const mana=growth(level,b.mp,b.mp*2),attackSpeed=tidy((b.as+b.asStep*n)/100);
 return {hp,baseHp:hp,mana:Math.round(mana),baseAttack:attack,attack,power:0,
  armor:Math.round(150+b.armorStep*n),magicResist:Math.round(75+b.mrStep*n),
  speed:b.move/WALK,range:b.reach/DISTANCE,interval:period(attackSpeed),attackSpeed,
  haste:0,regen:growth(level,b.hp5,b.hp5*2)/5,manaRegen:mana/200,
  healing:0,crit:0,critScale:1.85};
}
// A pair stores the first value and the per-rank increment. All other
// values are constant across ranks. No implicit rank multiplier is added.
const row=(cd,step,cost,params)=>({cd:[cd,step],cost,...params});
export const SKILL_VALUES={
 stapler:{
  q:row(7.5,-.3,40,{attack:[20,4],speed:[.3,.06]}),
  e:row(8,-.3,45,{hit:[360,72],bonus:.8,slow:[.25,.05],shred:[.10,.02],shield:[360,72],health:.055}),
  r:row(15,-1.5,80,{armor:[200,100],ammo:[6,1],hit:[300,150],edge:.6,tower:.5})
 },
 archer:{
  q:row(10,-.4,50,{hit:[110,22],total:.75,side:.5}),
  e:row(7,-.3,40,{hit:[480,96],total:1.1,slow:[.25,.01],edge:.5}),
  r:row(45,-5,130,{hit:[800,400],bonus:1.5,speed:[.1,.05],slow:[.3,.15]})
 },
 courier:{
  q:row(7.5,-.3,30,{dash:[350,20],hit:[350,70],bonus:1.2,extra:[120,24],follow:.4,slow:[.25,.05]}),
  e:row(6,-.2,40,{hit:[210,42],bonus:.65,heal:[70,14],health:.01,decay:.08}),
  r:row(20,-2,65,{hit:[450,225],bonus:1.35,volt:[30,15],shock:.10})
 },
 mechanic:{
  q:row(8,-.3,50,{hit:[200,40],bonus:.5,speed:.60}),
  e:row(6,-.2,40,{hit:[320,64],bonus:1,slow:[.25,.05],rate:2,drain:[.2,.04],heal:[30,6]}),
  r:row(25,-2.5,90,{hit:[320,160],bonus:.9,slow:[.3,.15],maxHealth:.025})
 },
 printer:{
  q:row(5,-.2,30,{hit:[570,65],power:1.2}),
  e:row(10,-.4,70,{hit:[285,35],power:.66}),
  r:row(15,-1.5,100,{hit:[325,80],power:.75,repeat:.5})
 },
 lecturer:{
  q:row(5,-.2,40,{hit:[270,40],power:.30,repeat:.3}),
  e:row(10,-.4,60,{hit:[125,25],power:.2,slow:[.30,.06]}),
  r:row(20,0,90,{hit:[150,40],power:.21,shield:[850,450],barrier:.88})
 },
 guardian:{
  q:row(8,-.6,0,{hit:[325,65],bonus:1,speed:.30,maxHealth:.01}),
  e:row(12,-.6,0,{hit:[145,18],total:.8}),
  r:row(42,-7,0,{maxHealth:[.16,.04],field:[85,20]})
 },
 custodian:{
  q:row(6.5,-.3,0,{hit:[440,242],bonus:1.6,push:[350,200],ram:1.3,slam:[500,270],drop:1.8}),
  e:row(15,-.6,0,{hit:[600,120],bonus:1.9,speed:[.30,.04]}),
  r:row(52,-5,0,{hit:[620,310],bonus:2})
 },
 broadcaster:{
  q:row(8,0,55,{hit:[400,80],power:.72,slow:[.3,.06]}),
  e:row(4.5,-.18,30,{hit:[250,50],power:.4,repeat:.5}),
  r:row(60,-5,150,{shield:[500,250],health:.12})
 },
 barista:{
  q:row(9,-.4,50,{shield:[650,130],health:.14,speed:[.5,.10],total:1,maxHealth:.10}),
  e:row(7.5,-.3,40,{hit:[125,25],bonus:.35,maxHealth:.10}),
  r:row(40,-5,100,{hit:[380,190],bonus:1.1,slow:[.15,.075]})
 }
};
const table={};
for(const [id,slots] of Object.entries(SKILL_VALUES)){
 const byKey=table[id]={};
 for(const [key,values] of Object.entries(slots)){
  byKey[key]=Array.from({length:key==='r'?3:6},(_,i)=>{
   const row={rank:i+1};
   for(const [k,v] of Object.entries(values))row[k]=Array.isArray(v)?tidy(v[0]+v[1]*i):v;
   return Object.freeze(row);
  });
 }
}
export function parameters(id,key,rank=1){
 const rows=table[id][key];
 return rows[Math.max(1,Math.min(rank,rows.length))-1];
}
export function baseHit(row,stats){
 return (row.hit||0)+(row.bonus||0)*Math.max(0,stats.attack-stats.baseAttack)
  +(row.total||0)*stats.attack+(row.power||0)*stats.power;
}
export const mitigation=defense=>DEFENSE/(DEFENSE+Math.max(0,defense));


// Compact formula lines for the live tooltip, practice book and guide.
// They describe a single pre-mitigation hit unless explicitly multiplied.
const pct=n=>tidy(100*n)+'%';
export function skillLine(id,slot,rank,level=1){
 const grow=(a,b)=>+growth(level,a,b).toFixed(2);
 if(!slot)return ({
  stapler:'每层攻击 +'+grow(6,12)+'、暴击率 +'+pct(+growth(level,.0075,.015).toFixed(5))+'，架台翻倍',
  archer:'每层攻速 +'+pct(+growth(level,.02,.04).toFixed(5))+'，满弦 3 × 40% 攻击',
  courier:'七成、四成生命为界，减伤 5% / 10% / 20%',
  mechanic:'每层攻击 +'+(level+14)+'、射程 +'+(35/DISTANCE).toFixed(2)+' 格，持续 6 秒',
  printer:'每层法防 −'+grow(36,72)+'，最多 3 层',
  lecturer:'每层追加 '+grow(10,20)+' + 2% 法强，移速 +2%',
  guardian:'每 2 秒回复 '+grow(100,200)+' + 2.5% 额外生命，减速时每 2.5 秒加一次',
  custodian:'每 2.42 格蓄势 10%，冲锋普攻追加 '+grow(400,800)+' + 125% 额外攻击',
  broadcaster:'静音时减伤、移速各 15%，自动触发回复 '+grow(40,80)+' + 0.6% 额外生命',
  barista:'击塔回复 '+grow(225,450)+' + 4.5% 额外生命，干扰 1.2 秒'
 })[id];
 const v=parameters(id,'qer'[slot-1],rank||1);
 const hit=v.hit+(v.power?' + '+pct(v.power)+' 法强':v.bonus?' + '+pct(v.bonus)+' 额外攻击':v.total?' + '+pct(v.total)+' 攻击':'');
 const shield=()=>v.shield+' + '+pct(v.health)+' 额外生命';
 switch(id+slot){
  case 'stapler1':return '攻击 +'+v.attack+'，开启翻倍，移速 +'+pct(v.speed)+' 后衰减';
  case 'stapler2':return '物伤 '+hit+'，破甲 '+pct(v.shred)+'，护盾 '+shield();
  case 'stapler3':return v.ammo+' 发，双防 +'+v.armor+'，普攻中心 +'+v.hit+'，边缘 60%，对塔 50%';
  case 'archer1':return '主弹 '+hit+'，副弹各 50%';
  case 'archer2':return '法伤 '+hit+'，减速 '+pct(v.slow)+'，边缘减半';
  case 'archer3':return '物伤 '+hit+'，移速 +'+pct(v.speed)+'，群体减速 '+pct(v.slow);
  case 'courier1':return '突进 '+(v.dash/DISTANCE).toFixed(2)+' 格 · 物伤 '+hit+'，强化普攻追加 '+v.extra+' + 40% 额外攻击';
  case 'courier2':return '首刺 '+hit+'，回复 '+v.heal+' + 1% 额外生命，每刺递减 8%';
  case 'courier3':return '物伤 '+hit+'，感电追加 '+v.volt+' + 10% 额外攻击的法伤';
  case 'mechanic1':return '物伤 '+hit+'，加速 60%，强化挥击 +2.55 格';
  case 'mechanic2':return '物伤 '+hit+'，命中攻速 +200%，吸血 '+pct(v.drain)+'，额外回复 '+v.heal;
  case 'mechanic3':return '真伤 '+hit+'，追击再附 2.5% 目标生命上限';
  case 'printer1':case 'printer2':case 'broadcaster1':return '法伤 '+hit+(v.slow?'，减速 '+pct(v.slow):'');
  case 'printer3':return '每枚 '+hit+'，同一目标后续每枚 50%';
  case 'lecturer1':return '每片 '+hit+'，同一目标后续每片 30%';
  case 'lecturer2':return '每 0.5 秒 '+hit+'，减速 '+pct(v.slow);
  case 'lecturer3':return '每 0.25 秒 '+hit+'，护盾 '+v.shield+' + '+pct(v.barrier)+' 法强';
  case 'guardian1':return '跳砸 '+hit+'，标记后追加 1% 目标生命上限';
  case 'guardian2':return '每秒 '+hit+'，共 5 次';
  case 'guardian3':return '法伤为目标生命上限的 '+pct(v.maxHealth)+'，留印每秒 '+v.field;
  case 'custodian1':return '旋扫 '+hit+'，冲锋推击 '+v.push+' + 130% 额外攻击，重拍 '+v.slam+' + 180% 额外攻击';
  case 'custodian2':return '移速 +'+pct(v.speed)+'，冲锋落地 '+hit;
  case 'custodian3':return '蓄势缩至 6.06 格，冲锋车队 '+hit;
  case 'broadcaster2':return '法伤 '+hit+'，每层多半拍伤害和 3% 移速';
  case 'broadcaster3':return '每人护盾 '+shield();
  case 'barista1':return '护盾 '+shield()+'，跃砸为 100% 攻击并追加撞击';
  case 'barista2':return '物伤 '+hit+'，追加目标生命上限的 10%，非英雄按自身计算';
  case 'barista3':return '每 0.5 秒 '+hit+'，每秒减速 '+pct(v.slow);
  default:throw Error('Unknown skill '+id+' '+slot);
 }
}
