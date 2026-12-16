/** Build an offline review from exported shots, the shipped sound bank and real-time captures. */
import path from 'node:path';
import {readFile,writeFile,copyFile,mkdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'../..');
const home=path.resolve(process.env.WATCH_ROOT),dest=path.join(home,'deliverables'),
      evidence=path.join(home,'evidence'),media=path.join(dest,'media');
assert(/^watch-[a-z0-9-]+$/.test(path.relative(path.join(root,'.runtime'),home)));
const load=async name=>JSON.parse(await readFile(path.join(evidence,name+'.json')));
await mkdir(media,{recursive:true});
const info=await load('第一人称实录'),archive=await load('portable-Office99-守夜'),raw=await load('source-assets');
const [adventure,practice,night]=info.edits;
const [trip,free]=await Promise.all([adventure,practice].map(clip=>load(clip.source+'/walk')));
const mark=(clip,session,step,lead)=>clip.at+Date.parse(session.steps.find(s=>s.key===step).at)/1000-session.origin-clip.start-lead;
const chapters=[[0,'走出南门'],[mark(adventure,trip,'searchable',1.5),'翻找物资'],
 [mark(adventure,trip,'approach',1.2),'返回与存档'],[practice.at,'第一人称动作'],
 [mark(practice,free,'break',.5),'破坏与受击'],[mark(practice,free,'bank',.65),'水岸抛竿'],[night.at,'双人守门']];
const tracks=[['day','退潮外勤','漫步园区'],['return','涨潮返程','撤回南门'],['night','守夜','协作灯前'],['rush','警报加层','危机逼近']];
const sounds=[['step_lawn','草地'],['step_jetty','木栈道'],['archive_rummage','翻找档案'],['paper_land','纸团落地'],
 ['wind_coffee','瓷杯蓄势'],['gate','南门落锁'],['repair','拼回缺口'],['splash','抛竿入水']];
const shots=[
 ['path-review/map03','白天 · 快递区','看悬牌和花圃找入口。','地编镜头'],
 ['path-review/map05','入夜 · 物资路','沿地灯向前，转弯处保留冷暖分色。','地编镜头'],
 [adventure.source+'/rummage','伸手翻找','交互时工具下沉，空出正中的视线。','单人冒险'],
 [adventure.source+'/collected','物资入包','搜完右上角显示实际所得，中断不会入账。','单人冒险'],
 [practice.source+'/fish','水岸抛竿','看浮标和水花，听钩子落水的方位。','自由试用'],
 [practice.source+'/focus','第一人称近景','举起工具时，护腕和工具一起让出中心。','自由试用'],
 [night.source+'/coop-close','同事碰头','两个浏览器同房，各自加载不同精度的模型。','多人冒险'],
 [night.source+'/cycle-attack-6-0','南门夜袭','沿着地灯看过去，能看见打卡机的红眼和抬起的压杆。','多人冒险'],
 ['touchfinal/walk','横屏操作','小屏用左手移动，右侧交互和切换。','触控模拟']
];
const posters={
 'lobby':'entry-lan','team':'deskfinal/lobby','classic':'oldfinal/pve','old':'before/pve',
 'today':'deskfinal/pve','poster':adventure.source+'/approach','wear':'gloves','backpack':adventure.source+'/stock',
 ...Object.fromEntries(shots.map(([v],i)=>['still-'+i,v]))
};
for(const [slug,name] of Object.entries(posters))await copyFile(path.join(evidence,name+'.png'),path.join(media,slug+'.png'));
await copyFile(path.join(root,'art/watch/cover.webp'),path.join(media,'team.webp'));
await copyFile(path.join(home,'work/footage/01344.jpg'),path.join(media,'night.jpg'));
const ship=path.join(dest,'Office99-守夜/Game/web/watch');
const bank=await readFile(path.join(ship,'desk.bin'));
const manifest=JSON.parse(await readFile(path.join(ship,'bank.json')));
assert.equal(createHash('sha256').update(bank).digest('hex'),manifest.sha256);
for(const [name] of tracks)await copyFile(path.join(ship,'music',name+'.mp3'),path.join(media,name+'.mp3'));
for(const [name] of sounds){
 const [offset,length]=manifest.files[manifest.cues[name].near[0]];
 await writeFile(path.join(media,name+'.wav'),bank.subarray(offset,offset+length));
}
const duration=seconds=>Math.floor(seconds/60)+'分'+String(Math.floor(seconds%60)).padStart(2,'0')+'秒';
const files=[];
for(const f of [archive.archive,raw.archive,'第一人称实录.mp4','守到天亮.mp4']){
 const p=path.join(dest,f),bytes=(await stat(p)).size;
 const hash=createHash('sha256').update(await readFile(p)).digest('hex');
 if(f.endsWith('.zip'))assert.equal(hash,(f===archive.archive?archive:raw).sha256);
 files.push([f,(bytes/1e6).toFixed(1),hash]);
}
await writeFile(path.join(dest,'SHA256SUMS'),files.map(([f,,sha])=>sha+'  '+f+'\n').join(''));
const cuts=[
 {file:'第一人称实录.mp4',poster:'poster.png',title:'第一人称实录',time:duration(info.seconds),
  body:'用解压后的试玩包录制。脚本操作鼠标和键盘，保留界面、原速和现场声音。依次是单人冒险、自由试用和双人冒险。',
  chapters},
 {file:'守到天亮.mp4',poster:'night.jpg',title:'守到天亮',time:'57.6秒',
  body:'用游戏模型在 Godot 里编排的 12 个镜头。镜头、怪物位置和声音专为短片安排，实际游玩请看第一人称实录。',
  chapters:[[0,'广场集合'],[9.6,'穿过园区'],[19.2,'翻找档案'],[28.8,'涨潮返程'],[38.4,'夜袭'],[48,'修复与天亮']]}
];
assert(cuts[0].chapters.every(([t],i,arr)=>t<info.seconds&&(!i||t>arr[i-1][0])));
const source=await readFile(path.join(import.meta.dirname,'review.html'),'utf8');
const page=source.replace('/*DATA*/',()=>JSON.stringify({tracks,sounds,shots,cuts,files}).replace(/</g,'\\u003c'));
assert(!page.includes('/Users/')&&!page.includes('/*DATA*/'));
await writeFile(path.join(dest,'index.html'),page);
console.log('Offline review',Object.keys(posters).length,files.map(v=>v.slice(0,2)));
