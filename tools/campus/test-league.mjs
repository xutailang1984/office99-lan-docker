import fs from 'node:fs';
import assert from 'node:assert/strict';
import {local,out,playable,uri} from './chrome.mjs';
import {useClock} from './motion-harness.mjs';
import {chooseMatch,arrange} from './league-fixtures.mjs';
const source=process.argv[2]||playable,old=!!process.argv[2];
const label=(old?'previous-':'')+'league-turns',rows=[];
await local(async p=>{
 await p.addInitScript(()=>{try{localStorage.setItem('office99.roof.garden.v1',JSON.stringify({tier:1}))}catch{}});
 await p.setViewportSize({width:960,height:600});
 for(const [kind,hz,seconds] of [['tower',60,8],['retaliate',60,8],['retaliate',30,8],['kite',60,3],['retreat',60,4],['chase',60,3.5],['defend',60,3],['tower',30,8],['kite',120,3]]){
  await p.goto(uri(source)+'?hero=printer');
  await p.waitForFunction(()=>window.office99?.sim.t>=1);
  await chooseMatch(p);
  await p.evaluate(useClock);
  await p.evaluate(arrange,kind);
  const row=await p.evaluate(({hz,seconds})=>{
   const {report,frame,s}=behavior;
   for(let i=0;i<hz*seconds;i++)frame(i,hz);
   const get=k=>report.data.map(q=>q[k]);
   const x=get(2),z=get(3),d=get(5),h=get(11);
   const r=(i,n)=>Math.max(...n.slice(i*30,i*30+30))-Math.min(...n.slice(i*30,i*30+30));
   return {...report,hz,gl:lab.v.renderer.getContext().getError(),end:s.t,hold:r(2,d),start:d[0],at3:d[89],
    at6:d[179],finish:d.at(-1),homeGain:h[0]-h.at(-1),endPos:[x.at(-1),z.at(-1)]};
  },{hz,seconds});
  rows.push(row);fs.writeFileSync(out+'/'+label+'.json',JSON.stringify(rows));
  const {data,errors,...summary}=row;
  console.log(JSON.stringify({...summary,errors:errors.length}));
 }
},label);

if(!old){
 for(const r of rows){
  assert.deepEqual(r.errors,[]);
  assert.equal(r.gl,0);
  assert(r.max*r.hz<725,'unexpected instantaneous spin');
  assert(r.data.every(q=>Number.isFinite(q[4])&&Math.abs(q[4]-q[10])<1e-5));
  if(r.kind==='tower'){
   assert(r.hold<.001&&r.at3>11&&r.at6<8.8&&r.finish>11);
   assert(r.flips<=3&&r.attacks>0);
   const escort=r.data.filter(q=>q[1]>=4*r.hz&&q[1]<6*r.hz);
   assert(escort.some(q=>q[13])&&escort.every(q=>!q[12]));
   assert(r.data.some(q=>q[1]>=6*r.hz&&q[12]));
   assert(r.data.filter(q=>q[0]>=6030&&q[0]<6120).every(q=>q[5]>11&&q[8]==null));
  }else if(r.kind==='retaliate'){
   assert(r.hold<.001&&r.at3>11&&r.finish>11&&r.flips<=3&&r.attacks>0);
   const dive=r.data.findIndex(q=>q[12]&&q[5]<8.8);
   assert(dive>0&&r.data.slice(0,dive).some(q=>q[13]));
   const exit=r.data.findIndex((q,i)=>i>dive&&q[5]>8.8);
   assert(exit>dive&&r.data.slice(exit).every(q=>q[5]>8.8));
   assert(r.data.filter(q=>q[0]>=6030&&q[0]<6120).every(q=>q[5]>11&&q[8]==null));
  }else if(r.kind==='kite'){
   assert(r.turn<2&&r.journey>12&&r.attacks>=3);
  }else if(r.kind==='retreat'){
   assert(r.flips===0&&r.journey>20&&r.homeGain>17);
   assert(r.data.slice(1).every(q=>q[9]===1&&q[7]==null));
  }else if(r.kind==='chase'){
   assert(r.flips===0&&r.attacks>0&&r.data.some(q=>q[7]!=null));
   assert(r.data.some(q=>q[7]!=null&&q[0]<6010));
   assert(r.data.some(q=>q[7]==null&&q[0]>6010&&q[0]<6030));
   assert(r.data.some(q=>q[7]!=null&&q[0]>6030));
  }else{
   const d=Math.hypot(r.endPos[0]+36,r.endPos[1]-36);
   assert(r.flips===0&&r.homeGain>10);
   assert(d>3&&d<4.2&&r.endPos[0]>-33);
  }
 }
}
