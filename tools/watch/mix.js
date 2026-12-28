/* Scene-owned Web Audio graph. A shared device may outlive the iframe.
 * Event voices and loop buffers are local and released on exit. */
(() => {
 'use strict';
 const Audio=window.AudioContext||window.webkitAudioContext;
 const shared=window.parent!==window ? window.parent.tidalBrowserAudio:null;
 const ds=document.body.dataset;
 const state={phase:'',music:.55,volume:.45,joined:false,overlay:true,danger:0};
 const base='/watch/';
 const controller=new AbortController();
 const fetchFile=async file=>{
   const r=await fetch(base+file,{signal:controller.signal});
   if(!r.ok)throw Error('Office99 audio '+r.status+' '+file);
   return r;
 };
 const decoded=new Map(), active=new Set(), played=new Map(), history=new Map();
 const cueCounts=Object.create(null),windups=new Map();
 let grouped=0;
 const tracks=new Map(), pending=new Map(), faults=new Set(), queued=[];
 const duration={day:76.8,return:76.8,night:76.8,rush:19.2};
 let ctx,fx,bus,bed,duck,clockAt=0,ready,voiceReady,manifest,bank,finished=false,lastDuck=0;
 let heat=0, heatAt=0;
 const clamp=v=>Math.min(1,Math.max(0,Number(v)||0));
 function error(e){
   if(finished||e?.name==='AbortError')return;
   faults.add(String(e).slice(0,120));ds.watchFaults=JSON.stringify([...faults]);
 }
 const audit=()=>({phase:state.phase,grouped,active:active.size,tracks:[...tracks.keys()],
    music:state.music,volume:state.volume,joined:state.joined,musicGain:bed?.gain.value,
    effectGain:fx?.gain.value,duck:duck?.gain.value,requests:queued.length,state:ctx?.state,
    cues:Number(ds.tidalCueCount||0),byMaterial:{...cueCounts},decoded:decoded.size,closed:finished,errors:[...faults],
    levels:Object.fromEntries([...tracks].map(([k,v])=>[k,{gain:v.volume.gain.value,sec:v.src.buffer?.duration}]))});
 ds.audioMode='browser-samples';
 ds.watchMixer='ready';
 ds.audioFallbackCount='0';
 const fade=(param,value,t=.13)=>{
   if(!finished)param.setTargetAtTime(value,ctx.currentTime,t);
 };
 function refresh(){
   if(!ctx||finished)return;
   const visible=!document.hidden && state.joined;
   const music=visible?state.music*.46*(state.overlay?.41:1):0;
   fade(bed.gain,music,music===0?.014:.135);
   fade(fx.gain,visible?1:0,.013);
   const mode=state.phase==='NIGHT'?'night':state.phase==='RETURN'?'return':'day';
   const pressure=Math.max(state.danger,ctx.currentTime<heatAt?heat:0);
   for(const [k,v]of tracks){
     // Retire silent long stems after the crossfade. A returning stem rejoins
     // the same beat using clockAt, even if its buffer has been released.
     const needed=state.music>0&&(k===mode||k===state.next||k==='rush');
     if(needed)v.idle=0;
     else if(!v.idle)v.idle=ctx.currentTime;
     else if(ctx.currentTime-v.idle>4.8){
       v.src.stop();
       v.src.disconnect();
       v.volume.disconnect();
       tracks.delete(k);
       ds.watchStems=String(tracks.size);
       continue;
     }
     const weight=k==='rush'?(pressure*.67):(mode===k?(state.phase==='RECOVERY'?.5:1):0);
     if(v.target!==weight){
       fade(v.volume.gain,weight,k==='rush'?.29:.61);
       v.target=weight;
     }
   }
   ds.watchTheme=mode;ds.watchMusic=String(state.music);ds.watchIntensity=String(pressure.toFixed(3));
   if(visible&&state.music>0){
     loadTrack(mode);
     // Only decode a second long stem shortly before the next phase.
     if(state.next&&state.next!==mode)loadTrack(state.next);
     if(pressure>0||state.phase==='NIGHT')loadTrack('rush');
   }
 }
 function loadTrack(key){
   if(!duration[key]||pending.has(key)||tracks.has(key)||finished)return;
   const job=(async()=>{
     const data=await(await fetchFile('music/'+key+'.mp3')).arrayBuffer();
     if(finished)return;
     const sound=await ctx.decodeAudioData(data);
     if(finished)return;
     const src=ctx.createBufferSource(),volume=ctx.createGain();
     src.buffer=sound;
     src.loop=true;
     src.loopStart=0;
     src.loopEnd=Math.min(sound.duration,duration[key]);
     src.connect(volume).connect(bed);
     volume.gain.value=0;
     if(!clockAt)clockAt=ctx.currentTime+.054;
     const start=Math.max(clockAt,ctx.currentTime+.015);
     src.start(start,Math.max(0,(start-clockAt)%duration[key]));
     tracks.set(key,{src,volume,target:-1});
     ds.watchStems=String(tracks.size);
     refresh();
   })();
   pending.set(key,job);
   job.then(()=>pending.delete(key),error);
 }
 function mix(next){
   if(finished)return;
   const prev=state.music;
   Object.assign(state,next);
   if(prev!==state.music)try{localStorage.setItem('office99.watch.music',String(state.music))}catch{}
   refresh();
 }
 function prepare(){
   if(finished||!Audio)return;
   try{
     if(!ctx){
       ctx=shared?.ensure()||new Audio();
       bus=ctx.createDynamicsCompressor();
       bus.threshold.value=-9;bus.knee.value=6;bus.ratio.value=5;
       bus.attack.value=.003;bus.release.value=.16;
       fx=ctx.createGain();fx.gain.value=0;
       bed=ctx.createGain();bed.gain.value=0;
       duck=ctx.createGain();
       fx.connect(bus);bed.connect(duck).connect(bus);bus.connect(ctx.destination);
       ctx.onstatechange=()=>{if(!finished)ds.audioState=ctx.state};
       ds.audioState=ctx.state;
       refresh();
     }
     if(ctx.state==='suspended')ctx.resume().catch(error);
     preload();
   }catch(e){error(e)}
 }
 function preload(){
   if(finished)return Promise.resolve();
   if(!ready)ready=Promise.all([
     fetchFile('bank.json').then(r=>r.json()),fetchFile('desk.bin').then(r=>r.arrayBuffer())
   ]).then(([m,data])=>{
     if(finished)return;
     manifest=m;bank=data;ds.audioManifest='ready';
     ds.audioAssetsRequested=ds.audioAssetsFetched=String(Object.keys(m.files).length);
   }).catch(error);
   if(!ctx)return ready;
   return voiceReady??=ready.then(async()=>{
     if(finished||!manifest)return;
     // Bound decode pressure. Do not enqueue a new bank on every key press.
     const files=Object.entries(manifest.files);
     async function worker(){
       while(!finished&&files.length){
         const [name,[from,n]]=files.shift();
         try{
           const sample=await ctx.decodeAudioData(bank.slice(from,from+n));
           if(finished)return;
           decoded.set(name,sample);ds.audioAssetsReady=String(decoded.size);
         }catch(e){error(e)}
       }
     }
     await Promise.all(Array.from({length:5},worker));
     bank=null;
     if(!finished)for(const request of queued.splice(0))if(performance.now()-request.at<180)voice(request.data);
   });
 }
 function voice(request,legacy=.45){
   if(finished||!ctx||ctx.state!=='running')return;
   if(typeof request==='string')request={kind:request,volume:legacy};
   const loud=clamp(request.volume??.45);
   if(loud<=0)return;
   const kind=String(request.kind||'equip'),entry=manifest?.cues[kind];
   const now=performance.now();
   if(!entry){
     if(!manifest&&queued.length<8)queued.push({at:now,data:request});
     else if(manifest)error('Unknown sound '+kind);
     return;
   }
   const key=kind+':'+String(request.source||'');
   if(now-(played.get(key)??-1e9)<entry.cooldown_ms)return;
   const side=request.distant&&entry.far.length?'far':'near';
   const names=entry[side],h=kind+side;
   let i=Math.floor(Math.random()*names.length);
   if(i===history.get(h)&&names.length>1)i=(i+1+Math.floor(Math.random()*(names.length-1)))%names.length;
   const name=names[i],buffer=decoded.get(name);
   if(!buffer){
     if(queued.length<8)queued.push({at:now,data:request});
     return;
   }
   const windPaper=kind==='paper_throw'&&Number(request.priority)===43;
   if(kind==='wind_roll'||kind==='wind_claw'||windPaper){
     // Cluster only quiet, ordinary wind-ups on the same side. A louder,
     // closer warning always takes precedence. Never pool combat results.
     const key=(windPaper?'paper:':'body:')+(request.pan<-.32?'l':request.pan>.32?'r':'c');
     const last=windups.get(key);
     if(last&&now-last.t<(windPaper?265:225)&&last.loud*1.31>=loud){grouped++;return}
     windups.set(key,{t:now,loud});
   }
   history.set(h,i);
   if(played.size>480)for(const [tag,t] of played)if(now-t>2000)played.delete(tag);
   played.set(key,now);
   const priority=Number(request.priority??entry.priority??45);
   if(active.size>=manifest.voice_limit){
     let victim;
     for(const a of active)if(!victim||a.priority<victim.priority)victim=a;
     if(victim.priority>priority){ds.audioDrops=String(Number(ds.audioDrops||0)+1);return}
     active.delete(victim);
     victim.stop();
   }
   const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner?.();
   const pan=Math.max(-1,Math.min(1,Number(request.pan||0)));
   s.buffer=buffer;
   s.playbackRate.value=entry.pitch_min+Math.random()*(entry.pitch_max-entry.pitch_min);
   g.gain.value=loud*entry.gain;
   s.connect(g);
   if(p){p.pan.value=pan;g.connect(p).connect(fx)}else g.connect(fx);
   const handle={priority,stop(){try{s.stop()}catch{}s.disconnect();g.disconnect();p?.disconnect()}};
   active.add(handle);
   s.onended=()=>{active.delete(handle);s.disconnect();g.disconnect();p?.disconnect();ds.audioActive=String(active.size)};
   s.start();
   if(priority>=70||['phase','alarm','hurt','clear'].includes(kind)){
     const time=ctx.currentTime;
     if(time>lastDuck+.045){
       duck.gain.cancelScheduledValues(time);
       duck.gain.setValueAtTime(duck.gain.value,time);
       duck.gain.linearRampToValueAtTime(.47,time+.034);
       duck.gain.setTargetAtTime(1,time+.15,.26);
       lastDuck=time;
     }
     if(['hit','weak','kill','hurt','impact_creature','impact_weak','impact_armor'].includes(kind)){
       heat=Math.min(1,(time<heatAt?heat:0)+.25);heatAt=time+3.7;refresh();
     }
   }
   cueCounts[kind]=(cueCounts[kind]||0)+1;
   ds.tidalCueCount=String(Number(ds.tidalCueCount||0)+1);ds.audioActive=String(active.size);
   ds.audioLastCue=kind;ds.audioLastSource='sample';ds.audioLastAsset=name;
   ds.audioLastPan=String(pan);ds.audioLastPriority=String(priority);
 }
 function dispose(){
   if(finished)return Promise.resolve();
   finished=true;
   controller.abort();
   document.removeEventListener('keydown',prepare,true);
   document.removeEventListener('pointerdown',prepare,true);
   document.removeEventListener('visibilitychange',refresh);
   for(const handle of active)handle.stop();
   for(const {src,volume}of tracks.values()){
     try{src.stop()}catch{}
     src.disconnect();volume.disconnect();
   }
   for(const node of [bed,fx,duck,bus])node?.disconnect();
   active.clear();tracks.clear();pending.clear();decoded.clear();queued.length=0;bank=null;
   played.clear();history.clear();windups.clear();ds.watchStems=ds.audioActive='0';
   if(ctx)ctx.onstatechange=null;
   if(!shared&&ctx&&ctx.state!=='closed')return ctx.close().catch(()=>{});
   return Promise.resolve();
 }
 window.office99Mix={mix,audit};
 window.prepareTidalAudio=prepare;
 window.preloadTidalAudio=preload;
 window.playTidalCue=voice;
 window.playIslandTone=()=>voice({kind:'collect',volume:state.volume*.5});
 window.shutdownTidalAudio=dispose;
 document.addEventListener('visibilitychange',refresh);
 document.addEventListener('keydown',prepare,{capture:true,passive:true});
 document.addEventListener('pointerdown',prepare,{capture:true,passive:true});
 window.addEventListener('pagehide',dispose,{once:true});
 // The game shell schedules the bank alongside scene initialization.
})();
