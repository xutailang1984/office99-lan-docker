// A precomputed RGB light field for the rooftop. Directional spill, penumbra
// and contact shadows share one filtered texture sample on every quality tier.
import * as T from 'three';
const lights=new Map();
const sat=x=>Math.max(0,Math.min(1,x));
const edge=(lo,hi,v)=>{const k=sat((v-lo)/(hi-lo));return k*k*(3-2*k)};
function lightmap(half,depth){
 const key=half+'/'+depth;
 if(lights.has(key))return lights.get(key);
 const w=512,h=288,data=new Uint8Array(w*h*4);
 const {sin,cos,abs,min,max,exp,floor,sqrt}=Math;
 const a=half/6.87,b=depth/5.45;
 const spots=[];
 let seed=77;
 const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 for(const sign of [-1,1]){
  // Projected shadows of the shrubs spill a little over the paving.
  for(const y of [-.84,.7])for(let i=0;i<60;i++){
   const x=half*sign-sign*rand()*.9+.51*rand(),z=y*depth+rand()*1.72-1.26;
   spots.push([x,z,.12+.61*rand(),.09+.27*rand(),.027+.134*rand()]);
  }
  for(let i=0;i<46;i++){
   const x=sign*(.73*half+1.65*rand()-.77)+.48,z=depth-rand()*1.26+.125;
   spots.push([x,z,.24+.44*rand(),.17+.33*rand(),.056+.124*rand()]);
  }
 }
 const patches=new Float32Array(w*h);
 for(const [x,z,r,s,opacity]of spots){
  const cx=(x/half+1)*w/2,cy=(z/depth+1)*h/2;
  const rx=r*w/(half*2),ry=s*h/(depth*2);
  for(let y=max(0,floor(cy-ry));y<=min(h-1,cy+ry);y++){
   for(let i=max(0,floor(cx-rx));i<=min(w-1,cx+rx);i++){
    const dx=(i-cx)/rx,dz=(y-cy)/ry;
    patches[y*w+i]+=opacity*(1-edge(.49,1,dx*dx+dz*dz+dx*dz*.68));
   }
  }
 }
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=half*(2*(i+.5)/w-1),z=depth*(2*(j+.5)/h-1);
  const dx=half-abs(x),dz=depth-abs(z);
  const h0=min(dx,dz),px=x/a,pz=z/b;
  const angle=px*.76+pz*.65;
  const haze=sin(x*1.68+z*1.88)+cos(z*3.35-x)+sin(z*4.81+x*3.27);
  const glint=.006*haze;
  const contact=.36*exp(-h0*5.18)+.18*exp(-h0*1.34);
  const perimeter=1-edge(.47,2.21,h0);
  const leaf=min(.44,patches[j*w+i]);
  const warm=edge(-6.5,-2.9,angle)*(1-edge(.18,3.82,angle));
  // Offices on the west edge interrupt the last rays of daylight.
  const shadows=(.27*(1-edge(-5.42,-4.98,angle))+.135*(1-edge(-4.65,-4.41,angle))+
    .17*(edge(4.11,4.34,angle)-edge(5.22,5.47,angle))+.25*edge(5.84,6.18,angle));
  const cross=(1-edge(.025,.205,abs(angle+4.102)))*edge(.15,2.13,abs(pz));
  const haze2=.083*exp(-.11*(pz*pz+px*px));
  const top=exp(-.58*(pz+5.71)**2);
  const light=top*(.13+.94*exp(-1.08*(abs(px)-2.14)**2));
  const glimmer=exp(-.83*(dx*dx+(abs(pz)-3.39)**2));
  const rim=(light+glimmer*.73)*.63;
  const tint=1.01-haze2*.47+glint-contact-leaf-.14*perimeter-shadows-.073*cross;
  const cool=.16*edge(-.2,4.9,px-pz);
  const idx=(i+j*w)*4;
  for(const [q,f]of [tint+.39*warm+rim*1.66-.081,tint+.17*warm+rim*.67+cool*.53,tint+.039*warm+rim*.14+cool].entries())
   data[idx+q]=Math.round(126*max(.112,min(2.02,f)));
  data[idx+3]=255;
 }
 const map=new T.DataTexture(data,w,h);
 map.flipY=false;map.minFilter=T.LinearMipMapLinearFilter;map.magFilter=T.LinearFilter;
 map.generateMipmaps=true;map.needsUpdate=true;lights.set(key,map);
 return map;
}
export function paving(half,depth){
 const material=new T.MeshLambertMaterial({color:0xe2ecff,flatShading:true});
 const tint=lightmap(half,depth);
 material.customProgramCacheKey=()=>`terrace/${half}/${depth}`;
 material.onBeforeCompile=program=>{
  program.uniforms.lightField={value:tint};
  program.vertexShader='varying vec2 terracePos;\n'+program.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   terracePos=(instanceMatrix*vec4(position,1.)).xz/vec2(${(2*half).toFixed(3)},${(2*depth).toFixed(3)})+.5;`);
  program.fragmentShader='varying vec2 terracePos;uniform sampler2D lightField;\n'+program.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=texture2D(lightField,terracePos).rgb*2.02381;
   #include <opaque_fragment>`);
 };
 return material;
}
