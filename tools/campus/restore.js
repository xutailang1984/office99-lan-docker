// A repair is a visual clock. Simulation HP, targeting and casting never wait for it.
// Each course is a subset of the same authored lattice as the undamaged part.
import * as T from 'three';
import {clamp} from '../lineup/practice.js';
import {wound} from './battle.js';
const {min,max,sin,cos,PI}=Math;
const p=new T.Vector3();
const order=[0,3,1,4,2];
const stageIndex=rank=>order[rank]??2;
export function wearActor(s,rig,u,d,budget,displayTime=s.t){
 const rank=wound(u),t=s.t;
 let a=rig.repair;
 if(!a||a.u!==u||a.born!==u.born||t-a.prev>14||a.prev>t){
  rig.repair=a={u,born:u.born,prev:t,index:rank,due:0,previousHealth:u.hp};
 }
 if(!u.hp||rank>a.index||u.hp<a.previousHealth&&rank>=a.index){a.index=rank;a.due=0}
 a.prev=t;a.previousHealth=u.hp;
 if(rank<a.index){
  if(!a.due)a.due=t+8;
  while(t>=a.due&&a.index>rank){a.index--;a.due+=8}
 }else a.due=0;
 const step=stageIndex(a.index);
 rig.wear(step);rig.damageRank=a.index;
 if(rank>=a.index||!u.hp||!budget.remaining){if(rank===a.index)a.due=0;return}
 const k=clamp((displayTime+9-a.due)/8,0,1),returning=(1-k)**2;
 const out=budget.quality;
 const shine=sin(k*PI);
 const n=[2,3,5][out];
 for(const pack of [rig.kit,rig.pauldron]){
  const cells=O99_FORMS.restore[pack.code+'@'+a.index];
  if(!cells?.length)continue;
  pack.part.updateWorldMatrix(true,false);
  for(let j=0;j<n&&budget.remaining;j++){
   const row=cells[(j+((a.index%2)*3))%cells.length],r=row[3]+(.064+.035*(j%3))*(1-k)+.045*shine;
   p.set(row[0],row[1],row[2]).applyMatrix4(pack.part.matrixWorld);
   const spin=j*2.406+displayTime*.08;
   const x=p.x+cos(spin)*returning*.96,z=p.z+sin(spin)*returning*.96;
   const y=p.y+.45*returning+.23*shine;
   const f=.37+.58*shine;
   d.box(x,y,z,r,r*1.16,r,row[6],returning*5,1,returning*4);
   if(j===0)d.halo(x,y,z,.86,.84,0x65ffd1,.42*f);
   budget.remaining--;budget.visible++;
  }
 }
}
