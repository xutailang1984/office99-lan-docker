import test from 'node:test';
import assert from 'node:assert/strict';
import {loadConfig} from '../config.mjs';
import {SurvivalWorld} from '../world.mjs';

const config=await loadConfig(new URL('../../../client/survival/balance.json',import.meta.url));
function fixture(){
  const world=new SurvivalWorld(structuredClone(config),null,{onlineRoster:true});
  const player=world.allocate('Day shift','jump-test');
  world.setPhase('DAY');
  world.s.paused=false;
  world.s.enemies={};
  world.drainEvents();
  const input=jump=>world.input(player,{seq:player.inputAck+1,jump,dx:0,dz:0,yaw:0,pitch:0});
  return {world,player,input};
}

test('one press before the physics step survives a batched hold or release',()=>{
  for(const keys of [[true],[true,true],[true,false],[false,true,true,false],[true,false,true]]){
    const {world,player,input}=fixture();
    const y=player.y;
    keys.forEach(input);
    world.step();
    assert(player.y>y&&player.vy>0);
    assert.equal(player.jumpQueued,false);
    const seq=player.actionSeq;
    for(let i=0;i<50;i++){
      input(keys.at(-1));
      world.step();
    }
    assert.equal(player.y,y);
    assert.equal(player.actionSeq,seq);
    input(false);world.step();input(true);world.step();
    assert(player.y>y);
  }
});

test('a press during carry, in the air or before a disconnect cannot cause a late jump',()=>{
  const {world,player,input}=fixture();
  const y=player.y;
  player.carryingId='parcel';
  input(true);input(false);world.step();
  assert.equal(player.y,y);
  player.carryingId=null;
  world.step();
  assert.equal(player.y,y);
  input(true);world.step();
  assert(player.y>y);
  input(false);input(true);world.step();
  assert.equal(player.jumpQueued,false);
  for(let i=0;i<40;i++){input(false);world.step()}
  assert.equal(player.y,y);
  input(true);world.disconnect(player);
  assert.equal(player.jumpQueued,false);
});
