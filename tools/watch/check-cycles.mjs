/** Long-form rule checks. No direct edits to entities, resources, damage or phase durations. */
import {strict as assert} from 'node:assert';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {loadConfig} from '../../server/survival/config.mjs';
import {SurvivalWorld} from '../../server/survival/world.mjs';
import {Observer} from '../testing/bots/observer.mjs';
const config=await loadConfig(new URL('../../release/web/platform/balance.json',import.meta.url));
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/cycles');
await mkdir(out,{recursive:true});
const distance=(p,v)=>Math.hypot(v.x-p.x,v.z-p.z);
const center={x:0,z:0},entrance={x:1.5,z:9};
const bearing=(p,v)=>Math.atan2(p.x-v.x,p.z-v.z);
const to=(p,v,turn=0)=>{
  const yaw=bearing(p,v)+turn;
  return {dx:-Math.sin(yaw),dz:-Math.cos(yaw),yaw,pitch:0};
};
const cases=[{count:4,seed:35281,seconds:1900,avoid:true},
  ...[1,2,4,8].flatMap(count=>[73421,11291].map(seed=>({count,seed,seconds:1800})))];
const started=new Date().toISOString(),results=[];
for(const [index,spec] of cases.entries()){
  const {count,seed,seconds,avoid}=spec,c=structuredClone(config);
  c.cycle.seed_default=seed;
  const w=new SurvivalWorld(c,null,{onlineRoster:true}),obs=new Observer();
  const agents=Array.from({length:count},(_,i)=>{
    const character=w.allocate('探员'+i,'isolated-'+i);
    return {character,track:null,dir:(i%2?1:-1),stuck:0,skip:new Set(),request:0,i};
  });
  let notices=0;
  const work=new Set(),searched=new Set(),repairs=new Set(),debris=new Set(),drops=new Set(),boxes=new Set();
  const command=(agent,state,cmd,target,payload={})=>{
    const msg={command:cmd,targetId:target,payload,requestId:++agent.request};
    const result=w.command(agent.character,msg);
    obs.result(agent.i,msg,result,state.time);
    if(!result.ok)assert(['BUSY','LOCKED','INVALID_TARGET','NOT_FOUND','OUT_OF_RANGE','NO_CAPACITY','OCCUPIED','NO_AMMO','NOT_ALIVE','STALE_REVISION','COOLDOWN'].includes(result.code),JSON.stringify(result));
    return result.ok;
  };
  const decide=(a,state,p)=>{
    const {phase,time,dayIndex:day}=state;
    if(p.work)return {interact:true};
    if(p.lifeState==='DOWNED'){
      if(p.selfReviveReadyIn<=0&&time>=(a.nextRescue??0)){
        a.nextRescue=time+3;command(a,state,'SelfRevive');
      }
      return {interact:true};
    }
    if(p.lifeState!=='ALIVE')return {};
    const home=distance(p,center)<5.7;
    const gate=state.buildings.find(b=>b.id==='G01');
    if(gate.hp>0&&!gate.gateOpen&&distance(p,gate)<2.25&&phase!=='NIGHT')command(a,state,'ToggleGate',gate.id,{open:true});
    let goal,task;
    if(phase==='RECOVERY'&&!state.recovery.coreReady){
      const list=state.recovery.debris.filter(v=>!v.done);
      const item=list[a.i%Math.max(1,list.length)]??state.buildings.find(v=>v.id==='core');
      if(distance(p,item)<2.28){
        if(time>=(a.nextWork??0)){command(a,state,'RecoveryWork',item.id);a.nextWork=time+1;}
        return {interact:true};
      }
      goal=item;task='rebuild';
    }else if(phase==='NIGHT'){
      if(avoid&&day===1)return {};
      const m=state.enemies.slice().sort((v,b)=>distance(p,v)-distance(p,b))[0];
      if(m&&distance(p,m)<20&&p.weaponId){
        const mag=state.items.find(v=>v.containerId===p.equipment.weapon);
        if(!mag?.magazineAmmo&&!p.reload&&time>=(a.nextReload??0)){
          command(a,state,'Reload');a.nextReload=time+5;
        }
        return {yaw:bearing(p,m),pitch:Math.atan2(m.y-p.y-1,Math.max(.2,distance(p,m))),fire:true};
      }
      return {};
    }else if(phase==='RETURN'||(phase==='DAY'&&state.phaseRemaining<28)){
      if(home)return {};
      goal=state.world.spawn;task='return';
    }else if(phase==='DAY'||phase==='RECOVERY'){
      const nearby=state.containers.find(v=>['loot','corpse','recovery'].includes(v.type)&&v.hasContent&&distance(p,v)<2.25&&!a.skip.has(v.id));
      if(nearby&&!p.swimming){a.skip.add(nearby.id);command(a,state,'Pickup',nearby.id);return {};}
      const nodes=state.nodes.filter(v=>v.state!=='depleted'&&v.y>=state.waterY-.6&&!a.skip.has(v.id));
      if(nodes.length){
        const group=nodes.filter((v,j)=>j%count===a.i);
        const options=group.length?group:nodes;
        const target=options.find(v=>v.id===a.target)??options[(seed+a.i*11+day)%options.length];
        if(a.target!==target.id){a.target=target.id;a.since=time;}
        if(time-a.since>50){a.skip.add(target.id);return {};}
        if(distance(p,target)<2.27&&!p.swimming){
          if(!command(a,state,'Search',target.id))a.skip.add(target.id);
          return {interact:true};
        }
        goal=target;task='explore';
      }
    }
    if(!goal){
      const angle=seed+a.i*1.3+Math.floor(time/6)*2.3;
      goal={x:3.5*Math.cos(angle),z:3.5*Math.sin(angle)};task='prepare';
      if(distance(p,goal)<.8)return {};
    }
    if(task==='explore'&&Math.abs(p.x)<6.3&&Math.abs(p.z)<7.8)goal=entrance;
    if(['rebuild','return'].includes(task)&&!home){
      if(p.z<8.3&&Math.abs(p.x)>5.6)goal={x:Math.sign(p.x)*9,z:10};
      else if(Math.abs(p.x)>2.35&&p.z>5.2)goal=entrance;
      else if(p.z>5.1)goal={x:1.5,z:3};
    }
    if(a.track&&distance(p,a.track)<.09)a.stuck++;else a.stuck=0;
    a.track={x:p.x,z:p.z};
    if(a.stuck>=3){a.turnUntil=time+.7;a.stuck=0;}
    const input=to(p,goal,a.turnUntil>time?a.dir*1.55:0);
    obs.decision(a.i,{intent:task});
    return {...input,sprint:task==='return',jump:a.turnUntil>time&&a.turnUntil-time>.5};
  };
  const hz=c.session.server_hz;
  const observe=state=>{
    obs.state(state,w);
    assert.equal(state.players.length,count);assert(!state.paused);
    for(const b of state.containers){
      if(b.type==='corpse'&&b.hasContent)drops.add(b.id);
      if(b.type==='recovery')boxes.add(b.id);
    }
    for(const item of state.nodes)if(item.state==='depleted'&&work.has(item.id))searched.add(item.id);
    for(const v of state.recovery?.debris??[])if(v.done)debris.add(v.id);
    if(state.recovery?.coreReady&&state.buildings.find(b=>b.id==='core').hp>0)repairs.add(state.recovery.defeatId);
  };
  for(let tick=0;tick<seconds*hz;tick++){
    if(tick%9===0){
      const state=w.publicState();
      observe(state);
      for(const a of agents){
        const p=state.players.find(v=>v.id===a.character.id);
        if(p.work?.kind==='Search')work.add(p.work.targetId);
        w.input(a.character,{seq:p.inputAck+1,dx:0,dz:0,yaw:p.yaw,pitch:0,...decide(a,state,p)});
      }
    }
    w.step(1/hz);
    if(w.needsBarrier){w.serialize();w.finishDayBarrier();}
    for(const e of w.drainEvents()){
      obs.event(e);
      if(e.eventType==='Notice'&&e.payload.code==='CORE_REBUILT')notices++;
    }
    if(tick%(hz*300)===0)console.log(new Date().toISOString(),index+1,'/',cases.length,count,seed,tick/hz,w.s.phase,w.s.dayIndex,searched.size,'searched',repairs.size,'repaired');
  }
  const last=w.publicState();
  observe(last);
  const report={...spec,...obs.report(last),completed:{searches:searched.size,cleared:debris.size,repaired:repairs.size,notices,corpses:drops.size,recoveryChests:boxes.size}};
  await writeFile(path.join(out,'cycle-'+(index+1)+'.json'),JSON.stringify(report,null,2)+'\n');
  assert(Math.abs(last.time-seconds)<.04&&last.dayIndex>=3);
  const phases=report.phases.map(v=>v.phase);
  assert(['PREP','DAY','RETURN','NIGHT'].every(p=>phases.includes(p)));
  assert.equal(new Set(w.s.resultLedger).size,w.s.resultLedger.length);
  assert.equal(w.s.resultLedger.length,last.statistics.breaches+last.statistics.daysSurvived);
  assert(phases.filter(v=>v==='NIGHT').length>=2&&report.walkedMeters>40);
  if(avoid)assert(last.statistics.breaches&&drops.size&&boxes.size&&debris.size>=c.recovery.debris_tasks&&repairs.size>0&&notices>0);
  results.push({index:index+1,...spec,phases:report.phases.map(v=>v.tag),stats:report.statistics,checks:report.numericChecks,walked:report.walkedMeters,done:report.completed,secondsTaken:report.wallSeconds});
  console.log('OK',index+1,report.completed,report.rejections);
  await writeFile(path.join(out,'cycles.json'),JSON.stringify({started,at:new Date().toISOString(),results},null,2)+'\n');
}
assert(results.some(r=>r.done.searches>0));
console.log('CYCLES_OK',results.length);
