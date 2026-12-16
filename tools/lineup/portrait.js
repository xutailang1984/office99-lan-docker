// A consistent portrait lens for both generations of the office cast.
// Reuse actor geometry and colors. Never deform a head to fit its frame.
import * as T from 'three';

const human=new Set(['printer','lecturer','archer','stapler','barista','broadcaster']);
const body=/^(Head|Face|Torso|Knee[LR]|Leg[LR]|Arm[LR]|Forearm[LR])$/;
const plaster=new T.MeshStandardMaterial({color:0xebe1d5,roughness:.76,metalness:0});
const ink=new T.MeshBasicMaterial({color:0x142239});
const slate=new T.Color(0x26314b);
const bg=new T.Color(0xdce6f5);
const accent=new T.Color(),tab=new T.Color();
const targets={};
const viewOf=(kind)=>['portrait','face','clay','bones'].includes(kind);
const center=new T.Vector3();
export function study(theatre,{kind='face',turn=.58,look=.078,zoom=1,at=.185,flat=false,actor,alternate}={}){
 const {renderer,id}=theatre,main=actor??theatre.main;
 const bust=kind==='portrait'||kind==='clay',bodyOnly=kind==='shape'||kind==='ink',face=viewOf(kind),bare=kind==='bones'&&human.has(id);
 const meshOnly=kind==='clay'||bare;
 const root=main.root;
 // The same poses, world units, light and view angle isolate geometry edits.
 if(!targets[id])targets[id]=new T.Color(O99_ROSTER.heroes[id].color);
 if(!theatre.portrait){
   const set=new T.Scene();
   const camera=new T.OrthographicCamera(-1,1,1,-1,.1,50);
   const sun=new T.DirectionalLight(0xffeddb,2.53);
   const fill=new T.HemisphereLight(0xfff6f1,0xbcafe3,1.42);
   const edge=new T.DirectionalLight(0xb9dcff,1.65);
   const bounce=new T.DirectionalLight(0xffebd7,.77);
   sun.position.set(-3.7,5.4,5.1);
   edge.position.set(2.4,3,-5);bounce.position.set(1,.2,6);
   sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
   Object.assign(sun.shadow.camera,{left:-2.8,right:2.8,top:4,bottom:-1,near:.02,far:16});
   sun.shadow.camera.updateProjectionMatrix();
   sun.shadow.normalBias=.0018;sun.shadow.bias=-.000095;sun.shadow.intensity=.51;sun.shadow.radius=1.2;
   set.add(sun,fill,edge,bounce);
   theatre.portrait={set,camera,sun,fill,edge,bounce};
 }
 const {set,camera:cam,sun,fill,bounce,edge}=theatre.portrait;
 const head=root.getObjectByName('Head').parent,kept=[];
 const part=root.getObjectByName('Face'),hasFace=!!part;
 const sculpt=part?.geometry;
 const noColor=kind==='ink';
 const target=targets[id];
 const t=flat?0:at;
 const original=root.parent;
 const home={flat:flat||face,x:0,y:0,z:0,yaw:Math.PI+turn,size:1,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.36,right:.43,spread:.13,lTurn:0,rTurn:0,lBend:.07,rBend:.02,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0};
 set.add(root);
 try{
   if(alternate&&part)part.geometry=alternate;
   main.pose(home,t);
   if(face||flat){
    head.rotation.set(0,0,0);
    head.parent.parent.rotation.set(0,0,0);
   }
   root.updateMatrixWorld(true);
   const meshes=[];
   root.traverse(m=>{if(m.isMesh)meshes.push(m)});
   for(const m of meshes){
     const name=m.name;
     kept.push([m,m.visible]);
     if(bare)m.visible=name==='Face'||(!hasFace&&name==='Head');
     else if(face)m.visible=['Head','Face','Headset','Signal','Writ','Orrery'].includes(name)||(bust&&body.test(name));
     else if(bodyOnly)m.visible=body.test(name);
   }
   head.getWorldPosition(center);
   const pivot=center.clone();
   if(face){
     const forward=bare?-.087:bust?-.046:-.023;
     center.copy(new T.Vector3(0,bare?-.016:bust?-.075:.012,forward).applyMatrix4(head.matrixWorld));
   }else center.set(0,1.45,0);
   const span=(face?(bare?.965:bust?1.326:1.235):3.19)/zoom;
   const aspect=theatre.aspect;
   const h=face?span*Math.max(1,.94/aspect):Math.max(span,2.53/aspect/zoom);
   const w=h*aspect;
   cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;
   cam.position.set(center.x,center.y+Math.sin(look)*10,center.z+Math.cos(look)*10);
   cam.lookAt(center);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
   const clay=meshOnly||noColor;
   set.overrideMaterial=noColor?ink:meshOnly?plaster:null;
   accent.copy(slate).lerp(target,.135);
   set.background=tab.copy(noColor?bg:clay?slate:accent);
   fill.intensity=meshOnly?.7:1.57;
   bounce.intensity=meshOnly?.21:.65;
   sun.position.set(meshOnly?-5.2:-4.1,meshOnly?6.75:5.5,meshOnly?3:5.4);
   sun.intensity=meshOnly?3.27:2.45;
   edge.intensity=meshOnly?1.32:1.78;
   const shadow=sun.shadow.camera;
   shadow.top=face?3.65:4.7;shadow.bottom=face?-.65:-1.2;
   shadow.updateProjectionMatrix();
   renderer.render(set,cam);
   const info=renderer.info;
   const pose={id,kind,turn,zoom,span:h,pivot:pivot.toArray(),hasFace,tier:main.light?'light':'studio',objects:meshes.filter(m=>m.visible).map(m=>m.name),triangles:info.render.triangles};
   return pose;
 }finally{
   for(const [m,visible]of kept)m.visible=visible;
   if(alternate&&part)part.geometry=sculpt;
   original.add(root);
 }
}
