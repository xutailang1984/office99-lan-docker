// Instanced solid effects, small debris and soft contact shadows.
import * as T from 'three';
import {radiance} from './aura.js';
export const mix=(a,b,k)=>a+(b-a)*k,clamp=k=>Math.max(0,Math.min(1,k));
export function ease(v,a,b){const k=clamp((v-a)/(b-a));return k*k*(3-2*k)}
export const arc=(v,a,b)=>Math.sin(Math.PI*clamp((v-a)/(b-a)));
export const windowed=(v,a,b,c,d)=>ease(v,a,b)-ease(v,c,d);
export const ink=0x19283c,white=0xfff8e8,navy=0x2e4361,mint=0x50ffcf,pink=0xff526d,gold=0xffce52,ice=0xbbe7ff;
const unit=new T.BoxGeometry(1,1,1);
const base=new T.MeshLambertMaterial(),flat=new T.MeshBasicMaterial({toneMapped:false});
const t=new T.Object3D(),color=new T.Color();
export function painter(scene) {
 const opaque={},light=radiance(scene);
 const {halo,floor,shade}=light;
 // One instanced draw for loose sheets, spray and translucent fragments.
 function translucent(base,order,capacity){
  const geo=base.clone();
  const alpha=new T.InstancedBufferAttribute(new Float32Array(capacity),1);
  alpha.setUsage(T.DynamicDrawUsage);geo.setAttribute('strength',alpha);
  const material=new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false});
  material.onBeforeCompile=s=>{
   s.vertexShader='attribute float strength; varying float gain;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n gain=strength;');
   s.fragmentShader='varying float gain;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=gain;\n#include <opaque_fragment>');
  };
  const mesh=new T.InstancedMesh(geo,material,capacity);
  scene.add(mesh);mesh.frustumCulled=false;mesh.count=0;mesh.renderOrder=order;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  opaque['alpha'+order]=mesh;
  return (a)=>{
   if(mesh.count>=capacity)throw Error('FX capacity');
   const i=mesh.count++;alpha.setX(i,a);mesh.setMatrixAt(i,t.matrix);mesh.setColorAt(i,color);
  };
 }
 const boxAlpha=translucent(unit,1,768);
 for(const key of ['box','litBox']){
  const obj=new T.InstancedMesh(unit,key==='litBox'?base:flat,1200);
  obj.count=0;obj.frustumCulled=false;obj.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(obj);opaque[key]=obj;
 }
 const values=Object.values(opaque);
 function draw(x,y,z,w,h,d,col,rotation=0,a=1,lit=true,tilt=0){
  if(a<.008||w<=.00001||h<=.00001||d<=.00001)return;
  if(!Number.isFinite(x+y+z+w+h+d+col+rotation+a+tilt))throw Error('Invalid effect transform');
  t.position.set(x,y,z);t.scale.set(w,h,d);t.rotation.set(0,rotation,tilt,'YXZ');
  t.updateMatrix();color.set(col);
  if(a>=.998){
   const mesh=opaque[lit?'litBox':'box'];
   if(mesh.count===1200)throw Error('Storyboard pool exceeded');
   mesh.setMatrixAt(mesh.count,t.matrix);mesh.setColorAt(mesh.count++,color);
  }else boxAlpha(a);
 }
 function starts(){light.starts();for(const o of values)o.count=0}
 function finish(){
  light.finish();
  for(const o of values){
   o.visible=o.count>0;
   if(o.count){
    o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true;
    if(o.geometry.attributes.strength)o.geometry.attributes.strength.needsUpdate=true;
   }
  }
 }
 function box(x,y,z,w,h,d,c,r=0,a=1,tilt=0){draw(x,y,z,w,h,d,c,r,a,true,tilt)}
 function glow(x,y,z,w,h,d,c,r=0,a=1,tilt=0){draw(x,y,z,w,h,d,c,r,a,false,tilt)}
 function shadow(x,z,w=1.9,d=1.1,a=.47){
  shade(x,.016,z,w*1.55,d*1.64,0x061223,a*.92);
 }
 function sparks(x,y,z,f,c,count=10,s=1){
  if(f<=0||f>=1)return;
  halo(x,y+.26,z,s*3.9,s*3.7,c,.67*(1-f)**3);
  halo(x,y+.48,z,s*2.61,s*1.32,0xfff0c6,.89*(1-f)**3,1,.16);
  for(let i=0;i<count;i++){
   const a=i*2.4+.71,l=s*(.32+f*(.95+.36*Math.sin(7*a))),r=(1-f)*.095+.027;
   glow(x+Math.cos(a)*l,Math.max(.1,y+s*(2.4+(i%5)*.48)*f-3.2*s*f*f),z+Math.sin(a)*l,r*(1.09+i%3*.38),r,r,i%3===0?white:c,a,.98-.63*f,i*2+f*6)
  }
 }
 function cross(x,y,z,c=mint,s=1,o=1){
  glow(x,y,z,.14*s,.54*s,.105,c,0,o);glow(x,y,z,.54*s,.14*s,.11,c,0,o)
 }
 // The film installs a cast callback. Offline pose sampling only needs the protagonist.
 return {starts,finish,halo,floor,box,glow,shadow,sparks,cross,dummy:null};
}
