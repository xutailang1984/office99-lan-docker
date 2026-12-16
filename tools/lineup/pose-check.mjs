// Check joint contact in the actual sampled world transforms. Measurements
// are local to the body, so the translation of a jump cannot hide a gap.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const root=path.resolve(process.env.LINEUP_GEOMETRY);
const {Vector3,Matrix4}=createRequire(path.resolve(process.env.LINEUP_DEPS,'package.json'))('three');
const poses=JSON.parse(fs.readFileSync(path.join(root,'poses.json')));
const data=JSON.parse(fs.readFileSync(path.join(root,'studio/studs.json')));
const results={};
for(const [key,frames]of Object.entries(poses)){
 const id=key.split('-')[0],anchors=k=>new Vector3(...data[id+'__'+k].anchor);
 const result=results[key]={frames:0,maxSeatMm:0,maxElbowMm:0,maxGraspMm:0,faceAligned:true};
 const v=(m,x=0,y=0,z=0)=>new Vector3(x,y,z).applyMatrix4(m);
 for(const transform of Object.values(frames)){
   const m=Object.fromEntries(Object.entries(transform).map(([k,mat])=>[k,new Matrix4().fromArray(mat)]));
   if(m.Face)assert.deepEqual(transform.Face,transform.Head);
   for(const socket of ['Head','ArmL','ArmR']){
     const point=v(m[socket]).applyMatrix4(m.Torso.clone().invert());
     const e=point.distanceTo(anchors(socket).sub(anchors('Torso')))*1000;
     result.maxSeatMm=Math.max(e,result.maxSeatMm);
     assert(e<.01,key+' '+socket+' socket detached');
   }
   for(const side of ['L','R']){
     const p=m['Arm'+side],f=m['Forearm'+side];
     const e=v(f).applyMatrix4(p.clone().invert()).distanceTo(new Vector3(0,-.301,0))*1000;
     result.maxElbowMm=Math.max(e,result.maxElbowMm);assert(e<.01,key+' elbow');
     if(m.Press){
       const grip=v(f,0,-.251,-.043).applyMatrix4(m.Press.clone().invert());
       const contact=new Vector3(side==='L'?-.384:.384,-.192,-.483);
       const d=grip.distanceTo(contact)*1000;
       result.maxGraspMm=Math.max(d,result.maxGraspMm);
       // Handle cross-section 128 x 128 mm. The palm stays inside the grip.
       assert(d<64,key+' handle '+d);
     }
   }
   result.frames++;
 }
 assert.equal(result.frames,169);
}
assert.equal(Object.keys(results).length,20);
fs.writeFileSync(path.join(process.env.LINEUP_OUTPUT,'joint-audit.json'),JSON.stringify(results,null,2)+'\n');
console.log('OK',Object.keys(results).length*169,'poses',results['printer-Combo'],results['printer-Counter']);
