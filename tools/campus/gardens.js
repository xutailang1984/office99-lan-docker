// Compiler for the original rooftop: shaded courses of masonry, planter leaves,
// office equipment, inlaid paving and water. Nothing here changes collision.
import * as T from 'three';
import {stations} from './stations.js';
import {clearance,glades} from './terrain.js';
import {gardenWalls} from './walls.js';
import {plazas,trail} from './district.js';
import {sites,laneDist,pools,pads,bases,turrets,water,plateau,channelWidth} from './plan.js';
import {dist} from '../lineup/practice.js';
const {floor,abs,sin,cos,min,max,PI}=Math;
const cube=new T.BoxGeometry(1,1,1),face=new T.PlaneGeometry(1,1);
face.rotateX(-PI/2);
// The boxes already have per-face normals. Avoid view derivatives on small
// faces as the camera moves across the pixel grid.
const shades=new T.MeshLambertMaterial();
const inlays=new T.MeshBasicMaterial({toneMapped:false});
const nav=0x334966,paper=0xfff6d8,honey=0xf5bf5b,brass=0xbe743b;
const leaf=[0x258b6b,0x32ad70,0x6aca6e,0x93d267,0x137662];
const gen=seed=>()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
const hash=(x,z)=>Math.abs(sin(x*34.941+z*234.117+31)*714.043)%1;
const choice=(rng,v)=>v[floor(rng()*v.length)];
export function surfaceType(x,z){
 const p={x,z},r=laneDist(p),river=abs(x-z);
 if(pads.some(v=>abs(x-v.x)<10.7&&abs(z-v.z)<6.05))return 'yard';
 if(bases.some(v=>dist(v,p)<12.8))return 'base';
 const stage=plateau(p);
 if(stage&&r>3.37)return stage>0?'porcelain':'terracotta';
 if(pools.some(v=>dist(v,p)<5.6))return 'pool';
 if(r<3.68)return river<10?'bridge':'road';
 if(water(p))return 'water';
 if(r<4.67)return 'rim';
 const walk=trail(x,z);
 if(walk)return walk===1?'shale':'sand';
 return 'lawn';
}
const pigment={
 lawn:[0x67ad83,0x65ac83,0x68ad84,0x6bac83,0x67ae80],grass:[0x76b387,0x78b787,0x72b883],
 porcelain:[0x8eb3c9,0x94b6c6,0x90b3c4],terracotta:[0xd39782,0xcd9181,0xd39985],
 shale:[0x9cc6a8,0x9ac5a9,0x99c3a6],sand:[0xb9c68d,0xb9c58e,0xb8c891],
 road:[0xced8ca,0xd5dcd0,0xcbd7ca,0xd0d8cc],base:[0xa2c3c5,0xa3c2bf,0xa5c5c7],
 bridge:[0xe4c18c,0xebcb94,0xddb782],rim:[0x9accaa,0x9dcbac,0x9dcbae],
 water:[0x3aa4bb,0x3ea8bb,0x42abbc,0x3ea7bc],pool:[0x4babb4,0x4babb2,0x50b2b7,0x4eb0b1],
 yard:[0x91bdb6,0x91bdb8,0x90bbb7,0x8fbdb6]
};
function shade(col,scale){
 const m=n=>Math.round(min(255,(n&255)*scale));
 return m(col>>16)<<16|m(col>>8)<<8|m(col);
}
function floorboard(b,rand){
 const pick=v=>choice(rand,v);
 const floor=(x,z,w,h,c,y=0)=>b(x,y,z,w,0,h,c);
 for(let x=-65.5;x<66;x++)for(let z=-65.5;z<66;z++){
  const p={x,z},style=surfaceType(x,z),f=rand(),park=style==='lawn';
  const colors=park&&sin(x*.34+sin(z*.49))+.67*cos(z*.47)>1.12?pigment.grass:pigment[style];
  let c=pick(colors);
  const dd=laneDist(p),gap=clearance(x,z);
  if(park){
   if(f<.11&&gap>.78){
    const n=pick([0x5da783,0x8ac886,0x79bf83]);
    for(let i=0;i<2+f*15;i++)b(x-.22+.16*i,.02,z-.16+.28*rand(),.113,.11+rand()*.135,.124,n,0,1);
   }else if(f>.96&&gap>1.2)floor(x,z,.39,.29,0x92c997,.004);
   if(f>.994&&gap>.9){
    for(let j=0;j<4;j++){
     const xx=x+rand()-.5,zz=z+rand()-.5;
     b(xx,.09,zz,.08,.2,.08,0x4c9e5d,0,1);
     b(xx,j%2?.221:.21,zz,.145,.094,.147,j%2?paper:honey,0,1);
    }
   }
  }else if(style==='shale'||style==='sand'){
   if(f<.115&&gap>.88){
    floor(x,z,.58,.29,style==='shale'?0xb3d3b3:0xd5d19e,.0041);
    floor(x-.233,z+.21,.151,.096,style==='shale'?0x80b196:0x9bb381,.0042);
   }
  }else if(style==='porcelain'||style==='terracotta'){
   const v=Math.abs(x-z);
   if(v<74||Math.min(Math.abs(x),Math.abs(z))<30)c=style==='porcelain'?0x6489a0:0xbc786a;
   if(Math.floor(x)%6===0&&Math.floor(z)%6===0)floor(x,z,.22,.23,0xffdfac,.003);
  }else if(style==='water'||style==='pool'){
   if(style==='water'&&abs(x-z)>.71*channelWidth(x+z))c=pick([0x82cec0,0x7bcfc4,0x82d3bc]);
   // Glimpses of submerged paving make the shallows read as a continuation
   // of the walking surface. Leave the entire channel free of raised edges.
   if(style==='water'&&gap>.8&&abs(x-z)<7.65&&abs(sin((x+z)*.246+cos((x-z)*.6))+.24*cos(x))<.31){
    const a=hash(x,z),h=.62+.17*a,y=.0021;
    floor(x,z,.836,h,abs(x-z)>5.2?0x98d6bc:0x79cac3,y);
    if(a>.61)floor(x-.12,z+h*.39,.425,.06,0xb0e2cf,.0033);
   }
   if(f<.24)floor(x,z,.18+rand()*.61,.081,f<.022?0xd2f8e2:0x8adad2,.007);
   if(f>.944)floor(x+.44,z-.22,.56,.3,0x4ab6b2,.006);
   if(f>.945&&gap>.75&&style==='water'&&abs(x-z)>4.85){
    b(x,.029,z,.66,.09,.48,0x26896d);
    b(x-.06,.085,z,.51,.075,.41,0x86bf50);
    if(f>.98){
     b(x-.05,.2,z,.29,.27,.15,0xffb8b5);
     b(x-.05,.2,z,.15,.3,.29,0xf87595);
     b(x-.05,.362,z,.126,.102,.12,0xffd657);
    }
   }
   if(style==='pool'){
    const r=dist(p,pools[x<0?0:1]);
    if(r>4.65)c=0x7bc8bc;
    if(r<3.95)c=pick([0x56a4ab,0x58a4ad,0x58a6ab]);
    if(r>2.81&&r<3.14)c=0x87c0b0;
   }
  }else if(style==='road'){
   if(dd>2.86)c=pick([0x9db6b5,0xa6bfb8,0xb1c5b6]);
   if(abs(x+z)>10&&dd>2.86)c=x+z<0?(dd>3.37?0xad9890:0xc5ae9c):(dd>3.37?0x639c9b:0x8db8b1);
   if(dd>3.37&&abs(x+z)<=10)c=0x91b1ad;
   if(f<.15)floor(x+.24,z+.31,.2,.075,0xb4bfb1,.004);
   if(dd<1.2&&Math.round(x+z)%17===0&&abs(x+z)>7)floor(x,z,.16,.18,0xf5e0b2,.006);
  }else if(style==='yard'){
   const panel=pads[x<0?0:1];
   const k=max(abs(x-panel.x)/10.7,abs(z-panel.z)/6.05);
   if(k>.87)c=0x82b3ab;
   if(k>.94)c=0x85bca2;
   if(f<.16)floor(x+.36,z-.36,.092,.09,0xa9d2c7,.006);
  }else if(style==='base'){
   const r=dist(p,bases[x<0?0:1]);
   if(r>10||r<5.8)c=r>11?0xaccabc:0x88b2b9;
   if(r<3.4)c=x<0?0x3170aa:0xdd7658;
  }else if(style==='bridge'){
   if(dd>2.59)c=0xaa7450;
   if(f<.26)floor(x+.12,z,.33,.061,0xb48359,.006);
   if(dd>3.45)floor(x,z,.135,.15,0xffdd90,.015);
  }
  // Integral seams share one edge, not a thin strip of competing colours.
  // Soft contact shade is baked into existing tiles, including on phones.
  // Keep the playable floor legible without drawing another boundary decal.
  if(gap<1.32)c=shade(c,.836+.164*gap/1.32);
  floor(x,z,1,1,c);
 }
 for(const p of turrets){
  const c=p.side==='bot'?0xe67555:0x1389c8;
  for(let j=0;j<3;j++){
   const n=[4.16,3.92,3.55][j];
   floor(p.x,p.z,n,n,[0x52677c,c,0x718692][j],.005+j*.002);
  }
  for(const dx of [-1,1])for(const dz of [-1,1])floor(p.x+dx*1.93,p.z+dz*1.93,.42,.42,honey,.013);
 }
 plazas(floor);
 const stamp=(x,z,c,unit,y=.012)=>{
  const mark=['1110111','1010101','1110111','0010001','1110111'];
  for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(mark[i][j]==='1')floor(x+(j-3)*unit,z+(i-2)*unit,unit*1.006,unit*1.006,c,y);
 };
 for(const a of pads){
  stamp(a.x+(a.x<0?-5.3:5.3),a.z-3.9,0xb6d8cf,.38);
  stamp(a.x+(a.x<0?6.7:-6.7),a.z+4.13,0x628e97,.34);
 }
 for(const s of [-1,1]){
  stamp(s*44,-s*44,paper,.45);
  stamp(0,-s*57,s<0?0x75a2af:0xcc9573,.42);
  stamp(57*s,0,s>0?0x75a2af:0xcc9573,.42);
 }
 floor(0,0,5.5,5.5,0xbc8649,.007);floor(0,0,5.2,5.2,0xe7bc80,.008);
 floor(0,0,4.8,4.8,0x608894,.009);stamp(0,0,0xf5e2ad,.48);
}
export function plant(b,rand,x,y,z,h=.9,pal=leaf,fine=0){
 const size=.21*h;
 b(x,y+.45*h,z,size*.8,.9*h,size*.79,0x895637,0,fine);
 for(let j=0;j<6;j++){
  const r=j*2.4,c=pal[j%4],out=h*(.42+rand()*.34);
  for(let i=0;i<3;i++){
   const u=(i+.8)/3.8,k=h*(.43-i*.088);
   // Each whorl used to place three differently coloured leaf tops
   // on the same plane. Step the branches without consuming extra RNG.
   const layer=(j>>1)-1;
   const center=y+h*(.69+.26*sin(PI*u)+.19*(j%2)-.17*u*u+.019*layer);
   b(x+cos(r)*out*u,center,z+sin(r)*out*u,k,.21*h,k+.009*h*layer,c,0,fine);
  }
 }
 b(x,y+h*1.02,z,.3*h,.42*h,.3*h,pal[3],0,fine);
}
function edges(b,rand){
 // Blue and red base insignia are flush with the paving. The former pillars
 // looked impassable but could be walked through in both game modes.
 for(const {x,z,side}of bases){
  const f=side==='ally'?1:-1,c=f===1?0x649fb9:0xcf9487;
  for(let i=0;i<4;i++){
   const u=x+(-10.25+1.42*i)*f,v=z+(6.3+1.41*i)*f;
   b(u,.018,v,1.37,0,1.37,0xc8e0d9);
   b(u,.020,v,1.08,0,1.08,c);
   b(u,.022,v,.47,0,.47,paper);
  }
 }
 for(const p of pads){
  const sign=p.x<0?1:-1,col=p.x<0?0x65b2c6:0xde9986;
  for(const j of [-1,1]){
   const x=p.x+sign*j*7.46,z=p.z-5.27*sign;
   for(let k=0;k<3;k++)b(x+(k-1)*.48,.018,z,.31,0,.79,k===1?paper:col);
  }
 }
 for(let i=0;i<4;i++){
  const f=i<2?1:-1,x=i%2?0:1,z=1-x;
  const put=(u,y,v,w,h,d,c,q=0,s=0)=>b(x*u+z*v*f,y,z*u+x*v*f,w*x+d*z,h,d*x+w*z,c,0,q,s);
  for(let j=-64;j<=64;j+=4){
   put(j,-1.64,65.5,4,3.63,1.08,0x52637b);
   put(j,.36,65.5,3.99,.36,1.1,0x93afae);put(j,.63,65.5,4,.2,1.13,0xf7d79b);
   put(j-1.86,1.14,65.5,.31,1.66,.31,nav);put(j,1.61,65.5,4,.14,.18,brass);
   put(j-1.86,2.03,65.5,.4,.34,.43,paper,1,1);
   if(j%12===0){
    put(j,.99,65.5,2.91,.64,.89,0x427679);
    plant(b,rand,x*j+z*f*65.5,1.18,z*j+x*f*65.5,1.82,leaf);
   }
  }
  for(let j=-78;j<=78;j+=9){
   const h=rand()*11-8,depth=74+rand()*6;
   put(j,h-11,depth,8,22,8,choice(rand,[0x6795ae,0x587b99,0x8dade0,0x8ec0cd]));
   put(j,h,depth,8.08,.6,8.08,0xb9d0cc);
   put(j-1,h+.8,depth,3.4,1.8,4.4,0x6995b1);
   for(let y=0;y<5;y++)for(let k=-2;k<=2;k++)put(j+1.47*k,h-1-y*1.85,depth-4.04,1.06,1.23,.12,rand()>.76?0xfad08f:0x476f8d,1);
  }
 }
 // Offset twin courier stations at the far ends of the river.
 for(const side of [1,-1]){
  const x=48*side,z=48*side;
   for(let i=0;i<8;i++){
   const s=PI*i/4,xx=x+2.3*cos(s),zz=z+2.3*sin(s);
   b(xx,.032,zz,.52,0,.52,0xb4dfc4);
   b(xx,.034,zz,.27,0,.27,honey);
  }
 }
}
export function climate(scene,shadows=false){
 const sun=new T.DirectionalLight(0xffe8c7,2.34);
 const fill=new T.DirectionalLight(0xfffaff,1.08);
 scene.background=new T.Color(0xbcdde1);
 scene.add(new T.HemisphereLight(0xfffbf9,0xadbce4,1.68),sun,fill,sun.target);
 fill.position.set(5,3,-8);sun.position.set(-12,20,6);
 sun.castShadow=shadows;
 // Cover the diagonal corners of the zoomed-out ground plane, not
 // just the centre. Keep the same texel grid while aiming or moving.
 Object.assign(sun.shadow.camera,{left:-27,right:27,top:24,bottom:-24,near:.1,far:72});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);
 sun.shadow.bias=-.00032;sun.shadow.normalBias=.021;sun.shadow.radius=2.2;
 return sun;
}
export function placeGarden(add){
 // Independent streams keep skyline, scenery and cover stable across edits.
 floorboard(add,gen(98732));
 gardenWalls(add,gen(3701714011));
 glades(add,gen(1876776530));
 edges(add,gen(4214034026));
 stations(add);
}
// Anchor shadow samples in the light's own plane. Translating the camera
// by an arbitrary world grid size resamples each edge at a new phase.
const sunOffset=new T.Vector3(-12,20,6);
const lightX=new T.Vector3().crossVectors(T.Object3D.DEFAULT_UP,sunOffset).normalize();
const lightY=new T.Vector3().crossVectors(sunOffset,lightX).normalize();
function anchorSun(sun,x,z){
 const p=sun.target.position.set(x,0,z);
 const {camera:c,mapSize:size}=sun.shadow;
 const du=(c.right-c.left)/size.x,dv=(c.top-c.bottom)/size.y;
 const u=p.dot(lightX),v=p.dot(lightY);
 p.addScaledVector(lightX,Math.round(u/du)*du-u);
 p.addScaledVector(lightY,Math.round(v/dv)*dv-v);
 sun.position.copy(p).add(sunOffset);
}
export class Gardens{
 constructor(scene){
  this.list=[];this.sun=climate(scene);this.scene=scene;this.n=0;
  const buckets=new Map(),tile=globalThis.O99_MINI?6.5:13;
  const add=(x,y,z,w,h,d,col,r=0,detail=0,bright=0)=>{
   const i=floor((x+79)/tile),j=floor((z+79)/tile);
   // Distant facades run below the edge of the playable roof and
   // through the near-field shadow volume as the camera follows a lane.
   const skyline=max(abs(x),abs(z))>69;
   const id=i+32*j+2048*detail+8192*bright+16384*+(h===0)+32768*skyline;
   if(!buckets.has(id))buckets.set(id,{i,j,detail,bright,plane:h===0,skyline,boxes:[]});
   buckets.get(id).boxes.push([x,y,z,w,h,d,col,r]);this.n++;
  };
  placeGarden(add);
  const mat=new T.Matrix4(),xyz=new T.Vector3(),s=new T.Vector3(),q=new T.Quaternion(),axis=new T.Vector3(0,1,0),c=new T.Color();
  for(const rec of buckets.values()){
   const {i,j,plane,bright,detail,skyline,boxes}=rec;
   const o=new T.InstancedMesh(plane?face:cube,bright?inlays:shades,boxes.length);
   o.castShadow=!plane&&!bright&&!skyline;o.receiveShadow=!bright&&!skyline;
   for(let row=0;row<boxes.length;row++){
    const [x,y,z,w,h,d,col,r]=boxes[row];
    xyz.set(x,y,z);s.set(w,h||1,d);q.setFromAxisAngle(axis,r);
    o.setMatrixAt(row,mat.compose(xyz,q,s));o.setColorAt(row,c.setHex(col));
   }
   o.computeBoundingBox();o.computeBoundingSphere();scene.add(o);
   this.list.push({o,detail,x:tile*(i+.5)-79,z:tile*(j+.5)-79});
  }
 }
 focus(x,z,span,depth,tier,shadows,clip){
  const {sun}=this;
  sun.castShadow=shadows;
  if(shadows)anchorSun(sun,x,z);
  else{
   sun.target.position.set(x,0,z);
   sun.position.copy(sun.target.position).add(sunOffset);
  }
  for(const g of this.list){
   // The skyline extends well below the floor. A tile centre on the
   // ground can leave the padding while its windows are still on screen.
   // Keep the offscreen caster margin in addition to the actual view.
   const caster=(!clip||shadows)&&abs(x-g.x)<span/2+10&&abs(z-g.z)<depth/2+12;
   g.o.visible=(!g.detail||tier>0)&&(caster||!!clip&&clip.intersectsBox(g.o.boundingBox));
  }
 }
 animate(d,x,z,t,rx=16,rz=15){
  // Only the visible range follows the camera. Position and phase belong
  // to a fixed stretch of the river, including while crossing a tile seam.
  const first=Math.ceil(max(x-rx-5,z-rz-4)/2.2);
  const last=floor(min(x+rx+5,z+rz+4)/2.2);
  for(let j=first;j<=last;j++){
   const n=2.2*j;
   const u=n-.41+.54*sin(t+j),v=n+.72*cos(2*j);
   if(max(abs(u),abs(v))>55||abs(u)<4)continue;
   const a=sin(.8*t-j*2.65);
   d.glow(u+3.8,.025,v-1.3,.82+a*.28,.02,.09,0xc6f7ee,.02,.54+.23*a);
   d.glow(u-2.13,.026,v+2.4,.71-a*.36,.018,.085,0xacf8f4,.02,.51-.23*a);
  }
 }
}
