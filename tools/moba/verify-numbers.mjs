// Verify local research snapshots only. No network, content redistribution
// or unversioned downloads. See docs/MOBA-NUMBERS.md for date and links.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {parameters,natural,BODIES,WALK,DISTANCE} from '../../server/moba/progression.mjs';
const folder=process.argv[2];
assert(folder,'Usage: node tools/moba/verify-numbers.mjs <local-hero-json-dir>');
const sha={
 "192": "0d4dd68e00ef95e0dd517496878612ab2b092dd409825c12af3f61ebad8157aa",
 "169": "48dc235ed98c5976e8a463ddfc71245c006e697ce8434978d1821df742a93ec2",
 "107": "bf7c62eb0db4ba04e0a0a5502752616ac5126bf4683fa5b65b7aae2a1560c4b6",
 "129": "aa4c55a6c485c6c40d983ee8b333cdacc0b39a4b5798cc3c9d2c53a43ee40141",
 "142": "2b17911a62d1785d2f865c4e88bc0f76e19cbecb8285cf8ea4ec78d91677e01c",
 "109": "075e3d777333444e220a56910e0e11205f0468c432f19165dd59b4edbc5af2fb",
 "166": "54de61e67e1d4cdd3edf3d231e11e4a621655bb9c55c6d5e77ac04d1efa1fe4b",
 "140": "00e1da9aac471a75b67d280a72828b05d5a5f980fa6fbe131d13e1d99ea86e61",
 "113": "45d16c2008fe2df944380ba8d1fb138ed8613aba34c4787d4c3579a4f84fd589",
 "114": "da22235027aa0657635f73ec4edc89dacc0b62bb36792728c268907b0328a1a5"
};
// L1 panel. Health, resource, power, attack, armour, MR, move speed,
// attack speed in basis points, displayed HP and MP per five seconds.
const records=[
 [192, "黄忠", "stapler", [3318, 600, 0, 175, 150, 75, 365, 1200, 39, 15]],
 [169, "后羿", "archer", [3362, 600, 0, 166, 150, 75, 370, 1000, 41, 15]],
 [107, "赵云", "courier", [3468, 580, 0, 175, 150, 75, 385, 500, 50, 14]],
 [129, "典韦", "mechanic", [3475, 580, 0, 171, 150, 75, 385, 500, 52, 14]],
 [142, "安琪拉", "lecturer", [3328, 640, 0, 172, 150, 75, 360, 500, 47, 16]],
 [109, "妲己", "printer", [3295, 640, 0, 172, 150, 75, 360, 500, 46, 16]],
 [166, "亚瑟", "guardian", [3628, 0, 0, 175, 150, 75, 385, 0, 55, 0]],
 [140, "关羽", "custodian", [3547, 100, 0, 176, 150, 75, 380, 0, 53, 0]],
 [113, "庄周", "broadcaster", [3504, 600, 0, 174, 150, 75, 380, 0, 78, 15]],
 [114, "刘禅", "barista", [3539, 600, 0, 180, 150, 75, 375, 0, 84, 15]]
];
const signatures={
 stapler:['speed% attack','hit slow% shred% shield','armor hit ammo'],
 archer:['hit','hit','hit slow%'],
 courier:['hit extra slow%','hit heal','hit volt'],
 mechanic:['hit','hit slow% drain% heal','hit slow%'],
 lecturer:['hit','hit slow%','hit shield'],
 printer:['hit','hit','hit'],
 guardian:['hit','hit','maxHealth% field'],
 custodian:['hit push slam','speed% speed% hit','hit'],
 broadcaster:['hit slow%','hit half','shield'],
 barista:['shield speed%','hit','hit slow%']
};
const res={checks:0,base:0,cd:0,mp:0,columns:0,adjustments:[],rows:[]};
for (const [i,n,k,body] of records){
 const f=fs.readFileSync(path.join(folder,i+'.json')),j=JSON.parse(f),b=BODIES[k];
 assert.equal(crypto.createHash('sha256').update(f).digest('hex'),sha[i],'Changed reference for '+i+' requires review');
 assert.equal(n,j.cname);
 const stats=natural(k),ranged=[192,169,142,109].includes(i);
 // The custodian displays a normalized charge gauge as 0 to 100, not mana.
 assert.equal(stats.mana,k==='custodian'?0:body[1]);
 const sample=[stats.hp,k==='custodian'?100:stats.mana,stats.power,stats.attack,
  stats.armor,stats.magicResist,Math.round(stats.speed*WALK),Math.round(stats.attackSpeed*10000),
  Math.round(stats.regen*5),Math.floor(Math.round(stats.manaRegen*500)/100),stats.crit,stats.critScale,b.measured];
 assert.deepEqual(sample,[...body,0,1.85,ranged]);res.base+=sample.length;
 if(ranged)assert.equal(Math.round(stats.range*DISTANCE),[192,169].includes(i)?825:650);
 const row={id:i,name:n,sha:crypto.createHash('sha256').update(f).digest('hex'),values:0};
 for(let m=0;m<3;m++){
  const a='skill'+(m+2)+'_', key='qer'[m],cnt=m===2?3:6,cols=signatures[k][m].split(' ');
  let cds=j[a+'cold'].split('/').map(Number); const cost=Number(j[a+'use']);
  if(i===140&&!m){assert.equal(cds.join('/'),'6/5/6.2/5.9/5.6/5.3/5');cds.splice(0,2,6.5);res.adjustments.push('140q CD 6/5 -> 6.5, S41');}
  const lines=(j[a+'des'].match(/[0-9.]+(?:\/[0-9.]+)+/g)||[]).map(g=>g.split('/').map(Number)).filter(g=>g.length===cnt);
  assert.equal(lines.length,cols.length,k+key);res.columns+=cols.length;
  for(let r=1;r<=cnt;r++){
   const p=parameters(k,key,r);
   assert.equal(p.cd,cds.length===1?cds[0]:cds[r-1]);res.cd++;
   assert.equal(p.cost,cost);res.mp++;
   for(const [c,col] of cols.entries()){
    const got=col==='half'?p.hit*p.repeat:col.endsWith('%')?p[col.slice(0,-1)]*100:p[col];
    assert.equal(+got.toFixed(5),lines[c][r-1],k+key+r+' '+col);
    row.values++;res.checks++;
   }}
 }
 res.rows.push(row);
 console.log(n,k,row.values, 'ok');
}
assert.deepEqual([res.rows.length,res.cd,res.mp,res.base,res.columns,res.checks],[10,150,150,130,56,282]);
console.log(JSON.stringify({...res,rows:res.rows.length}));
