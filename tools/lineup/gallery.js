import * as T from 'three';
import {gold,ice} from './paint.js';
// The same actor and prop pivots are used in the gallery, the drills and the comparison.
export function gallery(scene){
 const stage=new T.Group();stage.visible=false;scene.add(stage);
 const accent=new T.Color(0xe85f7e);
 const mesh=(geometry,mat,x,y,z)=>{
  const part=new T.Mesh(geometry,mat);part.position.set(x,y,z);stage.add(part);return part;
 };
 // Stepped lacquered dais. Merge adjacent rows, keeping brass lugs proud of the face.
 const plinth=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),100);
 plinth.count=0;plinth.receiveShadow=true;stage.add(plinth);
 const form=new T.Object3D(),tint=new T.Color();
 function block(x,y,z,w,h,l,col){
   form.position.set(x,y,z);form.scale.set(w,h,l);form.updateMatrix();
   plinth.setMatrixAt(plinth.count,form.matrix);plinth.setColorAt(plinth.count++,tint.set(col));
 }
 for(let i=-9;i<10;i++){
   const n=Math.abs(i),span=n<5?4.32:n<7?3.84:n===7?3.36:n===8?2.88:1.92;
   block(0,-.246,i*.24,span,.286,.24,0x142642);
   block(0,-.059,i*.24,span,.108,.24,n<8?0x536886:0x42577a);
   if([1,2,5,7].includes(n))for(const s of [-1,1])block(s*(span*.5-.02),-.192,i*.24,.10,.121,.17,0xfac370);
   if(n===9)for(const j of [-1,1])block(.706*j,-.208,i*.248,.247,.122,.141,0xfcb756);
 }
 block(0,-.219,2.28,.64,.26,.131,0x274260);
 for(const j of [-1,0,1])block(j*.139,-.19,2.357,.089,.086,.042,j?0xbe7947:0xffdd93);
 const horizon=new T.ShaderMaterial({uniforms:{accent:{value:accent}},
 vertexShader:`varying vec2 coords;
 void main(){ coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
 fragmentShader:`varying vec2 coords;uniform vec3 accent;
 void main(){
  vec2 p=coords-.5;
  float ring=length(p*vec2(1.,.86));
  vec3 color=mix(vec3(.021,.049,.138),vec3(.043,.145,.323),(1.-smoothstep(-.07,.12,p.y)));
  color+=accent*(.31*exp(-48.*ring*ring)+.032);
  color=mix(color,vec3(.008,.018,.062),smoothstep(.17,.4,ring));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`});
 mesh(new T.PlaneGeometry(24,24),horizon,0,-2.08,-13);
 const city=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({toneMapped:false}),1100);
 city.count=0;city.frustumCulled=false;stage.add(city);
 let seed=4214;
 const random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const p=new T.Object3D(),co=new T.Color();
 function add(x,y,z,w,h,l,col){
   p.position.set(x,y,z);p.scale.set(w,h,l);p.updateMatrix();
   city.setMatrixAt(city.count,p.matrix);city.setColorAt(city.count++,co.set(col));
 }
 // Tiers of warm offices and the lift shaft. Leave a quiet opening for hat and ears.
 for(const s of [-1,1])for(let layer=0;layer<2;layer++){
   let x=layer===0?.26:.73;
   for(let i=0;i<9;i++){
    const w=.44+random()*.61,z=-7.6+4.4*layer;
    const top=Math.min(1.8,(x-.47)*.41)+random()*1.05-.27+layer*.07+z*.369;
    const color=layer===0?0x273a65:0x172a4e;
    add(s*(x+w*.5),top-2.95,z,w,5.9,.36,color);
    add(s*(x+w*.5),top+.056,z,w*.74,.12,.34,color);
    if(random()<.41){
     add(s*(x+w*.43),top+.24,z,.038,.41,.07,color);
     add(s*(x+w*.43),top+.44,z,.05,.062,.063,0xffb663);
    }
    for(let row=0;row<8;row++)for(let col=0;col<3;col++){
      if(random()<.38)continue;
      const c=random()>.91?0xc39978:layer===0?0x536993:0x374e73;
      add(s*(x+w*(.224+.274*col)),top-.14-row*.195,z+.192,w*.105,.086,.036,c);
    }
    x+=w+.08;
   }
 }
 if(city.count>1100)throw Error('City capacity');
 function position(id,p,d,t){
  const {x,z}=p;
  stage.visible=true;stage.position.set(x,0,z);
  accent.set(globalThis.O99_ROSTER.heroes[id].color);
  const tone=accent.getHex();
  d.shadow(x,z,2.45,1.54,Math.max(.19,.65-p.y*.42));
  d.halo(x,1.02,z-1.82,7.51,6.62,tone,.195);
  d.halo(x,1.36,z-1.93,4.43,4.05,ice,.13);
  for(let i=0;i<(d.cheap?7:16);i++){
   const s=i%2===0?-1:1,a=i*9.374+.163*t;
   const u=(t*.087+i*.307)%1,y=u*4.39-1.21,sz=.041+.043*(i%3);
   const dx=x+s*(1.77+(i%9)*.29+.166*Math.sin(a)),dz=z-1.19-.56*Math.cos(a);
   const strength=(.57+.37*Math.sin(3.37*t+i))*Math.sin(Math.PI*u);
   d.glow(dx,y,dz,sz*.73,sz*.73,.044,i%2===0?tone:gold,a,strength,a+.17*t);
   d.halo(dx,y,dz,sz*6.4,sz*6.4,i%3===0?gold:tone,strength,i%3===0?1:0,a);
  }
 }
 return {stage,position};
}
