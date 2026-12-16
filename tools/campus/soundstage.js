// Open-air bench kept out of ground collision and the playable map.
// Floor courses are matched across both camera angles to keep the cut readable.
import * as T from 'three';
const {cos,sin,PI}=Math;
export function table(v){
 const group=new T.Group(),floor=new T.BoxGeometry(),tiles=[],c=new T.Color();
 function tile(x,y,z,w,h,d,tone,angle=0){
  tiles.push({x,y,z,w,h,d,tone,angle});
 }
 const deep=[0x39697e,0x376a80,0x386880,0x37687b],mid=[0x5f95a0,0x65969c,0x67989f,0x61969e],edge=[0x325b70,0x405d6e];
 for(let x=-16;x<=16;x++)for(let z=-16;z<=16;z++){
  const distance=Math.hypot(x,z);
  const color=distance<6.16?mid:distance<7.04?edge:deep;
  const i=Math.abs(x*11603+z*7717+x*z*2347)%color.length;
  tile(x,-.283,z,.999,.56,.999,color[i]);
  if(distance>9.2&&distance<10.25){
   const y=1+sin(z*.52)*.22;
   tile(x,y/2-.11,z,1,y,1,0x325871);
   tile(x,y-.06,z,1,.105,1,0x45758c);
   if((x+z)%4===0)tile(x,y+.02,z,.53,.067,.53,0xffcd6b);
  }
  if(distance>=12&&distance<13.3){
   const top=.84+.63*cos(x/3)+.71*sin(z);
   tile(x,top,z,.94,5,.94,0x2c5e73);
   tile(x,top+2.56,z,.95,.11,.95,0x379894);
  }
 }
 for(let i=0;i<48;i++){
  const k=i*2*PI/48;
  if(i%3===0||i%3===1)tile(5.64*cos(k),.001,5.64*sin(k),.077,.008,i%6?.275:.52,i%6?0x91c7bd:0xffdc80,-k);
 }
 const material=new T.MeshLambertMaterial({flatShading:true});
 const inst=new T.InstancedMesh(floor,material,tiles.length),a=new T.Object3D();
 for(const [i,r]of tiles.entries()){
  a.position.set(r.x,r.y,r.z);a.rotation.y=r.angle;a.scale.set(r.w,r.h,r.d);a.updateMatrix();
  inst.setMatrixAt(i,a.matrix);inst.setColorAt(i,c.setHex(r.tone));
 }
 inst.receiveShadow=true;inst.castShadow=false;
 group.add(inst);group.position.set(11,0,10);v.scene.add(group);
 const yard=v.yard,animate=yard.animate.bind(yard);
 yard.animate=(...args)=>{if(!group.visible)animate(...args)};
 const focus=yard.focus.bind(yard);
 yard.focus=(x,z,w,h,tier,shade)=>{
  focus(x,z,w,h,tier,shade);
  if(!group.visible)return;
  for(const q of yard.list)q.o.visible=false;
  const unit=(group.extent||v.span)/11.35;
  group.scale.set(unit,unit,unit);
  yard.sun.position.set(x-9,19,z+7);
 };
 return group;
}
