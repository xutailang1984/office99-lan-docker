// Export the garden's own prop animation as indexed MultiMesh transforms.
// Local +X points along the resolved cast. Travelling props are sampled at
// the origin: the viewer supplies their *actual* endpoints on each release.
import {deflateSync,inflateSync} from 'node:zlib';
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
// Keep moving accents centred at (0,0). The runtime uses the true cast
// distance, facing and lifetime from the server, including moving targets.
const items={};
const sets={
 stapler:'unwind foldout clipMine minePop deploy breech shell burstBox win',
 archer:'splitBow skylight rain sail skiff unfurl',
 printer:'inkWave inkHit wax writ stack seal imprint',
 lecturer:'lens shard film develop eddy lampBreak iris radiance glint',
 courier:'thrust cut rush voltaic shift',
 mechanic:'ratchet wrench stomp piston steam break out',
 guardian:'file gag unlockCab orbit verdict sealFloor shield',
 custodian:'sweep rev ignition flotilla landing wash broom buffet',
 barista:'kettle tray vice cupSlam rotate jam',
 broadcaster:'quiet petal dome hush chime heal unlock updraft deny'
};
const lengths={lampBreak:.6,clipMine:.42,skiff:.41,shell:.58,thrust:.31,seal:.4,lens:.43,develop:.56,
 radiance:.38,glint:.37,rain:.7,unfurl:.87,verdict:.93,stomp:.85,voltaic:.86,
 stamp:.69,slip:.43,hush:1.24,dome:1.5,jam:1.2,shield:.57,orbit:.94,deploy:.88};
for(const [id,keys] of Object.entries(sets)){
 for(const key of keys.split(' ')){
  const count=['lens','shard','seal','imprint','thrust','glint'].includes(key)?5:key==='shift'?3:key==='chime'?2:1;
  for(let j=0;j<count;j++)items[key+(j?j:'')]=[id,lengths[key]||.68,{type:key,j:key==='shift'?j+1:j}];
 }
}
for(const [id,styles] of Object.entries({guardian:['verdict','pounce'],courier:['rush','drop'],
 stapler:['deploy'],mechanic:['hammer'],custodian:['plunge','hurdle']})){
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
    showEffect(painter,fx,{type:'contact',a,d,style:id,j,heavy:j===3,from:0,to:1},u,c,low));
  }
  if(!melee)for(let j=0;j<(id==='archer'?3:1);j++){
   add('shot_'+id+(j?j:''),.32,({fx,painter},u)=>
    showEffect(painter,fx,{type:'strike',a,b:a,d,style:id,j,from:0,to:1},u,c,low));
  }
  for(const [slot,key]of ['attack','q','e','r'].entries()){
   const def=slot===0?h.basic:h.skills[key],end=def.wind*HZ;
   add('wind_'+id+'_'+key,def.wind,({fx,painter},u)=>
    windup(painter,{p:a,t:end*u},{a,b:a,d,start:0,until:end,id,slot},fx,c));
  }
 }
 for(const [kind,id]of Object.entries({belt:'stapler',traps:'stapler',fan:'archer',
    show:'lecturer',vortex:'lecturer',orbit:'guardian',seal:'guardian',spin:'barista',
    dream:'broadcaster',fleet:'custodian',knock:'guardian',redline:'mechanic'})){
  const period=kind==='spin'?1:kind==='orbit'?Math.PI*2/3.98:1.5;
  const p={...a,hp:1,d};
  const variants=kind==='belt'?8:kind==='show'?2:1;
  for(let v=0;v<variants;v++){
   const mark={a,d,start:kind==='spin'||kind==='orbit'?0:-45,end:4000,ammo:8-v};
   const marks={[kind]:kind==='traps'?[mark]:mark};
   add('zone_'+kind+(v?v:''),period,({fx,painter},u)=>{
    cases(painter,{id,offline:!v,marks,t:u*period*HZ,p},fx,tint(id));
   },kind==='belt'?8:kind==='spin'||kind==='show'?30:20);
  }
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

// zlib output is platform-specific. Keep the exact clip index, timing,
// transform bytes and lengths as the contract for editor and tier builds.
export function verifyMotifs(actual,expected){
 const label='Run node tools/moba/sync-data.mjs to export spell clips';
 const offset=8+expected.readUInt32LE(0);
 assert(actual.subarray(0,offset).equals(expected.subarray(0,offset)),label);
 const size=expected.readUInt32LE(offset-4);
 const frames=b=>{
  const {buffer,engine}=inflateSync(b.subarray(offset),{maxOutputLength:size,info:true});
  assert.equal(engine.bytesWritten,b.length-offset,label);
  assert.equal(buffer.length,size,label);
  return buffer;
 };
 assert(frames(actual).equals(frames(expected)),label);
}
