// The 99th floor sky garden. A quiet, shaded slate arena surrounded by
// warm shop windows, late-afternoon skyline, planters and office equipment.
import * as T from 'three';
import {paving} from './deck.js';
const palette={
 printer:[0xe9506d,0x95365d,0xffc76b],lecturer:[0x866bea,0x5c4099,0x9ae7ff],
 stapler:[0xf58433,0x9f5627,0xffeb94],archer:[0x6fba3b,0x427055,0xceffa0],
 courier:[0x19b7ab,0x137384,0xffbea0],mechanic:[0xe77432,0x954525,0xffeb98],
 barista:[0xf47288,0xb24864,0xffdf9b],broadcaster:[0xc671dc,0x61357e,0xffca71],
 guardian:[0x417ee7,0x284e93,0xa1e4ff],custodian:[0x209a98,0x186773,0xa2ffdf]
};
const geometry=new T.BoxGeometry(1,1,1);
export function lightGarden(scene,indoor=false){
 const sun=new T.DirectionalLight(0xffe8bd,2.34),rim=new T.DirectionalLight(0xe4faff,1.43);
 sun.position.set(-5,9,3.3);rim.position.set(3.8,5,-8);
 scene.add(new T.HemisphereLight(0xfff8f5,0xa2a8d2,1.65),sun,rim);
 return sun;
}
// Build a common material atlas into 3D instances once, independent of the actor.
export function garden(scene,{half=6.87,depth=5.45,wide=false}={}){
 const solid=new T.MeshLambertMaterial({flatShading:true});
 const unlit=new T.MeshBasicMaterial({toneMapped:false});
 const post=new T.InstancedMesh(geometry,solid,6000);
 const lit=new T.InstancedMesh(geometry,unlit,5000);
 const fine=new T.InstancedMesh(geometry,solid,5000);
 for(const m of [post,lit,fine]){m.count=0;m.frustumCulled=false;scene.add(m)}
 const matrix=new T.Object3D(),cc=new T.Color(),theme=[];
 let seed=95042;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const pick=a=>a[Math.floor(rand()*a.length)];
 const gray=0x354967,edge=0x668097,ink=0x243954,cream=0xffedbf,gold=0xf3ac50,rose=0xe26970;
 function put(o,x,y,z,w,h,d,c,yaw=0,roll=0,pitch=0){
  if(o.count>=o.instanceMatrix.count)throw Error('Garden instance pool too small');
  matrix.position.set(x,y,z);matrix.rotation.set(pitch,yaw,roll,'YXZ');matrix.scale.set(w,h,d);matrix.updateMatrix();
  o.setMatrixAt(o.count,matrix.matrix);o.setColorAt(o.count,cc.set(c));o.count++;
 }
 const box=(...p)=>put(post,...p),G=(...p)=>put(lit,...p),F=(...p)=>put(fine,...p);
 function banner(slot,...p){
  const count=post.count;box(...p);theme.push([count,slot]);
 }
 // A physical ledge separates the neutral play surface from the warmer foliage.
 box(0,-.539,0,(half+1.7)*2,.83,(depth+1.26)*2,ink);
 const mat=paving(half,depth);
 const panels=new T.InstancedMesh(geometry,mat,wide?420:248);
 panels.frustumCulled=false;panels.count=0;panels.receiveShadow=true;
 // Slate runs meet flush. The ground light field contains shade and leaf shadows only.
 const tx=wide?1.34:1.032, tz=wide?1.04:.866;
 const vx=Math.ceil((half+.22)/tx),vz=Math.ceil((depth+.2)/tz);
 const south=new T.Color(0x152e50),north=new T.Color(0x315275),light=new T.Color(0x6481a7);
 const cold=new T.Color(0x203855);
 const ox=half/vx,oz=depth/vz;
 for(let v=-vx;v<vx;v++) for(let j=-vz;j<vz;j++){
   const x=(v+.5)*ox,z=(j+.5)*oz,rx=x/half,rz=z/depth;
   const shade=1-Math.min(1,Math.max(0,1-(1-Math.max(Math.abs(rx),Math.abs(rz)))*5))*.33;
   const f=Math.sin(.69*z-.43*x+.42)*.55+.57;
   cc.copy(cold).lerp(north,Math.min(1,(1-rz)*.48+.1)).lerp(light,.085+.05*rand());
   if(f>.93&&rz<.35)cc.lerp(light,.056);
   cc.multiplyScalar(1.03-.24*rx*rx-.17*rz*rz);
   if(Math.abs(rz)>.83||Math.abs(rx)>.845)cc.lerp(south,.33);
   cc.multiplyScalar((.969+.051*rand())*shade);
   put(panels,x,-.085,z,ox-.0011,.166,oz-.0011,cc);
 }
 scene.add(panels);
 for(const s of [-1,1]){
   const pz=s*depth;
   box(0,-.04,pz,half*2+.32,.158,.21,gray);
   for(let j=0;j<10;j++){
    const x=(j-4.5)*.2*half;
    box(x,.102,pz+s*.19,half*.197,.227,.465,0x52728b);
    box(x,.232,pz+s*.186,half*.197,.093,.487,0x7f919c);
    if(j===1||j===8||j===4||j===5){
      box(x,.126,pz-s*.06,.47,.129,.129,0x36495c);
      G(x,.134,pz-s*.136,.297,.079,.052,0xffc582);
    }
   }
   for(let j=-4;j<=4;j++){
    const z=j*depth/4.48;
    box(s*half,.057,z,.315,.22,depth*.22,gray);
    box(s*half,.184,z,.328,.05,depth*.22,edge);
    if(j%2===0)G(s*(half-.176),.095,z,.046,.08,.37,0xffd47e);
   }
 }
 function planter(x,z,w,d,h=.47){
  box(x,h*.42,z,w,.87*h,d,0x31445d);
  box(x,h*.82,z,w+.04,.095,d+.04,0x97724d);
  box(x,h,z,w+.049,.113,d+.061,0xb9ac8d);
  box(x,h+.067,z,w-.091,.035,d-.078,0x604531);
  // Each sprig starts on the soil. Branch and leaf steps share a 64 mm grid.
  const nx=Math.max(2,Math.floor(w/.29)),nz=Math.max(2,Math.floor(d/.29));
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const q=.064,dx=x+q*Math.round((i-(nx-1)/2)*4.5),dz=z+q*Math.round((j-(nz-1)/2)*4.5);
    const n=2+Math.floor(rand()*4),leaf=h+.084+q*n;
    const c=pick([0x1f6562,0x325d52,0x2f7967,0x3d8162,0x498464]);
    box(dx,leaf-n*q*.5,dz,4*q,n*q,4*q,c);
    const dir=(i+j)%2?1:-1;
    box(dx+q*.5*dir,leaf+q,dz+q*.5,q*3,q*2,q*3,pick([0x6aa853,0x7bad61,0x4d9d67]));
    F(dx-1.5*q*dir,leaf+.5*q,dz-q*.5,q,1*q,q*3,0x94bc61);
    if((i+2*j)%4===1){
     const co=pick([0xffbc53,0xffdca1,rose,0xd75c66]);
     box(dx,leaf+q*2.5,dz,3*q,q,2*q,co);
     F(dx,leaf+q*3.5,dz,q,q,q,0xffd580);
    }
  }
 }
 function shrub(x,z,h,orange=false){
  const tint=orange?[0x8f4442,0xbc5241,0xdd743f,0xe99a48,0xffbd5d]:[0x1c5159,0x21675f,0x33825e,0x61a34f,0x9cc863];
  const q=.128,add=(dx,dy,dz,w,b,l,col,detail=false)=>(detail?F:box)(x+q*dx,h+q*dy,z+q*dz,q*w,q*b,q*l,col);
  box(x,h*.517,z,.256,h*1.12,.256,0x5a483d);
  for(const s of [-1,1])for(let j=0;j<3;j++)add(s*(j+1),j-1,0,2,2,2,0x805c45);
  for(const [dx,dy,dz,w]of [[0,1,0,9],[-4,2,0,6],[3,3,1,7],[-1,4,-3,8],[0,5,3,8],[1,6,-1,7],[-2,7,1,5]]){
   add(dx,dy,dz,w,3,w,tint[dy%2]);
   add(dx,dy+2.5,dz,w,2,w,tint[2+dy%2]);
   add(dx+.5,dy+4,dz-.5,w-1,1,w-1,tint[3+dy%2]);
   const spread=Math.floor((w-3)*.5);
   for(let i=0;i<3;i++){
    const ix=Math.round((rand()-.5)*spread*2),iz=Math.round((rand()-.5)*spread*2);
    add(dx+ix,dy+5,dz+iz,2,1,2,tint[4],true);
   }
  }
 }
 function lightpost(x,z){
  box(x,.98,z,.142,1.92,.142,ink);
  box(x,.44,z,.258,.88,.258,gray);
  box(x,1.86,z,.396,.208,.396,0xb79565);
  G(x,2.101,z,.267,.36,.267,cream);
  box(x,2.345,z,.408,.117,.41,0x30445e);
  box(x,2.454,z,.209,.119,.207,gold);
 }
 function duct(x,z){
  box(x,.622,z,1.29,.97,.74,0x8196a2);
  box(x,1.144,z,1.33,.138,.8,0xb6bcb4);
  box(x,.726,z+.379,.95,.58,.068,ink);
  for(let i=0;i<5;i++)box(x,.494+i*.113,z+.428,.92,.048,.054,0x50607a);
  F(x+.531,.774,z+.423,.083,.151,.034,0xf7bc6b);
 }
function counter(x,z){
  // Rooftop print kiosk. Warm windows remain lit in the shadow.
  box(x,.474,z,2.64,.99,1.05,0x9e6649);
  box(x,.9,z,2.83,.136,1.33,0xe3bd83);
  for(let i=0;i<10;i++)F(x+(i-4.5)*.255,.492,z+.55,.048,.666,.067,0xebaf6a);
  for(const d of [-1,1]){
   box(x+d*1.21,1.48,z,.081,1.67,.133,ink);
   box(x+d*1.21,2.1,z,.206,.216,.206,gold);
  }
  for(let j=0;j<7;j++){
   const xx=x+(j-3)*.422;
   for(let step=0;step<4;step++){
    const row=[xx,2.448-.085*step,z-.61+.404*step,.422,.192,.404];
    if(j%2)box(...row,cream);
    else banner(0,...row,0xe96562);
   }
   if(j%2)box(xx,2.05,z+.79,.42,.219,.12,cream);
   else banner(1,xx,2.05,z+.79,.42,.219,.12,0xa14d51);
   G(xx,1.93,z+.62,.105,.119,.105,0xffe891);
  }
  box(x-.563,1.156,z,.66,.33,.7,0x304259);
  for(let j=0;j<4;j++)box(x-.563,1.251+j*.068,z,.56,.04,.406,cream,-j*.051);
  for(let j=0;j<3;j++){
   const px=x+.15+j*.3;
   banner(0,px,1.165,z+.18,.206,.307,.206,rose);
   box(px,1.323,z+.18,.233,.061,.242,cream);
   F(px,1.4,z+.13,.044,.143,.042,0xa45a43);
  }
 }
 function wordmark(x,z){
  box(x,.91,z,1.94,1.12,.22,ink);
  box(x,1.484,z,2.04,.088,.26,gold);
  box(x,.345,z,2,.072,.26,0x9b7d5d);
  for(const d of [-1,1]){
   box(x+.76*d,.795,z-.08,.079,1.56,.098,gray);
   const px=x+.256*d;
   for(let j=0;j<5;j++)for(let i=0;i<3;i++){
    if(['111','101','111','001','111'][j][i]==='1')G(px+(i-1)*.124,1.18-j*.148,z+.12,.118,.134,.033,cream);
   }
   G(x+d*.726,.884,z+.13,.203,.036,.062,0xff9758);
  }
 }
 const back=-depth-.57;
 box(0,-.14,back-.74,2*half+3.8,.38,2.17,0x526476);
 for(const s of [-1,1]){
  box(s*(half+.96),-.23,0,1.85,.474,depth*2+2.71,0x54637b);
  for(let i=0;i<4;i++){
   const zz=(i-1.49)*depth*.559;
   planter(s*(half+.623),zz,.845,depth*.49,.38);
  }
  for(const k of [-1,1]){
   const z=k*depth*.622;
   lightpost(s*(half+.171),z);
   shrub(s*(half+.98),k*(depth-.68),1.13,k*s<0);
   if(k===1)planter(half*s*.73,depth+.53,2.35,.87,.41);
  }
  planter(s*(half*.548),back,2.48,.863,.44);
  shrub(s*(half*.72),back-.35,1.332,s===1);
  lightpost(s*(half*.309),back);
  if(wide)for(const dx of [.19,.462,.89]){
   duct(half*dx*s,back-.21);
   planter(s*half*dx,depth+.63,2.21,.91,.42);
  }
  if(!wide)duct(s*half*.205,back-.21);
  if(!wide)shrub(s*(half-.21),depth+.85,.35,s<0);
 }
 counter(-half*.642,back-.83);
 wordmark(0,back-.19);
 for(let i=-8;i<=8;i++){
  const dx=i*half/8;
  box(dx,.572,back-1.3,.075,1.1,.076,ink);
  box(dx,1.138,back-1.3,half*.129,.078,.13,0x91765d);
  if((i+8)%2===0)G(dx,1.225,back-1.3,.166,.13,.157,gold);
 }
 // Late afternoon tower silhouettes. Vertex tint simulates atmospheric perspective.
 for(let i=0;i<41;i++){
   const x=(i-20)*1.419,z=back-3.54-rand()*10;
   const y=-1.6+rand()*5.4,w=1.45+rand()*.91;
   const tint=pick([0x6881a1,0x829ab8,0x7b96ac,0x526e92,0x9d9cb0]);
   G(x,y-6,z,w,12,1.3,tint);
   G(x,y+.071,z,w+.145,.142,1.42,0xc0b6b3);
   G(x-w*.26,y+.397,z,.644,.59,.644,0x9fafb8);
   for(let j=0;j<7;j++){
    G(x,y-.391-j*.514,z+.669,w*.87,.234,.046,pick([0x667d9e,0x637599,0x7189a8]));
    if(rand()>.55)G(x+w*(rand()-.5)*.652,y-.391-j*.514,z+.705,.301,.214,.044,0xffdea1);
   }
 }
 // Put the windows at a predictable depth so the portrait and all orbit angles have a background.
 G(0,1,-30,119,51,.5,0x92b8c6);
 G(0,-2.66,0,80,.27,70,0x435878);
 const all=[post,lit,fine,panels];
 for(const obj of all){
  obj.instanceMatrix.needsUpdate=true;obj.instanceColor.needsUpdate=true;
  obj.computeBoundingSphere();obj.frustumCulled=true;
 }
 post.castShadow=false;
 post.receiveShadow=true;
 let last='';
 const group=new T.Group();group.add(...all);scene.add(group);
 function update(id,low,close=false){
  const sel=id+'/'+low+'/'+close;
  if(last===sel)return;
  last=sel;
  const colors=palette[id]||palette.printer;
  for(const [slot,idx] of theme)post.setColorAt(slot,cc.set(colors[idx]));
  post.instanceColor.needsUpdate=true;fine.visible=!low;
 }
 return {update,group,counts:all.map(o=>o.count)};
}
