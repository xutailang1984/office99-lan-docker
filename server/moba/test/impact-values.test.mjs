// Independent numerical fixtures. Exercise real commands and the real damage
// resolver. Do not use the display strings or the game's coefficient table
// as the expected result. Names and source exceptions are in MOBA-NUMBERS.md.
import assert from 'node:assert/strict';
import test from 'node:test';
import {MobaWorld} from '../world.mjs';
import {ROLE_HEROES,KEYS,stats} from '../catalog.mjs';

const team=(id,t)=>Object.values(ROLE_HEROES).map((pair,i)=>({
 heroId:pair.includes(id)?id:pair[t],team:t,id:'s'+(i+t*5),connected:true
}));
const close=(a,b,reason)=>assert(Math.abs(a-b)<.00001,reason+' expected '+b+', got '+a);
function record(id,key,rank,gear,charged){
 const w=new MobaWorld({roster:[...team(id,0),...team('archer',1)]});
 w.botAt=w.nextWave=99999;
 const h=w.heroes.find(u=>u.team===0&&u.heroId===id),e=w.heroes.find(u=>u.team===1&&u.heroId==='archer');
 w.units=[];
 for(const u of [h,e]){
  Object.assign(u,{x:u===h?0:2,z:0,level:15,skillRanks:{q:6,e:6,r:3},exitBoost:false});
  if(gear&&u===h)u.items=['stapler','battery','vest'];
  w.refreshStats(u);u.hp=u.maxHp;u.mana=u.maxMana;
 }
 if(key!=='attack')h.skillRanks[key]=rank;
 const recipient=key==='r'&&id==='broadcaster'?h:e;
 const f=w.fighter(h.id),hits=[],heals=[];
 if(charged)f.meter=1;
 const harm=w.damage.bind(w),heal=w.heal.bind(w);
 w.damage=(s,q,raw,tag,type)=>{
  const dealt=harm(s,q,raw,tag,type);
  if(s===h&&q===e)hits.push({tick:w.tick,raw,type,dealt,tag});
  return dealt;
 };
 w.heal=(s,q,raw)=>{if(s===h&&q===h)heals.push(raw);return heal(s,q,raw)};
 const advance=n=>{for(let i=0;i<n;i++)w.step()};
 if(key==='attack')w.attack(h,e);
 else {
  const r=w.input(h,{type:'cast',skill:key,target:recipient.id,x:recipient.x,z:recipient.z});
  assert(r.ok,id+' '+key+' '+JSON.stringify(r));
 }
 const follow=(key==='q'&&['guardian','mechanic','barista','stapler','archer','courier'].includes(id))||(key==='r'&&id==='stapler');
 if(follow){advance(20);w.attack(h,e)}
 advance(26);
 const shield=h.shield+(h.perks?.lampHp||0),ammo=f.marks.belt?.ammo;
 // Check all repeated contacts before unrelated automatic passive procs.
 advance(key==='q'&&id==='broadcaster'?15:130);
 return {hits,heals,shield,ammo,ad:stats(h).attack};
}

const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function expected(id,key,rank,gear,charged,ad){
 const j=rank-1,bonus=gear?66:0,ap=gear?135:0,hp=gear?300:0,max=6536;
 const heat=i=>Math.min(i,10)*(20+.02*ap);
 const hits=(raw,type='physical',shield=0,other={})=>({raw,type,shield,...other});
 if(key==='attack')return hits([ad+(id==='stapler'?40:0)]);
 switch(id+'-'+key){
  case 'stapler-q':return hits([ad+2*(20+4*j)]);
  case 'stapler-e':return hits([360+72*j+.8*(bonus+40)],'physical',360+72*j+.055*hp);
  case 'stapler-r':return hits([ad+40+300+150*j],'physical',0,{ammo:5+j});
  case 'archer-q':return hits([110+22*j+.75*ad]);
  case 'archer-e':return hits([480+96*j+1.1*ad],'magic');
  case 'archer-r':return hits([800+400*j+1.5*bonus]);
  case 'courier-q':return hits([350+70*j+1.2*bonus,ad,120+24*j+.4*bonus]);
  case 'courier-e':return hits(repeat(5,i=>(210+42*j+.65*bonus)*(1-.08*i)),'physical',0,
   {heals:repeat(5,i=>(70+14*j+.01*hp)*(1-.08*i))});
  case 'courier-r':return hits([450+225*j+1.35*bonus]);
  case 'mechanic-q':return hits([ad,200+40*j+.5*bonus]);
  case 'mechanic-e':return hits([320+64*j+bonus]);
  case 'mechanic-r':return hits([320+160*j+.9*bonus],'true');
  case 'printer-q':return hits([570+65*j+1.2*ap],'magic');
  case 'printer-e':return hits([285+35*j+.66*ap],'magic');
  case 'printer-r':return hits(repeat(5,i=>(325+80*j+.75*ap)*(i?.5:1)),'magic');
  case 'lecturer-q':return hits(repeat(5,i=>(270+40*j+.30*ap)*(i?.3:1)+heat(i)),'magic');
  // At distance two the stationary opponent is inside the moving disk for five pulses.
  case 'lecturer-e':return hits(repeat(5,i=>125+25*j+.20*ap+heat(i)),'magic');
  case 'lecturer-r':return hits(repeat(12,i=>150+40*j+.21*ap+heat(i)),'magic',850+450*j+.88*ap);
  case 'guardian-q':return hits([325+65*j+bonus]);
  case 'guardian-e':return hits(repeat(5,()=>145+18*j+.80*ad));
  case 'guardian-r':return hits([max*(.16+.04*j),...repeat(5,()=>85+20*j)],'magic');
  case 'custodian-q':return hits(charged?[350+200*j+1.3*bonus,500+270*j+1.8*bonus]:[440+242*j+1.6*bonus]);
  case 'custodian-e':return hits(charged?[600+120*j+1.9*bonus]:[]);
  case 'custodian-r':return hits(charged?[620+310*j+2*bonus]:[]);
  case 'barista-q':return hits([ad,max*.1],'physical',650+130*j+.14*hp);
  case 'barista-e':return hits([125+25*j+.35*bonus+max*.1]);
  case 'barista-r':return hits(repeat(6,()=>380+190*j+1.1*bonus));
  case 'broadcaster-q':return hits([400+80*j+.72*ap],'magic');
  case 'broadcaster-e':return hits([250+50*j+.40*ap],'magic');
  case 'broadcaster-r':return hits([],'magic',500+250*j+.12*hp);
  default:throw Error(id+' '+key);
 }
}
for(const id of Object.values(ROLE_HEROES).flat()){
 test(id+' resolves all ranks, gear scaling, shields and per-hit damage through the host',()=>{
  for(const key of ['attack',...KEYS])for(const gear of [false,true]){
   for(const charged of id==='custodian'&&key!=='attack'?[false,true]:[false]){
    const cap=key==='r'?3:key==='attack'?1:6;
    for(let rank=1;rank<=cap;rank++){
     const label=[id,key,rank,gear,charged].join('.');
     const a=record(id,key,rank,gear,charged),b=expected(id,key,rank,gear,charged,a.ad);
     close(a.shield,b.shield,label+' shield');
     assert.equal(a.ammo,b.ammo,label+' ammo');
     assert.equal(a.hits.length,b.raw.length,label+' count');
     if(b.heals){
      assert.equal(a.heals.length,b.heals.length,label+' leech count');
      b.heals.forEach((hp,i)=>close(a.heals[i],hp,label+' heal '+i));
     }
     for(const [i,r]of a.hits.entries()){
      assert.equal(r.type,b.type,label+' type '+i);
      close(r.raw,b.raw[i],label+' pre-mitigation '+i);
      const shred=id==='printer'&&key==='r'?Math.min(3,i)*72:0;
      const defense=b.type==='magic'?Math.max(0,187-shred):b.type==='true'?0:336;
      close(r.dealt,b.raw[i]*602/(602+defense),label+' mitigated '+i);
     }
    }
   }
  }
 });
}

test('ordinary shields absorb mitigated damage once and only the excess reaches HP and the damage counter',()=>{
 const w=new MobaWorld({roster:[...team('broadcaster',0),...team('archer',1)]});
 const h=w.heroes.find(u=>!u.team&&u.heroId==='broadcaster');
 const ally=w.heroes.find(u=>!u.team&&u.heroId==='stapler');
 const enemy=w.heroes.find(u=>u.team&&u.heroId==='archer');
 w.units=[];
 for(const [i,u]of [h,ally,enemy].entries())Object.assign(u,{x:i,z:0,exitBoost:false});
 const hp=ally.hp;
 w.shield(h,ally,500,1.5);
 w.shield(h,ally,300,3);
 assert.equal(ally.shield,500);
 assert.equal(ally.shieldUntil,1.5);
 // Level one heroes have 150 armor. A 376 point attack deals exactly 301 after armor.
 assert.equal(w.damage(enemy,ally,376),0);
 close(ally.shield,199,'remaining shield');
 close(ally.hp,hp,'fully absorbed');
 close(w.damage(enemy,ally,376),102,'overflow');
 close(ally.shield,0,'exhausted');
 close(enemy.damage,102,'reported damage');
 close(ally.hp,hp-102,'affected HP');
 w.shield(h,ally,500,1.5);
 w.time=1.5;
 close(w.damage(enemy,ally,376),301,'expired shield');
});
