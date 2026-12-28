/** Exercise opt-in and recovery without opening an audio device. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {setImmediate as settle} from 'node:timers/promises';
import vm from 'node:vm';
import {guestMixers,guestTracks} from '../watch/lobby.mjs';

const {studio,campus}=await guestMixers();
function fixture(script){
 const requests=[];
 const fetch=url=>new Promise(resolve=>requests.push({url,resolve}));
 const connect=next=>next;
 class AudioContext {
  state='running';
  createDynamicsCompressor(){return {connect,threshold:{},ratio:{},knee:{},attack:{},release:{}}}
  decodeAudioData(){return Promise.resolve({duration:8})}
 }
 const window={AudioContext,addEventListener(){}};
 const sandbox={window,fetch,document:{addEventListener(){}},console:{warn(){}},performance};
 vm.runInNewContext(script,sandbox);
 return {requests,player:window.officeFoley??sandbox.O99_AUDIO.player()};
}
const ok={ok:true,arrayBuffer:async()=>new ArrayBuffer(4)};

test('showroom and garden stay silent until enabled, share effects and ignore stale cues',async()=>{
 for(const script of [studio,campus]){
  const {requests,player}=fixture(script);
  player.reset?.();
  player.play('cut',1);
  assert.equal(requests.length,0);
  player.enable(true);
  player.run?.(true);
  player.play('cut',1);
  player.enable(false);
  assert.deepEqual(requests.map(r=>r.url),[guestTracks.fx]);
  requests[0].resolve(ok);
  await settle();
  assert.equal(player.inspect().on,false);
  assert.equal(player.inspect().played,0);
  player.enable(true);
  assert.equal(player.inspect().fx,8);
  assert.equal(requests.length,1);
 }
});

test('garden score is independent and a missing effects bank retries only on opt-in',async()=>{
 const {requests,player}=fixture(campus);
 player.enable(true);
 requests[0].resolve({ok:false,status:503});
 await settle();
 assert.match(player.inspect().err,/503/);
 player.play('cut');
 assert.equal(requests.length,1);
 player.enable(false);
 player.enable(true);
 player.tune(true);
 player.tune(false);
 assert.deepEqual(requests.map(r=>r.url),[guestTracks.fx,guestTracks.fx,guestTracks.score]);
 requests[1].resolve(ok);
 requests[2].resolve(ok);
 await settle();
 const {err,fx,score,music}=player.inspect();
 assert.deepEqual({err,fx,score,music},{err:'',fx:8,score:8,music:false});
});
