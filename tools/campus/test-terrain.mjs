// Draw the delivered WebGL geometry, then move by whole framebuffer pixels
// so we can compare the very same world samples. Ignore animated units and HUD.
// A moving-canvas screenshot or an FPS measurement alone cannot test this.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,uri,out,playable} from './chrome.mjs';

function terrainProbe(tier){
 const {view:v}=office99;
 office99.freeze();
 const show=new Set(v.yard.list.map(g=>g.o));
 for(const q of v.scene.children)if(!q.isLight&&q!==v.yard.sun.target&&!show.has(q))q.visible=false;
 v.tier=tier;
 v.renderer.shadowMap.enabled=tier===2;
 const W=1440,H=900,span=32,pitch=.918,x=-35.8,z=8.85;
 v.resize(W,H,1);
 const target=document.createElement('canvas'),source=v.renderer.domElement;
 target.width=W;target.height=H;
 const ctx=target.getContext('2d',{willReadFrequently:true});
 const boxes=[
  ['right',1040,94,148,315],['bottom',352,489,460,220],
  ['blue cabinet',859,635,430,203],['flag and rim',925,109,121,145],
  ['top cabinet',615,67,368,153],['grass',1065,406,117,140]
 ];
 const rows=boxes.map(([name,, ,w,h])=>({name,area:w*h,peak:0,changed:0,strong:0,worst:0,pairs:0}));
 let visible=0,old=[];
 const dx=6,dy=3;
 for(let i=-12;i<=12;i++){
  v.camera(x+i*dx*span/W,z+i*dy*span/W/Math.sin(pitch),span,.83,0,pitch);
  v.renderer.render(v.scene,v.cam);
  // Integer translation, no CSS resize, resampling, or lossy encode.
  ctx.drawImage(source,i*dx,i*dy);
  for(const [j,[,left,top,w,h]]of boxes.entries()){
   const a=ctx.getImageData(left,top,w,h).data,b=old[j],r=rows[j];
   if(b){
    let changed=0,strong=0;
    for(let k=0;k<a.length;k+=4){
     const d=Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]));
     if(d>32)changed++;
     if(d>64)strong++;
     if(d>r.worst)r.worst=d;
    }
    r.changed+=changed;r.strong+=strong;r.peak=Math.max(r.peak,changed);r.pairs++;
   }else{
    // Missing geometry must not look like a perfectly stable surface.
    let lo=255,hi=0;
    for(let k=0;k<a.length;k+=4){lo=Math.min(lo,a[k]);hi=Math.max(hi,a[k])}
    if(hi-lo>=55)visible++;
   }
   old[j]=a;
  }
 }
 return {tier,visible,boxes:boxes.length,shadows:v.yard.sun.castShadow,rows,gl:v.renderer.getContext().getError()};
}

const file=process.argv[2]||playable,baseline=!!process.argv[2];
const label=(baseline?'previous-':'')+'garden-surfaces',report=[];
await local(async p=>{
 await p.setViewportSize({width:1440,height:900});
 await p.goto(uri(file));
 await p.waitForFunction(()=>window.office99?.sim.t>=1);
 for(const tier of [2,1,0]){
  const r=await p.evaluate(terrainProbe,tier);
  report.push(r);
  fs.writeFileSync(out+'/'+label+'.json',JSON.stringify(report,null,2)+'\n');
  console.log(tier,r.visible,'regions',r.rows.map(q=>q.name+'='+q.changed+'/'+q.strong).join(' '));
  if(!baseline){
   assert.equal(r.gl,0);assert.equal(r.visible,r.boxes);assert.equal(r.shadows,tier===2);
   for(const q of r.rows){
    assert.equal(q.pairs,24);
    // Permit isolated MSAA edge differences across GPUs. Coherent strips
    // and patches, or sustained changes at a seam, must fail the test.
    assert.ok(q.peak<=8&&q.changed<=48&&q.strong<=6,JSON.stringify(q));
   }
  }
 }
},label);
