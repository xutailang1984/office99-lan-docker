// Freeze simulation and animation, then pan the live renderer by exact
// framebuffer pixels. Include forts, heroes, ambient props and their shadows.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,out,playable,uri} from './chrome.mjs';

function pan({tier,span}){
 office99.freeze();
 const {sim:s,view:v}=office99;
 const W=1120,H=700,pitch=.918,scale=W/span,dx=8,dy=4,m=9;
 const w=W-2*dx*m-6,h=H-2*dy*m-6,ox=(W-w)>>1,oy=(H-h)>>1;
 const target=document.createElement('canvas');
 target.width=W;target.height=H;
 const ctx=target.getContext('2d',{willReadFrequently:true});
 v.tier=tier;v.renderer.shadowMap.enabled=tier===2;
 v.resize(W,H,1);
 const source=v.renderer.domElement;
 const points=s.forts.map(f=>[f.id,f.x,f.z]);
 points.push(['nw',-56,-56],['mid',0,0],['se',56,56],['west',-35.8,8.85],['east',35.8,-8.85],['approach1',-11,-10],['approach2',11,10],
  ['pool1',-20,-30],['pool2',20,30],['blue',-30.85,-8.1],['red',8.8,31.45],
  ['door',30.4,48.91],['high',-34.4,34.6],['clock',-48,-48],['coin',48,48]);
 return points.map(([id,x,z])=>{
  v.draw(s,null,[x,z,span,.83,0,pitch,true]);
  let prev,peak=0,visible=0,strong=0,patch=0,edge=0;
  for(let i=-m;i<=m;i++){
   v.camera(x+i*dx/scale,z+i*dy/scale/Math.sin(pitch),span,.83,0,pitch);
   v.renderer.render(v.scene,v.cam);ctx.drawImage(source,i*dx,i*dy);
   const a=ctx.getImageData(ox,oy,w,h).data;
   if(prev){
    let n=0,c=0,cluster=0;
    const last=new Uint8Array(w);
    for(let k=0,j=0;j<a.length;j+=4,k++){
     const delta=Math.max(Math.abs(a[j]-prev[j]),Math.abs(a[j+1]-prev[j+1]),Math.abs(a[j+2]-prev[j+2]));
     if(delta>64)n++;
     // A single sample on an antialiased edge can change. Look for
     // connected areas and strips as well as large colour changes.
     const col=k%w;
     if(delta>32){c++;cluster+=last[col];last[col]=1}else last[col]=0;
    }
    edge=Math.max(edge,c);patch=Math.max(patch,cluster);peak=Math.max(peak,n);strong+=n;
   }else{
    let lo=255,hi=0;for(let j=0;j<a.length;j+=16){lo=Math.min(lo,a[j]);hi=Math.max(hi,a[j])}
    visible=hi-lo;
   }
   prev=a;
  }
  return {id,x,z,visible,peak,strong,patch,edge,gl:v.renderer.getContext().getError(),pairs:m*2,area:w*h};
 });
}
const source=process.argv[2]||playable,old=!!process.argv[2],rows=[];
const label=(old?'previous-':'')+'league-surfaces';
await local(async p=>{
 await p.setViewportSize({width:1120,height:700});
 await p.goto(uri(source)+'?hero=printer&mode=match');
 await p.waitForFunction(()=>window.office99?.sim.match&&office99.sim.t>=2);
 for(const tier of [2,1,0])for(const span of [26.24,34.112]){
  const points=await p.evaluate(pan,{tier,span});
  rows.push({tier,span,points});
  fs.writeFileSync(out+'/'+label+'.json',JSON.stringify(rows,null,1));
  const max=k=>Math.max(...points.map(row=>row[k]));
  console.log(tier,span,points.length,max('strong'),max('peak'),max('patch'),max('edge'));
 }
},label);

if(!old)for(const row of rows){
 assert.equal(row.points.length,35);
 for(const a of row.points){
  assert(a.visible>70&&a.gl===0&&a.pairs===18);
  // Ignore isolated MSAA edge samples, not a flashing window or a
  // moving shadow patch. Totals and peak counts are per location.
  assert(a.peak<20&&a.strong<100&&a.patch<100&&a.edge<800,JSON.stringify(a));
 }
}
