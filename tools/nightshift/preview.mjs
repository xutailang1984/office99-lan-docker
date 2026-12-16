/** Foreground launcher. Loopback by default. An explicit phone run gets a separate save. */
import {previewDelivery} from './delivery.mjs';
import {privateHost,phonePage} from './phone.mjs';
import {spawn,spawnSync} from 'node:child_process';
import {mkdir,open,readFile,writeFile,realpath,rm,stat,mkdtemp,lstat,unlink} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
import {tmpdir} from 'node:os';
import path from 'node:path';

const repo=fileURLToPath(new URL('../../',import.meta.url));
const fine=process.argv.includes('--fine');
const web=path.join(repo,fine?'.runtime/nightshift-web-125':'release/web');
const check=process.argv.includes('--check');
const autoOpen=!check&&!process.argv.includes('--no-open');
const loopback='127.0.0.1';
const phone=process.argv.includes('--phone');
assert(!(phone&&fine),'手机预览需要分档模型。');
const localOnly=check||process.argv.includes('--loopback');
const binding=phone&&!localOnly?privateHost():loopback;
const userData=path.join(repo,phone?(localOnly?'.runtime/nightshift-user-phone-test':'.runtime/nightshift-user-lan'):fine?'.runtime/nightshift-user-125':'.runtime/nightshift-user');
const stamp=path.join(userData,'instance.json');
const readJson=async file=>JSON.parse(await readFile(file,'utf8'));
const runtime=createRequire(path.join(repo,'server/package.json'));
const expectNode=Number(process.versions.node.split('.')[0])>=22;
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function run(command,args){
  const child=spawnSync(command,args,{stdio:'inherit',cwd:repo});
  if(child.error)throw child.error;
  if(child.status!==0)throw Error('准备本地试玩失败。请查看上面的输出。');
}
async function prepare(){
  assert(expectNode,'需要 Node.js 22 或更新版本');
  try{runtime.resolve('ws')}catch(e){
    if(e.code!=='MODULE_NOT_FOUND')throw e;
    run(process.platform==='win32'?'npm.cmd':'npm',['--prefix','server','ci','--ignore-scripts','--no-audit','--no-fund','--omit=optional']);
  }
  try{await stat(path.join(web,'candidate.json'))}
  catch(e){
    if(e.code!=='ENOENT')throw e;
    if(fine)throw new Error('本机未保留 12.5 毫米对照包。请使用默认试玩入口。');
    throw new Error('缺少 release/web，请重新解压完整发布包。');
  }
  if(fine)assert.equal((await readFile(path.join(web,'.owner'),'utf8')).trim(),'office99-nightshift');
  const proof=await readJson(path.join(web,'candidate.json'));
  assert.equal(hash(await readFile(path.join(web,'index.pck'))),proof.sha256,'试玩资源校验失败，请重新构建。');
  for(const [file,sha] of Object.entries(proof.files||{})){
    assert(path.resolve(web,file).startsWith(web+path.sep));
    assert.equal(hash(await readFile(path.join(web,file))),sha,file+' 版本不匹配。');
  }
  return proof;
}
async function fetchJson(origin,route){
  const res=await fetch(origin+route,{signal:AbortSignal.timeout(4000),redirect:'error'});
  assert(res.ok,route+' HTTP '+res.status);
  return res.json();
}
const qrPath=path.join(userData,'phone.html');
async function show(url){
  if(phone){
    const html=phonePage(url);
    try{await writeFile(qrPath,html,{mode:0o600,flag:'wx'})}
    catch(e){
      if(e.code!=='EEXIST')throw e;
      const info=await lstat(qrPath);
      assert(info.isFile()&&!info.isSymbolicLink());
      const previous=await readFile(qrPath,'utf8');
      assert(previous.startsWith('<!doctype html><html lang="zh-CN"><head>')&&previous.includes('办公室的99夜 · 手机试玩'));
      await unlink(qrPath);
      await writeFile(qrPath,html,{mode:0o600,flag:'wx'});
    }
    if(localOnly)console.log('本机回环验证，手机无法扫描此测试地址。');
    else console.log('手机同一网络访问 '+url+'/\n此入口仅用于信任的局域网，请使用单独的试玩密码。');
  }
  console.log('角色展示厅    '+url+'/studio.html\n双模式大厅    '+url+'/');
  if(autoOpen&&process.platform==='darwin'){
    const child=spawn('/usr/bin/open',[phone?qrPath:url+(fine?'/studio.html':'/')],{stdio:'ignore'});
    child.on('error',()=>console.log('请点击上方展示厅地址。'));
    child.unref();
  }
}
async function claim(proof){
  await mkdir(userData,{recursive:true,mode:0o700});
  assert(!(await lstat(userData)).isSymbolicLink(),'请使用独立目录保存试玩数据。');
  try{return await open(stamp,'wx',0o600)}
  catch(e){if(e.code!=='EEXIST')throw e}
  const record=await readJson(stamp);
  assert(Number.isSafeInteger(record.pid)&&record.pid>0&&record.name==='office99-nightshift');
  try{process.kill(record.pid,0)}
  catch(e){
    if(e.code!=='ESRCH')throw e;
    // Only retire a stale marker for this exact preview. Never remove a save.
    assert.equal((await readJson(stamp)).pid,record.pid);
    await unlink(stamp);
    return open(stamp,'wx',0o600);
  }
  assert(Number.isInteger(record.port)&&record.port>0,'试玩正在启动，请稍候。');
  assert.equal(record.host||loopback,binding,'地址已变化，请先在原试玩窗口按回车停服。');
  const origin='http://'+binding+':'+record.port;
  assert.equal((await fetchJson(origin,'/health')).pid,record.pid);
  assert.deepEqual((await fetchJson(origin,'/candidate.json')).files,proof.files);
  console.log('已打开正在运行的本机试玩。');
  await show(origin);
  return null;
}
async function preview(){
  const proof=await prepare();
  const {createGameServer}=await import('../../server/server.mjs');
  const data=check?await mkdtemp(path.join(await realpath(tmpdir()),'office99-nightshift-check-')):userData;
  const marker=check?null:await claim(proof);
  if(!check&&!marker)return;
  const persist=async port=>{
    if(!marker)return;
    const message=Buffer.from(JSON.stringify({name:'office99-nightshift',pid:process.pid,port,host:binding})+'\n');
    await marker.write(message,0,message.length,0);
    await marker.truncate(message.length);
    await marker.sync();
  };
  let server,serveVerifiedAsset;
  const openServer=port=>createGameServer({
    port,host:binding,serveVerifiedAsset,platform:true,moba:true,economyVersion:1,
    webRoot:web,saveFile:path.join(data,'save.json'),platformDataDir:path.join(data,'platform-p1')
  });
  try{
    await persist(0);
    serveVerifiedAsset=fine?undefined:await previewDelivery(web,proof);
    try{server=await openServer(check?0:(phone?18995:fine?18994:18992))}
    catch(e){if(check||e.code!=='EADDRINUSE')throw e;server=await openServer(0)}
    const origin='http://'+server.host+':'+server.port;
    const health=await fetchJson(origin,'/health');
    assert(health.ready&&health.pid===process.pid&&health.platform?.ready&&health.moba?.enabled);
    assert.equal(server.host,binding);
    assert.deepEqual((await fetchJson(origin,'/candidate.json')).files,proof.files);
    await persist(server.port);
    if(check){
      const listed=Object.keys(proof.files).filter(p=>p.endsWith('.pck'));
      const packs=listed.length?listed:['index.pck','pve.pck','moba.pck'];
      if(phone)assert(phonePage(origin).includes(origin+'/studio.html'));
      for(const route of ['/',...(fine?[]:['/campus.html']),'/studio.html','/play.html','/moba-play.html','/index.wasm',...packs.map(p=>'/'+p)]){
        const entry=await fetch(origin+route,{method:'HEAD',headers:{'Accept-Encoding':'identity'},redirect:'error'});
        assert(entry.ok,route);
        if(proof.bytes[route.slice(1)])assert.equal(+entry.headers.get('Content-Length'),proof.bytes[route.slice(1)]);
      }
      console.log('PREVIEW_OK',JSON.stringify({origin,data,pid:process.pid,hash:proof.sha256}));
      return;
    }
    console.log('\n办公室的 99 夜  ·  '+(phone?'手机局域网试玩':'本机独立试玩')+'  ·  '+(fine?'12.5 毫米对照':'自动分档 16 / 24 / 32 毫米')+'\n');
    await show(origin);
    console.log('\n展示厅和花园无需登录。守夜和联机对战使用独立账号，存档保存在本机。');
    console.log('请保持当前窗口打开。按回车或 Ctrl+C 保存并停止。\n');
    await new Promise(resolve=>{
      for(const signal of ['SIGTERM','SIGINT','SIGHUP'])process.once(signal,resolve);
      if(process.stdin.isTTY)process.stdin.once('data',resolve);
    });
    process.stdin.pause();
  }finally{
    await server?.stop();
    if(marker){
      await marker.close();
      if((await readJson(stamp)).pid===process.pid){
        if(phone){
          const old=await readFile(qrPath,'utf8').catch(()=>null);
          if(old?.includes('办公室的99夜 · 手机试玩')&&old.includes('http://'+binding+':'+server?.port+'/studio.html'))await unlink(qrPath);
        }
        await unlink(stamp);
      }
    }
    if(check)await rm(data,{recursive:true});
  }
  console.log('本机试玩已停止，试玩存档已保留。');
}
preview().catch(e=>{console.error('试玩启动或关闭失败。',e.message);process.exitCode=1});
