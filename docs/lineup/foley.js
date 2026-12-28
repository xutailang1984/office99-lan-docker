/* Separate, opt-in playback of the original score and real, pre-mixed material layers. */
(() => {
'use strict';
const source=globalThis.O99_SOUND;
const events=(id,bad=false)=>globalThis.O99?.cueTrack?.(id,bad)??source.events[+bad][id];
// Reuse one decoded buffer across listening, demonstrations and interactive play.
let shared;
const buffers=Object.create(null);
function context(unlocked){
 // A network client may unlock the device before the samples arrive.
 if(!shared||shared.state==='closed')shared=unlocked??new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
 return shared;
}
async function load(name){
 const ctx=context();
 if(source.tracks){
  const response=await fetch(source.tracks[name]);
  if(!response.ok)throw Error('Audio '+name+' HTTP '+response.status);
  return ctx.decodeAudioData(await response.arrayBuffer());
 }
 return ctx.decodeAudioData(Uint8Array.from(atob(source[name]),c=>c.charCodeAt(0)).buffer);
}
async function decode(name){
 if(name!=='fx'&&name!=='score')throw RangeError('Unknown track');
 return buffers[name]??=load(name).catch(e=>{delete buffers[name];throw e});
}
function player(){
 let ctx,bus,on=false,music=false,last=-1,previous='',err='',queued=0,played=0;
 let fx,musicBuffer,song,head=0,since=0,rolling=false;
 const pending=new Map(),loaded={};
 let scoreLevel,waiting;
 function retire(item,envelope,seconds=.014){
  const now=ctx.currentTime;
  if(envelope.cancelAndHoldAtTime)envelope.cancelAndHoldAtTime(now);
  else{
   const gain=envelope.value;
   envelope.cancelScheduledValues(now);
   envelope.setValueAtTime(gain,now);
  }
  envelope.linearRampToValueAtTime(0,now+seconds);
  item.stop(now+seconds+.001);
 }
 function get(name,retry=false){
  // A failed request can be retried on the next explicit sound toggle.
  if(loaded[name]===null&&!retry)return;
  if(loaded[name])return loaded[name];
  err='';
  loaded[name]=decode(name).then(x=>{
    if(name==='fx')fx=x;else{musicBuffer=x;score()}
    return x;
  }).catch(e=>{loaded[name]=null;err=String(e);console.warn('Audio decode',e);return null});
  return loaded[name];
 }
 function connect(){
  if(!ctx||ctx.state==='closed'){
   ctx=context();
   bus=ctx.createDynamicsCompressor();
   bus.threshold.value=-9;bus.ratio.value=5;bus.knee.value=8;
   bus.attack.value=.004;bus.release.value=.145;
   bus.connect(ctx.destination);
  }
  if(ctx.state!=='running')ctx.resume().catch(e=>{err=String(e)});
 }
 function clearVoices(){
  for(const [item,env] of pending)retire(item,env);
  pending.clear();last=-1;
 }
 function score(){
  if(song&&(!rolling||!music)){
   head=(head+ctx.currentTime-since)%musicBuffer.duration;
   retire(song,scoreLevel,.062);song=null;scoreLevel=null;
  }
  if(!song&&rolling&&music&&musicBuffer&&!document.hidden){
   song=ctx.createBufferSource();
   song.loop=true;song.buffer=musicBuffer;
   const vol=ctx.createGain();scoreLevel=vol.gain;vol.gain.value=.001;
   vol.gain.linearRampToValueAtTime(.41,ctx.currentTime+.17);
   song.connect(vol).connect(bus);since=ctx.currentTime;song.start(0,head);
  }
 }
 function run(flag){
   rolling=flag;score();
   if(!flag)clearVoices();
 }
 function play(name,volume=1,pitch=1,pan=0,delay=0){
  if(!on||!source.index[name]||document.hidden)return;
  if(!fx){
   // Keep only the latest cue during a download. Replaying a backlog is noisy.
   const job=get('fx');
   if(!job)return;
   const stamp=queued,previous=waiting;
   waiting=()=>{if(on&&rolling&&stamp===queued)play(name,volume,pitch,pan,delay)};
   if(!previous)job.then(buffer=>{const cue=waiting;waiting=null;if(buffer)cue()});
   return;
  }
  if(pending.size>=20){
   const oldest=pending.keys().next().value;
   retire(oldest,pending.get(oldest),.009);pending.delete(oldest);
  }
  const [at,length]=source.index[name],voice=ctx.createBufferSource(),vol=ctx.createGain();
  voice.buffer=fx;voice.playbackRate.value=pitch;
  // Keep the 72 ms guards silent even if the compressed bank has slight pre-echo.
  const begin=ctx.currentTime+delay,end=begin+length/pitch;
  const amp=volume*.82;
  vol.gain.setValueAtTime(0,begin);
  vol.gain.linearRampToValueAtTime(amp,begin+.0021);
  vol.gain.setValueAtTime(amp,end-.011);
  vol.gain.linearRampToValueAtTime(0,end);
  if(pan&&ctx.createStereoPanner){
   const balance=ctx.createStereoPanner();balance.pan.value=Math.max(-1,Math.min(1,pan));
   voice.connect(vol).connect(balance).connect(bus);
  }else voice.connect(vol).connect(bus);
  voice.onended=()=>pending.delete(voice);pending.set(voice,vol.gain);
  voice.start(begin,at,length);played++;
 }
 function tick(ids,bad,t,paused,slow){
  if(rolling===paused)run(!paused);
  if(!on||!ctx)return;
  const tag=ids.join('|')+bad;
  if(paused||tag!==previous||last>t||t-last>.22){
   queued++;clearVoices();previous=tag;last=t;return;
  }
  ids.forEach((id,k)=>{
   for(const [when,n,amp,rate=1] of events(id,bad)){
    if(when<=last||when>t)continue;
    play(n,amp*(ids.length===1?1:.81),rate*(slow?.93:1),ids.length===1?0:k===0?-.7:.7);
   }
  });last=t;
 }
 function enable(value){
  on=value;if(value){connect();get('fx',true)}else{queued++;clearVoices()}
 }
 function tune(value){
  music=value;
  if(value){connect();get('score',true)}
  score();
 }
 function clear(){queued++;run(false)}
 return {enable,tune,run,tick,clear,play,
  cue(id,which,...opts){play(source.cues[id][which],...opts)},
  inspect:()=>({on,music,rolling,running:!!song,played,voices:pending.size,fx:fx?.duration,score:musicBuffer?.duration,err,state:ctx?.state})};
}
globalThis.O99_AUDIO={player,events,context,decode};
})();
