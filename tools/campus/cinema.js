// Original motion graphics and studio blocking at the native 1920x1080 film viewport.
import * as T from 'three';
import {actor,initial} from '../lineup/rig.js';
import {stageCompany} from '../lineup/sparring.js';
import {painter} from '../lineup/paint.js';
import {storyboard,cuts} from '../lineup/story.js';
import {supporting,provision} from './blocks.js';
import {ids} from './battle.js';
import {wearActor} from './restore.js';
import {climate,plant} from './gardens.js';
import {W,H,ivory,lemon,ink,fog,lettering,ease,two,mix} from './titles.js';
const {sin,cos,PI,abs,max,min}=Math;
const roleTitle=['中路','发育路','打野','游走','对抗路'];
const passive=[
 '印在纸上，伤害会追到本人。','连续曝光两次，敌人定在原地。',
 '越印越快，停手就会掉速。','拉开夹子，普攻多弹一次。',
 '落单的对手会吃到更重的第一击。','命中英雄或野怪，气缸开始蓄压。',
 '喝到热茶，下一次命中还能回血。','搭档离得越远，越容易追上他。',
 '受击攒出抽屉，前顶命中能回血。','经过干路，下一次普攻会吸水。'
];
const crewKeys=[['lecturer'],['courier','stapler','mechanic'],['guardian','lecturer'],['custodian'],['archer'],['stapler'],['stapler','guardian','lecturer','courier'],['archer','lecturer'],['archer','stapler'],['courier','mechanic','stapler']];
const moments=[
 [[0,1,'先给对手留一份副本'],[1.72,2,'把原身推出落点'],[3.36,3,'压中副本，伤害传回原身']],
 [[0,1,'先在路口架幕'],[1.62,2,'旋转幕布，改变朝向'],[3.11,3,'第二次曝光把人定住']],
 [[0,1,'工位内普攻，越印越快'],[2.98,3,'连印穿过前排'],[4.66,2,'撤台，把余齿铺成退路']],
 [[0,1,'在远处放下夹子'],[1.55,2,'横跳拉开，留下脚印'],[3.04,3,'三边依次回弹，逼人走位']],
 [[0,1,'直切落单目标，留下回执'],[1.95,2,'给目标套上包裹'],[2.86,3,'追过去，强制拆包'],[4.08,1,'回执生效，原路撤出']],
 [[0,1,'先攒气压，再连续拧紧'],[1.71,2,'贴墙，留出第二次转向'],[3.01,3,'排气把人推向墙边'],[4.03,2,'用最后一格气压折出']],
 [[0,1,'先给伤员续杯'],[1.61,2,'让下一口治疗翻倍'],[2.97,3,'把第三杯送到后排']],
 [[0,1,'点名，帮队友跟上'],[1.78,2,'等队友被锁住再解控'],[3,3,'搭档下一次命中触发回声']],
 [[0,2,'正面收下伤害，攒出抽屉'],[1.61,1,'前顶接敌，回收存档'],[3.05,3,'两扇柜门合拢，聚到中间']],
 [[0,1,'先拖出一条干路'],[1.69,2,'立板截住正在突进的敌人'],[3.13,3,'分开追兵，留出撤离通道']]
];
const accent=['#ff8a8b','#b8a3ff','#ffbe58','#a9eb71','#59ebce','#ff9e67','#ffa8ae','#e4a2ff','#85b7ff','#5de1df'];
const hits=[4.25,4.09,3.39,3.84,3.421,3.61,4.67,4.38,4.16,3.59];
const stageColors=[
 [0x557686,0x344b68,0x50c9bc,0xf7c56c],[0x5c7f7b,0x354c54,0xe88a4e,0xffdb7c],
 [0x426773,0x24425d,0x5dc8b0,0xbbe9cd],[0x5c738d,0x364166,0xe48e96,0xffd790],[0x637b85,0x2a4f5d,0x5bd9d1,0xffc578]
];
function setGarden(scene,k){
 const group=new T.Group();scene.add(group);
 const [ground,dark,tone,lamp]=stageColors[k];
 const mat=new T.MeshLambertMaterial(),cube=new T.BoxGeometry();
 const mesh=new T.InstancedMesh(cube,mat,2800);
 const m=new T.Object3D(),pigment=new T.Color();let n=0;
 const b=(x,y,z,w,h,d,color,r=0)=>{
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(0,r,0);
  m.updateMatrix();mesh.setMatrixAt(n,m.matrix);mesh.setColorAt(n++,pigment.set(color));
 };
 let seed=2792+k;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 // The open practice surface remains unbroken by characters or effects.
 const color=new T.Color(ground);
 for(let x=-9;x<=9;x++)for(let z=-7;z<=7;z++){
  const edge=abs(z)>4||abs(x)>6;
  const t=color.set(ground).multiplyScalar(.93+.14*rand()).getHex();
  const r=abs(x)*.75+abs(z);
  let tile=r>7.82?dark:edge?new T.Color(t).multiplyScalar(.77).getHex():t;
  b(x,-.102,z,.997,.199,.997,tile);
  if((abs(z)>3||abs(x)>5)&&rand()>.55)b(x+.32,.002,z+.34,.061,.013,.066,lamp);
  if(abs(z)>4&&rand()>.45)b(x,-.001,z-.34,.716,.022,.076,tone);
 }
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=s*(6.27+.34*j),z=-4.72+.32*j;
   b(x,.061,z,1.13,.122,.49,[dark,tone,dark,lamp][j]);
  }
  for(let j=0;j<6;j++){
   const x=s*(1.22+j*1.34),z=-5.9;
   b(x,.48,z,1.272,.96,.9,dark);b(x,1.053,z,1.29,.157,.98,lamp);
   b(x,.44,z+.46,.97,.73,.14,0x42556d);
   b(x,.58,z+.54,.34,.126,.05,tone);
   if(j%3===0){
    for(let f=0;f<4;f++)b(x+.03*f,1.17+.071*f,z,.84,.075,.71,f===3?0xfce5b5:tone);
   }else if(j===1||j===4)plant(b,rand,x,1.15,z,.97+.24*rand());
   else if(j===5){b(x,1.54,z,.6,1.03,.52,0x144f62);b(x,2.14,z,.68,.19,.6,lamp)}
  }
  b(7.74*s,.36,0,1.42,.73,11.4,dark);b(7.74*s,.79,0,1.39,.14,11.34,tone);
  for(let z=-6;z<7;z++){
   const y=.55+rand()*.68;
   b(7.86*s,.87+y/2,z,1.42,y,1.1,rand()>.4?0x319875:0x218981);
   b((7.55+.42*rand())*s,.91+y,z,.59,.28,.6,0x7ec679);
   if(z%2===0)plant(b,rand,7.8*s,1.19,z,1.16+.715*rand());
   if(z%3===0)b(7.23*s,y+1.15,z,.187,.21,.22,0xffcb75);
  }
  for(let j=0;j<3;j++){
   const x=s*(5.72+j*.78);
   b(x,.276,5.82,.96,.59,1.23,dark);
   plant(b,rand,x,.45,5.82,.93);
  }
  for(let j=0;j<8;j++){
   const x=s*(.274+j*1.39),z=-8.61;
   const h=2.48+rand()*2.54;
   b(x,.11,z,1.31,h,2.46,0x324f66);
   for(let i=0;i<3;i++)b(x,.41+i*.49,z+1.31,.91,.12,.14,lamp);
  }
 }
 mesh.count=n;mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
 if(n>=2800)throw Error('Garden capacity');
 return group;
}
function lead(id,u){
 const a=initial();
 const beat=sin(u*PI),v=ease(u);
 Object.assign(a,{x:0,y:0,z:0,yaw:PI+.47-.97*v,size:1,
  lean:.083*beat,look:.04+.13*beat,left:.52+.15*beat,right:.66+.28*beat,lBend:.16,rBend:.23,
  twist:.11*sin(2*PI*u),knee:0});
 if(id==='guardian'){a.open=.28+.63*beat;a.pan=.21-.32*v;a.right=.81;a.left=.89}
 if(id==='barista'){a.prop=.2+.21*beat;a.left=.91;a.right=1.07+.18*beat}
 if(id==='printer'){a.lift=.03+.11*beat;a.left=a.right=1.17}
 if(id==='broadcaster'){a.right=1.12;a.spread=.165+.14*beat;a.pan=.44*beat;a.clean=.64*beat}
 if(id==='stapler'){a.left=.85;a.right=1.146;a.lTurn=-.29;a.rTurn=.26}
 if(id==='mechanic'){a.fill=3;a.lean=.14;a.toolRoll=.25*beat;a.left=.94;a.right=.86}
 if(id==='courier'){a.yaw-=.23;a.lean=.24*beat;a.right=1.09;a.twist=.19*beat}
 if(id==='archer'){a.lift=.25*beat;a.rBend=.29;a.right=.84;a.left=1.02}
 if(id==='custodian'){a.pan=.4*beat;a.plow=.21+.4*beat;a.left=.83}
 if(id==='lecturer'){a.pan=.12-.31*beat;a.lift=.27;a.left=.74}
 return a;
}
export async function filmCrew(){
 await provision();
 const gl=document.getElementById('gl'),screen=document.getElementById('screen');
 const c=screen.getContext('2d',{alpha:false});
 const r=new T.WebGLRenderer({canvas:gl,alpha:true,preserveDrawingBuffer:true,antialias:true,powerPreference:'high-performance'});
 r.setSize(W,H,false);r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-8,8,5,-5,.1,80),sun=climate(scene,true);
 scene.background=null;
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-8});sun.shadow.camera.updateProjectionMatrix();
 const d=painter(scene);
 const sets=stageColors.map((_,j)=>setGarden(scene,j));for(const o of sets)o.visible=false;
 let current=null,main,company;
 const {text,icon,mark,rect,gradient}=lettering(c);
 const dark=gradient(0,0,0,H,[[0,'#061728db'],[.19,'#06162900'],[.72,'#04182800'],[.937,'#06152ef5'],[1,'#091628']]);
 const width=1.77777777778;
 const view=(x,y,z,w,az,el,off=0)=>{
  cam.left=-w*.5;cam.right=w*.5;cam.top=w*.5/width;cam.bottom=-cam.top;
  cam.clearViewOffset();if(off)cam.setViewOffset(W,H,-W*off,0,W,H);
  cam.position.set(x+22*cos(el)*sin(az),y+22*sin(el),z+22*cos(el)*cos(az));
  cam.lookAt(x,y,z);cam.updateProjectionMatrix();
 };
 const heroIds=ids();
 const render=async n=>{
  const i=Math.floor(n/315),v=(n%315)/30,id=heroIds[i],h=O99_ROSTER.heroes[id],k=i>>1;
  const a=accent[i],role=roleTitle[k],isPortrait=v<3.5,index=two(i+1);
  if(id!==current){
   if(main){main.root.removeFromParent();for(const x of company)x.free()}
   main=await actor(id);company=await Promise.all(crewKeys[i].map(supporting));
   for(const q of [main,...company])scene.add(q.root);
   current=id;
  }
  for(const [j,o]of sets.entries())o.visible=!isPortrait&&j===k;
  d.starts();
  if(isPortrait){
   const u=v/3.5,anim=ease((v-.71)/.785),pose=lead(id,u);
   for(const q of company)q.root.visible=false;
   const headY=O99_MESH[id].anchors.Head[1];
   main.pose(pose,v);
   const measure=[6.58,6.53,6.62,6.58,6.6,6.73,6.59,7.9,6.91,6.87][i];
   const size=mix(3.39+.41*u,measure-.38*u,anim);
   const y=mix(headY-.047,1.345+(id==='broadcaster'?.23:.036),anim);
   view(0,y,0,size,(i===1?.25:i===7?.22:-.173)*(1-u),.13+.135*anim,.215);
   const bg=gradient(0,0,W,H*.72,[[0,'#081d32'],[.48,'#12354d'],[1,'#21485a']]);
   rect(0,0,W,H,bg);
   const bloom=c.createRadialGradient(1400,461,160,1430,404,891);
   bloom.addColorStop(0,a+'bf');bloom.addColorStop(.75,a+'2f');bloom.addColorStop(1,a+'00');
   rect(630,0,1290,H,bloom);
   c.save();c.translate(1364,507);c.rotate(-.209+.036*u);
   const w=734+42*u;
   rect(-w*.5,-w*.5,w,w,a+'38',65);
   rect(-w*.5-29,-w*.5+36,8,249,a+'8a',4);
   rect(w*.5+21,w*.5-236,8,187,a+'c9',4);
   c.restore();
   for(let j=0;j<32;j++){
    const x=882+(j*337%1030),y=19+((j*197+61-75*u+1100)%1090);
    const l=7+(j%6)*5;
    c.save();c.translate(x,y);c.rotate(j*.93+u*.74);rect(-l/2,-l/2,l,l,j%3?a+'48':'#ffffff4a',1.87);c.restore();
   }
   if(anim>.01){
    c.save();c.translate(1368,933);c.scale(1,.188);
    const shadow=c.createRadialGradient(0,0,8,0,0,393);
    shadow.addColorStop(0,'#001229b9');shadow.addColorStop(1,'#05112400');c.globalAlpha=anim;
    rect(-420,-420,840,840,shadow);c.restore();
   }
   d.finish();r.render(scene,cam);c.drawImage(gl,0,0);
   rect(0,0,1080,H,gradient(0,0,1080,0,[[0,'#07182cb5'],[.65,'#081d3285'],[1,'#0e233500']]));
   mark(90,75,43,a);
   text('天台花园',382,99,34,fog,680);rect(580,78,2,41,'#c5edf452');text(index+'  /  10',617,99,34,ivory,735);
   c.save();c.translate(0,16*(1-ease(v/.29)));
   rect(92,267,128,63,a,12);text(role,156,300,32,ink,825,'center',115);
   text(h.role,248,300,38,fog,680);
   text(h.name,80,461,128,ivory,890,'left',862);
   text(h.headline,93,606,43,'#d9eeee',600,'left',874);
   icon(id,0,130,799,63,a);
   text('被动',195,784,29,fog,640);text(h.skills[0].name,283,783,36,a,795);
   text(passive[i],195,850,36,ivory,655,'left',745);
   c.restore();
   for(let j=0;j<10;j++)rect(91+69*j,977,j===i?58:51,7,i===j?a:'#b3d8e556',3);
  }else{
   const t=(v-3.5)/1.25;
   stageCompany(company,d,id,t,false,false);
   const dummy=d.dummy,clock={t:Math.floor((n%315-105)/1.25)},budget={remaining:30,visible:0,quality:2};let seen=0;
   d.dummy=(x,z,state={})=>{
    const rig=company[seen];
    const result=dummy(x,z,state);
    if(rig&&!(id==='mechanic'&&x===-2.58)){
     const unit=rig.standIn??={born:0,max:1};
     unit.hp=state.hp??1;
     wearActor(clock,rig,unit,d,budget);
     const step=rig.damageRank;seen++;
     const n=state.hit||0;
     if(n>.14&&step&&!state.ally)for(let j=0;j<(step>=3?9:6);j++){
      const r=j*2.4,u=1-n,s=.127*n+.042;
      d.box(x+cos(r)*(.37+u*1.01),.92+j%4*.212+1.2*u-2.15*u*u,z+sin(r)*(.39+.73*u),s,s*.8,s,j%3?0xeb9166:0xffe99e,u*7+j,1,u*5+j);
     }
    }
    return result;
   };
   const leadPose=storyboard(id,d,t,false,false);main.pose(leadPose,t);
   const strike=t-hits[i],impulse=strike>=0&&strike<.19?sin(strike*PI*14)*Math.exp(-11*strike):0;
   const factor=ease(t/5.5),focus=1.4+.052*impulse;
   const wide=[14.67,15.03,15.63,15.32,14.81,15.29,15.38,15.21,14.89,15.13][i];
   const angle=[-.065,.09,.041,-.064,-.099,.083,.042,-.086,.087,-.052][i]*(1-factor*1.24);
   view(-.15+factor*.23,focus,.17,wide-.62*factor-.35*Math.exp(-((strike/.23)**2)),angle,.644+.043*factor);
   d.finish();r.render(scene,cam);c.drawImage(gl,0,0);rect(0,0,W,H,dark);
   mark(59,52,36,lemon);
   text(role,315,72,35,lemon,745);text(h.name,462,71,42,ivory,820);
   text(index+'  /  10',1857,70,36,ivory,720,'right');
   const events=moments[i],active=events.findLastIndex(q=>q[0]<=t),now=events[active];
   const slots=events.map(q=>q[1]).slice(0,3);
   const chosen=slots.indexOf(now[1]);
   c.save();c.shadowBlur=10;c.shadowColor='#051831cd';c.shadowOffsetY=2;
   text(now[2],68,966,48,ivory,730,'left',832);c.restore();
   for(const [j,slot]of slots.entries()){
    const on=j===chosen,x=983+j*296;
    const f=on?a:'#d4ecef';
    if(on)rect(x-13,914,280,99,'#06172bdd',23);
    icon(id,slot,x+32,963,54,f);
    text((slot===3?'大招':slot===1?'一技能':'二技能'),x+75,939,24,on?a:'#addeec',690);
    text(h.skills[slot].name,x+75,981,33,on?ivory:'#cee2e5',755,'left',188);
   }
   rect(64,1035,1792,5,'#d3e2f247',3);rect(64,1035,1792*t/5.6,5,a,3);
  }
  if(n>3139)rect(0,0,W,H,'rgba(5,17,32,'+ease((n-3139)/10)+')');
  return {index:i,t:v,kind:isPortrait?'portrait':'combo',id};
 };
 return render;
}
