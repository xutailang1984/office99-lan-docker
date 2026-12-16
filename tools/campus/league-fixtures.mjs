// Browser-only test fixtures. Start through the real 5v5 selection screen.
// Leave the live simulation, command handling, actor models and drawing loop intact.
export async function chooseMatch(p){
 await p.locator('#match').click();
 await p.locator('[data-enter="printer"]').waitFor({state:'visible'});
 await p.evaluate(()=>{
  const random=Math.random;
  try{
   Math.random=()=>8/32;
   document.querySelector('[data-enter="printer"]').click();
  }finally{Math.random=random}
 });
 await p.waitForFunction(()=>office99.sim.match&&!office99.app.busy&&office99.sim.t>=1);
}

export function arrange(kind){
 const {s,v,draw}=lab;
 const kite=kind==='kite',flee=kind==='retreat',tower=kind==='tower'||kind==='retaliate';
 const c=s.roles[kite?'stapler':'guardian'],u=c.p,foe=s.roles.custodian.p;
 const fort=s.forts.find(q=>q.side==='bot'&&q.j===2&&q.l===1);
 const m=s.troops.find(q=>q.side==='ally'&&q.l===1);
 const set=(u,x,z)=>Object.assign(u,{x,z,exitBoost:false,hidden:null,resetAt:0,combat:0});
 const line=n=>[fort.x-Math.SQRT1_2*n,fort.z+Math.SQRT1_2*n];
 if(s.seed!==8||s.positionBots.size!==9)throw Error('Missing 5v5 roster');
 // Isolate the one decision under test. No replacement AI or camera
 // smoothing. The opposing target is stationary except in the kite and pursuit tests.
 s.t=6000;s.spawnNext=1e6;
 s.captains=[c];
 for(const a of [...s.rivals,...s.troops,...s.wild])if(a!==u&&a!==foe){
  a.hp=0;a.died=-1e4;a.resetAt=0;
 }
 c.spawn();u.l=1;u.d={x:Math.SQRT1_2,z:-Math.SQRT1_2};
 c.nextBrain=s.t+1;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 if(tower){
  set(u,...line(10.4));set(foe,...line(5.8));set(s.p,1.5,-5);
  // Keep a non-provoked escort case as well as the tower-dive case.
  if(kind==='tower'){
   foe.hp=0;
   const guard=s.troops.find(q=>q.side!==u.side&&q.l===1);
   set(guard,...line(5.8));guard.hp=guard.max=4900;
   guard.travel=80;guard.root=guard.attackT=1e6;
  }
 }else if(kite){
  set(u,1,-1);set(foe,...line(dist(u,fort)-2.58));set(s.p,-6.2,.4);
  // Only normal attacks, no desk deployment or displacement.
  c.ready.fill(1e6,1);
 }else if(flee){
  set(u,-18.37,-41.71);set(s.p,-21.8,-39.2);set(foe,-21,-43);
  u.hp=.13*u.max;
 }else if(kind==='chase'){
  // The quarry enters the recessed river grass. It must disappear, then be
  // reacquired in melee or when it steps back onto the path.
  set(u,-40.2,-46.8);set(foe,-40.2,-38);set(s.p,-44,-46);
 }else if(kind==='defend'){
  set(u,-22.79,27.52);set(foe,-19.73,28.78);set(s.p,-23,30.5);
  s.forts.find(a=>a.side==='ally'&&a.l===1&&a.j===0).combat=s.t;
 }else throw Error(kind);
 const pos={x:u.x,z:u.z};
 const shot=tower?[7.42,-7.7,20]:kite?[-1.2,1.2,18]:flee?[-16.5,-36,23]:kind==='defend'?[-24,28.9,22]:[-40,-41,21];
 office99.step(0);v.camera(...shot,.83,0,.918);v.fixed=true;v.voyage=s.voyage;
 const model=v.rigs.get(u.id);
 const report={kind,seed:s.seed,art:u.art,frames:0,journey:0,turn:0,max:0,flips:0,attacks:0,steps:0,errors:[],data:[]};
 let last,dir,prior,previousTick;
 function frame(i,hz=60){
  if(kite){
   const e=2.58*Math.SQRT1_2;
   set(foe,u.x+e,u.z-e);
  }
  if(kind==='chase'){
   const time=i/hz;
   foe.z=-38+Math.min(1.3,Math.max(0,Math.min(time-.22,1.17-time)*5.9));
  }
  if(tower&&i===4*hz){
   set(m,...line(6.5));m.hp=m.max=4900;m.travel=85;m.attackT=1e6;
  }
  if(tower&&i===6*hz){m.hp=0;m.died=s.t}
  if(kite||flee||kind==='chase'||kind==='defend')v.camera(u.x+(kite?1.12:0),u.z+(kite?-1.12:0),shot[2],.83,0,.918);
  draw(1000/hz);
  const root=model.root,a=root.rotation.y;
  if(!root.visible)report.errors.push('Actor culled at '+i);
  const ad=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b))*180/Math.PI);
  if(i>=Math.floor(hz*.36)){
   const d=ad(a,last);report.max=Math.max(report.max,d);report.turn+=d;
  }
  if(previousTick!==s.t){
   const q=prior&&dist(prior,u);
   if(q>.02){
    report.journey+=q;
    const heading=Math.atan2(u.x-prior.x,u.z-prior.z);
    if(dir!=null&&ad(heading,dir)>120)report.flips++;
    dir=heading;
   }
   report.data.push([s.t,i,u.x,u.z,a,dist(u,fort),dist(u,foe),c.target?.id,c.active?.slot,+c.retreat,model.angle,dist(u,u.home),fort.aggro?.id===u.id,fort.aggro?.id===m.id]);
   prior={x:u.x,z:u.z};previousTick=s.t;report.steps++;
  }
  report.attacks=c.stats.acts[0];report.frames++;
  last=a;
  return {t:s.t,yaw:a,actor:{x:u.x,z:u.z},away:dist(u,pos),shots:report.attacks};
 }
 window.behavior={s,c,u,foe,fort,model,frame,report,shot};
 return {kind,now:s.t,actor:u.art,foe:foe.art};
}
