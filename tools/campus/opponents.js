import {Combat,HZ,ticks} from '../../server/moba/combat.mjs';
import {plan,skillLine} from '../../server/moba/progression.mjs';
import {RECOMMENDED,ITEMS} from '../../server/moba/catalog.mjs';
import {levels,loadout,comparison} from './duels.js';

const fmt=v=>Number(v.toFixed(2));
const name=id=>O99_ROSTER.heroes[id].name;
const picture=id=>`<img src="${O99_FACES[id]}" alt="">`;
const button=(key,value,label,on,title='')=>`<button data-compare="${key}" data-value="${value}" aria-pressed="${on}" class="${on?'on':''}" ${title?'aria-label="'+title+'"':''}>${label}</button>`;
const options=(key,text,choices,active,unit='')=>`<div class="test-options" role="group" aria-label="${text}"><span>${text}</span><div class="segments">${choices.map((item,i)=>button(key,unit?item:i,item+unit,(unit?item:i)===active)).join('')}</div></div>`;
function profile(id,level,gear){
 const base=loadout(id,level,gear);
 const f=Object.assign(new Combat(),{id,p:{level,hp:base.hp,max:base.hp,stats:base,skillRanks:plan(level)}});
 const s=f.self,basic=f.getCast(0);
 const lines=[0,1,2,3].map(slot=>{
  const rank=slot?f.learned(slot):0,cast=slot?f.getCast(slot):null;
  const cooling=cast?fmt(ticks(cast.cd*(1-s.haste))/HZ)+' 秒':null;
  return `<div><b>${O99_ROSTER.heroes[id].skills[slot].name}</b>
  ${cast?`<small>${rank} 级 · 冷却 ${cooling} · ${cast.cost?cast.cost+' 法力':'无消耗'}<br>前摇 ${fmt(cast.wind)} 秒 · 收势 ${fmt(cast.recovery)} 秒</small>`:'<small>被动</small>'}
  <span>${skillLine(id,slot,rank,level)}</span></div>`;
 }).join('');
 return {id,main:[s.hp,s.mana||'—',Math.round(s.attack),s.power,s.armor,s.magicResist,fmt(s.speed)+' 格/秒',fmt(f.attackRange())+' 格',fmt(ticks(basic.cd)/HZ)+' 秒',fmt(basic.wind)+' 秒',fmt(basic.recovery)+' 秒'],
  more:`<section><b>${name(id)}</b><small>${gear?RECOMMENDED[id].map(k=>ITEMS[k].name).join(' · '):'裸装'}</small>${lines}</section>`};
}
const pairLine=(label,a,b,cls='')=>`<div class="versus-row ${cls}"><span>${a}</span><small>${label}</small><span>${b}</span></div>`;
const meas=(a,b)=>['生命','法力','物攻','法强','物防','法防','移速','普攻距离','普攻间隔','普攻前摇','普攻收势'].map((label,i)=>pairLine(label,a.main[i],b.main[i])).join('');
const portrait=id=>`<b>${picture(id)}${name(id)}</b>`;
const back=`<button data-practice="back">返回练习</button>`;
const actions=`<button data-practice="still">静止试招</button><button data-practice="fight" class="on">对手还击</button>`;
export function comparePanel(app){
 const s=app.s,{ids,record,openings,runIn}=O99_RIVALS;
 const last=app.comparison;
 const cfg=app.comparison=comparison(s.id,s.p.level,last?.id===s.id?last:s.duel||{});
 const {id,foe,level,gear,gap}=cfg,stats=record[level+'-'+gear];
 const base=stats[id+'/'+foe],side=Number(!base),other=1-side;
 const v=(base||stats[foe+'/'+id])[openings.indexOf(gap)];
 const [wins,n]=O99_TEAM.duel[id][foe];
 const a=profile(id,level,gear),b=profile(foe,level,gear);
 const stationary=foe==='printer'?'对位时留解控防挂号，团战时借兵线分摊飞章。':O99_ROSTER.heroes[foe].counter,passive=O99_ROSTER.heroes[id].answer;
 const q=id==='custodian'?foe:foe==='custodian'?id:null;
 const extra=q?`<p>队长对${name(q)}另测。8 级裸装，7 格先手，站定起跑前三秒打出 ${runIn[q][0][0]} 点，跑满后进场打出 ${runIn[q][1][0]} 点。</p>`:'';
 const arrange=`<div class="test-picks" role="group" aria-label="选择对手">
 ${ids.filter(k=>k!==id).map(k=>button('foe',k,picture(k)+O99_ROSTER.heroes[k].short,k===foe,name(k))).join('')}</div>
 <div class="test-filters">${options('level','等级',levels,level,' 级')+options('gap','间距',openings,gap,' 格')+options('gear','出装',['裸装','推荐三件'],gear)}</div>`;
 const roles=pairLine('同场对照',portrait(id),portrait(foe),'paired');
 return ['对位练习 · '+name(id),`<div class="comparisons">
  ${arrange}
  <div class="headlines" aria-live="polite">${roles}
  ${pairLine('前三秒平均伤害',v[2+side],v[2+other],'burst')}
  ${pairLine('击倒对手',v[side]+' / 4',v[other]+' / 4')}
  ${pairLine('先手时胜出',v[side+4]+' / 2',v[other+4]+' / 2')}
  ${pairLine('后手时胜出',(v[side]-v[side+4])+' / 2',(v[other]-v[other+4])+' / 2')}
  ${pairLine('5V5 异队获胜',wins+' / '+n,(n-wins)+' / '+n)}
  </div>
  <div class="menu test-actions">${s.match?'':actions}${s.duel?back:'<button data-open="book">查看技能</button>'}</div>
  <div class="timing">${s.match?'本局已暂停。对位设置只影响这里的对照，回到花园可亲手试招。':'按所选条件在河心试招，移动或出手开始计时。正常冷却，最多 18 秒。原练习暂停保留。'}</div>
  <div class="versus-advice"><p><b>我方连招</b>${passive}</p><p><b>应对对手</b>${stationary}</p></div>
  <h2>双方开场属性</h2>
  <div class="headlines">${roles+meas(a,b)}</div>
  <div class="skill-details"><b id="skill-details-label">技能数值与出手时长</b>
  <details><summary class="action tool" aria-describedby="skill-details-label"><span>展开详情</span><span>收起详情</span></summary><div class="both-skills">${a.more+b.more}</div>
  <p>列出开场状态。伤害为减免前的数值，收势可被走位或后续动作衔接。时间按 30 次每秒的战斗时钟显示。</p></details></div>
  ${extra}
  <p>单挑取同条件的四次模拟。双方互换阵营和先手，后手晚 0.3 秒，${4-v[0]-v[1]} 次在 18 秒内未分胜负。电脑主动接近，未专门躲招。5V5 另取 ${O99_TEAM.n} 场完整人机对局中这两人分属敌我的场次，只随对手切换。两组样本均不代表玩家胜率。</p>
 </div>`];
}
export function resultPanel(s){
 const {id,foe,gap,level,gear}=s.duel;
 const metric=(label,data,format=Math.round,cls='')=>pairLine(label,format(data[0]),format(data[1]),cls);
 const time=fmt(s.t/HZ);
 return [s.outcome||'当前练习',`<div class="comparisons">
 <p class="kicker">${level} 级 · ${gear?'推荐三件':'裸装'} · 起手 ${gap} 格 · ${s.returnFire?'对手还击':'静止试招'} · ${time} 秒</p>
 <div class="headlines">
 ${pairLine('本轮实测',portrait(id),portrait(foe),'paired')}
 ${metric('剩余生命',s.everyone.map(u=>u.hp),Math.ceil)}
 ${metric('造成伤害',s.damage,Math.round,'burst')}
 ${metric('前三秒伤害',s.burst)}
 ${metric('有效命中',s.hitsLanded)}
 ${metric('限制行动',s.locks,v=>fmt(v/HZ)+' 秒')}
 </div>
 <div class="menu test-actions"><button data-practice="again" class="on">再练一轮</button>
 <button data-practice="switch">交换英雄</button><button data-open="duel">调整条件</button>
 <button data-open="log">出手记录</button>${back}</div>
 <p>按实际扣血累计，不计打在护盾上的部分。眩晕、推移、沉默和定身的重叠时间只算一次。${s.returnFire?'对手在起步后 0.3 秒开始行动。':'对手保留被动和自然回复。'}</p></div>`];
}
