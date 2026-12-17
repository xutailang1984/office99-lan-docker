// Shared by the 30 Hz practice, skirmish and network worlds. Distances are
// world units. Wind = first release, recover = time to rest pose after it.
// Lock only protects the first few frames of follow-through. Movement can
// cancel the rest of the animation without recalling a launched projectile.
export const KEYS=Object.freeze(['q','e','r']);
export const HZ=30;
export const ticks=seconds=>Math.ceil(seconds*HZ-1e-7);
const action=(name,hint,shape,range,width,cd,cost,wind,recover,lock,icon)=>({
 name,hint,summary:hint,shape,range,width,cd,cost,wind:wind/HZ,recovery:recover/HZ,lock:lock/HZ,icon,
 target:({friend:'ally',pick:'enemy',place:'point',pin:'point',screen:'point'})[shape]||'direction',
 radius:width/2,windup:wind/HZ,mana:cost,cooldown:cd
});
const basic=(gesture,wind,recovery,speed=0)=>({
 name:'普攻',gesture,wind:wind/HZ,windup:wind/HZ,recovery:recovery/HZ,lock:0,speed,cost:0
});
const kit=(stats,style,passiveName,passive,attack,q,e,r,combo,ally,counter)=>({
 stats,style,passiveName,passive,attack,skills:{q,e,r},tactics:[combo,ally,counter]
});
// Health, mana, speed, attack, range, period, armor, magic resist at level one.
export const KITS={
 stapler:kit([810,320,6.6,66,10,.85,17,25],'定点压制','进纸轮','命中叠三齿，每齿加速 7%。离台走远或停火 1.5 秒会掉齿。',
  basic('压柄送钉',6,13,34),
  action('铺开工位','展开六秒工位。站在台内普攻增伤，满齿时折页穿过前排。','place',3,5,8,36,8,17,2,'crossbow'),
  action('紧急撤台','收台释齿，沿退路加速，滑纸黏住追兵。齿数越多减速越强。','dir',4,2,12,38,4,15,1,'dash'),
  action('整版连印','站在工位内架弩 3.2 秒，自动贯穿正面一列。再按停印，撤台可脱离。','dir',12,3,45,85,13,27,3,'rapid'),
  '脚下铺台，叠三齿后对准兵线连印。','帮忙守住侧翼，让弩手站稳。','侧移出纸槽，逼他撤台。'),
 archer:kit([770,355,6.95,62,9,.96,15,25],'跑射分弹','拉满','连续三次普攻后分弹给附近两名敌人。夹子拉开四格可提前分弹。',
  basic('开弓撒放',9,15,29),
  action('燕尾夹','落夹弹伤并减速敌人。拉开四格后由夹子补射，留夹七秒。','pin',8,3.2,6,33,7,14,2,'bow'),
  action('侧跳','跳开 4.2 格，扫过夹子与身体之间的敌人，再次上弦。','dash',4.2,1.2,9,36,4,15,1,'dash'),
  action('一箭三响','射出远弹，首个命中的英雄短晕，再向近敌弹两次。孤立目标承受衰减追击。','dir',17,1.85,43,80,15,26,3,'pierce'),
  '放夹、走射、侧跳，留远弹追击。','帮游侠逼出敌方位移再开大。','向侧面走躲首发，分开站减少弹射。'),
 courier:kit([860,355,7.5,76,2.4,.88,20,26],'切入折返','专人专送','对落单英雄或野怪的首击加重，五秒一次。冲刺命中后的下一刀可拆包。',
  basic('交替切刃',5,13),
  action('当日往返','冲刺穿过敌人，留下三秒票根。再按返回原位。','dash',6.5,2,10,38,4,13,1,'dash'),
  action('请签收','近身两刺封包。对手主动走出 2.5 格或被加急命中会引爆并减速。','pick',3.4,1.6,6,32,5,17,2,'blades'),
  action('末班加急','跃向可见英雄，落地震起中心目标并拆包，残血承受更重一击。','pick',5,3.2,46,85,10,24,3,'execute'),
  '先留票根，签收后跃击，再按一技能离开。','压低后排血量，给影客留出口。','靠近队友，留定身拦他回程。'),
 mechanic:kit([985,345,7.12,70,2.7,.92,25,28],'贴身续战','蓄压罐','近战命中累积三格压力。每第三次打中同一野怪回血，满压排气可进入过载。',
  basic('反手落锤',10,16),
  action('拧紧','先横拧再回砸，第二击命中才回血。消耗一格压力延长第二击。','dir',3.8,2.8,5,28,7,21,3,'sweep'),
  action('借力转角','滑向墙角卸除减速，贴墙后再按可耗一格气压反弹。','dash',5,2,10,38,4,16,1,'dash'),
  action('强制排气','扇面排气推人。消耗两格撞墙可眩晕，命中进入四秒过载，普攻加速吸血。','dir',5.5,4,44,78,14,27,3,'wrench'),
  '打满三格，借墙、排气、反弹追击。','在墙边留人给斗士续战。','拉到开阔地，别背靠墙。'),
 printer:kit([750,470,6.2,39,8,1.1,14,28],'追印爆发','一式两份','留底记录一位英雄的位置。隔墙或离纸超过 6.5 格可撕掉副本。',
  basic('抬章拍印',10,18,25),
  action('留底','压下一张复写纸，对范围造成伤害，留下最近一位英雄的副本。','place',11,3.6,6,35,9,18,3,'stamp'),
  action('退件','推开前方敌人。命中副本原身时短暂定身，延长副本。','dir',4,3,11,45,6,16,2,'bind'),
  action('终审落印','落下巨章，压中副本会将三次追印传回原身。无副本则只伤及落点。','place',12,4.4,48,95,18,26,4,'burst'),
  '留底、退件、把大章盖在纸上。','先帮术师定住一个人。','贴墙拐弯扯断副本，避开纸面。'),
 lecturer:kit([785,490,6.1,38,8.3,1.12,16,29],'持续引导','连续曝光','短时间内两次曝光额外伤害并定身 0.7 秒，同一目标六秒内只定一次。',
  basic('收焦闪光',8,17,32),
  action('架幕','落下一面横幕，首次曝光并减速经过的敌人。','screen',10,8,7,38,10,19,3,'zone'),
  action('换片','围绕幕心旋转，扫过的扇面受伤。无幕时向前扇扫。','reel',4,8,9,42,7,17,2,'projector'),
  action('逐帧放映','沿幕布朝向连续放映五次，越过幕布向前推进。走动或受控会中断。','project',9.6,8,51,105,15,59,3,'projector'),
  '横幕封口，转向再站定放映。','守住讲师身边，别让他被打断。','绕到幕布后侧，打断引导。'),
 guardian:kit([1340,340,6.06,55,2.7,1.05,44,36],'正面开团','收件箱','受到英雄伤害会装满抽屉，最多三格。撞到敌人时回收抽屉治疗自己。',
  basic('柜角重拳',11,18),
  action('上门收件','向前顶进，撞到首位英雄停下并沉默。消耗抽屉回血。','dash',5.8,2.4,8,34,7,18,2,'dash'),
  action('封存正面','举柜两秒减免正面伤害，挡住时保护附近队友。再按提前收柜。','brace',3.6,6,12,40,4,14,1,'shield'),
  action('集中归档','张开柜门把正面敌人拢向中间，合柜时一起震晕。','dir',5,8,54,90,22,28,4,'burst'),
  '举柜蓄档，撞停施法，再合柜。','等柜门合拢再铺范围伤害。','绕到侧面，见柜门打开就散。'),
 custodian:kit([1250,370,6.35,54,2.9,1.08,39,39],'蓄势分流','小心地滑','沿干路行驶三格后蓄势。强化普攻能推离、回复并擦除自身减速。',
  basic('摆刷横扫',9,19),
  action('来回一拖','前推再回拉，打中两次会减速。留下四秒干路，队友沿路加速。','dir',6,3.6,6,33,7,26,3,'sweep'),
  action('暂停通行','竖板 1.6 秒，拦停首名突进的英雄并定身。步行和闪现可以通过。','block',1.5,5,12,42,5,16,2,'shield'),
  action('分流作业','前刷打开，两股浪头沿路推进，把人推向左右两侧并减速。','dir',8,7,52,90,13,32,4,'sweep'),
  '拖地蓄势，拦突进，用浪头分开追兵。','从浪头中间的干路撤退。','步行绕板，别从正面冲。'),
 barista:kit([875,485,6.8,36,7.7,1.12,21,32],'补给拆塔','趁热喝','喝茶后三秒内的下一次普攻可回血。浓缩普攻打塔会延后塔的下次出手，每塔六秒一次。',
  basic('扬杯泼洒',8,18,23),
  action('续杯','抛出一杯热茶，送到时回复生命。生命低于 35% 时有急救加成。','friend',10,2,6,42,5,15,2,'heal'),
  action('双份浓缩','强化队友两次普攻，加攻速。第一口热茶效果翻倍，可干扰防御塔。','friend',9,2,11,48,6,16,2,'rapid'),
  action('茶水接龙','每隔 0.48 秒传下一杯，依次治疗六格内最多三名不同伤员并激发热茶。','friend',10,2,49,95,11,32,3,'cup'),
  '把茶传给受伤队友，再给正在点塔的射手浓缩。','接到热茶后普攻，靠近下一位伤员。','切断传杯距离，先清兵。'),
 broadcaster:kit([830,475,7.08,37,8,1.07,18,30],'群体解控','同一频道','点名敌人后，向其靠近的队友加速。连接搭档后向他靠近也会加速。',
  basic('打拍送音',7,16,31),
  action('点名','一串音节穿过小兵，标记第一位英雄两秒。','dir',11,2.2,7,32,7,17,2,'speaker'),
  action('消除杂音','解除一位同事当前的减速、定身、眩晕和沉默，短时提速。','friend',10,2,14,50,3,14,1,'group'),
  action('全员请听','围绕搭档净化两次。第一拍保护身边队友免受控制，搭档下一次普攻追加扩音。','friend',11,8,46,85,8,34,3,'group'),
  '等控制落下再救人，把扩音留给准备开火的搭档。','听到第一拍后靠近搭档。','等保护结束，分两轮交控制。')
};
export const slotFor=key=>KEYS.indexOf(key)+1;
export function attackTiming(id,period){
 const a=KITS[id].attack;
 // Scaling the whole gesture with speed keeps release inside the next swing.
 const scale=Math.min(1,period/KITS[id].stats[5]);
 return {...a,cd:period,wind:Math.max(3,Math.round(a.wind*HZ*scale))/HZ,
  recovery:Math.max(6,Math.round(a.recovery*HZ*scale))/HZ};
}
