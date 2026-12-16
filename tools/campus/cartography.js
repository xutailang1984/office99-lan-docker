import {lanes,grass,walls,pools,jumps,channelWidth,plateau,water} from './plan.js';
import {drains,stones} from './terrain.js';
import {walks} from './district.js';
import {circuit,gates,activeGate} from './connections.js';
import {dist,HZ} from '../lineup/practice.js';
import {route} from './navigation.js';
const ink='#0c2739',milk='#ffffe0',blue='#5cd5ff',coral='#ff825a',lime='#b7ed60';
const team={ally:blue,bot:'#ff7363',neutral:'#ffd572'};
const discs=(c,x,z,r,fill)=>{
 c.fillStyle=fill;c.beginPath();c.arc(x,z,r,0,2*Math.PI);c.fill();
};
const rect=(c,q,fill)=>{c.fillStyle=fill;c.fillRect(q.x-q.w*.5,q.z-q.h*.5,q.w,q.h)};
const words=(c,x,z,v,size,col=milk)=>{
 c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px system-ui, sans-serif';c.fillText(v,x,z+.12);
};
function path(c,steps,w,col,dots=[]){
 c.beginPath();c.moveTo(steps[0].x,steps[0].z);
 for(let j=1;j<steps.length;j++)c.lineTo(steps[j].x,steps[j].z);
 c.strokeStyle=col;c.lineJoin='round';c.lineCap='round';c.lineWidth=w;
 if(dots.length)c.setLineDash(dots);
 c.stroke();if(dots.length)c.setLineDash([]);
}
function badge(c,x,z,r,color,label){
 discs(c,x,z,r+.64,ink);discs(c,x,z,r,color);
 if(label)words(c,x,z,label,r*1.21,ink);
}
const tileSets=new Map();
function terrain(w,layer){
 const k=w+'_'+layer;
 if(tileSets.has(k))return tileSets.get(k);
 const img=document.createElement('canvas');img.width=img.height=w;
 const c=img.getContext('2d');c.scale(w/136,w/136);c.translate(68,68);
 c.fillStyle=ink;c.fillRect(-68,-68,136,136);
 c.beginPath();c.rect(-65,-65,130,130);c.clip();
 c.fillStyle=layer==='cover'?'#2c544c':'#477b67';c.fillRect(-65,-65,130,130);
 for(let z=-65;z<65;z++)for(let x=-65;x<65;x++){
  const p={x:x+.5,z:z+.5},level=plateau(p);
  if(level)c.fillStyle=level>0?'#4d88aa':'#ae6958';
  else if(water(p))c.fillStyle='#329db8';
  else continue;
  c.fillRect(x,z,1.16,1.16);
 }
 for(const [a,b,q]of walks)path(c,[a,b],3.46,layer==='cover'?'#446e5c':q===1?'#6a9f83':'#939d61');
 for(const p of pools)discs(c,p.x,p.z,5.5,'#287489');
 for(const [i,p]of lanes.entries()){
  path(c,p,7.7,['#b4a689','#9eb5a1','#82b4a6'][i]);
  path(c,p,5.82,layer==='cover'?'#8fa696':'#dcdebe');
 }
 for(const q of stones)rect(c,q,'#c9d99d');
 for(const q of grass)rect(c,q,layer==='cover'?'#caf957':'#96c954');
 for(const q of drains)rect(c,q,ink);
 for(const q of walls){
  if(layer==='roads')rect(c,{...q,w:q.w+1.12,h:q.h+1.12},'#294447');
  rect(c,q,ink);
  if(q.style==='gate'||q.style==='dock')rect(c,{...q,w:q.w-.84,h:q.h-.84},q.main==='frost'||!q.main&&q.x<q.z?'#336695':'#a05f53');
 }
 tileSets.set(k,img);return img;
}
export function chart(s){
 const way=s.track||'blue';
 return circuit('ally',way).map(a=>s.wild.find(u=>u.site===a));
}
export function countdown(s,v){
 if(!s.match&&v.pack?.some(u=>u.hp))return 0;
 const until=s.match?s.forecast.ally.get(v.id):v.resetAt;
 return Math.max(0,Math.ceil(((until||0)-s.t)/HZ));
}
export function knownCamp(s,v){
 const pack=v.pack||[v];
 if(!s.match||v.boss||!v.site.owner)return pack.some(u=>u.hp)?'live':'gone';
 if(pack.some(u=>u.hp&&s.known(u)))return 'live';
 if(pack.every(u=>s.known(u)))return 'gone';
 return countdown(s,v)?'gone':'unknown';
}
export const offsets=[[-.25,1],[-2,-2.2],[-1.4,-2.6],[1.4,2.6],[-1.3,-2.2],[2.6,2.3],[1.8,-3],[1.2,3.5],[-2,0],[2,0],[1,-3.3],[-1,3.3]];
export function landmark(i){
 const v=jumps[i][1];return {x:v.x+offsets[i][0],z:v.z+offsets[i][1]};
}
export function hitMap(s,p){
 const layer=s.mapLayer||'ports';
 if(layer==='ports'){
  let i=-1,best=4.5;
  for(let j=0;j<jumps.length;j++){
   const n=dist(p,landmark(j));if(n<best){best=n;i=j}
  }
  if(i>=0)return {port:i};
 }
 if(layer==='jungle'){
  const v=s.wild.filter(q=>!q.site.minor).sort((a,b)=>dist(p,a.home)-dist(p,b.home))[0];
  if(dist(p,v.home)<4.2)return {camp:v.id};
 }
 return null;
}
export function mapOn(canvas,s,big=false){
 const c=canvas.getContext('2d'),w=canvas.width,scale=w/136,p=s.p;
 const layer=big?s.mapLayer||'ports':'mini',field=layer==='jungle',def=layer==='tower',cover=layer==='cover',road=layer==='roads';
 c.drawImage(terrain(w,layer),0,0);
 c.save();c.scale(scale,scale);c.translate(68,68);
 if(cover&&s.match)for(const q of [...s.teams.ally,...s.forts,...s.troops]){
  if(q.side!=='ally'||!q.hp)continue;
  discs(c,q.x,q.z,q.kind==='hero'?15.8:q.kind==='minion'?8.4:11.6,'#70edff19');
 }
 for(const q of s.forts){
  const core=q.kind==='core',k=core?4.2:def?3.46:big?2.23:2.46;
  if(def&&q.hp){
   discs(c,q.x,q.z,q.stats.range,q.side==='ally'?'#1a9aff5c':'#ff593c64');
   c.beginPath();c.arc(q.x,q.z,q.stats.range,0,2*Math.PI);
   c.strokeStyle=team[q.side];c.lineWidth=.37;c.stroke();
  }
  if(!q.hp){if(big)discs(c,q.x,q.z,1.73,'#405d65');continue}
  const color=team[q.side];
  if(core||q.j===0){
   const draw=(n,fill)=>{c.fillStyle=fill;c.fillRect(-n,-n,n*2,n*2)};
   c.save();c.translate(q.x,q.z);c.rotate(Math.PI*.25);
   draw(k*.86+.54,ink);draw(k*.86,color);c.restore();
   if(core)discs(c,q.x,q.z,1.56,milk);
   else if(def)words(c,q.x,q.z,'高',3.94,ink);
  }else badge(c,q.x,q.z,k,color,def?(q.j===2?'外':'二'):'');
 }
 if(!big||field)for(const q of s.wild){
  if(q.site.minor)continue;
  const {x,z}=q.home,{grant,code,owner}=q.site;
  const time=countdown(s,q),known=knownCamp(s,q);
  const active=s.shuttle?.end>s.t&&code==='ferry';
  if(!owner&&!time&&known==='gone'&&!active)continue;
  const rr=q.boss?3.59:grant?2.54:!owner?2.25:big?1.78:1.32;
  const color=active?'#97ffd5':grant==='blue'?blue:grant==='red'?coral:!owner?'#ffe998':'#ffd071';
  const clue=active?'⇄':q.boss?q.art==='crab'?'蟹':'炉':code==='coin'?'金':code==='ferry'?'钟':grant==='blue'?'蓝':grant==='red'?'红':'';
  if(time&&!active){
   discs(c,x,z,rr+.64,ink);discs(c,x,z,rr,'#3c5869');
   if(big&&(grant||!owner))words(c,x,z,time,Math.min(3.12,rr),milk);
   else if(grant||q.boss)discs(c,x,z,rr*.48,color);
  }else{
   badge(c,x,z,rr,color,(big||active)&&clue);
   if(known==='unknown'){
    discs(c,x,z,rr*.68,ink);
    if(grant&&big)words(c,x,z,clue,rr*.99,color);
   }
  }
 }
 if(road||field||cover){
  const g=activeGate(s,s.p);
  if(g)badge(c,g.entry.x,g.entry.z,2.58,'#75ffc0','›');
 }
 if(field){
  const steps=chart(s),col=s.track==='red'?'#ff9763':'#69dfff';
  for(let i=1;i<steps.length;i++){
   const a=steps[i-1].home,b=steps[i].home,row=[a,...route(a,b)];
   path(c,row,1.37,'#102d36b3');path(c,row,.78,'#fff6bd',[.72,1.52]);
  }
  steps.forEach((q,j)=>badge(c,q.home.x,q.home.z,3.48,col,String(j+1)));
 }
 if(big&&layer==='ports'){
  for(const q of s.stuff)if(q.hp)rect(c,{...q,w:1.37,h:1.37},'#ffdb8b');
  for(let i=0;i<jumps.length;i++){
   const a=landmark(i);
   if(dist(p,a)<=5.75)discs(c,a.x,a.z,4.95,'#79ffcf');
   badge(c,a.x,a.z,3.7,'#ffe29a',String(i+1));
  }
 }
 if(road)for(const [x,z,title]of [[-53,7,'对抗路'],[0,0,'中路'],[52,7,'发育路'],[-12,-13,'河道'],[-33,9,'蓝区'],[8,34,'红区']]){
  const width=title.length*3.7+3;
  c.fillStyle='#082236e6';c.fillRect(x-width/2,z-2.88,width,5.76);words(c,x,z,title,3.55);
 }
 if(!road&&!field)for(const u of s.scouts||[])if(u.expires>s.t&&s.known(u)){
  if(cover)discs(c,u.x,u.z,10,'#ffd75351');
  badge(c,u.x,u.z,2.18,u.hp?team[u.side]:'#bca86d','◉');
 }
 if(!big||cover||def){
  for(const q of s.troops)if(q.hp&&s.known(q))discs(c,q.x,q.z,q.siege?1.75:1.02,team[q.side]);
  for(const q of s.rivals)if(q.hp&&!q.station&&s.known(q))badge(c,q.x,q.z,1.83,team[q.side]);
 }
 if(!big&&s.match&&s.jungle&&s.track&&s.p.level<4){
  const next=chart(s).find(q=>!countdown(s,q)||s.seconds<30);
  if(next)badge(c,next.home.x,next.home.z,2.54,'#fffaca','!');
 }
 if(!big||layer!=='ports'&&!field){
  c.translate(p.x,p.z);c.rotate(Math.atan2(p.d.z,p.d.x));
  c.beginPath();c.moveTo(7.8,0);c.lineTo(1,3.19);c.lineTo(1,-3.19);c.fillStyle='#efffe6';c.fill();
  discs(c,0,0,4.26,ink);discs(c,0,0,3.47,'#f4ffde');discs(c,0,0,2.54,'#13bb84');
 }else if(layer!=='ports'||jumps.every((_,i)=>dist(p,landmark(i))>5.75))badge(c,p.x,p.z,1.37,'#91ffda');
 c.restore();
}
