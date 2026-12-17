import {stringifySnapshots,parsePacket} from '../wire.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {MobaWorld} from '../world.mjs';
import {RULES,HERO_IDS} from '../catalog.mjs';
const source=(await readFile(new URL('../../../client/moba-web/host-worker.mjs',import.meta.url),'utf8')).replace(/^import .*;\r?\n/gm,'');
const roster=Array.from({length:10},(_,i)=>({id:'s'+i,heroId:HERO_IDS[i],team:Math.floor(i/5),bot:i>0,connected:i===0,peerId:i===0?'peer-test':null}));
function worker(state=null){let now=0,interval,acknowledged=0;const sent=[],context={stringifySnapshots,MobaWorld,RULES,self:{},performance:{now:()=>now},setInterval:fn=>{interval=fn;return 1;},clearInterval:()=>{interval=null;},postMessage:m=>sent.push(structuredClone(m)),close:()=>{},JSON};vm.runInNewContext(source,context);const ack=()=>{for(const p of sent)if(p.frameId>acknowledged){acknowledged=p.frameId;context.self.onmessage({data:{type:'frame_ack',epoch:3,frameId:p.frameId}});}};const send=m=>{context.self.onmessage({data:m});ack();};send({type:'init',epoch:3,revision:4,roster,state});return{sent,send,advance:ms=>{now+=ms;interval?.();ack();}};}
test('lost checkpoint acknowledgement retries the same revision and bytes',()=>{const w=worker();const first=w.sent.find(m=>m.type==='checkpoint');w.advance(3100);const checkpoints=w.sent.filter(m=>m.type==='checkpoint');assert.equal(checkpoints.length,2);assert.deepEqual(checkpoints[1],first);w.send({type:'checkpoint_ack',epoch:2,revision:5});w.advance(3100);assert.equal(w.sent.filter(m=>m.type==='checkpoint').at(-1).revision,5);w.send({type:'checkpoint_ack',epoch:3,revision:5});w.advance(2100);assert.equal(w.sent.filter(m=>m.type==='checkpoint').at(-1).revision,6);});
test('a final checkpoint is sent once after acknowledgement and finished simulation stays stopped',()=>{const world=new MobaWorld({roster});world.phase='finished';world.winner=0;world.units.find(e=>e.id==='core-1').hp=0;const w=worker(world.serialize());w.send({type:'checkpoint_ack',epoch:3,revision:5});w.send({type:'resume',epoch:3});for(let i=0;i<10;i++)w.advance(3000);assert.equal(w.sent.filter(m=>m.type==='checkpoint').length,1);assert(w.sent.filter(m=>m.type==='packet').map(m=>parsePacket(m.data)).every(s=>s.tick===0&&s.phase==='finished'));});
test('malformed participant commands do not stop the host simulation',()=>{const w=worker();w.send({type:'resume',epoch:3});for(const command of [undefined,null,[],{seq:NaN}])w.send({type:'command',epoch:3,peerId:'peer-test',command});w.advance(400);assert.equal(w.sent.filter(m=>m.type==='fatal').length,0);const frames=w.sent.filter(m=>m.type==='packet').map(m=>parsePacket(m.data));assert.equal(frames.filter(m=>m.code==='INVALID_INPUT').length,4);assert(frames.some(m=>m.type==='state'&&m.tick>0));});
test('a graceful handoff freezes commands and checkpoints a paid cast even with an earlier write in flight',()=>{
 for(const busy of [false,true]){
  const w=worker();
  const ack=revision=>w.send({type:'checkpoint_ack',epoch:3,revision});
  const command=m=>w.send({type:'command',peerId:'peer-test',epoch:3,command:m});
  if(!busy)ack(5);
  w.send({type:'resume',epoch:3});w.advance(50);
  command({type:'learn',skill:'q',seq:1});
  const me=w.sent.find(e=>e.type==='checkpoint').state.heroes[0];
  command({type:'cast',skill:'q',seq:2,x:me.x+1,z:me.z});
  w.send({type:'drain',epoch:2});w.send({type:'drain',epoch:3});w.send({type:'drain',epoch:3});
  w.send({type:'resume',epoch:3});command({type:'stop',seq:3});
  w.advance(400);
  if(busy)ack(5);
  assert(!w.sent.some(e=>e.type==='drained'));
  const last=w.sent.filter(e=>e.type==='checkpoint').at(-1);
  assert.equal(last.revision,6);assert.equal(last.state.heroes[0].lastSeq,2);
  assert.equal(last.state.casts.filter(c=>c.source===me.id).length,1);
  const next=worker(last.state);
  const initial=next.sent.find(e=>e.type==='checkpoint').state;
  assert.equal(initial.casts.filter(c=>c.source===me.id).length,1);
  ack(6);ack(6);w.advance(3500);
  assert.equal(w.sent.filter(e=>e.type==='checkpoint').length,2);
  assert.deepEqual(w.sent.filter(e=>e.type==='drained'),[{type:'drained',epoch:3,revision:6}]);
  next.send({type:'checkpoint_ack',epoch:3,revision:5});next.send({type:'resume',epoch:3});
  next.advance(400);next.send({type:'drain',epoch:3});
  const resumed=next.sent.filter(e=>e.type==='checkpoint').at(-1).state;
  assert(resumed.heroes[0].combat.marks.haste);
  assert(!resumed.casts.some(c=>c.source===me.id&&c.key==='q'));
 }
});
