globalThis.O99_SOUND={"index":{"page":[0.072,0.51],"seal":[0.726,0.67],"reject":[1.54,0.81],"ratchet":[2.494,0.39],"stamp":[3.028,1.25],"imprint":[4.422,0.92],"tear":[5.486,0.65],"stand":[6.28,0.54],"frame":[6.964,0.43],"film":[7.538,0.79],"bulb":[8.472,1.03],"sweep0":[9.646,0.82],"sweep1":[10.61,0.82],"sweep2":[11.574,0.82],"freeze":[12.538,0.91],"tray":[13.592,0.73],"staple":[14.466,0.41],"paperhit":[15.02,0.36],"gear":[15.524,0.83],"unfold":[16.498,0.66],"binder":[17.302,0.46],"tension":[17.906,0.79],"hop":[18.84,0.69],"twang0":[19.674,0.78],"twang1":[20.598,0.78],"twang2":[21.522,0.78],"snap":[22.446,0.63],"ticket":[23.22,0.51],"express":[23.874,0.69],"return":[24.708,0.75],"parcel":[25.602,0.68],"rush":[26.426,0.89],"socket":[27.46,0.49],"latch":[28.094,0.55],"valve":[28.788,0.79],"pressure":[29.722,1.07],"vent":[30.936,0.72],"porcelain":[31.8,0.72],"beans":[32.664,0.38],"cup0":[33.188,0.94],"cup1":[34.272,0.94],"cup2":[35.356,0.94],"sip":[36.44,0.66],"lostcup":[37.244,0.67],"mic":[38.058,0.44],"station":[38.642,0.84],"lock":[39.626,0.63],"unlock":[40.4,0.96],"channel":[41.504,1.03],"echo":[42.678,0.89],"cabinet":[43.712,0.76],"drawer":[44.616,0.53],"shoulder":[45.29,0.7],"rollers":[46.134,0.86],"crush":[47.138,1.28],"squeegee":[48.562,0.85],"paddle":[49.556,0.58],"stop":[50.28,0.88],"split":[51.304,1.34],"wake":[52.788,0.77],"step":[53.702,0.35],"swing":[54.196,0.47],"hit":[54.81,0.49],"cut":[55.444,0.83]},"tracks":{"fx":"campus-fx.mp3"}};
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

(() => {
 'use strict';
 const player=O99_AUDIO.player(),last=new Map();
 let active=false;
 function clear(){
  last.clear();player.clear();
 }
 function enable(next){
  active=next;
  if(!active||document.hidden)clear();
  if(active&&!document.hidden){
   player.enable(true);
   player.run(true);
  }else player.enable(false);
 }
 function play(name,level,pitch,pan,owner){
  if(!active||document.hidden||!Object.hasOwn(O99_SOUND.index,name)||!(level>0))return false;
  const tag=String(owner)+'/'+name,now=performance.now();
  if(now-(last.get(tag)??-Infinity)<63)return true;
  if(last.size>=128)last.delete(last.keys().next().value);
  last.set(tag,now);
  player.play(name,Math.min(1,level),Math.min(1.55,Math.max(.68,pitch||1)),pan||0);
  return true;
 }
 window.addEventListener('pagehide',clear);
 document.addEventListener('visibilitychange',()=>enable(active));
 window.officeFoley={enable,play,reset(){clear();if(active)player.run(true)},inspect:player.inspect};
})();
