// Assemble a portable review desk from local renders and the lossless 48 kHz prints.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync as run} from 'node:child_process';
import assert from 'node:assert/strict';
import '../../docs/lineup/heroes.js';
import '../../docs/lineup/assets/stills.js';
const {roles,heroes}=O99_ROSTER;
const dest=path.resolve(process.env.LINEUP_DELIVERY||process.argv[2]);
const file=f=>path.join(dest,'Office99'+f);
for(const f of ['-solo.mp4','.mp4','.html','-models.zip','-audio.zip','-icons.svg','-theme.mp3','-mix.m4a']){
 assert(fs.statSync(file(f)).size>1000);
}
const render=(...args)=>run('ffmpeg',['-v','error',...args],{maxBuffer:5e6});
const fitting=fs.existsSync(file('-portraits.mp4'));
const initial=fitting?'Office99-portraits.mp4':'Office99-solo.mp4';
const turn=fitting?'<button data-cut="turn" aria-pressed="true">造型对照</button>':'';
const plates=[['bodies','新旧身形'],['lineup','五路十人'],['silhouette','只看剪影'],['faces','六张脸'],['features','五官起伏'],['grain','同脸换格']];
const roof=fs.existsSync(file('-court.png'))?'<a id="roof" href="Office99-court.png">训练场俯视　↗</a>':'';
const studies=fitting?'<section class="art"><h2>造型图册'+roof+'</h2><div class="studies">'+plates.map(([key,label])=>{
 const src=file('-'+key+'.png');assert(fs.statSync(src).size>40000);
 const thumb=render('-i',src,'-vf','scale=560:-2:flags=lanczos','-frames:v','1','-q:v','3','-f','image2pipe','-c:v','mjpeg','-').toString('base64');
 return '<a href="'+path.basename(src)+'"><img alt="" src="data:image/jpeg;base64,'+thumb+'"><span>'+label+'</span></a>';
}).join('')+'</div></section>':'';
const cover=render('-ss',fitting?'5.23':'1.15','-i',path.join(dest,initial),'-frames:v','1','-q:v','2','-f','image2pipe','-c:v','mjpeg','-').toString('base64');
const files={};
for(const [kind,name,attenuation]of [['solo','spotlight-fx',-1.25],['pair','foley',-3.5]]){
 const source=run('unzip',['-p',file('-audio.zip'),'masters/'+name+'.flac'],{maxBuffer:4e7});
 const suffix='-'+kind+'-fx.m4a';
 run('ffmpeg',['-v','error','-y','-i','pipe:0','-af','volume='+attenuation+'dB',
  '-c:a','aac','-b:a','320k','-ar','48000','-movflags','+faststart',file(suffix)],{input:source});
 files[kind]=path.basename(file(suffix));
 console.log(kind,fs.statSync(file(suffix)).size);
}
files.music=path.basename(file('-theme.mp3'));
const ids=roles.flatMap(r=>r.pair);
const looks={
 printer:'短双排礼服、方下巴和架在鼻梁上的圆眼镜',
 lecturer:'宽袖长衣、高鼻梁和上挑的眼尾',
 stapler:'短背心收腰，宽下颌带着偏向一侧的笑',
 archer:'单边衣摆配轻护臂，脸颊从颧骨向下收窄',
 courier:'窄肩和轻鞋，围巾顺着冲刺的方向向后飘',
 mechanic:'肩甲和机械臂偏向一侧，背后的气罐贴近躯干',
 barista:'短袖让出托盘的位置，围裙下摆和笑脸都偏圆',
 broadcaster:'短夹克配节拍灯，耳麦让开喊话的嘴角',
 guardian:'肩甲外扩，重靴和粗壮的双腿撑住两侧的档案柜',
 custodian:'厚围领与宽腰，重心贴近清洁车的底盘'
};
const list=ids.map((id,i)=>{
 const h=heroes[id],role=roles[i>>1];
 return {id,shape:looks[id],face:!["guardian","custodian","courier","mechanic"].includes(id),name:h.name,role:h.role,lane:role.name,motto:h.motto,color:h.color,pair:role.split};
});
const time=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let html=fs.readFileSync(new URL('./review.html',import.meta.url),'utf8');
const roster=list.map(({id,color,lane,name},i)=>
 '<button data-jump="'+i+'" style="--accent:'+color+'"><img width="48" height="48" alt="" src="'+O99_PHOTOS[id]+'"><span><strong>'+name+'</strong><small>'+lane+'<em>'+time(7*i)+'</em></small></span></button>').join('');
const compare=fs.existsSync(file('-compare.html'))?'<a class="compare" id="compare" href="Office99-compare.html">新旧对照</a>':'';
const portrait=fs.existsSync(file('-vertical.mp4'))?'<a id="portrait" href="Office99-vertical.mp4">35 秒竖屏对照</a>':'';
const match=fs.existsSync(file('-AB.m4a'))?'<a href="Office99-AB.m4a">四组同响度试听</a>':'';
for(const [key,value]of Object.entries({cover,roster,compare,match,portrait,turn,initial,solo:String(!fitting),studies,files:JSON.stringify(files),list:JSON.stringify(list)})){
 assert(html.includes('@@'+key+'@@'));
 html=html.replace('@@'+key+'@@',()=>value);
}
assert(!html.includes('@@')&&!html.includes('/Users/'));
for(const leaf of ['Office99.html','Office99.mp4','Office99-solo.mp4','Office99-audio.zip','Office99-models.zip',
 'Office99-mix.m4a','Office99-icons.svg',...Object.values(files)]){
 assert(html.includes(leaf),'Missing review link to '+leaf);
}
fs.writeFileSync(path.join(dest,'index.html'),html);
console.log('assembled',Buffer.byteLength(html));
