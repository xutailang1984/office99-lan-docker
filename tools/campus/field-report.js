'use strict';
const by=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)];
const {current,past,inventory,screens,games,presence}=dataset;
const viewMode=!!past;
const physical='#133444',amber='#ffcc63',mint='#72ffd6',blue='#6cd4ff',red='#ff8a69',violet='#dcc5ff',lime='#ceff66',cream='#fff7c6';
const near=(q,a)=>Math.hypot(q.x-a.x,q.z-a.z),inside=(q,a,k=0)=>Math.abs(q.x-a.x)<=a.w/2+k&&Math.abs(q.z-a.z)<=a.h/2+k;
const reduce=(items,mode='sample')=>items.filter(q=>mode==='lane'?q.lane:q.skirmish&&Math.abs(q.skirmish[1]+q.skirmish[2])>65).length;
const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+'∶'+String(Math.floor(t%60)).padStart(2,'0');
const pages=[
 ['总览','gate','蓝方中路高地', [['3 路','每路三座塔'],['2 岸','各有独立首领池']], [['中路',cream],['对抗路',blue],['发育路',amber],['入口',mint]],
 '先认三扇门，再认河流','蓝方从左下出发。<strong>盾牌</strong>往左上接对抗路，<strong>菱形</strong>走斜桥去中路，<strong>包裹</strong>沿下方去发育路。两侧高地有不同底色，墙脚围出三个入口。',
 '从蓝方基地出发，沿浅色砖路走。左右两片野区由冷绿和暖黄铺地引路，低草可以穿过。',['高地起步','hero=guardian&zone=6'],['在全图选点','hero=mechanic&layer=ports']],
 ['通路','door','红区员工通道，薄荷踏板朝向出口',[[current.walls.length+' 段','固定墙体'],[current.shortcuts.length+' 处','可走窄口']], [['实墙',physical],['贴墙余量','#476176'],['窄口',mint],['封闭缝',red]],
 '点一下，先试这一步能不能走','黑色为实墙，灰蓝是角色中心不能进入的贴边范围。薄荷色窄口能走，珊瑚色窄缝不能走。<strong>角色中心沿两轴各留 0.56 格</strong>，技能位移另按技能规则。',
 '红区有一条单向通道。站上薄荷踏板向右走，可穿过这段树篱。人机只许己方英雄使用，4 分钟关闭。普通窄口全程双向。',['去试通道','hero=mechanic&shot=passage'],['去走窄口','hero=courier&shot=pass']],
 ['河道','ford','河心浅滩与岸边草丛', [['0 / 961','新河道中线受阻点'],['33 条','平行路线全程可走']], [['浅水',blue],['首领池',amber],['中线受阻',red],['中路桥',cream]],
 '从一端河口走到另一端','两座首领池移向岸边，河心留给转线和撤退。桥上走兵，浅水可以直接过。<strong>蟹池</strong>连对抗路，<strong>锅炉水站</strong>靠发育路。',
 '旧版两池卡在河心，两岸墙体截断水路。切到旧版查看红色受阻点。本版沿中心线及两侧连续检查 33 条路线，共 31,713 个采样点。',['去浅滩','hero=courier&shot=ford'],['去首领池','hero=mechanic&shot=crab']],
 ['野区','cold','蓝区冷萃机，背后是实体墙', [['8 组','每方常驻营地'],['10 只','每方野区单位']], [['冷萃区',blue],['烘焙区',red],['河口',amber],['首领',violet]],
 '不必清光整片野区','六个编号是本方首轮常用路线，两个小点连在一起的是双怪营地。靠边的保险柜和飞件鸥可以留给边路，也可补发育。',
 '蓝开最后一站是送风机，适合去发育路。红开从烘焙炉出发，最后清卷纸机，再去对抗路。下方回放能看见实际绕墙和交锋。',['蓝开练习','hero=mechanic&camp=frost'],['红开练习','hero=courier&camp=ember']],
 ['草丛','brush','河岸矮草，角色可以穿行', [['68 片','具备隐蔽判定的草区'],['8 类','按战场位置分类']], [['边路',lime],['河道与中路',blue],['营地与入口',amber],['首领池',violet]],
 '同样是绿色，矮草能进，树篱挡路','发育路河口草较短，对抗路转角草较深。河草能观察转线，池边草能等人进场。<strong>草叶按真实可见范围裁切</strong>，厚墙底座不能藏人。',
 '在同一片草里或相距不足 2.45 格时能互相发现。主动命中会短暂暴露。人机模式共享队伍视野，墙会阻断直线瞄准。',['进河岸草','hero=courier&shot=flank'],['看队伍视野','hero=barista&mode=match&layer=cover']],
 ['防御','gate','高地墙口与蓝方防御塔', [['9 座','每方防御塔'],['1 座','每方核心机房']], [['蓝方',blue],['红方',red],['高地墙',cream],['可攻击半径',amber]],
 '带兵拆塔，守住三处高地口','每路先拆外塔、二塔，再拆高地塔。任意一路打通后才能攻击核心。图上圆圈取自实际射程。塔基可通过，英雄走到背后时，遮住人的部分会淡出。',
 '前 4 分钟防御塔阶段起盾。边路二塔倒下后，失守方有巡园鸥飞入对应野区。高地塔倒下后，对方该路会派重装运输兵。',['守高地','hero=guardian&shot=wall'],['看塔的射程','hero=archer&mode=match&layer=tower']],
 ['河口','ferry','对抗路换乘钟，击破后可以跨河支援', [['00∶30','发育路零钞鸥'],['01∶00','对抗路换乘钟']], [['换乘钟',violet],['发育路落点',mint],['零钞鸥',amber]],
 '一侧分钱，一侧换线','发育路的零钞鸥只刷一次，击破后全队各分 25 金币，击败者另有基础奖励。换乘钟让击败方在钟旁使用<strong>一次跨河换乘</strong>，直达另一侧河口。',
 '钟被击破 60 秒后再出现，4 分钟起不再刷新。钟恢复时旧机会关闭，最后一次最迟 10 分钟结束。练习可直接看两处地形，换乘在 5 对 5 生效。',['看换乘口','hero=guardian&shot=ferry'],['争夺河口','hero=guardian&mode=match&layer=roads']],
 ['可破坏物','play-chain-expanded','点命中提示，核对伤害、控制与连锁', [['96 件','独立试招道具'],['7 秒','破碎道具复原']], [['纸箱',amber],['瓷杯',blue],['文件车',violet],['分拣机',mint]],
 '打碎道具，路还是原来的路','纸箱适合测范围，瓷杯是固定对照，文件车能被推走，分拣机能触发连锁。两种模式都可击碎，不挡路，不给金币或经验。',
 '打开分拣花园，按一次 R 再点上方反馈。能看到一次直接命中和三次连锁。练习按 T 复原，人机按 T 回城。',['试连锁','hero=printer&zone=10'],['试推移','hero=printer&shot=cart']]
];
let active=0,version='current',picked=null;
const source=()=>dataset[version],hero=k=>k==='courier'?'外勤影客':'检修斗士';
const imgs={};
function imageData(key,url){
 const a=new Image();a.src=url;imgs[key]=a;
 return a.decode();
}
const showLink=([name,params])=>`<a href="Office99-campus.html?${params}">${name}　↗</a>`;
const slugs=['all','roads','river','jungle','cover','tower','gates','props'];
by('tabs').innerHTML=pages.map(([k],i)=>`<button data-layer="${i}">${k}</button>`).join('');
const labelOf=q=>q.title||({boiler:'咖啡锅炉',crab:'审计巨蟹',fan:'送风机',roller:'卷纸机',cup:'瓷杯',crate:'纸箱',cart:'文件车',relay:'分拣机'}[q.kind]||'资源');
const center=(x,z)=>({x,z});
function painter(el,kind){
 const c=el.getContext('2d'),w=el.width,scale=w/147;
 c.setTransform(1,0,0,1,0,0);
 c.drawImage(imgs[kind],0,0,w,w);
 c.setTransform(scale,0,0,scale*Math.sin(1.536),w/2,w/2);
 c.textAlign='center';c.textBaseline='middle';c.lineCap=c.lineJoin='round';
 const box=(q,color,pad=0)=>{c.fillStyle=color;c.fillRect(q.x-q.w*.5-pad,q.z-q.h*.5-pad,q.w+2*pad,q.h+2*pad)};
 const dot=(q,r,fill,line,thick=.35)=>{
  c.beginPath();c.arc(q.x,q.z,r,0,7);if(fill){c.fillStyle=fill;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=thick;c.stroke()}
 };
 const path=(ps,color,width,pattern=[])=>{
  if(!ps.length)return;
  c.beginPath();ps.forEach(({x,z},i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.setLineDash(pattern);c.lineWidth=width;c.strokeStyle=color;c.stroke();c.setLineDash([]);
 };
 const text=(q,k,col,size)=>{
  c.font='720 '+size+'px "PingFang SC",system-ui,sans-serif';c.fillStyle=col;c.fillText(k,q.x,q.z+.13);
 };
 function pill(x,z,t,bg=physical,fg=cream,size=3.4){
  const w=(t.length+.65)*size,h=size+2.6;
  c.fillStyle=bg;c.beginPath();c.roundRect(x-w/2,z-h/2,w,h,1.48);c.fill();
  text(center(x,z),t,fg,size);
 }
 const veil=(amount=.4)=>box({x:0,z:0,w:154,h:154},'rgba(6,38,46,'+amount+')');
 return {c,box,dot,path,text,pill,veil};
}
function control(el,name,v){for(const b of el.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset[name]===String(v)))}
function geo(q,d){
 const o=Math.max(Math.abs(q.x),Math.abs(q.z));
 if(o>=64.44)return [false,'超出场地','最外一圈是天台边缘'];
 const wall=d.walls.find(a=>inside(q,a)),edge=d.walls.find(a=>inside(q,a,.56));
 const zone=d.grass.find(a=>inside(q,a)),site=d.sites.find(a=>near(a,q)<2.3);
 const obj=d.props.find(a=>near(a,q)<1.1),fort=d.turrets.find(a=>near(a,q)<1.6);
 const roles={lane:'兵线',entry:'入口',flank:'侧翼',pit:'首领池',mid:'中路',watch:'营地',gate:'高地门',river:'河道'};
 const along=d.lanes.findIndex(row=>row.slice(1).some((b,i)=>{
  const a=row[i],x=b.x-a.x,z=b.z-a.z;
  const f=Math.min(1,Math.max(0,((q.x-a.x)*x+(q.z-a.z)*z)/(x*x+z*z)));
  return Math.hypot(q.x-a.x-x*f,q.z-a.z-z*f)<3.68;
 }));
 if(wall)return [false,'实墙','深色墙脚内，普通移动需要绕行'];
 if(edge)return [false,'贴墙余量','脚下有空隙，英雄的身体还放不下'];
 if(obj)return [true,labelOf(obj),'可以穿过，打碎后路线不变'];
 if(site)return [true,labelOf(site),'营地不占墙体判定'];
 if(zone)return [true,(roles[zone.role]||'矮')+'草丛','可穿行并隐蔽'];
 if(fort)return [true,['高地塔','二塔','外塔'][fort.j],'塔基可通过'];
 if(along>=0)return [true,['对抗路','中路','发育路'][along],'兵线经过这里'];
 if(d===current&&dataset.gates.some(g=>near(q,g.entry)<1.5))return [true,'单向通道','开局 4 分钟内可从己方入口穿越'];
 return [true,'可通行','当前位置留有足够的行走空间'];
}
function draw(){
 const d=source(),newer=d===current;
 const {dot,path,pill,box,text,veil}=painter(by('field'),version);
 const [name,pic,caption,nums,legend,head,first,second,a,b]=pages[active];
 control(by('tabs'),'layer',active);control(by('edition'),'version',version);
 by('facts').innerHTML=nums.map(([n,title])=>`<div><b>${n}</b>${title}</div>`).join('');
 by('legend').innerHTML=legend.map(([k,c])=>`<span><i style="background:${c}"></i>${k}</span>`).join('');
 by('near').src=screens[pic];by('near').alt=caption;by('caption').textContent=(newer?'':'本版 · ')+caption;
 by('lesson').innerHTML=`<h3>${head}</h3><p>${first}</p><p>${second}</p>`;
 by('try').innerHTML=showLink(a)+showLink(b);
 const prev=!newer?'旧版落点　':'';
 if(active===0){
  veil(.08);
  d.lanes.forEach((row,i)=>path(row,[blue,cream,amber][i]+'b8',1.43));
  if(newer)for(const a of d.turrets.filter(q=>q.j===0))dot(a,3.14,null,mint,.73);
  pill(-52,15,'对抗路',physical,blue);pill(25,55,'发育路',physical,amber);
  pill(-.3,0,'中路');pill(-51,59,'蓝方高地',physical,blue,3.05);
  pill(51,-43,'红方高地',physical,'#ffb6a8',3.05);
  for(const q of d.sites.filter(q=>q.boss)){
   dot(q,5.2,null,cream,.55);
   const side=q.x<0?-1:1;
   pill(q.x+side*10,q.z-side*7,q.kind==='crab'?'蟹池':'水站',physical,cream,3.05);
  }
 }else if(active===1){
  veil(.21);
  for(const q of d.walls)box(q,'#476176de',.56);
  for(const q of d.walls)box(q,'#133444f2');
  for(const q of d.shortcuts){
   box({...q,w:q.along?q.length+.82:q.gap,h:q.along?q.gap:q.length+.82},mint);
   dot(q,2.14,null,mint,.39);
  }
  if(newer){
   for(const q of dataset.drains){box(q,red);dot(q,2.35,null,red,.63)}
   for(const q of dataset.gates){
    path([q.entry,q.exit],mint,.74);pill(q.exit.x+q.sign*5,q.exit.z,q.sign>0?'→':'←',physical,mint,3.66);
   }
  }
 }else if(active===2){
  veil(.31);path([center(-60,-60),center(60,60)],blue+'6e',5.6);
  path([center(-60,-60),center(60,60)],mint,1.03);
  const blocked=q=>d.walls.some(w=>inside(q,w,.56));
  for(let x=-60;x<=60;x+=.125){const q=center(x,x);if(blocked(q))dot(q,.96,red)}
  for(const q of d.sites.filter(q=>q.boss))dot(q,5.82,null,amber,.8);
  path([center(-4,4),center(4,-4)],cream,2.32);
  pill(2,-9,'河心桥');pill(35,45,'浅水',physical,blue);
 }else if(active===3){
  veil(.33);
  for(const q of d.sites){
   const color=q.boss?violet:q.zone==='side'||!q.zone?amber:q.zone==='blue'?blue:red;
   const r=q.boss?4:q.grant?3.14:q.minor?1.29:2.33;
   dot(q,r+.4,physical);dot(q,r,color);
   const title=q.boss||q.zone==='side'?labelOf(q)[0]:q.grant?q.grant==='blue'?'蓝':'红':'';
   if(title)text(q,title,physical,3.35);
  }
  if(newer)dataset.openers.blue.forEach((code,i)=>{
   const q=d.sites.find(v=>v.owner==='ally'&&v.code===code),a=center(q.x+(q.zone==='blue'?-4:4),q.z-3.52);
   dot(a,2.63,physical,cream,.33);text(a,i+1,cream,3.65);
  });
 }else if(active===4){
  veil(.54);
  for(const q of d.coverBeds){
   const group=d.grass.find(g=>inside(q,g));
   box(q,({pit:violet,mid:blue,river:blue,entry:amber,gate:amber,watch:amber})[group?.role]||lime);
  }
 }else if(active===5){
  veil(.38);
  for(const q of d.walls.filter(q=>q.style==='gate'))box(q,cream);
  for(const q of [...d.turrets,...d.bases]){
   const col=q.side==='ally'?blue:red;
   dot(q,q.l==null?9.6:8.8,col+'48',amber,.32);
   dot(q,q.l==null?3.97:3.05,col,physical,.46);text(q,q.l==null?'核':['高','二','外'][q.j],physical,3.49);
  }
 }else if(active===6){
  veil(.32);
  if(newer){
   const from=center(-48,-48),to=center(37,37),cash=center(48,48);
   for(const [q,k,c,x,z]of [[from,'换乘钟',violet,-35,-55],[cash,'零钞鸥',amber,49,57],[to,'换乘落点',mint,47,30]]){
    dot(q,4.2,null,c,1.15);dot(q,1.03,c);pill(x,z,k,physical,c);
   }
  }else pill(0,0,'旧版没有河口目标');
 }else{
  veil(.59);
  for(const q of d.props)dot(q,q.kind==='relay'?1.51:1.03,({relay:mint,cup:blue,crate:amber,cart:violet})[q.kind],physical,.28);
 }
 let desc=prev+'点地图检查<span>实墙、草丛、塔基或空隙。选中后可用方向键微调。</span>';
 if(picked){
  const [ok,part,why]=geo(picked,d),col=ok?mint:red;
  dot(picked,2.63,null,physical,1.24);dot(picked,2.63,null,col,.6);dot(picked,.58,col,physical,.22);
  desc=`<b style="color:${col}">${prev}${ok?'可走':'不可走'} · ${part}</b>${why}　(${picked.x.toFixed(1)}, ${picked.z.toFixed(1)})`;
 }else if(!newer)desc='地图切至旧版。数字、近景和试玩入口均对应本版。';
 by('readout').innerHTML=desc;
}
function select(q){
 picked=center(Math.max(-66,Math.min(66,q.x)),Math.max(-66,Math.min(66,q.z)));draw();
}
by('field').onclick=e=>{
 const b=e.target.getBoundingClientRect();
 select(center(((e.clientX-b.left)/b.width-.5)*147,((e.clientY-b.top)/b.height-.5)*147/Math.sin(1.536)));
};
by('field').onkeydown=e=>{
 const dir=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]})[e.key];
 if(!dir)return;
 e.preventDefault();const p=picked||center(0,0),step=e.shiftKey?1:.25;
 select(center(p.x+dir[0]*step,p.z+dir[1]*step));
};
for(const b of all('#tabs button'))b.onclick=()=>{active=+b.dataset.layer;picked=null;draw()};
for(const b of all('#edition button'))b.onclick=()=>{version=b.dataset.version;draw()};
by('reset').onclick=()=>{picked=null;version='current';draw()};
let playing=false,frame,prior,time=90,take=2;
function stop(){
 playing=false;cancelAnimationFrame(frame);by('play').textContent='▶　播放';by('play').setAttribute('aria-label','播放回放');
}
function showTime(){
 by('time').value=time;by('clock').textContent=clock(time);
 const i=Math.min(924,Math.max(0,Math.floor(time*5+.0001)-1));
 for(const [d,id,block,k]of [[past,'then','old','past'],[current,'now','new','current']]){
  if(!d)continue;
  const {dot,veil,path}=painter(by(id),k),r=d.first[take],s=r.steps;
  const currentStep=s[i],color=d===past?'#fff5c1':r.plan==='blue'?'#77eaff':'#ff9567';
  veil(.48);
  let segment=[];
  const flush=()=>{if(segment.length>1){path(segment,physical,1.69);path(segment,color,.92)}segment=[]};
  for(let j=0;j<=i;j++){
   const [x,z,hp]=s[j],a=center(x,z);
   if(!hp||segment.length&&near(segment.at(-1),a)>5)flush();
   if(hp)segment.push(a);
  }
  flush();
  const cleared=r.clears.filter(q=>q.t<=time);
  for(const q of cleared)dot(q.at,1.44,color,physical,.35);
  const [x,z,hp,level]=currentStep;
  if(hp>0){dot({x,z},3.19,physical,cream,.58);dot({x,z},2.2,color)}
  else dot({x,z},2.4,null,red,.85);
  const head=by(block);
  head.querySelector('.stat').textContent=level+' 级 · '+(hp>0?hp+' 生命':'重组中');
  const last=cleared.at(-1);
  head.querySelector('.call').innerHTML=`<b>${last?clock(last.t)+'　'+last.name:'正在前往首个营地'}</b>　${r.first4<=time?clock(r.first4)+' 升四':'尚未升四'}　${r.lane&&r.lane[0]<=time?clock(r.lane[0])+' 进边线':''}`;
 }
 const jumpButtons=all('#events button');
 const next=jumpButtons.filter(b=>+b.dataset.t<=time).at(-1);
 jumpButtons.forEach(b=>b.classList.toggle('active',b===next));
}
function tick(t){
 time=Math.min(185,time+Math.min(t-prior,120)*.001*Number(by('speed').value));prior=t;showTime();
 if(time>=185)stop();else frame=requestAnimationFrame(tick);
}
by('play').onclick=()=>{
 if(playing)return stop();
 if(time>=185)time=.2;
 playing=true;prior=performance.now();by('play').textContent='Ⅱ　暂停';by('play').setAttribute('aria-label','暂停回放');frame=requestAnimationFrame(tick);
};
by('time').oninput=e=>{stop();time=+e.target.value;showTime()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function choose(index){
 stop();take=index;time=90;
 const row=current.first[index];
 control(by('path'),'plan',row.plan);by('take').value=index;
 by('route').innerHTML=dataset.openers[row.plan].map(k=>'<span>'+inventory[k][0]+'</span>').join(' → ');
 const events=[[.2,'出门'],...row.clears.slice(0,8).filter(q=>!['paper','note'].includes(q.code)).map(q=>[Math.ceil(q.t*5)/5,q.name]),[Math.ceil(row.first4*5)/5,'升四级']];
 if(row.lane)events.push([row.lane[0],'进边线']);
 if(row.skirmish)events.push([row.skirmish[0],'接敌']);
 by('events').innerHTML=events.sort((a,b)=>a[0]-b[0]).map(([v,k])=>`<button data-t="${v}">${clock(v)}　${k}</button>`).join('');
 for(const b of all('#events button'))b.onclick=()=>{stop();time=+b.dataset.t;showTime()};
 showTime();
}
by('take').innerHTML=current.first.map((r,i)=>`<option value="${i}">${r.seed} 号 · ${r.side==='ally'?'蓝方':'红方'}${hero(r.hero)}</option>`).join('');
by('take').onchange=e=>choose(+e.target.value);
for(const b of all('#path button'))b.onclick=()=>{
 const hero=current.first[take];
 if(hero.plan===b.dataset.plan)return;
 choose(current.first.findIndex(q=>q.side===hero.side&&q.hero===hero.hero&&q.plan===b.dataset.plan));
};
const range=d=>{
 const t=d.first.map(q=>q.first4);
 return Math.min(...t).toFixed(1)+'–'+Math.max(...t).toFixed(1)+' 秒';
};
const history=(measure)=>past?measure(past)+' → '+measure(current):measure(current);
by('observed').innerHTML=`<b>8 组开局，双方共 16 名打野${past?'，按相同角色和种子配对':''}。</b> 升四用时 ${history(range)}。截至 3 分 05 秒，升四后进入边线的有 <b>${history(d=>reduce(d.first,'lane')+'/16')}</b>，升四后第一次近距离接敌发生在边路附近的有 <b>${history(d=>reduce(d.first)+'/16')}</b>。<br>进入边线要求离兵线路径不足 4 格，且位于两侧外区。接敌要求以 7 格内的敌方英雄为目标，可能发生在草里或野口，不代表击杀。回放中的实点是已清掉的单位，空圈是等待重组。`;
const catalog={
 frost:['蓝区 · 减冷却与回蓝','#2c8cbd'],ember:['红区 · 普攻附伤减速','#d75536'],
 spool:['蓝区 · 近身','#2c8cbd'],breeze:['红区 · 远程','#d75536'],
 file:['蓝区 · 与折页仔同营','#2c8cbd'],paper:['蓝区 · 与归档钳同营','#2c8cbd'],
 mail:['红区 · 与便签仔同营','#d75536'],note:['红区 · 与邮袋熊同营','#d75536'],
 vault:['蓝区外侧 · 高护甲','#2c8cbd'],parcel:['红区外侧 · 高法抗','#d75536'],
 ferry:['对抗路 · 换乘与全员 +30','#9c62c4'],coin:['发育路 · 全员 +25','#ba7e16'],
 crab:['上河湾 · 两波强化兵','#416359'],boiler:['下河湾 · 提升输出与回复','#416359']
};
const titles=['单位 ↗','位置与效果','生命','攻击','射程','间隔/秒','移速','护甲','法抗','经验','金币','重生/秒'];
const bosses=['crab','boiler'].map(k=>[k,[labelOf({kind:k}),k,4780,120,5.1,1.67,2.36,16,16,212,144,120]]);
by('table').innerHTML=`<table><thead><tr>${titles.map(s=>'<th scope="col">'+s+'</th>').join('')}</tr></thead><tbody>`+
 [...Object.entries(inventory),...bosses].map(([key,[title,kind,hp,atk,reach,interval,speed,armor,mr,xp,gold,respawn]])=>{
 const [note,dot]=catalog[key],boss=key==='crab'||key==='boiler';
 const shot=boss?'shot':'camp',link='Office99-campus.html?hero=mechanic&'+shot+'='+key;
 const cells=[note,hp,atk,reach,interval.toFixed(2),speed.toFixed(2),armor,mr,xp,gold,respawn||'仅一次'];
 return `<tr><td><i style="background:${dot}"></i><a href="${link}">${title}</a></td>${cells.map(q=>'<td>'+q+'</td>').join('')}</tr>`;
 }).join('')+'</tbody></table>';
by('milestones').innerHTML=[
 [10,'首波从高地出发，之后每 33 秒发兵。'],
 [30,'两侧常驻营地出现，发育路零钞鸥仅此一次。'],
 [60,'换乘钟首次出现，钟在场时不能换乘。'],
 [240,'通道关闭，塔盾清空，换乘钟不再刷新。双首领出现。'],
 [600,'首领升至 7,620 生命、159 攻击，重生间隔变为 180 秒。换乘结束。'],
 [1200,'一座河湾出现风暴首领，10,400 生命、186 攻击。无兵保护解除。']
].map(([t,k])=>`<article><b>${clock(t)}</b><p>${k}</p></article>`).join('');
by('sample').innerHTML=`<strong>${games.count} 局完整电脑对战</strong>　蓝方 ${games.teams.ally} 胜，红方 ${games.teams.bot} 胜。时长 ${clock(games.range[0])}–${clock(games.range[1])}，中位 ${clock(games.medianSec)}。4 分钟时有 ${games.first4.at240}/${games.first4.total} 名英雄已到四级。<br>其中 ${presence.coin} 局击败零钞鸥，${presence.ferry} 局击破换乘钟，${presence.transit} 局实际换乘，${presence.patrol} 局触发巡园鸥。${presence.crab} 局拿下过巨蟹，${presence.boiler} 局拿下过锅炉。两个首领可在同一局被拿下。<br>10 至 20 分钟，${games.river.games} 局拿下过强化首领，巨蟹共 ${games.river.crab} 次，锅炉共 ${games.river.boiler} 次。<br>首领初始收益为全队每人各得表内经验与金币，其他单位列出击败者的基础奖励，额外团队收益列在第二栏。练习里首领降为 2,490 生命，方便立即试招。所有统计来自 Office99 本地模拟。`;
const references={
 s36:"https://www.taptap.cn/moment/554791308502238011",
 s37:"https://www.taptap.cn/moment/587296784879977373",
 s39:"https://www.taptap.cn/moment/653737754252807485",
 s41:"https://www.taptap.cn/moment/719665013786150083",
 s42:"https://www.taptap.cn/moment/758050357027802806",
 s43:"https://www.taptap.cn/moment/788128512505544743",
 s44:"https://www.taptap.cn/moment/818963376402072439",
 s45:"https://www.taptap.cn/moment/846729247258050927",
 towers:"https://www.taptap.cn/moment/453302247959298088",
 big:"https://www.taptap.cn/moment/227582137505681227",
 storm:"https://www.taptap.cn/moment/15219966332636034",
 store:'https://www.taptap.cn/app/2301/all-info',
 patrol:'https://m.wywyx.com/news/202609/593179.html',
 structure:'https://ng.d.cn/kingroyal/news/detail_452335_1.html',
 path:'https://jishuzhan.net/article/2001298617173344257',
 refresh:'https://www.dvg.cn/news/101229.html',
 duration:'https://www.233leyuan.com/post-detail/2055133691957739520'
};
const sourceLink=entry=>entry.split(' ').map(k=>{
 const text=({store:'国服版本记录',patrol:'巡逻补充资料',structure:'历史结构资料',path:'玩家路线分析',refresh:'计时攻略',duration:'增益攻略',big:'首领调整公告',towers:'推塔调整公告',storm:'后期战场公告'})[k]||k.toUpperCase()+' 赛季';
 return `<a href="${references[k]}" rel="noopener noreferrer" target="_blank">${text} ↗</a>`;
}).join('');
const matrix=[
 ['出门与分路','分路方向和大目标在换边后容易认错，出口与目标区增加地面提示。','s43','三条主路共享铺地，主要靠小地图定位。','盾牌、菱形和包裹分别引向对抗、中路和发育。地面铺装区分三条线、野区、浅水和高地。'],
 ['墙厚与窄口','墙厚应符合眼睛看到的边缘。位移与反弹需要能预判接触位置。','s42','94 段墙，首领附近有挡住河心的长墙。','104 段固定墙，16 个可穿窄口、2 条封闭缝。实墙深色收边。寻路、移动、地图及本页判读取同一组矩形。'],
 ['河心与岸线','河道串起三路。中路曾经有河道单位，后来移除，不能用老图补回。','structure s36','两座池子在主河道上。沿对角中线，961 处中有 82 处不能站。','首领池分别向岸边错开，河道穿桥连接两个河口。中路不额外设营。河道层可以检查两版相同的落点。'],
 ['草丛与埋伏','发育路的河口草曾缩短，野口墙厚也会影响探草。','s36 s42','60 片草，未按战场作用分类。','边路 20，侧翼 8，中路 4，河道 8，池边 8，营地 8，入口 8，高地门 4。68 片按遮挡裁成 70 块可见草床。'],
 ['野区分组','曾调整红区资源，部分营地改成一大一小，另一些保留单只。','s36','每方 6 组单只，普通目标均为 660 生命。','每方 8 组 10 只，有 2 组一大一小。靠线各留 1 个可选点。护甲、法抗、射程、追击速度与收益分别配置。'],
 ['首轮与转线','实战攻略会按起手方向放过部分边野，提早支援。攻略用于比较选择，不当成赛季硬规则。','path','电脑先找近处活着的野怪，容易在两片野区间折返。','两个开局方向各有 6 组。四级后从最后一站靠近边线，视敌方位置、健康与塔下风险决定进退。'],
 ['增益与重生','计时攻略常用 30 秒开野、90 秒大营、70 秒小营和 70 秒增益。未查到逐只现行官方属性表。','refresh duration','普通野怪击败后统一等 90 秒。','采用分组计时。团队视野决定计时提示，敌方暗中清野不会立刻暴露。冷萃和烘焙能转移剩余时间。'],
 ['单向通道','前期红区的门给己方单向穿过，4 分钟关闭。','s36','窄口均为常驻双向。','保留普通窄口，另设两道镜像员工通道。英雄在己方入口按方向通过，投射物仍受树篱阻挡。'],
 ['发育路河口','一次性河口目标在 30 秒出现，除击败奖励外全队分享 125 金币。','s36','没有单独的发育路河口目标。','零钞鸥刷新一次，基础 45 金币归击败者，全队再各得 25。'],
 ['对抗路支援','以 1 分钟首刷、击破后 60 秒刷新和前 4 分钟窗口为基准。后续公告对其归类作过说明。','s37 s43','对抗路需要徒步跨越河道支援。','换乘钟是边路单位，不能惩戒。击败方获得一次换乘，钟回来时关闭，末次机会最晚到 10 分钟。'],
 ['兵线与高地','常规三路每路三塔。阶段性调整中路兵数和守塔体验，塔毁后附近兵线会减速。','structure s36 towers','已有 18 塔与两座核心，按路逐层开放。','保持三路各三塔。每波每方每路 6 兵，采用本项目规模。外塔、二塔、高地塔倒下会让附近进攻兵减速 30%、60%、90%，持续 3 秒。破高地加强该路兵线。'],
 ['防守与越塔','分开看塔本身的动态护盾，以及进入敌塔范围的英雄输出降低。塔下进入人数也影响减伤。','s39 s41 s43','前 3 分钟塔自身固定减伤，不能反映越塔人数。','前 4 分钟塔每损失一档 25% 生命起盾，8 秒衰减。越塔伤害前 4 分钟降低 25%，每多一人再降 3.75%。4 到 10 分钟改为 10% 与 1.5%。前 4 分钟入侵野区另有 10% 保护，不叠加。'],
 ['丢塔后视野','S45 版本记录确认固定路线巡逻、照亮沿途、仅受普通攻击。时长仅作补充参考。','store s45 patrol','丢掉边路二塔后，缺少区域视野补偿。','边路二塔被破时自动派巡园鸥，沿失守侧野区巡航最多 90 秒。英雄普攻 3 次可击落，余光不超过 10 秒。'],
 ['目标与终局','历史公告区分推进、团战两类收益以及中后期升级。采用其决策节奏，具体生命和伤害独立设定。','big storm','巨蟹与锅炉同在河心，重生等待 124 秒。','4 分钟开双池，先按 120 秒重生，最多等到 10 分钟升级。升级后间隔 180 秒。电脑打野与一位队友结伴，优先守高地，见到首领才锁定。20 分钟只开一座风暴池，双方争夺强化。'],
 ['试招与破坏','Office99 自有设计。测试对象不改变墙、草或可行走的几何范围。','','96 件试招道具，已有命中记录。','保留 34 个纸箱、32 个瓷杯、24 辆文件车、6 台分拣机。破碎、复原和推移都不会开辟捷径。']
];
by('compare').innerHTML=matrix.map(([name,ref,links,old,now])=>`<div class="row"><strong>${name}</strong><p data-label="参考">${ref}${links?'<br>'+sourceLink(links):''}</p><p data-label="旧版">${old}</p><p data-label="本版">${now}</p></div>`).join('');
by('hash').textContent='试玩文件 SHA-256 前 16 位　'+dataset.hash.slice(0,16);
if(!viewMode){
 by('edition').hidden=by('old').hidden=true;
 by('pair').style.gridTemplateColumns='minmax(0,600px)';
 pages[2][6]='本版沿中心线及两侧连续检查 33 条路线，共 31,713 个采样点。';
 document.querySelector('#tape .title p').textContent='每 0.2 秒记录一次位置，播放到 3 分 05 秒。';
}
const startLayer=slugs.indexOf(new URLSearchParams(location.search).get('layer'));
if(startLayer>=0)active=startLayer;
by('layers').inert=by('tape').inert=true;
Promise.all([imageData('current',current.image),...(past?[imageData('past',past.image)]:[])]).then(()=>{
 draw();choose(2);by('layers').inert=by('tape').inert=false;document.body.dataset.ready='1';
}).catch(err=>{by('readout').textContent='地图载入失败。请换用新版浏览器，或重新解压完整文件。';throw err});
