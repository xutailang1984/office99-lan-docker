import {dist,HZ} from '../lineup/practice.js';
import {jumps} from './plan.js';
import {chart,countdown,knownCamp} from './cartography.js';
export const layers={ports:'地点',roads:'通路',jungle:'打野',cover:'视野',tower:'防御'};
const layerColors={
 ports:[['蓝方','#5cd5ff'],['红方','#ff7363'],['道具','#ffdb8b'],['墙体','#0c2739'],['草丛','#96c954']],
 roads:[['三路','#dcdebe'],['可涉水','#329db8'],['可藏身','#96c954'],['墙脚','#0c2739'],['捷径','#75ffc0']],
 jungle:[['冷萃','#5cd5ff'],['烘焙','#ff825a'],['普通','#ffd071'],['待刷新','#3c5869'],['河口','#ffe998']],
 cover:[['可藏身','#caf957'],['阻隔','#0c2739'],['河道','#329db8'],['蓝方','#5cd5ff'],['红方','#ff7363']],
 tower:[['我方','#5cd5ff'],['对面','#ff7363'],['已拆除','#405d65'],['高地','#4d88aa'],['兵线','#dcdebe']]
};
const tab=(prop,k,title,current)=>`<button data-${prop}="${k}" class="${prop==='layer'?'action tab ':''}${k===current?'on':''}" aria-pressed="${k===current}">${title}</button>`;
const note=txt=>`<p class="tip">${txt}</p>`;
export function page(s){
 const layer=s.mapLayer||'ports',side=s.track||'blue',aim=s.match?'步行':'抵达';
 const groups=chart(s);
 const pick=(v,n='')=>{
  const time=countdown(s,v);
  const title=v.title+(v.pack?.length===2?' 组':'');
  const label=knownCamp(s,v);
  const riding=s.shuttle?.end>s.t&&v===s.bell,member=v.pack?.find(u=>u!==v);
  const count=member&&(!s.match||s.known(v)&&s.known(member))?[v,member].filter(q=>q.hp).length:null;
  const sub=riding?(s.shuttle.side==='ally'?'我方可换乘':'敌方可换乘'):time?time+' 秒':
   label==='unknown'?'未侦察':label==='live'?count?count+' 只在场':'在场':'已清理';
  const desc=(v.pack?.length===2?'组 · ':'')+sub;
  return `<div class="stop">${n?'<i>'+n+'</i>':''}<button class="action tool" data-camp="${v.id}" title="${aim}至${title}" aria-label="${n?n+'，':''}${aim}至${title}，${sub}">${v.title}</button><small>${desc}</small></div>`;
 };
 let copy='';
 if(layer==='ports')copy=`<div class="ports">${jumps.map(([n,p,desc],j)=>`<div class="stop"><i>${String(j+1).padStart(2,'0')}</i><button class="action tool ${dist(p,s.p)<5?'on':''}" data-jump="${j}" title="${desc}" aria-label="${j+1}，${aim}至${n}">${n}</button></div>`).join('')}</div>`+
    note('按编号点击地点。'+(s.match?'打开全图时对局暂停，选定后自动绕墙前往。':'练习时可以直接抵达，金色小方块是可试招的道具。'))+
    '<p>想看哪里能走，切到「通路」。想练首轮清野，切到「打野」。薄荷色外圈标出你所在的地点。</p>';
 if(layer==='roads')copy=`<h2>从三扇门出发</h2>
  <div class="ports">${[['对抗路',4],['发育路',5],['中路桥',1],['高地',6]].map(([n,j])=>`<button class="action tool" data-jump="${j}">${n}</button>`).join('')}</div>
  ${note('浅色大道、两种野区铺地、绿地、浅水和草丛都能走。深色墙脚挡路，窄口看浅绿石板。塔基可穿过。')}
  <p>盾牌通往对抗路，菱形通往中路，包裹通往发育路。河道沿左上至右下贯通，两侧凹进去的是首领池。</p>
  <h2>员工通道</h2><p>${s.match&&s.t>=240*HZ?'本局已关闭。':'沿薄荷色踏板向右穿过我方树篱。反向和对手都不能通过。'+(s.match?'4 分钟时关闭。':'练习时持续开放。')}</p>
  <div class="menu"><b>前往</b><button data-goto="passage">通道入口</button><button data-goto="pass">窄道</button></div>`;
 if(layer==='jungle')copy=`<div class="circuit segments">${tab('path','blue','蓝开',side)}${tab('path','red','红开',side)}</div>
  ${note('蓝开去发育路，红开去对抗路。')}
  <div class="ports camps">${groups.map((v,i)=>pick(v,i+1)).join('')}</div>
  ${note((s.match?'选营地自动走到附近。30 秒开野，按编号清两片野区，升四级后看边路。空心点是未侦察的营地。':'点击营地到旁边试招。选择外勤影客或检修斗士可用惩戒。')+' 冷萃回蓝并加快技能，烘焙让普攻附加伤害和减速。')}
  <div class="ports camps">${s.wild.filter(v=>v.site.owner==='ally'&&['vault','parcel'].includes(v.site.code)||!v.site.owner).map(v=>pick(v)).join('')}</div>
  <p>${s.match?'小野整组清空后 70 秒刷新，红蓝营地 90 秒。零钞鸥全队分钱，击破换乘钟可跨河支援一次。4 分钟双首领，10 分钟强化，20 分钟单首领。':'野怪 10 秒复原，首领 16 秒。正式刷新和资源争夺请进 5 对 5。'}</p>`;
 if(layer==='cover')copy=`<h2>在草里避开视线</h2>
  <p>亮绿草丛可以走进。靠得太近、进了同一丛草或主动出手，都会暴露。草外不能隔墙直接瞄准。</p>
  ${note(s.match?'浅蓝是友方视野的最大范围示意，实战还要扣除遮挡和草丛。小地图只画可见敌人。两侧二塔失守后，巡园鸥绕对应野区飞行，能探草，普攻三下可以击落。':'花园保留全图观察。5 对 5 会共享队伍视野，在没看见营地时隐藏实时状态。')}
  <p>对抗路拐角的草带更深，发育路河口的草更短。河道草用于观察出入口，池外草能等对方进场。</p>
  <div class="menu"><button data-goto="reeds">中路草</button><button data-goto="flank">边路草</button><button data-jump="2">首领池</button></div>`;
 if(layer==='tower')copy=`<h2>每路三塔，守住三门</h2>
  <p>沿各路从外塔、二塔到高地塔。带兵进塔再推进。菱形是高地塔和核心，圆形底色是攻击距离。</p>
  ${note(s.match?'前 4 分钟防御塔分阶段起盾。10 分钟前越塔越多人，伤害削减越高。塔倒会减速附近的进攻兵，高地失守后该路会出现重装运输兵。':'花园建筑可反复试招，24 秒后复原。5 对 5 必须逐塔进攻，推通一路才能拆核心。')}
  <p>审计巨蟹强化推进，咖啡锅炉增强战斗和回复。</p>
  <div class="menu"><button data-goto="wall">中路高地</button><button data-goto="tower">中路外塔</button><button data-jump="6">蓝方核心</button></div>`;
 return `<div class="layers">${Object.entries(layers).map(([k,n])=>tab('layer',k,n,layer)).join('')}</div>
 <div class="two"><div><canvas class="city" id="atlas" width="952" height="952" aria-label="点地图任意位置前往"></canvas><div class="legend">${layerColors[layer].map(([t,c])=>`<span><i style="--c:${c}"></i>${t}</span>`).join('')}</div></div><div class="maptext">${copy}</div></div>`;
}
