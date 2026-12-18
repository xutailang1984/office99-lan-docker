import {smiteDamage} from '../../server/moba/progression.mjs';
import {clamp,dist,HZ,at} from '../lineup/practice.js';
import {barrier} from '../../server/moba/combat.mjs';
import {solid,teamInk} from './battle.js';
const {sin,cos,min,max,abs,floor,PI}=Math;
const face='"PingFang SC","Noto Sans CJK SC",sans-serif';
const team={ally:'#56cdff',bot:'#ff7059',neutral:'#ffcc5b',test:'#fbdf94'};
const types={heavy:'#ffe28a',ad:'#fff9db',ap:'#d9daff',bonus:'#ffd588',enemy:'#ffad98',health:'#7ef8af',true:'#fff6d1'};
const circle=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()};
const bar=(c,x,y,w,h,col,r=2)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
export {mapOn as drawRadar} from './cartography.js';
export function bars(c,v,s,{film=false,stats=true}={}){
 const w=v.w,h=v.h;
 const tiny=!film&&(w<660||h<520),unit=film?1.38:tiny?.85:1;
 const k=film?unit*clamp(24/v.span,.78,1.23):clamp(w/v.span/51,.56,1.19);
 c.textAlign='center';c.textBaseline='middle';
 const text=(x,y,str,scale,col,heavy=780)=>{
  c.font=heavy+' '+Math.round(scale)+'px '+face;c.lineJoin='round';c.lineWidth=scale*.24;c.strokeStyle='#0c2537da';
  c.strokeText(str,x,y);c.fillStyle=col;c.fillText(str,x,y);
 };
 for(const u of v.visible){
  if(!u.hp)continue;
  const self=u===s.p,crew=u.kind==='hero',chosen=s.selected===u||s.preferred===u,gate=solid(u),prop=u.kind==='prop';
  const hit=s.t-u.hit,show=self||chosen||hit<52||u.hp<u.max*.999&&!u.station||crew||gate||u.site||u.kind==='scout'||u.kind==='camp';
  const rig=v.rigs.get(u.id);
  const top=crew?(self?(u.art==='broadcaster'?4.03:3.53):u.art==='broadcaster'?3.36:3.09):(rig.top||1.6)*(u.siege?1.24:u.final?1.16:1)+(gate?.77:u.kind==='scout'?3.13:u.art==='gull'?.58:.22);
  const {x,y}=v.point(u,top);
  if(x<-30||x>w+30||y<-4||y>h+38)continue;
  if(prop&&!chosen&&hit>=52&&u.hp===u.max||!show){
   if(prop&&!film&&dist(s.p,u)<13){
    c.save();c.translate(x,y);c.rotate(.785);
    bar(c,-4*k,-4*k,8*k,8*k,'#4e412fba',1.8);bar(c,-2.39*k,-2.39*k,4.78*k,4.78*k,'#ffdb6b',.9);c.restore();
   }
   continue;
  }
  const barW=(self?87:u.boss?101:crew||gate?68:prop?39:35)*k,barH=(self?8:crew||gate||u.boss?6:4)*k;
  const punish=s.jungle&&s.cooldown(4)===0&&u.kind==='camp'&&(u.site?.grant||u.boss)&&u.hp<=smiteDamage(s.level)&&!u.back&&dist(s.p,u)<=10&&s.visible(s.p,u);
  const health=clamp(u.hp/u.max,0,1),col=self?'#76fac0':punish?'#ffffff':team[u.side];
  const left=x-.5*barW,pad=1.91*k;
  bar(c,left-pad,y-pad,barW+pad*2,barH+pad*2,'#061d2fe6',3*k);
  if(hit<10)bar(c,left,y,barW*min(1,health+.18*(1-hit/10)),barH,'#ffe1b4',2*k);
  bar(c,left,y,max(1.2,barW*health),barH,hit<2?'#fff7dd':col,1.6*k);
  const guard=(u.shield||0)+barrier(u,s.t);
  if(guard>0)bar(c,left,y-3.8*k,barW*min(1,guard/u.max),2.8*k,'#88f5ff',1);
  if(u.kind==='scout')for(let n=1;n<3;n++)bar(c,left+barW*n/3,y,1.3,barH,'#061d2f',0);
  if(crew||gate)for(let n=1;n<4;n++)bar(c,left+barW*n/4,y,1,barH*.55,'#0b203963',0);
  if(crew||u.boss||chosen){
   const ally=u.side==='ally',y0=y+barH*.5;
   circle(c,left-8.8*k,y0,6.94*k,'#0a2638');
   if(ally&&!self){bar(c,left-13*k,y0-1.33*k,8*k,2.65*k,col,1);bar(c,left-10.2*k,y0-4*k,2.5*k,8*k,col,1)}
   else if(self)circle(c,left-8.7*k,y0,3.83*k,col);
   else {c.save();c.translate(left-8.8*k,y0);c.rotate(.785);bar(c,-3.46*k,-3.46*k,6.92*k,6.92*k,col,.87);c.restore()}
  }
  const threat=gate&&u.aggro===s.p&&s.p.hp>0;
  const status=u.jammedUntil>s.t?'停火':threat?'锁定你':s.status(u);
  let caption=self&&u.hidden?(u.spotted>s.t?'已暴露':'草中'):status||
   (u.back?'归巢':punish?'可惩戒':u.kind==='scout'?'巡园鸥':u.siege?'重装运输兵':u.escort?'加急运输兵':
    chosen||u.boss||u.site?.grant||u.site?.zone==='side'||gate?u.title+(s.jungle&&u.kind==='camp'?' '+Math.ceil(u.hp):''):'');
  if(self&&s.id==='custodian'){
   bar(c,left,y+11*k,barW,4.1*k,'#192b38d9',1);
   if(s.meter>0)bar(c,left,y+11*k,barW*s.meter,4.1*k,s.charged?'#ffe15b':'#5cfce7',1);
  }else if(self&&s.gauge>0){
   const n=({mechanic:6,stapler:5,lecturer:10})[s.id]||3,w=min(13*k,barW/n);
   for(let i=0;i<n;i++)bar(c,x+(i-n*.5)*w,y+11*k,w-1.5*k,4.08*k,i<s.gauge?'#ffdd75':'#192b38bb',1);
  }
  if(caption&&(!tiny||status||chosen||u.boss||punish||self))text(x,y-11.3*k,caption,Math.max(tiny?10:11,(film?13:12.5)*k),threat?'#ffad79':status?'#ffe68d':chosen?'#fff3b3':'#f5ffed');
 }
 if(!stats)return;
 const stack=[];
 for(const a of s.aura){
  if(a.type!=='text'||!a.a||!v.near(a.a))continue;
  const f=clamp(((v.frame?.time??s.t)-a.from)/(a.to-a.from),0,1);
  if(f>.97)continue;
  const pos=v.point(a.a,1.57),isDamage=['heavy','ad','ap','true','enemy'].includes(a.kind);
  const heavy=a.kind==='heavy'||parseInt(String(a.text).replace('✧',''),10)>=220;
  const sign=(a.target||1)%2===0?1:-1;
  let x=pos.x+sign*(isDamage?.94:-.79)*(27+18*f)*k,y=pos.y-(8+49*f+11*sin(f*PI))*k;
  for(let j=0;j<3&&stack.some(e=>abs(e.x-x)<37*k&&abs(e.y-y)<22*k);j++)y-=21*k;
  stack.push({x,y});
  c.save();c.globalAlpha=clamp((1-f)*3.7,0,1);
  text(x,y,String(a.text),(heavy?26:isDamage?20:16)*unit*(1+.21*sin(PI*min(1,4*f))),types[a.kind]||'#fff1bd',840);c.restore();
 }
}
