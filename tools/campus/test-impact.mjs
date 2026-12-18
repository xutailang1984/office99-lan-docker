// Check the offline browser bundle, including the display copy used by bots.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/tests.js';
import '../../docs/lineup/pace.js';
import {recordImpact,localImpact,contact,settlePose} from '../lineup/impact.mjs';
import {HZ} from '../lineup/practice.js';
import {League} from './match.js';
import {exhibits} from './exhibits.js';
import {local,out,playable,uri} from './chrome.mjs';

const zero={x:0,z:0};
const u={x:1,z:0,hp:700,born:0,hit:0},source={x:0,z:0};
recordImpact(u,source,0,0);
assert.equal(u.impact,undefined);
recordImpact(u,source,0,300);
const display=Object.create(u);
assert(localImpact(display,.055*HZ,0).x>1);
assert(localImpact(display,.055*HZ,Math.PI/2).z>1);
assert(localImpact(display,.055*HZ,0,'guardian').x<.6);
assert.deepEqual(localImpact(display,.35*HZ,0),zero);
// First contact at 0, another at 5 ticks, then a new pose at 6 ticks.
// The pose must inherit the still-visible flash even when its own timer resets.
const volley={x:1,z:0,hp:2000,born:0};
for(const [at,side] of [[0,0],[5,2],[6,0]]){
 volley.hit=at;
 recordImpact(volley,{x:side,z:0},at,150);
}
const lights=[];
contact({halo:(...v)=>lights.push(v),glow:(...v)=>lights.push(v)},volley,7);
assert.equal(volley.impact.start,6);
assert.equal(volley.impact.flash,5);
assert.equal(lights.length,3);
assert(lights.flat().every(Number.isFinite));
assert(lights[0][0]>volley.x);
for(let i=1;i<=HZ*2;i++){
 const before=localImpact(u,i,0);
 u.hit=i;
 recordImpact(u,{x:i%2?2:0,z:1},i,260);
 assert.deepEqual(localImpact(display,i,0),before,'no discontinuity when another pellet arrives');
 for(let j=0;j<5;j++){
  const v=localImpact(display,i+j/5,0);
  assert(Math.hypot(v.x,v.z)<1.081);
  const valid=(...args)=>assert(args.every(Number.isFinite));
  contact({halo:valid,glow:valid},u,i+j/5);
 }
}
u.born=u.hit;
assert.deepEqual(localImpact(display,u.hit+1,0),zero);
const pose={y:0,roll:0,knee:0,size:.85};
settlePose(pose,1);
assert.equal(pose.size,.85);
assert(pose.y<-2.6);
const s=new League('printer',{seed:8});
s.t=20*HZ;
const bird=s.scouts.find(q=>q.side==='bot'),tower=s.forts.find(q=>q.side==='bot'&&!s.locked(q));
bird.hp=3;
assert.equal(s.harm(bird,100),1);
assert.equal(bird.impact.at,s.t);
const hp=tower.hp;
tower.shield=100;
assert.equal(s.harm(tower,10,'true'),0);
assert.equal(tower.hp,hp);
assert.deepEqual(localImpact(tower,s.t+2,0),zero);
const colors=[],pen={halo:(x,y,z,w,h,c)=>colors.push(c)};
contact(pen,tower,s.t+1);
contact(pen,tower,s.t+9);
assert.deepEqual(colors,[0x86e9ff]);

const data=[];
await local(async p=>{
 await p.goto(uri(playable)+'?demo=repair&hero=printer');
 await p.waitForFunction(()=>window.office99&&!office99.snapshot().busy);
 const ids=await p.locator('#lineup button').evaluateAll(rows=>rows.map(b=>b.dataset.art));
 assert.equal(ids.length,10);
 for(const id of [...ids,...exhibits.map(q=>q.key)]){
  await p.locator('#identity').selectOption(id);
  await p.waitForFunction(id=>office99.snapshot().id===id&&!office99.snapshot().busy,id);
  const sample=await p.evaluate(async hero=>{
   const {sim,view}=office99,unit=hero?sim.p:view.visible[0],rig=view.rigs.get(unit.id);
   const root=rig.root,head=hero?root.getObjectByName('Head'):null;
   const parts=hero?[head,root.getObjectByName('Torso'),root.getObjectByName('ArmL')]:rig.joints.map(j=>j.m);
   function lengths(){
    root.updateMatrixWorld(true);
    return [root,...parts].flatMap(q=>{
     const a=q.matrixWorld.elements;
     return [0,4,8].map(k=>Math.hypot(a[k],a[k+1],a[k+2]));
    });
   }
   const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
   const dims=lengths(),original=head?.geometry,at=sim.t;
   const row={kind:unit.kind,maxChange:0,tilt:0,samples:0,visible:0,age:0};
   const hit=()=>document.querySelector('#knock').click();
   const measure=()=>{
    if(!root.visible)return;
    row.visible++;
    const next=lengths();
    if(head&&head.geometry!==original)throw Error('A hit replaced the head');
    row.maxChange=Math.max(row.maxChange,...dims.map((x,i)=>Math.abs(next[i]-x)));
    row.tilt=Math.max(row.tilt,Math.abs(root.rotation.x),Math.abs(root.rotation.z));
   };
   hit();
   row.age=unit.impact?.at-at;
   const limit=performance.now()+3600;
   do{
    measure();row.samples++;
    await frame();
   }while(sim.t-at<12&&performance.now()<limit);
   row.observed=sim.t-at;
   hit();measure();
   if(!hero){
    hit();row.down=unit.hp===0;
    do{
     measure();
     await frame();
    }while(sim.t-unit.died<7&&performance.now()<limit);
   }
   document.querySelector('#renew').click();
   return row;
  },ids.includes(id));
  data.push({id,...sample});
  writeFileSync(out+'/impact.json',JSON.stringify(data,null,2));
  assert.equal(sample.age,0,id+' hit tick');
  assert(sample.maxChange<1e-6&&sample.visible>1&&sample.observed>=12,JSON.stringify(data.at(-1)));
  if(['tower','core'].includes(sample.kind))assert.equal(sample.tilt,0,id+' anchored');
  if(!ids.includes(id))assert.equal(sample.down,true);
  await p.waitForFunction(()=>!office99.snapshot().busy&&office99.snapshot().steps===0&&office99.snapshot().rank===0);
  console.log('PASS',id,sample.visible,sample.maxChange);
 }
},'impact');
console.log('OFFLINE_IMPACT_OK',data.length,Math.max(...data.map(q=>q.maxChange)));
