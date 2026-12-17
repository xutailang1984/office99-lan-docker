// Export the garden's own prop animation as indexed MultiMesh transforms.
// Local +X points along the resolved cast. Travelling props are sampled at
// the origin: the viewer supplies their *actual* endpoints on each release.
import {deflateSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {HEROES} from '../../server/moba/catalog.mjs';
import {motifs} from '../lineup/signature.js';
import {cases,windup,showEffect} from '../lineup/effects.mjs';
import {HZ,at} from '../../server/moba/combat.mjs';
import {white,gold,mint,ice} from '../lineup/palette.mjs';
const {cos,sin,PI}=Math;
const a=at(0,0),d=at(1,0);
const tint=id=>parseInt(HEROES[id].color.slice(1),16);
const putU32=x=>{const b=Buffer.alloc(4);b.writeUInt32LE(x);return b};
const srgb=x=>((x/255)<=.04045?x/3294.6:((x/255+.055)/1.055)**2.4);
function batch(low){
 const layers=[[],[],[],[]];
 function solid(x,y,z,w,h,l,c,yaw=0,o=1,roll=0,layer=o>=.998?0:1){
  if(o<.011||Math.min(w,h,l)<.001)return;
  const u=cos(yaw),v=sin(yaw),s=sin(roll),r=cos(roll);
  // Godot consumes a 3x4 row-major affine matrix followed by linear RGBA.
  const row=[u*r*w,-u*s*h,v*l,x, s*w,r*h,0,y, -v*r*w,v*s*h,u*l,z,
   srgb((c>>>16)&255),srgb((c>>>8)&255),srgb(c&255),Math.min(1,o)];
  if(layer===2)row.splice(0,12,u*w,-v*h,0,x, 0,0,-1,y, -v*w,-u*h,0,z);
  assert(row.every(Number.isFinite)&&Number.isFinite(c),'Invalid FX transform');
  layers[layer].push(...row);
 }
 function halo(x,y,z,w,h,c,o=.5){solid(x,y,z,w,h,1,c,0,o,0,3)}
 function floor(x,y,z,w,h,c,o=.5,_mode=0,yaw=0){
  solid(x,Math.max(.041,y),z,w,h,1,c,-yaw,o,0,2);
 }
 function sparks(x,y,z,u,c,n=8,s=1){
  halo(x,y,z,s*3.21,s*2.95,c,.65*(1-u)**3);
  for(let i=0;i<n;i++){
   const a=2.4*i,l=s*(.32+u*(.95+.36*sin(7*a))),r=(1-u)*.12+.03;
   solid(x+cos(a)*l,y+s*(2.4+(i%5)*.48)*u-3.2*s*u*u,z+sin(a)*l,
    r*1.27,r,r,i%3?c:white,a,1,i*2+u*6);
  }
 }
 const painter={cheap:low,box:solid,glow:solid,halo,floor,sparks,shadow(){}};
 return {layers,painter,fx:motifs(painter,low)};
}
const items={
 stamp:['printer',1.03],stampSmall:['printer',.69,{type:'stamp',small:true}],push:['printer',.55,{},4],
 tear:['printer',.41],carbon:['printer',.49],screen:['lecturer',.72],slide:['lecturer',.63,{delta:1.11}],
 slice:['lecturer',.59],freeze:['lecturer',.62],fold:['stapler',.69],unfold:['stapler',.61],
 pressrun:['stapler',1.02],paper:['stapler',.32],snap:['archer',.22],binder:['archer',.48],
 fan:['archer',.46,{},4.2],arrow:['archer',.69],claspHit:['archer',.68],rebound:['archer',.3],
 parcel:['courier',.52],boxopen:['courier',.46],burst:['courier',.81],solo:['courier',.38],
 twist:['mechanic',.51,{n:3.8}],returnSwing:['mechanic',.51,{type:'twist',j:1,n:4.8}],
 jet:['mechanic',.88,{n:5.5}],steam:['mechanic',.44,{type:'jet',n:2}],break:['mechanic',.58],
 coffee:['barista',.82],cup:['barista',.3],pass:['barista',.68],heal:['barista',.76],
 radio:['broadcaster',.79],radio2:['broadcaster',.79,{type:'radio',j:1}],unlock:['broadcaster',.75],
 haste:['broadcaster',.52],syllables:['broadcaster',.57],echo:['broadcaster',.79],
 brace:['guardian',.66],crush:['guardian',.99],shield:['guardian',.42],stop:['guardian',.51],
 split:['custodian',1.13],sweep:['custodian',.52,{},6],returnMop:['custodian',.52,{type:'sweep',j:1},6],
 block:['custodian',.54],out:['mechanic',.65],win:['stapler',.86]
};
for(const [id,styles] of Object.entries({guardian:['ram'],courier:['rush','urgent','back'],
 archer:['leap'],mechanic:['slide','recoil']})){
 for(const style of styles)items['step_'+style]=[id,.48,{type:'step',style}];
}
export function bakeMotifs(low=false){
 const clips={},blocks=[];
 let offset=0;
 function add(key,seconds,render,fps=30){
  const count=Math.max(1,Math.round(seconds*fps));
  const frames=[];
  let peak=0;
  for(let i=0;i<count;i++){
   const b=batch(low),u=(i+.38)/count;
   render(b,u);
   const frame=[];
   for(const layer of b.layers){
    const n=layer.length/16;
    peak=Math.max(peak,n);
    frame.push(n?[offset,n]:[]);
    if(n){
     const bytes=Buffer.alloc(layer.length*4);
     layer.forEach((v,k)=>bytes.writeFloatLE(v,k*4));
     blocks.push(bytes);offset+=bytes.length;
    }
   }
   frames.push(frame);
  }
  assert(peak>0&&peak<=180,'No visible or oversized clip '+key+' '+peak);
  clips[key]={seconds,frames};
 }
 for(const [key,[id,seconds,extra,length=0]] of Object.entries(items)){
  const data={type:key,a,d,b:at(length,0),j:0,round:0,...extra,from:0,to:seconds*HZ};
  add(key,seconds,({fx,painter},u)=>showEffect(painter,fx,data,u*data.to,tint(id),low));
 }
 for(const [id,h]of Object.entries(HEROES)){
  const c=tint(id),melee=!h.basic.speed;
  for(const j of [1,2,3]){
   if(melee)add('melee_'+id+j,.45,({fx,painter},u)=>
    showEffect(painter,fx,{type:'melee',a,d,b:at(2,0),style:id,j,from:0,to:1},u,c,low));
  }
  for(const j of [1,3]){
   add('contact_'+id+j,.42,({fx,painter},u)=>
    showEffect(painter,fx,{type:'contact',a,d,style:id,j,from:0,to:1},u,c,low));
  }
  if(!melee)add('shot_'+id,.32,({fx,painter},u)=>
   showEffect(painter,fx,{type:'strike',a,b:a,d,style:id,from:0,to:1},u,c,low));
  for(const [slot,key]of ['attack','q','e','r'].entries()){
   const def=slot===0?h.basic:h.skills[key],end=def.wind*HZ;
   add('wind_'+id+'_'+key,def.wind,({fx,painter},u)=>
    windup(painter,{p:a,t:end*u},{a,b:a,d,start:0,until:end,id,slot},fx,c));
  }
 }
 for(const [kind,id]of Object.entries({screen:'lecturer',desk:'stapler',road:'stapler',ticket:'courier',
    pin:'archer',copy:'printer',guard:'guardian',corner:'mechanic',board:'custodian',dry:'custodian'})){
  const still=['screen','desk','road','copy','guard','board'].includes(kind);
  const mark={a,d,n:kind==='road'?4:6,w:3.6,start:-40,ready:-10,end:4000,high:true};
  add('zone_'+kind,still?.04:1.5,({fx,painter},u)=>{
   const sim={id,marks:{[kind]:kind==='dry'?[mark]:mark},t:u*45,p:a,everyone:[],gauge:0,atDesk:()=>false};
   cases(painter,sim,fx,tint(id));
  },still?20:16);
 }
 // Lightweight feedback for the server-only neutral attacks.
 add('smite',.5,({fx},u)=>{fx.burst(0,.7,0,u,gold,1.43);fx.clasp(0,.57+4*(1-u)**5,0,u*2,gold,1-u**3)});
 add('blink',.44,({fx},u)=>fx.burst(0,.4,0,u,ice,1.24));
 add('slam',.64,({fx},u)=>{fx.burst(0,.35,0,u,0xff9944,2.7,12);fx.paper(0,0,u,gold,1.43)});
 add('signal',.67,({fx},u)=>fx.riff(0,0,u,mint));
 const data=Buffer.concat(blocks);
 const table=Buffer.from(JSON.stringify(clips));
 const bytes=Buffer.concat([putU32(table.length),table,putU32(data.length),deflateSync(data,{level:9})]);
 return {bytes,clips,size:data.length};
}
