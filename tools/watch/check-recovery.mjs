/** Exercise the frozen Worker rules through a loopback WebSocket adapter.
 * The clock advances at 30 Hz in game time and waits for each real packet.
 * Browser sign-in, career transfer, WebRTC and the production relay are
 * covered separately by the portable checks. No live server is contacted.
 */
import assert from 'node:assert/strict';
import {mkdir,mkdtemp,rm,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {once} from 'node:events';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {RoomRuntime} from '../../release/web/platform/sim/room-runtime.mjs';
import {loadConfig} from '../../server/survival/config.mjs';
import {SnapshotStore} from '../../server/survival/save-store.mjs';
import {restoreState} from '../testing/bots/observer.mjs';
const {WebSocket,WebSocketServer}=createRequire(new URL('../../server/package.json',import.meta.url))('ws');
const config=await loadConfig(new URL('../../release/web/platform/balance.json',import.meta.url));
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||'.runtime/check-recovery');
await mkdir(out,{recursive:true});
const started=new Date().toISOString(),results=[];
for(const count of [1,8]){
  const statement={count,full:0,delta:0,bytes:0,acks:0,inputs:0,seconds:1250,events:[],passed:false};
  const members=Array.from({length:count},(_,i)=>({peerId:'test-'+i,accountId:'case-'+i,name:'队员'+i,ready:true}));
  const tmp=await mkdtemp(path.join(tmpdir(),'office99-wire-'));
  const mark=async(step,fields={})=>{
    const row={at:new Date().toISOString(),step,...fields};
    statement.events.push(row);
    await writeFile(path.join(out,count+'-clients.json'),JSON.stringify(statement,null,2)+'\n');
    console.log(count,row.at,step,JSON.stringify(fields));
  };
  let server,runtime,port,time=0,failed;
  const peers=new Map(),connections=new Map(),pending=new Map(),ids=new Map(),references=new WeakMap();
  const until=async test=>{
    const now=performance.now();
    while(!test()){
      if(failed)throw failed;
      if(performance.now()-now>7000)throw Error('Timeout at '+time+' '+test);
      await new Promise(resolve=>setImmediate(resolve));
    }
    if(failed)throw failed;
  };
  const open=async()=>{
    const storage=new SnapshotStore(tmp);
    const loaded=await storage.load();
    const room={id:'test-room',epoch:1,title:'隔离恢复',hostPeerId:members[0].peerId,ownerId:members[0].accountId,
      status:'running',members:members.slice(0,loaded?count:1)};
    runtime=new RoomRuntime({config:structuredClone(config),room,state:loaded,now:()=>time*1000,save:async value=>{
      await storage.save(value);return {revision:storage.sequence};
    },send:(id,data)=>{
      const session=runtime.sessions.get(id);
      if(data.startsWith('{"snapshotId"')){
        assert(!pending.has(id));assert(session.pendingFrame);
        // Compare to the full JSON packet from this tick. JSON encodes -0 as 0.
        const frame=session.pendingFrame;
        if(!references.has(frame))references.set(frame,JSON.parse(frame.fullBody));
        pending.set(id,{id:session.pendingId,state:references.get(frame)});
      }
      connections.get(id)?.send(data);
    }});
    server=new WebSocketServer({port:port??0,host:'127.0.0.1',perMessageDeflate:false});
    server.on('connection',(socket,req)=>{
      const id=req.url.slice(1);
      assert(members.some(m=>m.peerId===id)&&!connections.has(id));
      connections.set(id,socket);
      socket.on('message',raw=>{
        const msg=JSON.parse(raw);
        runtime.receive(id,msg);
        if(msg.type==='snapshot_ack'){assert.equal(runtime.sessions.get(id)?.ackId,msg.snapshotId);statement.acks++;}
      });
      socket.on('close',()=>{connections.delete(id);runtime.disconnect(id);});
    });
    await once(server,'listening');
    port=server.address().port;
    await mark(loaded?'reopened':'opened',{port,loadedTick:loaded?.tick,revision:storage.sequence});
    return loaded;
  };
  const settled=()=>pending.size===0&&[...runtime.sessions.values()].every(s=>s.pendingId===null);
  const join=async member=>{
    const id=member.peerId;
    const socket=new WebSocket('ws://127.0.0.1:'+port+'/'+id,{perMessageDeflate:false});
    const client={socket,seq:0,closing:false};
    peers.set(id,client);
    socket.on('close',()=>{if(!client.closing)failed=Error('unexpected disconnect '+id);});
    socket.on('error',e=>{failed=e;});
    socket.on('message',raw=>{
      try{
        const msg=JSON.parse(raw);statement.bytes+=raw.length;
        if(msg.type==='error')throw Error(msg.code);
        if(msg.type==='welcome'){
          if(ids.has(id))assert.equal(ids.get(id),msg.selfId);
          ids.set(id,msg.selfId);
          socket.send('{"type":"client_ready"}');
        }
        if(msg.type!=='state'&&msg.type!=='state_delta')return;
        statement[msg.type==='state'?'full':'delta']++;
        const value=restoreState(client.state,msg),expected=pending.get(id);
        assert.equal(value.snapshotId,expected.id);
        const {snapshotId,...body}=value;
        assert.deepEqual(body,expected.state);
        const self=value.players.find(v=>v.id===ids.get(id));
        assert(self);client.seq=Math.max(client.seq,self.inputAck);
        client.state=value;pending.delete(id);
        socket.send(JSON.stringify({type:'snapshot_ack',snapshotId}));
      }catch(error){failed=error;}
    });
    await once(socket,'open');
    socket.send('{"type":"hello","stateDelta":1,"clientReady":true}');
    await until(()=>client.state&&settled());
  };
  const leave=async id=>{
    const client=peers.get(id);
    client.closing=true;
    const closed=once(client.socket,'close');
    client.socket.close();await closed;await until(()=>!connections.has(id));
    peers.delete(id);
  };
  const close=async()=>{
    const saved=await runtime.freezeAndSave();
    assert(saved.sequence>0&&!saved.error);
    for(const id of [...peers.keys()])await leave(id);
    await new Promise(resolve=>server.close(resolve));
    server=null;
  };
  const identity=()=>Object.values(runtime.world.s.players).map(p=>({
    id:p.id,slotId:p.slotId,account:p.tokenHash,bag:p.backpackId,items:runtime.world.s.containers[p.backpackId].itemIds,
    equipment:p.equipment,ack:p.inputAck,life:p.lifeState,hp:p.hp
  }));
  try{
    await open();await join(members[0]);
    const wid=runtime.world.s.worldId;
    for(let round=0;round<12500;round++){
      time=round/10;
      if(round===70&&count>1){
        runtime.setRoom({...runtime.room,members});
        for(const m of members.slice(1))await join(m);
        await mark('late-join',{time,active:peers.size});
      }
      if(round===1920){
        const m=members.at(-1),before=identity();
        await leave(m.peerId);
        if(count===1)assert(runtime.world.s.paused);
        await join(m);
        assert.deepEqual(identity(),before);
        await mark('reconnected',{time,active:peers.size});
      }
      if(round===6600){
        const before=structuredClone(identity()),tick=runtime.world.s.tick;
        const inventory=structuredClone(runtime.world.s.items),buildings=structuredClone(runtime.world.s.buildings);
        await close();
        const load=await open();
        assert.equal(load.worldId,wid);assert.equal(load.tick,tick);
        for(const m of members)await join(m);
        assert.deepEqual(identity(),before);
        assert.deepEqual(JSON.parse(JSON.stringify(runtime.world.s.items)),JSON.parse(JSON.stringify(inventory)));
        assert.deepEqual(JSON.parse(JSON.stringify(runtime.world.s.buildings)),JSON.parse(JSON.stringify(buildings)));
        await mark('restart-verified',{time,tick,active:peers.size});
      }
      for(const [id,client] of peers){
        const angle=time*.74+ids.get(id).length+Number(id.split('-')[1]);
        client.socket.send(JSON.stringify({type:'input',seq:++client.seq,dx:.48*Math.sin(angle),dz:.48*Math.cos(angle),yaw:angle%(2*Math.PI),pitch:0}));
        statement.inputs++;
      }
      await until(()=>[...peers].every(([id,c])=>runtime.world.s.players[ids.get(id)].inputAck===c.seq));
      for(let step=0;step<3;step++){
        runtime.step(1/config.session.server_hz);
        if(runtime.barrier){await runtime.saving;await until(()=>!runtime.barrier);}
        assert(!runtime.saveFault);
      }
      await until(settled);
      for(const [id,client] of peers){
        assert.equal(client.state.worldId,wid);
        assert.equal(client.state.serverTick,runtime.world.s.tick);
        assert.equal(client.state.players.find(p=>p.id===ids.get(id)).inputAck,client.seq);
      }
      if(round%1000===0)await mark('checked',{time,tick:runtime.world.s.tick,phase:runtime.world.s.phase,full:statement.full,delta:statement.delta});
    }
    assert.equal(runtime.world.s.tick,37500);assert.equal(ids.size,count);
    assert(statement.delta>12000*count&&statement.acks===statement.delta+statement.full);
    assert.equal(new Set(ids.values()).size,count);
    runtime.world.assertInvariants();
    await close();
    assert(!connections.size&&!peers.size&&!pending.size);
    statement.passed=true;await mark('WIRE_OK',{full:statement.full,delta:statement.delta,acks:statement.acks,inputs:statement.inputs});
    results.push(statement);
  }catch(error){
    await mark('failed',{time,reason:error.message.slice(0,250)});
    throw error;
  }finally{
    for(const p of peers.values()){p.closing=true;p.socket.terminate();}
    if(server)await new Promise(resolve=>server.close(resolve));
    await rm(tmp,{recursive:true});
  }
}
await writeFile(path.join(out,'summary.json'),JSON.stringify({started,finished:new Date().toISOString(),results},null,2)+'\n');
