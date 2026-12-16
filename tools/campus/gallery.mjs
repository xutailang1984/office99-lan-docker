// Use the final chapter metadata and encoded frames, so cuts and navigation agree.
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/glyphs.js';
import {base,out,work} from './chrome.mjs';
import fs from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import assert from 'node:assert/strict';
import {pairs} from './pairs.js';
import {jumps} from './plan.js';
const output=base+'/deliverables',read=p=>fs.readFileSync(p,'utf8'),readJson=p=>JSON.parse(read(p));
const deck=['heroes','garden','repair','impact','live'],names=['十位英雄','天台花园','英雄复原','受击对照','原速连招'];
const keys=['crew','tour','repair','pairs','live'];
const live=readJson(out+'/takes-live.json').events;
const faces=readJson(work+'/faces.json');
const cast=O99_ROSTER.roles.flatMap(role=>role.pair.map(id=>{
 const h=O99_ROSTER.heroes[id];
 return {id,title:h.name,area:role.name,own:h.role,line:h.combo,tag:h.motto,skills:h.skills.map((sk,j)=>[sk.name,O99_GLYPHS.shapes[id][j],sk.summary])};
}));
const tours=[
 ['printer',1,'全景','中路穿过河心桥，两侧边路沿花园外缘绕到高地。'],
 ['lecturer',1,'河心桥','在两队小兵交汇的位置放好投影幕，转动后再扫过兵线。'],
 ['printer',9,'投递站','已对准中间的纸箱。点一次「终审落印」，看左右两箱是否也被打中。','boxes'],
 ['printer',9,'投递站','用「退件」同时击中文件车和瓷杯，点开记录，比较推移和固定两种结果。','cart'],
 ['printer',10,'分拣花园','对着金色分拣机点「终审落印」。直击一件，连锁三件。点上方提示，查看两部分伤害。'],
 ['guardian',0,'试验花园','先开柜抵挡，再向两位陪练身前顶，最后合拢柜门。'],
 ['mechanic',2,'审计蟹池','靠近巨蟹普攻蓄压，释放「强制排气」。注意蟹钳与背甲的缺口。','crab'],
 ['courier',3,'沸腾水站','贴身签收后用普攻拆包，注意锅炉侧盖的变化。','boiler'],
 ['printer',7,'人机实录','镜头来自一局完整的自动对战。进入新局后，跟随己方小兵越过河心桥，观察守塔与推线的时机。'],
 ['printer',6,'人机实录','同一局的最后一波推进。进攻方打通中路高地，在己方兵线掩护下拆掉核心。']
];
const repair=[
 ['肩部与道具','连续四次陪练重击，生命从 100% 降到 32%。拖动近景换角度，观察肩部和印章边缘。'],
 ['茶水搭子','续杯和茶水接龙交替治疗，生命回到 94%，缺口逐层合拢。近景可切换十位英雄，比较同一血量下的造型。']
];
const film=deck.map((name,i)=>{
 const fn='Office99-'+name+'.mp4';
 const frame=(ts,w)=>'data:image/jpeg;base64,'+run('ffmpeg',['-v','error','-ss',String(ts),'-i',output+'/'+fn,'-frames:v','1','-vf','scale='+w+':-2','-q:v','3','-c:v','mjpeg','-f','image2pipe','-']).toString('base64');
 const info=readJson(out+'/'+keys[i]+'-video.json'),time=+info.format.duration;
 assert.equal(fs.statSync(output+'/'+fn).size,+info.format.size);
 const chapters=info.chapters.map(({tags,start_time,end_time},j)=>{
  const start=+start_time,end=+end_time,title=tags.title;
  if(!i||i===4){
   const hero=cast[j];
   assert.equal(title,hero.title);
   if(!i)return {start,end,...hero,zone:0};
   const rows=live.filter(e=>e.i===j);
   const r=rows.at(-1);
   assert(r.complete&&r.id===hero.id&&r.inputs.slice(1,4).every(a=>a>0)&&r.badges.includes(r.goal));
   const inputs=rows.filter(e=>!e.complete).map(e=>['普攻','Q','E','R'][e.slot]).join(' → ');
   const result=[r.damage&&r.damage+' 伤害',r.hits&&r.hits+' 命中',r.cc&&r.cc+' 控制',r.healing&&r.healing+' 治疗',r.badges.includes('解控')&&'解除定身',r.records.some(a=>a.kind==='prop'&&a.what==='伤害')&&'含道具伤害'].filter(Boolean).join('，');
   return {start,end,...hero,zone:0,line:inputs+'　·　'+r.goal+'　'+result+'。'};
  }
  if(i===3){
   assert.equal(pairs[j].title,title);
   return {start,end,id:'printer',still:frame(start+1.57,168),...pairs[j]};
  }
  const still=frame(start+(i===2?[5.57,3.5][j]:[4.9,1.4,4.6,5.8,3.6,3.9,3.1,3.2,4.4,5.8][j]),168);
  if(i===1){
   const [id,zone,area,line,shot]=tours[j];
   return {title,start,end,still,id,zone,area,line,shot,match:j>=8};
  }
  const [area,line]=repair[j];
  return {title,start,end,still,id:'printer',area,line,repair:true};
 });
 return {fn,name,title:names[i],duration:time,chapters,cover:frame([1.8,.167,5.57,19.37,2.93][i],1280)};
});
const stops=jumps.map(([title,v,note],i)=>({title,note,id:['printer','lecturer','mechanic','courier','guardian','archer','barista','custodian','stapler','printer','printer','printer'][i],x:50+100*v.x/147,y:50+100*v.z*Math.sin(1.536)/147}));
fs.copyFileSync(out+'/all.jpg',output+'/Office99-map.jpg');
const html=read(import.meta.dirname+'/gallery.html')
 .replace('/*PAGE*/',()=>read(import.meta.dirname+'/gallery.css'))
 .replace('/*PROGRAM*/',()=>('const {film,faces,stops}='+JSON.stringify({film,faces,stops})+';\n'+read(import.meta.dirname+'/gallery.js')).replace(/<\/script/gi,'<\\/script'));
fs.writeFileSync(output+'/index.html',html);
console.log(Buffer.byteLength(html),film.map(f=>[f.name,f.chapters.length,f.duration]),stops.length);
