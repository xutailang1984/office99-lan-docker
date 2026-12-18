// Shared by the 30 Hz practice, skirmish and network worlds. Distances are
// world units. Wind = first release, recover = time to rest pose after it.
// Lock only protects the first few frames of follow-through. Movement can
// cancel the rest of the animation without recalling a launched projectile.
import {natural,parameters,DISTANCE} from './progression.mjs';
export const KEYS=Object.freeze(['q','e','r']);
export const HZ=30;
// Offsets from release. A skill's repeated motion, effects and simulation
// share this clock. Measured from contact for a targeted flight.
export const VOLLEYS=Object.freeze({
 thrust:Object.freeze([0,6,12,18,24]),
 seal:Object.freeze([0,5,10,15,20]),
 nock:Object.freeze([0,2,4])
});
export const ticks=seconds=>Math.ceil(seconds*HZ-1e-7);
const action=(name,hint,shape,range,width,wind,recover,lock,icon)=>({
 name,hint,summary:hint,shape,range,width,wind:wind/HZ,recovery:recover/HZ,lock:lock/HZ,icon,
 target:({self:'self',pick:'enemy',place:'point',leap:'point'})[shape]||'direction',
 radius:width/2,windup:wind/HZ
});
const basic=(gesture,wind,recovery,speed=0)=>({
 name:'普攻',gesture,wind:wind/HZ,windup:wind/HZ,recovery:recovery/HZ,lock:0,speed,cost:0
});
const kit=(style,passiveName,passive,attack,q,e,r,combo,ally,counter)=>({
 style,passiveName,passive,attack,skills:{q,e,r},tactics:[combo,ally,counter]
});
// Timings in ticks are independent of strength and rank.
export const KITS={
 stapler:kit('架台重炮','棘轮增压','普攻叠加攻击和暴击，五层封顶，停火 1.5 秒清空。架台时效果翻倍。',
  basic('压柄送钉',6,16,32),
  action('快拆扳手','常驻增加攻击，启动时翻倍并获得衰减加速。架台时立刻收台。','self',0,2,3,17,1,'dash'),
  action('弹簧夹雷','飞行撞人会击退。空投后展开侦察夹，保留 45 秒，最多两枚。触发后减速、削甲并给自己护盾。','place',9,4.4,7,19,2,'crossbow'),
  action('重型装订台','滑步架台，增加双防与射程，刷新快拆。换目标普攻炸开一片，六至八发或十五秒收台，可再按撤台。','dash',2.3,2.6,8,27,3,'rapid'),
  '脚下埋夹，架台后点选目标，普攻开炮。','护住侧翼，让弩手换靶压阵。','等重炮落地再靠近，别挤在一起。'),
 archer:kit('分弦连射','三股绞弦','普攻命中叠攻速，三层后每次连射三枚。停火三秒松弦。',
  basic('开弓撒放',8,18,30),
  action('三叉弹弓','四秒内强化普攻，并向正面另两名敌人分射。满弦时每路都连射三枚。','self',0,2,4,16,1,'rapid'),
  action('天窗落雨','点亮指定区域，稍后落下一阵胶粒，中心伤害和减速更强。','place',12,6.4,7,22,2,'zone'),
  action('信天梭','加速并射出远程飞梭，越过地形和兵线。命中首位敌方英雄，按飞行距离眩晕 1 至 3 秒，周围减速。','global',18,1.9,16,29,3,'pierce'),
  '先铺落雨，叠满弦再分射。飞梭能从远处开团。','看到飞梭命中再进场。','左右走位，绕开直飞的信梭。'),
 courier:kit('换档突刺','应急电池','血量降到七成、四成时换档增强减伤。换档暂存一次冲刺，越档治疗先充盾。',
  basic('交替切刃',5,15),
  action('闪送','沿途穿刺，强化下一刀并减速。升级延长突进，换档后四秒内能额外冲一次。','dash',350/DISTANCE,2,4,16,1,'dash'),
  action('五联签收','朝前连续戳出五次，每次命中回血，后段伤害和回复递减。','dir',4.6,2.5,5,33,2,'blades'),
  action('空投加急','跃向落点，中心震飞，范围带电五秒。技能追击带电目标追加伤害，没打到英雄返还一半冷却。','leap',8,6.6,8,28,3,'execute'),
  '先跳中心，五刺回血，再冲刺接减速普攻。','把对手留在影客正面。','走出落点中心，绕到连刺侧后。'),
 mechanic:kit('解控狂攻','逆压阀','每次施放技能都解控。解硬控叠两层、软控一层，增加攻击和触及距离，最多六层。',
  basic('反手落锤',10,19),
  action('扳手超频','急速追击三秒，下一次普攻伸长扳手。目标偏远时突进，落锤波及四周。','self',0,2,4,17,1,'wrench'),
  action('踏板到底','跺地减速，三秒内大幅提升攻速、吸血并命中回血，踩空时增益减半。','self',0,7.4,8,24,2,'sweep'),
  action('液压破拆','锁定跃砸，真实伤害并减速。每砸中一名英雄加一层逆压，五秒内攻击和技能追加生命比例真伤。','pick',6,5,10,29,3,'execute'),
  '留一招解控，跃砸后跺地，贴身连续普攻。','替斗士截住远程敌人。','等超频用完再控，绕开踏板。'),
 printer:kit('锁敌连印','渗透印油','技能命中削减魔防，三秒内最多三层。先盖小章，再压重印。',
  basic('抬章拍印',9,19,24),
  action('整页推印','宽幅滚印向前推过整列，沿路每个敌人都受伤。','dir',11.5,3.6,11,21,2,'stamp'),
  action('挂号急件','锁定一人抛出追踪封签，送达后眩晕 1.5 秒。','pick',9,1.8,6,18,2,'bind'),
  action('五枚终审','五枚飞章分别追击身边的敌人。附近只有一个人时全中同一目标，重复伤害减半。','self',0,17,8,33,3,'burst'),
  '先挂号控人，在兵线外放五章，最后推印。','把敌人从小兵旁边逼出来。','借兵线分摊飞章，留解控应付挂号。'),
 lecturer:kit('转向引导','灯芯升温','每次技能命中叠加热量，追打同一人伤害递增，自己移速提升。三秒内最多十层。',
  basic('收焦闪光',7,18,30),
  action('五色聚焦','五枚镜片从不同位置飞向同一落点，穿过小兵，撞到英雄碎开。重复命中会衰减。','place',11,2.4,9,22,2,'projector'),
  action('失控片盘','甩出片盘，撞上首名敌人将其眩晕。命中或飞到终点时展开缓慢前移的涡流，持续减速 3 秒。','dir',10,2,7,20,2,'zone'),
  action('高亮放映','站定放映三秒，拖动转向，每秒四次伤害。投影盾存在时免控，半秒后可再按停机。','beam',13,2.65,13,26,3,'projector'),
  '先片盘定住，聚焦叠热，转动光束追人。','守住投影机侧面。','走到镜头侧边，破盾后再打断。'),
 guardian:kit('沉默追击','定期维护','每两秒自修复一次。移速受损时每 2.5 秒额外回复一次。',
  basic('柜角重拳',11,20),
  action('上门催办','加速，强化下一次普攻，跳砸沉默并标记五秒。追打追加生命比例伤害，标记附近队友加速。','self',0,2,4,16,1,'dash'),
  action('流转柜门','三扇柜门绕身旋转五秒，每秒扫击一次，走动时仍能追打。','self',0,7.6,6,19,2,'shield'),
  action('档案裁决','锁定英雄跃击，按其生命上限造成伤害，震飞周围敌人并留下五秒持续伤害区。','pick',6.4,6.2,12,30,3,'burst'),
  '先开柜门，加速跳砸封口，再裁决。','贴近标记目标一起追击。','看见柜门展开先后退，离开落印区。'),
 custodian:kit('蓄势冲阵','飞轮蓄势','持续跑动加速，跑满后普攻击退，三个技能都变招。受控或低速时逐步掉势，草边休息可回能修复。',
  basic('摆刷横扫',9,20),
  action('滚刷开道','站定时旋扫一圈。冲锋时先推开前方敌人，再向前拍下重刷。','sweep',6.4,3.6,7,24,2,'sweep'),
  action('越障起跳','解控并加速。冲锋时额外跃向落点，震退四周敌人。','leap',5.7,6.6,4,23,1,'dash'),
  action('清场车队','十秒内蓄势距离缩短四分之三。冲锋时额外带领整排扫地机向前击退。','rush',8.5,8.6,11,31,3,'sweep'),
  '边跑边蓄，冲锋开车队，再绕回用滚刷推人。','等队长把人推过来再接招。','看准冲锋朝向横移，减速打断蓄势。'),
 barista:kit('强攻拆塔','拆件维修','技能可打防御塔，命中回收零件自修复。击飞和夹击能让塔停火 1.2 秒。',
  basic('瓷臂重拳',9,18),
  action('压力壶冲锋','开盾加速三秒，下一次普攻跃砸，震飞周围敌人并干扰防御塔。','self',0,2,4,19,1,'shield'),
  action('双钳合杯','双臂向正前方夹紧，造成生命比例伤害并眩晕，夹住防御塔使其停火。','dir',4,4.1,8,22,2,'cup'),
  action('旋转茶盘','张开双臂边走边转三秒，半秒撞击一次，每秒减速。旋转中仍可普攻和放技能。','self',0,8,8,23,2,'rapid'),
  '跟兵进塔，开盾跳砸，错开夹击接旋转。','抓住停火间隙拆塔。','清掉兵线，避开钳口和旋转半径。'),
 broadcaster:kit('群体解控','静音时段','每六秒自净并回复，获得两秒免控、减伤和移速。静音结束自动触发已学的合拍。',
  basic('摆臂敲麦',7,17),
  action('降噪飞片','立刻进入静音。三片声瓣扇形飞出，穿过沿途敌人并减速。','fan',10,2,6,19,2,'speaker'),
  action('同频合拍','震击周围敌人并为身边队友加速，连续命中叠加伤害和加速，最多五层。','self',0,8.4,5,19,2,'group'),
  action('全台静默','以自己为中心，解除范围内所有队友的控制，获得护盾并免控 1.5 秒。','self',0,12,4,28,1,'group'),
  '贴近队友解控，主动降噪后接合拍，再等自动一拍。','控制到来前靠近广播搭子。','逼出静默，护盾消失后再控。')
};
for(const [id,entry] of Object.entries(KITS)){
 const s=natural(id);
 entry.stats=[s.hp,s.mana,s.speed,s.attack,s.range,s.interval,s.armor,s.magicResist];
 for(const key of KEYS){
  const {cd,cost}=parameters(id,key);
  Object.assign(entry.skills[key],{cd,cost,cooldown:cd,mana:cost});
 }
}
export function rankedCast(id,key,rank){
 const def=KITS[id].skills[key];
 if(!(rank>1))return def;
 const {cd,dash}=parameters(id,key,rank);
 return {...def,cd,cooldown:cd,...(dash?{range:dash/DISTANCE}:{})};
}
export const slotFor=key=>KEYS.indexOf(key)+1;
export function attackTiming(id,period){
 const a=KITS[id].attack;
 // Scaling the whole gesture with speed keeps release inside the next swing.
 const scale=Math.min(1,period/KITS[id].stats[5]);
 return {...a,cd:period,wind:Math.max(3,Math.round(a.wind*HZ*scale))/HZ,
  recovery:Math.max(6,Math.round(a.recovery*HZ*scale))/HZ};
}
