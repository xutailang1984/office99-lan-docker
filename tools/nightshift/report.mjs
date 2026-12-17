/** Assemble local evidence. Accept only measurements for the current preview build. */
import fs from 'node:fs';
import path from 'node:path';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
import {audit} from './check-grid.mjs';
const root=path.resolve(import.meta.dirname,'../..');
const run=path.resolve(process.argv[2]||'.runtime/nightshift-check');
const web=path.join(root,'.runtime/nightshift-web');
const doc=path.join(root,'docs/nightshift');
const art=path.join(root,'art/nightshift');
const media=path.join(doc,'media');
const buf=(...segments)=>fs.readFileSync(path.join(...segments));
const read=(...segments)=>JSON.parse(buf(...segments));
const cmd=(tool,...args)=>execFileSync(tool,args,{cwd:root,encoding:'utf8'}).trim();
const metric=file=>read(run,'metrics',file+'.json');
const log=name=>buf(run,'logs',name+'.log').toString();
const sha=(...args)=>createHash('sha256').update(buf(...args)).digest('hex');
const receipt=name=>JSON.parse(log(name).trim().split('\n').at(-1));
const pack=read(web,'candidate.json');
const CHROME=process.env.OFFICE99_SMOKE_CHROMIUM||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// Use the test run's version even after its temporary browser dependency is removed.
const recordedTools=path.join(run,'metrics','toolchain.json');
const recorded=fs.existsSync(recordedTools)?read(recordedTools):null;
const machine=recorded||{system:process.platform,arch:process.arch,os:cmd('sw_vers','-productVersion'),
  cpu:cmd('sysctl','-n','machdep.cpu.brand_string'),memoryGiB:os.totalmem()/2**30,chrome:cmd(CHROME,'--version'),
  node:process.version,godot:pack.engineVersion,blender:log('v-all-sugar').match(/Blender ([\d.]+ LTS)/)[1],
  playwright:read(process.env.OFFICE99_SMOKE_BROWSER_DIR||path.join(run,'browser'),'node_modules/playwright/package.json').version};
if(!recorded)fs.writeFileSync(recordedTools,JSON.stringify(machine,null,2)+'\n',{flag:'wx'});
const samePck=x=>assert.equal(x,pack.sha256,'Measurement or preview has changed. Re-run the affected checks.');
samePck(sha(web,'index.pck'));
for(const [file,digest] of Object.entries(pack.files))assert.equal(sha(web,file),digest,file);
const describe=(...args)=>({bytes:fs.statSync(path.join(...args)).size,sha256:sha(...args)});
const release=path.join(root,'release/web');
const bundle={
  source:cmd('git','rev-parse','HEAD'),candidate:describe(web,'index.pck'),original:describe(release,'index.pck'),
  gamePacks:pack.gamePacks,catalog:pack.catalog,runtime:describe(web,'index.wasm'),offline:describe(root,'.runtime/Office99 离线展示厅.html'),
  pages:pack.files
};
assert.deepEqual(bundle.runtime,describe(release,'index.wasm'));
assert.equal(sha(web,'index.js'),sha(release,'index.js'));
const definitions=['crew','squad','machines','field','distance','kit','props','district','flair','campus','details','arcade'];
const assets=definitions.map(name=>{
  const data=Object.values(read(art,name+'.json'));
  const source=describe(art,name+'.blend'),model=describe(root,'client/nightshift/assets',name+'.glb');
  return {name,meshes:data.reduce((a,b)=>a+b.meshes,0),triangles:data.reduce((a,b)=>a+b.triangles,0),source,model};
});
const meshes=assets.reduce((a,b)=>a+b.meshes,0);
const grid=audit();
assert.equal(grid.meshes,meshes);
assert.equal(grid.triangles,assets.reduce((a,b)=>a+b.triangles,0));
assert.equal(grid.sets.length,assets.length);
const tiers=['studio','balanced','light'];
const grades=tiers.map(id=>{
  const {grid:g,head,overview,scale,msaa,label}=pack.tiers[id];
  return {id,label,head,overview,scale,msaa,triangles:g.triangles,portraits:g.portrait,arena:g.overview,cells:g.cells,exposed:g.exposed,quads:g.quads,
    bytes:Object.fromEntries(Object.entries(pack.catalog[id]).map(([mode,v])=>[mode,v.bytes]))};
});
assert(grades.every((g,i)=>i===0||g.triangles<grades[i-1].triangles&&Object.entries(g.bytes).every(([mode,n])=>n<grades[i-1].bytes[mode])));
const qa=tiers.map(tag=>{
  const body=log('tier-'+tag+'-validate');
  assert(!body.includes('ERROR:'));
  const value=JSON.parse(body.match(/^NIGHTSHIFT_QA (.+)$/m)[1]);
  const current=pack.tiers[tag];
  assert.deepEqual(current.verification,value);
  assert.deepEqual(value.problems,[]);assert.equal(value.meshes,meshes);
  assert.equal(value.tier,tag);assert.equal(value.pressure_steps,5);
  assert.equal(value.heroes.overview,current.grid.overview);
  assert.equal(value.heroes.portrait,current.grid.portrait);
  assert.equal(value.hero_casts,30);assert.equal(value.aim_previews,30);assert.equal(value.basic_tracks,30);
  return value;
});
const q=(values,p)=>[...values].sort((a,b)=>a-b)[Math.ceil(values.length*p)-1];
const ms=t=>Number(t.toFixed(3));
const interval=t=>{
  assert(t.length&&t.every(x=>x>=0&&Number.isFinite(x)));
  return {count:t.length,totalMs:ms(t.reduce((a,b)=>a+b)),p50:ms(q(t,.5)),p95:ms(q(t,.95)),p99:ms(q(t,.99)),max:ms(Math.max(...t)),over33:t.filter(n=>n>1000/30).length};
};
const profiles=['baseline','candidate','light','round','fine','balanced'];
const samples=Object.fromEntries(profiles.map(id=>[id,read(media,id,'capture.json')]));
const cameraKeys=Object.keys(samples.baseline).filter(k=>!k.endsWith('-ms')).sort();
assert.equal(cameraKeys.length,49);
const captures={};
const native={};
for(const id of profiles){
  const data=samples[id];
  assert.deepEqual(Object.keys(data).sort(),Object.keys(samples.baseline).sort());
  native[id]={};
  for(const [k,v] of Object.entries(data)){
    if(k.endsWith('-ms')){
      assert.equal(v.frame_ms.length,240);
      native[id][k]={...interval(v.frame_ms),scale:ms(v.scale_3d),draws:v.draw_calls,primitives:v.primitives};continue;
    }
    assert.deepEqual(v.size,[1600,900]);
    for(const key of ['size','fov','camera'])assert.deepEqual(v[key],samples.baseline[k][key],k);
    const png=buf(media,id,k+'.png');
    assert.equal(png.readUInt32BE(16),1600);assert.equal(png.readUInt32BE(20),900);
    captures[k]??={draws:[],primitives:[],hashes:[]};
    captures[k].draws.push(v.draw_calls);captures[k].primitives.push(v.primitives);
    captures[k].hashes.push(createHash('sha256').update(png).digest('hex'));
  }
}
for(const [key,d] of Object.entries(captures))assert(d.hashes[0]!==d.hashes[1],key);
const distance=read(media,'distance/capture.json');
const [near,far,again]=['near','far','near-again'].map(k=>distance['distance-'+k]);
assert.deepEqual(near,again);
assert(near.camera===far.camera&&near.fov===far.fov&&near.draw_calls>far.draw_calls);
function browser(tag){
  const t=metric(tag);
  if(!tag.startsWith('original-'))samePck(t.webPack);
  assert(t.engine.length>30&&t.engine.every(e=>e.fps>0));
  const intervals=interval(t.times);
  assert(intervals.totalMs>=12200);
  const median=key=>t.engine.every(e=>Number.isFinite(e[key]))?ms(q(t.engine.map(e=>e[key]),.5)):null;
  const arena=tag.includes('arena-');
  if(!arena&&!tag.startsWith('original-')){
    const game=pack.catalog[t.profile==='classic'?'studio':t.profile][t.name];
    assert.equal(t.packHash,game.sha256);
    assert.equal(t.downloads[0].bytes,game.bytes);
  }
  if(arena)assert(t.engine.every(e=>e.cast===10&&e.minions===24&&e.zones===4&&e.flights===6));
  return {tag,profile:t.profile||t.quality||'release',canvas:t.canvas,renderer:t.graphics,
    downloads:t.downloads,frames:intervals,rafHz:ms(1000*t.times.length/intervals.totalMs),cpuThrottle:t.cpuThrottle||1,
    engineMin:Math.min(...t.engine.map(e=>e.fps)),engineMedian:median('fps'),engineSamples:t.engine.length,
    draws:median(arena?'draw':'draws'),primitives:median('faces'),scale:median('renderScale'),msaaSetting:median('msaa')};
}
const checked=['original','control','candidate','balanced','light'];
const matches=checked.map(id=>{
  const r=receipt(id+'-browser');
  assert(r.passed&&r.checks.length>=7&&!r.errors.engine&&!r.errors.page);
  const row={id,checks:r.checks,errors:r.errors,pve:browser(id+'-pve'),moba:browser(id+'-moba')};
  if(['candidate','balanced','light'].includes(id)){
    const symbols=metric(id+'-emblems');
    assert(symbols.samples.length===9&&symbols.samples.every(s=>s.visible&&s.pixel));
    row.verifiedSymbols=symbols.samples.map(s=>s.id);
    row.ability=metric(id+'-effect');
    assert(row.ability.aiming.aim==='q'&&row.ability.effect.remaining>0&&row.ability.effect.aim==='');
  }
  return row;
});
const demo=['classic','studio','balanced','light','studio-cpu4','light-cpu4'].map(id=>browser('candidate-arena-'+id));
const galleries=['candidate','offline-final'].map(tag=>{
  const j=metric(tag+'-gallery');samePck(j.pck);
  assert(j.passed&&!j.errors.length&&j.selfTest.ms>=12000);
  if(tag.startsWith('offline'))assert.deepEqual(j.externalRequests,[]);
  if(tag==='candidate')assert.equal(j.emblems.length,30);
  return {mode:tag,emblems:j.emblems?.length,checks:j.checks.map(row=>row.name),selfTest:j.selfTest,externalRequests:j.externalRequests,errors:j.errors};
});
const coop=metric('cooperative');samePck(coop.pck);
assert.equal(coop.activePack,pack.gamePacks.pve.sha256);
assert(coop.passed&&!coop.errors.length&&coop.after.every(c=>c.visible&&c.onlinePlayers===2&&c.mode==='adventure'));
const expectedPacks=['studio','light'].map(id=>pack.catalog[id].pve.sha256);
assert.deepEqual(coop.packs,expectedPacks);
const firstNight=metric('first-night');
assert.deepEqual(firstNight.activePacks,expectedPacks);
assert.equal(firstNight.pck,pack.gamePacks.pve.sha256);
assert(firstNight.passed&&!firstNight.errors.length&&firstNight.rows.every(r=>r.batch.every(s=>s.onlinePlayers===2)));
assert.deepEqual(firstNight.transitions.slice(0,4).map(x=>x.stage),['1-PREP','1-DAY','1-RETURN','1-NIGHT']);
const night={activePacks:firstNight.activePacks,transitions:firstNight.transitions,started:firstNight.started,
  samples:firstNight.rows.length,outcome:firstNight.outcome,last:firstNight.rows.at(-1)};
const lane=metric('lane');
assert(lane.passed&&!lane.errors.length&&lane.first&&lane.second&&lane.cast);
assert.equal(lane.pack,pack.gamePacks.moba.sha256);
const battle={...lane,samples:lane.rows.length,rows:undefined};
const adaptation=metric('adaptation');
samePck(adaptation.pck);
assert(adaptation.passed&&adaptation.checks.length===11&&!adaptation.errors.length);
const adaptive=adaptation.checks.map(({id,device,active,next,preference,relief,scale,msaa,grid,packs,verified,engine})=>{
  assert.deepEqual(packs,[['/'+pack.catalog[active].index.file,pack.catalog[active].index.bytes]]);
  assert(verified&&engine.modelTier===active&&engine.gridMm===grid);
  return {id,device,active,next,preference,relief,scale,msaa,grid,packs,flights:engine.flights,zones:engine.zones};
});
const http=metric('touch-http');
assert(http.finished&&http.httpFixture&&http.checks[0].webgl&&!http.checks[0].secure&&!http.errors.length);
for(const mode of ['pve','moba'])assert.equal(http[mode].sha256,pack.catalog.light[mode].sha256);
const touch=metric('touch');
assert(touch.finished&&touch.checks.length>=21&&!touch.errors.length);
for(const mode of ['moba','pve']){
  assert.equal(touch[mode].sha256,pack.catalog.light[mode].sha256);
  assert(touch[mode].touch&&touch[mode].state.verified);
}
const evidence=metric('grain-samples');
assert.equal(evidence.records.length,16);
const grain={hashes:evidence.hashes,order:evidence.order,sets:{},warmup:90,msaa:2,size:[1600,900]};
for(const mode of ['face','run']){
  const a=evidence.records.filter(r=>r.mode===mode);
  assert.deepEqual(a.map(r=>r.set),evidence.order);
  grain.sets[mode]=['fine','block'].map(set=>{
    const batch=a.filter(r=>r.set===set);
    assert(batch.length===4&&batch.every(r=>r.times.length===360&&r.warmup===90&&r.msaa===1&&r.camera===a[0].camera&&r.body===a[0].body));
    const med=key=>q(batch.flatMap(t=>t[key]),.5);
    return {set,grid:set==='fine'?12.5:16,source:(set==='fine'?metric('control-crew'):read(art,'crew.json')).lecturer.triangles,
      frames:interval(batch.flatMap(t=>t.times)),draws:med('draws'),primitives:med('primitives')};
  });
}
assert.match(log('policy'),/^# pass 5$/m);
assert.match(log('policy'),/^# fail 0$/m);
const delivery=metric('delivery');
samePck(delivery.hash);
assert(delivery.passed&&delivery.rounds.length===5&&!delivery.errors.length);
assert.equal(Object.keys(delivery.assets).length,11);
for(const [name,asset] of Object.entries(delivery.assets)){
  assert.equal(asset.sha,pack.files[name],name);
  assert.equal(asset.decoded,fs.statSync(path.join(web,name)).size,name);
  assert(asset.validated===304&&asset.stale===200);
}
assert(delivery.rounds[1].round.every(r=>r.wire<1024));
const phoneLaunch=metric('launcher-lan');samePck(phoneLaunch.sha256);
assert(phoneLaunch.qrVerified&&phoneLaunch.portReleased&&phoneLaunch.secondStartReusedPid&&phoneLaunch.exitOnEnter&&phoneLaunch.emptyDataRemoved);
const preview=metric('launcher');samePck(preview.sha256);
assert(preview.portReleased&&preview.secondStartReusedPid&&preview.emptyDataRemoved&&preview.exitOnEnter);
const launcher={qrLoopback:phoneLaunch.qrVerified,pages:preview.pages,reusedPid:preview.secondStartReusedPid,released:preview.portReleased,emptyDataRemoved:preview.emptyDataRemoved};
const tests=Object.fromEntries([...log('server-tests').matchAll(/^# (tests|pass|fail|cancelled|skipped|todo|duration_ms) ([\d.]+)/gm)].map(m=>[m[1],Number(m[2])]));
assert(tests.pass&&tests.pass===tests.tests&&!tests.fail&&!tests.skipped);
const portable=receipt('portable');assert(portable.passed);
const movie={...metric('movie').streams[0],...describe(media,'show.mp4'),msaa:4};
assert.equal(Number(movie.nb_frames),933);
const review=metric('review');
assert(review.passed&&!review.errors.length&&!review.externalRequests.length);
assert.equal(review.shots,cameraKeys.length*profiles.length);
assert.equal(review.grain,106);
assert.equal(review.live,52);
assert.equal(review.screen.length,8);
const report={review,verifiedOn:preview.checkedAt.slice(0,10),machine,bundle,assets,grid,meshes,profiles,cameras:cameraKeys.length,captures,native,distance,
  matches,demo,galleries,coop,qa,launcher,delivery,tests,portable,movie,grades,grain,adaptive,touch,http:{started:http.started,finished:http.finished,checks:http.checks.length,first:http.checks[0],errors:http.errors},night,battle,
  sampleNotes:[
    '独立试玩服对引擎和脚本启用 gzip。用全新 Chrome 独立用户目录依次打开流畅、流畅、均衡、精细和流畅展示厅，记录资源计时和缓存校验。浏览器的传输量为估算值，仅含列出的三个资源。无痕环境和缓存空间不足时可能重新下载大文件。二维码在回环地址生成并解码。',
    '三档均按实际加载的模型文件核对散列及字节数。浏览器触控使用模拟视口、DPR 和设备参数。自动调节另外施加约 12 秒主线程负载，不纳入正常画面测试。',
    '12.5 和 16 毫米对照只替换讲师模型。两个姿势各交替八轮，每轮预热 90 帧，记录 360 帧。固定相机、着色器和二倍抗锯齿，关闭垂直同步。帧间隔包含 CPU 与 GPU 排队。',
    '逐帧间隔采用浏览器 requestAnimationFrame 和 performance.now，分位数取向上取整的排序位置。超过 1000/30 毫秒计一次慢帧。帧回调频率与 Godot 报告值分开记录。',
    '真实浏览器任务和对战各采 12.2 秒，十人同屏是本地演出。CPU 降速四倍沿用本机 GPU。未在普通集显电脑或跨设备局域网实测。',
    '原风格是旧造型路径。圆润版为加入体素前保留的中间稿。另有冻结包独立实玩。原包无 PVP 绘制数，缺失留空。图元总数含多次渲染，不能当作模型本身的面数。',
    '体素填充格、外露格面、合并后四边形为各部件及独立层的合计，含远近两个版本。通过对导出顶点、三角形法向、总表面积与带符号体积积分进行核对。',
    '静态同机位记录均为原生 Godot 场景。原生计时每组预热 30 帧后采 240 帧，关垂直同步。演示视频固定 30 帧并启用四倍抗锯齿。']} ;
const data=JSON.stringify(report,null,2)+'\n';
fs.writeFileSync(path.join(doc,'proof.json'),data);
// Avoid file-origin fetch restrictions. Only duplicate fields used in the interactive page.
const compact={grades,grain:grain.sets,adaptive,night:night.transitions,wasm:bundle.runtime.bytes,deliveryBytes:delivery.assets['index.wasm'].bytes,captures:Object.fromEntries(Object.entries(captures).map(([k,v])=>[k,v.draws])),
  matches:matches.map(({id,pve,moba})=>({id,pve,moba})),demo,cameras:report.cameras,meshes,
  grid:{cells:grid.cells,quads:grid.quads,exposed:grid.exposed,overview:grid.overview,portrait:grid.portrait},
  distances:[near,far,again].map(d=>d.draw_calls),pve:pack.gamePacks.pve.bytes,moba:pack.gamePacks.moba.bytes,
  pck:bundle.candidate.sha256,original:bundle.original.bytes,bytes:bundle.candidate.bytes,offline:bundle.offline.bytes};
fs.writeFileSync(path.join(doc,'samples.js'),'// Generated from proof.json by tools/nightshift/report.mjs.\nwindow.NIGHTSHIFT='+JSON.stringify(compact)+';\n');
console.log('PROOF_OK',meshes,cameraKeys.length,tests.pass,demo.map(d=>[d.tag,d.draws,d.primitives,d.rafHz,d.frames.p95]));
