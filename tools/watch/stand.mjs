/** Fixed, timed stage directions for two actors in the empty disposable QA room.
 * Browser keys only. No simulation reads other than the public controls overlay,
 * no client state changes. Keep the original idle-night test as a separate case. */
import {setTimeout as delay} from 'node:timers/promises';
import {strict as assert} from 'node:assert';
export function stand(clients,hold,push){
  const controls=c=>c.frame.evaluate(()=>JSON.parse(document.body.dataset.controlsState));
  async function face(c,yaw,pitch){
    const {yaw:y,pitch:p}=await controls(c);
    const dx=Math.atan2(Math.sin(yaw-y),Math.cos(yaw-y));
    const dy=pitch-p;
    await Promise.all([
      Math.abs(dx)>.017&&hold(c.page,dx>0?'ArrowLeft':'ArrowRight',Math.abs(dx)*1000/1.8),
      Math.abs(dy)>.017&&hold(c.page,dy>0?'ArrowUp':'ArrowDown',Math.abs(dy)*1000)
    ]);
    await delay(120);
  }
  const [a,b]=clients;
  const cue=async(c,ms,focus=false)=>{
    const mouse=c.page.mouse;
    if(focus){await mouse.down({button:'right'});await delay(225)}
    try{await mouse.down();await delay(ms)}
    finally{await mouse.up();if(focus)await mouse.up({button:'right'})}
  };
  const show=async()=>{
    assert(clients.length===2&&clients.every(c=>new URL(c.page.url()).hostname==='127.0.0.1'));
    await Promise.all([face(a,2.71,-.074),face(b,-2.68,-.071)]);
    await delay(6700);
    await face(a,2.55,-.04);
    await delay(4350);
    push('South door cue');
    await Promise.all([face(a,2.69,-.19),face(b,-2.67,-.18)]);
    await Promise.all([cue(a,910,true),cue(b,1220)]);
    await Promise.all([face(a,2.61,-.089),face(b,-2.59,-.096)]);
    await Promise.all([cue(a,1260),cue(b,1270,true)]);
    await Promise.all(clients.map(c=>c.page.keyboard.press('r')));
    await delay(2290);
    await Promise.all([face(a,2.79,-.11),face(b,-2.78,-.088)]);
    await Promise.all([cue(a,1200,true),cue(b,1120)]);
    await face(a,2.59,-.12);
    await Promise.all([cue(a,1370),cue(b,1390)]);
    await Promise.all(clients.map(c=>c.page.keyboard.press('r')));
    await delay(2270);
    await Promise.all([face(a,2.72,-.094),face(b,-2.62,-.089)]);
    await Promise.all([cue(a,1520),cue(b,1460,true)]);
    await Promise.all([cue(a,1300,true),cue(b,1300)]);
    await delay(1600);
    await Promise.all([face(a,2.05,-.24),face(b,-2.39,-.16)]);
    await delay(1300);
    await face(a,2.63,-.13);
    push('South door take complete');
  };
  return show();
}
