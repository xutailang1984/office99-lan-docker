import {KITS,KEYS} from './kits.mjs';
import {natural,LEVEL_CAP,period} from './progression.mjs';
export {KEYS};
export const VERSION='moba-0.10.0';
export const RULES=Object.freeze({players:10,teamSize:5,hz:30,snapshotHz:20,waveSeconds:33,firstWave:10,waveMeet:30,jungleStart:30,objectiveStart:240,ultimateEvery:4,exitUntil:26,exitBoost:1.6,maxUnits:180,maxLevel:LEVEL_CAP,vision:24,brushVision:3,startingGold:500,passiveGold:2.5,checkpointSeconds:2,itemSlots:6,recallSeconds:8});
export const HEROES={
 stapler:{name:'速印弩手',role:'射手',roleId:'marksman',lane:2,icon:'crossbow',color:'#ffac39',weapon:'crossbow'},
 courier:{name:'外勤影客',role:'打野',roleId:'jungle',lane:-1,icon:'blades',color:'#1ccbb4',weapon:'knife'},
 printer:{name:'印章术师',role:'法师',roleId:'mage',lane:1,icon:'stamp',color:'#fa526f',weapon:'stamp'},
 guardian:{name:'档案铁卫',role:'坦克',roleId:'tank',lane:0,icon:'shield',color:'#548afa',weapon:'fists'},
 barista:{name:'茶水搭子',role:'辅助',roleId:'support',lane:2,icon:'cup',color:'#f58188',weapon:'cup'},
 archer:{name:'橡皮筋游侠',role:'射手',roleId:'marksman',lane:2,icon:'bow',color:'#77ca45',weapon:'bow'},
 mechanic:{name:'检修斗士',role:'打野',roleId:'jungle',lane:-1,icon:'wrench',color:'#ff8048',weapon:'wrench'},
 lecturer:{name:'投影讲师',role:'法师',roleId:'mage',lane:1,icon:'projector',color:'#9174fb',weapon:'light'},
 custodian:{name:'保洁队长',role:'坦克',roleId:'tank',lane:0,icon:'mop',color:'#18b7bb',weapon:'mop'},
 broadcaster:{name:'广播搭子',role:'辅助',roleId:'support',lane:2,icon:'speaker',color:'#cb7bf3',weapon:'sound'}
};
for(const [id,hero] of Object.entries(HEROES)){
 const {stats:[hp,mana,speed,attack,range,interval,armor,magicResist],style,passive,passiveName,attack:basic,skills,tactics}=KITS[id];
 Object.assign(hero,{hp,mana,speed,attack,range,interval,armor,magicResist,style,passive,passiveName,basic,weakness:tactics[2]});
 const damageType=['printer','lecturer','broadcaster'].includes(id)?'magic':'physical';
 hero.skills=Object.fromEntries(KEYS.map(k=>[k,{...skills[k],damageType:id==='mechanic'&&k==='r'?'true':id==='guardian'&&k==='r'||id==='archer'&&k==='e'?'magic':damageType}]));
}
export const damageTypeFor=(heroId,kind='attack')=>kind==='smite'?'true':kind==='attack'||kind==='tower'?'physical':HEROES[heroId]?.skills[kind]?.damageType??(['printer','lecturer','broadcaster'].includes(heroId)?'magic':'physical');
export const MINION_REWARDS=Object.freeze({melee:{gold:21,xp:60},ranged:{gold:14,xp:30},siege:{gold:60,xp:90},super:{gold:60,xp:90}});
export const SUPPORT_INCOME=Object.freeze({capacity:30,perMinute:120,lastHit:8,combat:10,combatCooldown:8,radius:16});
export const HERO_IDS=Object.keys(HEROES);
// One decision a new player can use in lane, with allies, or against this hero.
export const TACTICS=Object.fromEntries(HERO_IDS.map(id=>[id,KITS[id].tactics]));
export const ROLE_IDS=['marksman','jungle','mage','tank','support'];
export const ROLE_HEROES=Object.fromEntries(ROLE_IDS.map(role=>[role,HERO_IDS.filter(id=>HEROES[id].roleId===role)]));
export const defaultTeam=team=>ROLE_IDS.map(role=>ROLE_HEROES[role][team%2]);
export const ITEMS={
 boots:{name:'轻便鞋',icon:'boot',price:450,speed:1,branch:'utility',hint:'走位、追击和支援更快。'},
 stapler:{name:'强力钉',icon:'bolt',price:600,attack:66,branch:'output',hint:'强化普攻与物理技能。'},
 battery:{name:'备用电',icon:'battery',price:650,power:135,mana:100,branch:'output',hint:'强化法术与治疗。'},
 vest:{name:'防护衣',icon:'shield',price:650,armor:132,hp:300,branch:'survival',hint:'抵挡普攻与物理技能。'},
 flask:{name:'保温杯',icon:'cup',price:650,magicResist:132,hp:300,branch:'survival',hint:'抵挡法师与辅助的技能伤害。'},
 timer:{name:'计时器',icon:'clock',price:700,haste:.15,mana:100,branch:'utility',hint:'更频繁地使用技能。'},
 belt:{name:'连发器',icon:'crosshair',price:750,attack:36,attackSpeed:.2,branch:'output',hint:'持续普攻更快。'},
 badge:{name:'协作章',icon:'heart',price:650,power:75,hp:360,healing:.15,branch:'utility',hint:'提高治疗，保护队友。'}
};
export const RECOMMENDED={stapler:['boots','stapler','belt'],courier:['boots','stapler','vest'],printer:['battery','boots','timer'],guardian:['vest','boots','flask'],barista:['boots','vest','timer']};
export const LANES={stapler:'下路 · 持续输出',courier:'野区 · 游走支援',printer:'中路 · 清线控场',guardian:'上路 · 扛伤开团',barista:'下路 · 保护队友'};
Object.assign(RECOMMENDED,{archer:['boots','stapler','timer'],mechanic:['boots','stapler','flask'],lecturer:['battery','boots','timer'],custodian:['vest','boots','flask'],broadcaster:['badge','boots','timer']});
for(const id of HERO_IDS)LANES[id]=({marksman:'下路',jungle:'野区',mage:'中路',tank:'上路',support:'游走'})[HEROES[id].roleId]+' · '+HEROES[id].style;
// The first three slots are the named build. Additional protection
// follows recent incoming damage. Fill remaining slots without duplicates.
export function equipmentOrder(id,magic=false){
 const role=HEROES[id].roleId,defense=magic?'flask':'vest';
 const output=role==='mage'?['battery','timer','badge']:role==='support'?['badge','timer',id==='barista'?'stapler':'battery']:['stapler','belt'];
 return [...new Set([...RECOMMENDED[id],defense,...output,'boots',magic?'vest':'flask','timer','badge','battery'])];
}
export const upgradePrice=id=>Math.ceil(ITEMS[id].price*1.5);
export const skillRank=(hero,key)=>hero.skillRanks?.[key]??0;
export const skillPoints=hero=>Math.max(0,hero.level-Object.values(hero.skillRanks??{}).reduce((a,b)=>a+b,0));
// UI, upgrades and restored matches must agree on the same rank cap.
export const rankLimit=(level,key)=>key==='r'?Math.min(3,Math.floor(level/RULES.ultimateEvery)):Math.min(6,Math.ceil(level/2));
export const canLearn=(hero,key)=>KEYS.includes(key)&&skillPoints(hero)>0&&skillRank(hero,key)<rankLimit(hero.level,key);
// Match the garden's early experience curve through level 15.
export const xpForNext=level=>level<4?level*135:445+35*(level-4);
export function stats(hero){
 const out=natural(hero.heroId,hero.level);
 const hasMana=out.mana>0;
 for(const id of hero.items??[])for(const [key,value]of Object.entries(ITEMS[id]??{}))if(key in out&&typeof value==='number')out[key]+=value*(hero.itemRanks?.[id]===1?1.5:1);
 if(!hasMana)out.mana=0;
 out.interval=period(out.attackSpeed);out.haste=Math.min(.35,out.haste);return out;
}
