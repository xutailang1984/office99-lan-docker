/* Deterministic design probes. Each isolates one player decision rather than simulating a match. */
(() => {
'use strict';
const H=O99_ROSTER.heroes;
function unit(id,v=4){
 const [health,mana,speed,attack,range,interval,armor,mr]=H[id].stats,delta=v-1;
 return {health:health+70*delta,mana:mana+22*delta,attack:attack+4*delta,range,speed,interval,armor:armor+2.4*delta,mr:mr+1.5*delta,power:4*delta};
}
const round=x=>Math.round(x),f=x=>(Math.round(x*100)/100).toString();
const target=unit('stapler'),P=unit('printer'),L=unit('lecturer'),S=unit('stapler'),A=unit('archer'),B=unit('barista'),T=unit('guardian'),C=unit('courier'),M=unit('mechanic');
const deal=(v,def)=>v*100/(100+def),magic=v=>deal(v,target.mr),physical=v=>deal(v,target.armor);
const slider=(label,min,max,step,value,unit)=>({label,min,max,step,value,unit});
const choice=(label,options,value=0)=>({label,options,value});
function shot(v,title,n,unit,note,fail=false,marks=[]){
 return {ok:v,title,n:f(n),unit,note,fail,marks};
}
const trials={
 printer:{
  title:'离纸多远，章才会落空？',
  given:'章压在纸中心。原身沿正前方直走，退件的距离豁免已过。按中心点判定。',
  inputs:[slider('人离副本',0,9,.1,4.7,'格'),choice('纸与原身之间',['无遮挡','隔墙 0.19 秒','隔墙 0.20 秒'])],
  solve(d,barrier){
   const copy=d<=6.5&&barrier!==2,area=d<=2.2;
   const amount=magic(copy?545+1.8*P.power:area?260+.9*P.power:0);
   return shot(copy,copy?'副本有效':area?'只中地面':'两处都空',round(amount),'法术伤害',
    copy?(area?'本人和副本重叠，只按副本的高值结算一次。':'人出了章面，仍由副本传伤。'):area?'纸已作废，人还在章面内，保留普通地面伤害。':'超过 6.5 格或连续隔墙满 0.20 秒就断。再离开章面即可躲掉。',!copy&&!area,[['纸有效',copy],['人在章内',area],['传伤一次',copy]]);
  }
 },
 lecturer:{
  title:'应该横走，还是顺着亮带走？',
  given:'刚被架幕打到。经过 0.50 秒，第一排在纵深 1 落下，目标仍在幕线深度 0 上。横移速度按弩手被减速 25% 后的 4.95 格每秒计算。',
  inputs:[slider('起步离中线',0,4,.05,.7,'格'),choice('动作',['沿短边跑','停住','开播前打断'])],
  solve(offset,move){
   const x=offset+(move===0?2.475:0),hit=x<=4&&move!==2;
   const base=110+21+.5*L.power;
   const raw=base+(hit?128+.45*L.power+48+.3*L.power:0);
   return shot(hit,hit?'第二次曝光，定身 0.7 秒':move===2?'后续被打断':'从短边离开',round(magic(raw)),'法术伤害',
     '第一排亮起时，离中线 '+f(x)+' 格。幕布半宽 4 格。'+(hit?'架幕已算第一次，再吃一排就会定住。':'这次只算架幕。'),!hit,[['架幕命中',true],['第一排命中',hit],['定身',hit]]);
  }
 },
 stapler:{
  title:'撤台早半秒，少打几张纸？',
  given:'在工位内满三齿开大，按 30 帧计算，第一发前摇 0.16 秒。前后各一名同属性英雄，命中后排只计算纸槽溅射。',
  inputs:[slider('连印维持',0,3.2,.1,3.2,'秒'),choice('后排位置',['同一槽内','已经横移'])],
  solve(seconds,outside){
   const frames=Math.ceil(30*S.interval/(1+.07*3+.3)),finish=Math.round(seconds*30);
   let n=0;for(let at=5;at<=finish;at+=frames)n++;
   const front=round(physical(n*(S.attack+12+3+.1*S.attack))),back=outside?0:round(physical(n*S.attack*.46));
   return shot(back>0,'纸槽溅射 '+back+' 点',n,'次普攻',
    '主目标共受 '+front+' 点物理伤害。每发间隔 '+f(frames/30)+' 秒，主动撤台立即停印。'+(outside?'另一人已离开纸槽，没有溅射。':'后排吃 46% 攻击，不再叠加满齿溅射。'),!back,[['至少一发',n>0],['有溅射',back>0],['维持到结束',seconds===3.2]]);
  }
 },
 archer:{
  title:'踩边和站在里面有什么区别？',
  given:'三角顶点为夹子 (0,0)、本人 (6,0)、脚印 (0,4)。目标从 (1.5,1.5) 直走到 (0,0)，在三次弹击期间停在选定位置。只看边宽。',
  inputs:[slider('走向夹角',0,100,1,80,'%'),choice('夹子',['还在','首弹前拆掉'])],
  solve(percent,removed){
   const x=1.5*(1-percent/100),z=x;
   const dist=(x1,z1,x2,z2)=>{
    const dx=x2-x1,dz=z2-z1;
    const t=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz)));
    return Math.hypot(x-(x1+t*dx),z-(z1+t*dz));
   };
   const edges=[[0,0,6,0],[6,0,0,4],[0,4,0,0]].map(p=>!removed&&dist(...p)<=.60000001);
   const n=Math.min(2,edges.filter(Boolean).length);
   return shot(n>0,removed?'拆夹中断':n?'命中 '+n+' 条边':'空心区域安全',round(physical((125+.7*A.attack)*[0,1,1.5][n])),'物理伤害',
    '目标坐标 ('+f(x)+', '+f(z)+')。中心离边不超过 0.6 格才命中，第二次半伤。'+(n===0?'站在里面不一定会被打到。':''),!n,edges.map((v,i)=>[['第一边','第二边','第三边'][i],v]));
  }
 },
 courier:{
  title:'多等一下签收，还能回来吗？',
  given:'目标最大生命 '+target.health+'，入场前剩 64%。一技能、普攻和二技能命中，包裹尚未拆且仍在 1.6 秒内。大招在最早的返程输入前打完。票根原路畅通。',
  inputs:[slider('去程后按返程',1.3,3.4,.05,2.55,'秒'),choice('附近保护',['孤身','4 格内有同伴','同伴在 2.5 秒定身'])],
  solve(t,guard){
   const iso=guard===0,cc=guard===2&&t>=2.5&&t<3.2,back=t<=3&&!cc;
   const raw=82+18+.42*C.attack+C.attack+(iso?44+20:0)+64+.36*C.attack+72+.38*C.attack;
   const lost=.36*target.health+physical(raw),fin=physical(154+.75*C.attack+Math.min(195,.18*lost));
   const remaining=Math.max(0,.64*target.health-physical(raw)-fin);
   return shot(back&&remaining<=0,back?'返程成功':cc?'被定身，按不出返程':'回执超时',round(remaining),'目标剩余生命',
    (iso?'孤立普攻生效。':'有队友保护，失去孤立加成。')+'包裹先结算，大招再计算已损生命。返程看按键时刻，路程另计 0.2 秒。',!back||remaining>0,[['孤立',iso],['击败',remaining<=0],['可返程',back]]);
  }
 },
 mechanic:{
  title:'留一格撤退，还是把气压打空？',
  given:'二段转角尚未过期，身位离接触点不足 3 格。敌方英雄身后 1.8 格有墙。排气自动消耗至多两格。',
  inputs:[slider('排气前气压',0,3,1,3,'格'),choice('自己的落点',['接触静态墙','停在开阔处','碰到临时挡板'])],
  solve(t,wall){
   const spent=Math.min(2,t),reserve=t-spent,returning=wall===0&&reserve>0;
   return shot(returning,returning?'能借墙退出':'没有二段撤退',round(physical(165+.68*M.attack+spent*58)),'物理伤害',
    '推力 '+f(.8+spent*.7)+' 格，剩余 '+reserve+' 格压力。'+(wall===2?'临时路牌不能借力。':wall===1?'气压再高，开阔地也不能二段。':'只有满三格排气后仍能折出。'),!returning,[['耗两格撞墙',spent===2],['接触静态墙',wall===0],['能退',returning]]);
  }
 },
 barista:{
  title:'隔多远还能把第三杯送到？',
  given:'首位在 0，末位在 10。中继、首位和末位都有足够多的缺血，且施法者本人满血。只算大招直接回复。',
  inputs:[slider('中继离首位',1,9,.1,5.4,'格'),choice('第二跳',['无遮挡','被墙隔断'])],
  solve(d,wall){
   const b=d<=6,c=b&&10-d<=6&&!wall,total=(145+.48*B.power)*(1+1.2*Number(b)+1.4*Number(c));
   return shot(c,c?'三人都接到':b?'只传两人':'只有首杯',round(total),'总回复',
   '两段相距 '+f(d)+' 和 '+f(10-d)+' 格。中继离首位 4 到 6 格且两段可见，第三杯才送得到。',!c,[['第一杯',true],['第二杯',b],['第三杯',c]]);
  }
 },
 broadcaster:{
  title:'早解半拍会发生什么？',
  given:'队友在第 1 秒被定身至第 2 秒。扩音给下一次直接法术命中，原始伤害为 500。二技能无预防期。',
  inputs:[slider('净化生效时刻',.4,2.5,.05,1.2,'秒'),choice('扩音触发',['首次直接命中','只有持续跳伤','距离超过 15'])],
  solve(t,type){
   const active=t>=1&&t<2,echo=type===0?Math.min(115+.25*unit('broadcaster').power,500*.28):0;
   return shot(active,active?'扣子打开':t<1?'过早，只加速':'定身已结束',active?+(2-t).toFixed(2):0,'秒控制被解除',
    (active?'这次成功净化。':'不播断扣高光。')+'扩音单独判定，此例额外造成 '+round(magic(echo))+' 点法伤，不能复制控制。',!active,[['加速',true],['断锁',active],['扩音',echo>0]]);
  }
 },
 guardian:{
  title:'从正面压上去，还是绕到背面？',
  given:'对面英雄一次打来 720 点原始物伤。正面装甲已展开，收件箱原本为空。顶中普通单位后假定自身有足够失血。',
  inputs:[slider('攻击偏离正前方',0,180,1,45,'°'),choice('回顶',['顶中','落空'])],
  solve(angle,miss){
   const front=angle<=60,after=deal(720,T.armor),stacks=Math.min(3,Math.floor(after/(.08*T.health)));
   const harm=after*(front?.68:1),heal=miss?0:.03*T.health*stacks;
   return shot(front&&!miss,front?'正面装甲生效':'从侧后绕过装甲',round(harm),'实际承伤',
    '本次存档 '+stacks+' 层。收件箱按格挡前、护甲后的伤害记一次。'+(miss?'回顶落空，存档保留。':'回顶消耗存档，恢复 '+round(heal)+' 点。'),!front||!!miss,[['正面格挡',front],['有存档',stacks>0],['消耗回血',!!heal]]);
  }
 },
 custodian:{
  title:'路牌究竟能拦下谁？',
  given:'有两人先后穿过板宽中部。第二人第 1.2 秒冲刺，挡板第 1.6 秒到期。两人相互独立。',
  inputs:[slider('首人越线时刻',.1,1.8,.05,.55,'秒'),choice('首人怎么过线',['主动突进','走过去','闪现','被强推'])],
  solve(t,type){
   const first=type===0&&t<=1.2;
   return shot(first,first?'首人被截，路牌折断':'路牌留给了第二人',.65,'秒定身',
    (first?'第一个突进消耗了拦截。':type===0?'第二人先到，抢先消耗拦截。':'这个动作可以穿过路牌，拦截仍然保留。')+'同帧按较小的实体编号先结算，此例首人编号较小。',!first,[['截第一人',first],['截第二人',!first],['两人都拦',false]]);
  }
 }
};
globalThis.O99_TRIALS={trials,unit};
})();
