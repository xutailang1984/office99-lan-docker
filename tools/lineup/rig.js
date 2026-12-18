// The brick plans in blender.py use the same local coordinate system for both tiers.
import * as T from 'three';
const cache=new Map();
// Flat normals and pigment are baked into each exposed face. The material code
// selects the response of brass, painted wood, porcelain and illuminated pixels.
function pigment(light){
 const m=new T.MeshLambertMaterial({vertexColors:true});
 m.customProgramCacheKey=()=>light?'ink-low-v3':'ink-v3';
 m.onBeforeCompile=shader=>{
  shader.vertexShader='attribute float response; varying float finishId;\n'+shader.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n finishId=response;');
  shader.fragmentShader='varying float finishId;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 eye = isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
  float side = 1.0-clamp(dot(normal,eye),0.,1.);
  float brass = smoothstep(.46,.645,finishId)*(1.-smoothstep(.82,.852,finishId));
  float magic = smoothstep(.806,.872,finishId);
  float silk = smoothstep(.12,.36,finishId);
  float shine = max(dot(normal,normalize(eye+vec3(-.5,.72,.39))),0.);
  float trace = side*side;
  vec3 albedo=diffuseColor.rgb;
  outgoingLight=outgoingLight*vec3(.994,.971,.956)+albedo*.068;
  outgoingLight+=vec3(.59,.79,1.)*trace*(.068+silk*.036+brass*.035)*smoothstep(-.4,.54,normal.y+.13*normal.x);
  outgoingLight+=mix(vec3(.98,.90,.82),albedo*.82+.18,brass)*pow(shine,9.+24.*brass)*(.016+.046*silk+brass*.36);
  outgoingLight+=magic*(albedo*.44+.083)+albedo*brass*.094;
  #include <opaque_fragment>`);
 };
 return m;
}
const materials=[pigment(false),pigment(true)];
const vectorColor=new T.Color();
function group(parent,x=0,y=0,z=0) {
  const node=new T.Group();node.position.set(x,y,z);parent.add(node);return node;
}
export async function decodeParts({parts,data}) {
  const packed=atob(data),u=new Uint8Array(packed.length);
  for(let i=0;i<packed.length;i++)u[i]=packed.charCodeAt(i);
  const stream=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));
  const view=new DataView(await new Response(stream).arrayBuffer());
  const meshes={};
  let p=0;
  for(const [key,count] of parts) {
    const pos=new Float32Array(count*3),n=new Int8Array(count*3),c=new Float32Array(count*3),idx=new Uint16Array(count*1.5),response=new Uint8Array(count);
    for(let i=0;i<count;i++,p+=13){
      response[i]=view.getUint8(p+12);
      for(let j=0;j<3;j++){
        pos[3*i+j]=view.getInt16(p+2*j,true)/10000;
        n[3*i+j]=view.getInt8(p+6+j);
      }
      vectorColor.setRGB(view.getUint8(p+9)/255,view.getUint8(p+10)/255,view.getUint8(p+11)/255,T.SRGBColorSpace);
      vectorColor.toArray(c,i*3);
      if(i%4===0){const v=1.5*i;idx[v]=i;idx[v+1]=i+1;idx[v+2]=i+2;idx[v+3]=i;idx[v+4]=i+2;idx[v+5]=i+3}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(pos,3));
    geo.setAttribute('normal',new T.BufferAttribute(n,3,true));
    geo.setAttribute('color',new T.BufferAttribute(c,3));
    geo.setAttribute('response',new T.BufferAttribute(response,1,true));
    geo.setIndex(new T.BufferAttribute(idx,1));geo.computeBoundingSphere();meshes[key]=geo;
  }
  if(p!==view.byteLength)throw Error('Incorrect mesh byte count');
  return meshes;
}
export async function actor(id,light=false){
  const key=id+(light?'-light':'');
  if(!cache.has(key))cache.set(key,decodeParts((light?globalThis.O99_LIGHT:globalThis.O99_MESH)[id]));
  // The bind container stays rigid for both the baked and interactive rigs.
  const meshes=await cache.get(key),root=new T.Group(),axis=group(root),b=group(axis),j={};
  const stamp=id==='printer';
  const {anchors}= (light?globalThis.O99_LIGHT:globalThis.O99_MESH)[id];
  function attach(k,parent){
    j[k]=group(j[parent],...anchors[k].map((v,n)=>v-anchors[parent][n]));
  }
  j.Torso=group(b,...anchors.Torso);
  j.Head=group(b,...anchors.Head);
  if(meshes.Face)j.Face=group(j.Head);
  if(stamp)j.Press=group(b,...anchors.Press);
  for(const side of ['L','R']){
    const a='Arm'+side,l='Leg'+side;
    j[a]=group(b,...anchors[a]);
    j['Forearm'+side]=group(j[a],0,anchors['Forearm'+side][1]-anchors[a][1]);
    j[l]=group(b,...anchors[l]);
    j['Knee'+side]=group(j[l],0,anchors['Knee'+side][1]-anchors[l][1]);
  }
  j.Prop=group(j.ForearmR,0,-.249,-.3);
  if(id==='lecturer'){
    j.Lens=group(j.Torso,.841,.42,.075);
    j.StandL=group(j.Lens,-.12,-.18,-.68);
    j.StandR=group(j.Lens,.12,-.18,-.68);
  }
  if(id==='courier')for(let i=0;i<3;i++)attach('Tail'+i,'Torso');
  if(id==='custodian'){j.Skiff=group(b);j.Baffle=group(j.ForearmL,0,.051,-.3)}
  for(const k of ['Archive','Ribbon','Saucer'])if(meshes[k])j[k]=group(j.ForearmL,0,.301);
  if(id==='printer')attach('Slip','Torso');
  if(id==='lecturer'){
    j.Reel=group(j.Lens,.24,.5,.3);
    j.Pointer=group(j.ForearmL,0,-.2,-.29);
  }
  if(id==='stapler'){
    j.Lever=group(j.Prop,0,.084,.035);
    attach('Feeder','Torso');
  }
  if(id==='courier')attach('Roll','Torso');
  if(id==='mechanic'){
    j.Glove=group(j.ForearmR,.065,0,-.04);
    attach('Boiler','Torso');
    for(let n=0;n<3;n++)attach('Valve'+n,'Boiler');
  }
  if(id==='broadcaster'){
    j.Headset=group(j.Head);
    j.Horn=group(j.Torso,.611,.69,.252);
  }
  if(id==='guardian'){
    j.FileL=group(j.Torso,-.653,.33,.139);
    j.FileR=group(j.Torso,.653,.33,.139);
  }
  if(id==='custodian'){
    j.TrackL=group(j.Skiff,-.811,.29,0);
    j.TrackR=group(j.Skiff,.811,.29,0);
    j.MopWing=group(j.Skiff,0,.359,-.724);
  }
  if(stamp)j.Writ=group(j.Head,0,.395,.24);
  if(id==='lecturer')j.Orrery=group(j.Head,0,.316,.04);
  if(id==='stapler')attach('Strip','Torso');
  if(id==='archer')attach('Fletch','Torso');
  if(id==='courier')attach('Scarf','Torso');
  if(id==='mechanic')attach('Gauge','Torso');
  if(id==='barista')attach('SteamPot','Torso');
  if(id==='broadcaster')j.Signal=group(j.Head,-.307,.076,.008);
  if(id==='guardian')j.Index=group(j.Torso,0,.68,.39);
  if(id==='custodian')j.Brush=group(j.Skiff,0,.236,-.951);
  for(const [key,mesh] of Object.entries(meshes)){
    if(!j[key])throw Error('Missing pivot '+key);
    const m=new T.Mesh(mesh,materials[+light]);m.name=key;m.castShadow=!light;m.receiveShadow=!light;j[key].add(m);
  }
  // Align the grip with the palm, independently of the prop's local hinge.
  const gap=({mechanic:.142,broadcaster:.016,guardian:-.075,stapler:-.073,courier:-.068,custodian:0,barista:.017,archer:-.024})[id]??-.125;
  const outward=({mechanic:.20,broadcaster:.125,courier:.09,barista:.065})[id]??0;
  const wheel=id==='custodian',swing=id==='mechanic',arm=id==='stapler';
  // The shoulder sockets and the neck follow the spine without inheriting
  // its full rotation. A narrow torso must still hold them during a dash.
  const socket=k=>new T.Vector3(...anchors[k]).sub(j.Torso.position);
  const headSeat=socket('Head'),leftSeat=socket('ArmL'),rightSeat=socket('ArmR');
  const lean=({courier:.133,archer:.041,stapler:.077,mechanic:.081,lecturer:-.044,broadcaster:-.021,guardian:.045})[id]??0;
  const stagger=({courier:.186,archer:.115,stapler:.08,mechanic:.12,lecturer:.06,broadcaster:-.084,guardian:.047,barista:.002})[id]??0;
  const stance=({courier:.055,archer:.055,stapler:.077,mechanic:.108,lecturer:.031,broadcaster:.061,guardian:.103,barista:.071,printer:.073})[id]??.055;
  const sin=Math.sin,cos=Math.cos;
  const grip=new T.Vector3(),wrist=new T.Vector3();
  function seat(k,v){j[k].position.copy(v).applyQuaternion(j.Torso.quaternion).add(j.Torso.position)}
  function stampPose(p,breath){
    // A two-handed stamp stays between the palms. Shoulder sockets stay on
    // the jacket at both extremes. Clamp only the high recoil of the prop.
    const lift=T.MathUtils.clamp(p.lift,-.45,1.4);
    const elbow=.39-.31*p.reach+.13*lift;
    const upper=1.025+.85*lift+.36*p.reach+.021*breath;
    const angle=upper+elbow;
    j.ArmL.rotation.set(upper,0,0);j.ArmR.rotation.copy(j.ArmL.rotation);
    j.ForearmL.rotation.x=j.ForearmR.rotation.x=elbow;
    wrist.set(0,-.301*cos(upper)-.251*cos(angle)+.043*sin(angle),
      -.301*sin(upper)-.251*sin(angle)-.043*cos(angle));
    j.Press.rotation.set(lift*.34,p.twist*.62,.012*breath);
    grip.set(0,-.192,-.483).applyQuaternion(j.Press.quaternion);
    j.Press.position.lerpVectors(j.ArmL.position,j.ArmR.position,.5).add(wrist).sub(grip);
  }
  function pose(p,t) {
    const sprung=p.spring||0,gaze=p.gaze||0;
    const breath=sin(t*3),step=sin(t*13)*p.run,wide=p.spread;
    root.position.set(p.x,p.y,p.z);root.rotation.y=p.yaw;root.scale.setScalar(p.size);
    axis.position.set(p.sway||0,(.02+.014*breath+.055*Math.abs(step))-p.down*.19,-(p.drive||0));
    axis.rotation.set(p.lean*.18,p.twist*.35,p.roll);
    const set=p.flat?0:1;
    const x=p.impactX??0,z=p.impactZ??0,weight=Math.hypot(x,z),turn=.124*x+.065*z;
    j.Torso.rotation.set(p.lean*.23+lean*set+.119*z,p.twist*.65+turn,.03*step-.145*x);
    seat('Head',headSeat);seat('ArmL',leftSeat);seat('ArmR',rightSeat);
    j.Head.rotation.set(.02*breath-p.look*.27-p.lean*.18-.066*z,-p.twist*.3+.025*sin(3.4*t)+gaze-.45*turn,.02*breath-.22*p.roll+.067*x);
    j.ArmL.rotation.set(p.left-.31*step+.092*weight,p.lTurn,-wide-.035*breath-.052*x);
    j.ArmR.rotation.set(p.right+.31*step+.061*weight,p.rTurn,wide+outward+.035*breath-.052*x);
    j.ForearmL.rotation.x=p.lBend+.114*weight;j.ForearmR.rotation.x=p.rBend+.053*weight;
    const rest=swing?-.63+.25*Math.sin(p.right-.55):id==='broadcaster'?-.22:0;
    j.Prop.rotation.set(-p.right-p.rBend+p.prop-(arm?.068:0),0,p.toolRoll+rest);
    j.Prop.position.set(0,0,gap).applyQuaternion(j.Prop.quaternion);
    j.Prop.position.y-=.255;j.Prop.position.z-=.043;
    if(wheel)for(const s of ['L','R']){
      j['Leg'+s].position.y=.772;
      j['Leg'+s].scale.y=.74;
    }
    const ready=set*stagger*(1-Math.min(1,Math.abs(p.run)))+(p.step||0);
    j.LegL.rotation.set(.77*step+p.knee*.63+ready,.42*ready,-stance-.18*p.down);
    j.LegR.rotation.set(-.77*step+p.knee*.96-ready,-.68*ready,stance+.18*p.down);
    j.KneeL.rotation.x=-Math.max(0,-step)*.93-p.knee*.9;
    j.KneeR.rotation.x=-Math.max(0,step)*.93-p.knee*1.16;
    const wave=sin(t*4.8);
    if(j.Writ)j.Writ.rotation.set(.1*wave-.46*p.lift+.21*p.down+.29*sprung,.16*p.twist,.118*breath);
    if(j.Orrery)j.Orrery.rotation.set(-.08,t*.653+p.lift+.89*p.pan,.21+.1*breath);
    if(j.Strip)j.Strip.rotation.set(.044*wave+.31*p.fire-.43*sprung,.1*breath,-.08*step);
    if(j.Fletch)j.Fletch.rotation.set(.13+.19*step+.39*p.knee,.36*breath-.62*p.twist+.36*sprung,-.1*wave);
    if(j.Scarf)j.Scarf.rotation.set(.14+.19*wave-.45*p.run-.48*sprung,.26*step-.19*p.twist,.16*wave);
    if(j.Gauge)j.Gauge.rotation.x=.076-t*3.7-p.prop*1.3-1.31*p.twist+1.27*sprung;
    if(j.SteamPot)j.SteamPot.rotation.set(.07*wave+.25*p.down-.31*sprung,-.47*p.twist,.05*wave+.13*step);
    if(j.Signal)j.Signal.rotation.set(-.1*wave-.23*p.clean,.19*step,.079*wave+.22*p.boost-.31*sprung);
    if(j.Index){j.Index.rotation.x=.18+.26*p.open+.4*sprung;j.Index.position.y=.61+.19*p.open+.034*breath+.09*sprung}
    if(j.Brush)j.Brush.rotation.x=t*5.1+4.97*p.plow;
    if(j.Press&&!p.flat)stampPose(p,breath);
    if(j.Lens){
      j.Lens.position.y=.42+.038*breath+.18*p.lift;
      j.Lens.rotation.set(p.prop,p.pan,0);
      j.StandL.rotation.z=-.23-.4*p.lift;j.StandR.rotation.z=.23+.4*p.lift;
    }
    if(j.Ribbon){
      j.Ribbon.rotation.set(-p.left-p.lBend+.1,0,.1+.24*p.lift-.39*sprung);
      j.Ribbon.position.y=.24+.24*p.lift;
      j.Ribbon.position.z=-.226-.184*p.lift+.14*sprung;
    }
    if(j.Saucer){
      j.Saucer.rotation.set(-p.left-p.lBend,0,wide);
      j.Saucer.position.set(-.147,.337,-.06);
    }
    if(j.Archive)j.Archive.rotation.set(-p.left-p.lBend,p.pan,wide);
    if(j.Baffle)j.Baffle.rotation.set(-p.left-p.lBend,p.pan,wide);
    if(j.Skiff){
      j.Skiff.rotation.y=p.pan;
      j.Skiff.position.y=-(.02+.014*breath-.06*p.down);
    }
    if(j.Slip)j.Slip.rotation.z=-.21*p.lift+.08*p.twist+.42*sprung;
    if(j.Reel){
      j.Reel.rotation.x=t*1.58+1.99*p.lift+1.46*sprung;
      j.Pointer.rotation.x=-p.left-.09+p.lift*.18;
    }
    if(j.Lever){j.Lever.rotation.x=.27*(1-p.fire);j.Feeder.rotation.x=.11+.13*p.fire+.35*sprung}
    if(j.Roll)j.Roll.rotation.x=.38*p.run+.16*p.twist;
    if(j.Boiler)for(let i=0;i<3;i++)j['Valve'+i].position.y=.35+.22*Math.max(0,Math.min(1,p.fill-i));
    if(j.Headset){
      j.Headset.position.y=p.clean*.31;
      j.Headset.rotation.z=-.21*p.clean;
      j.Horn.rotation.y=p.boost*.51+.09;
      j.Horn.position.x=.722+.19*p.boost;
      j.Horn.position.z=.29-.84*p.boost;
    }
    if(j.FileL)for(const dir of [-1,1]){
      const door=dir<0?j.FileL:j.FileR;
      door.position.x=dir*(.615+.33*p.open);
      door.position.z=.19-.37*p.open;
      door.rotation.y=-dir*(.13+.79*p.open+.24*sprung);
    }
    if(j.TrackL){j.MopWing.position.z=-.712-.55*p.plow-.21*sprung;j.MopWing.scale.x=1+.62*p.plow}
    if(j.Tail0)for(let i=0;i<3;i++){
      j['Tail'+i].rotation.y=.11*sin(t*7-i*.6)-.2*p.twist-.18*sprung*(i+1);
      j['Tail'+i].position.y=-.08-i*.12+p.run*i*.06+.055*sin(5*t-i*.48);
    }
  }
  return {id,root,pose,light};
}
export function initial(){
 return {x:-3.75,y:.02,z:.36,yaw:-2.26,size:1.16,look:0,gaze:0,spring:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.24,right:.46,spread:.06,lTurn:0,rTurn:0,lBend:.05,rBend:.07,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0};
}
