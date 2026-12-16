// Batched camera-facing lens flares and floor projections. No texture downloads.
import * as T from 'three';
const plane=new T.PlaneGeometry(1,1),matrix=new T.Object3D(),cc=new T.Color();
export function radiance(scene){
 const list=[];
 function layer(floor,shade=false){
  const geo=new T.InstancedBufferGeometry();
  geo.setIndex(plane.index);geo.setAttribute('position',plane.getAttribute('position'));
  geo.setAttribute('uv',plane.getAttribute('uv'));
  const style=new T.InstancedBufferAttribute(new Float32Array(320*3),3);
  style.setUsage(T.DynamicDrawUsage);geo.setAttribute('style',style);
  const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,depthTest:true,toneMapped:false,side:T.DoubleSide,forceSinglePass:true,
   blending:shade?T.NormalBlending:T.AdditiveBlending,
   vertexShader:`
    attribute vec3 style;
    varying vec3 shade; varying vec3 detail; varying vec2 pos;
    void main(){
      pos=uv*2.0-1.0;shade=instanceColor;detail=style;
      vec3 center=instanceMatrix[3].xyz;
      vec2 size=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      vec4 mv=modelViewMatrix*vec4(center,1.);
      float co=cos(style.z),si=sin(style.z);
      vec2 xy=mat2(co,si,-si,co)*(position.xy*size);
      ${floor?'mv+=modelViewMatrix*vec4(xy.x,0.,xy.y,0.);':'mv.xy+=xy;'}
      gl_Position=projectionMatrix*mv;
    }`,
   fragmentShader:`
    varying vec3 shade; varying vec3 detail; varying vec2 pos;
    void main(){
      vec2 p=abs(pos);float r=length(p);
      float alpha=0.;
      if(detail.y<.5){
        alpha=exp(-r*r*4.8)*(1.-smoothstep(.72,1.,r));
      }else if(detail.y<1.5){
        // A soft warm core. Avoid anamorphic streaks and artificial star rays.
        alpha=(.62*exp(-r*r*14.)+.43*exp(-r*r*3.6))*(1.-smoothstep(.65,1.,r));
      }else if(detail.y<2.5){
        alpha=1.-smoothstep(.26,1.,r);
      }else if(detail.y<3.5){
        vec2 c=p*p;
        alpha=(1.-smoothstep(.47,1.,sqrt(length(c*c))))*(1.-.16*r);
      }else{
        // Short fan facing local +X for the guardian. Feather both angular shoulders.
        float cone=smoothstep(-.09,.21,pos.x-.54*p.y);
        alpha=cone*(1.-smoothstep(.54,1.,r));
      }
      gl_FragColor=vec4(shade,clamp(alpha*detail.x,0.,1.));
      #include <colorspace_fragment>
    }`
  });
  const mesh=new T.InstancedMesh(geo,mat,320);
  mesh.count=0;mesh.frustumCulled=false;mesh.renderOrder=shade?-2:floor?2:6;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(mesh);list.push([mesh,style]);
  return (x,y,z,w,h,tint,opacity=.5,type=0,r=0)=>{
    if(!Number.isFinite(x+y+z+w+h+tint+opacity+r))throw Error('Invalid light');
    if(opacity<=.006||w<.001||h<.001||mesh.count>=320)return;
    const i=mesh.count++;matrix.position.set(x,y,z);matrix.scale.set(w,h,1);matrix.updateMatrix();
    mesh.setMatrixAt(i,matrix.matrix);mesh.setColorAt(i,cc.set(tint));
    style.setXYZ(i,opacity,type,r);
  };
 }
 const halo=layer(false),floor=layer(true),shade=layer(true,true);
 function starts(){for(const [m]of list)m.count=0}
 function finish(){
  for(const [m,style]of list){
   m.visible=m.count>0;
   if(!m.count)continue;
   m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;style.needsUpdate=true;
  }
 }
 return {halo,floor,shade,starts,finish};
}
