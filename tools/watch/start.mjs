/** Foreground, self-contained LAN or loopback game. Never use ./data or the frozen deployment. */
import path from 'node:path';
import os from 'node:os';
import {mkdir,readFile,writeFile,lstat,open,unlink} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
import {createInterface} from 'node:readline/promises';
import {createGameServer} from './server/server.mjs';
import {previewDelivery} from './delivery.mjs';

const app=import.meta.dirname,web=path.join(app,'web');
const args=new Set(process.argv.slice(2)),lan=args.has('--lan'),qa=args.has('--isolated');
// A side-by-side preview never claims the installed game's profile.
const preview=args.has('--playfeel');
const data=qa?path.resolve(process.env.WATCH_TEST_DATA):path.join(os.homedir(),'Library','Application Support',preview?'Office99-Playfeel':'Office99-AfterHours');
if(qa)assert(!lan&&/^save-[a-z0-9-]+-[A-Za-z0-9]{6}$/.test(path.basename(data))&&path.basename(path.dirname(data))==='work');
const marker=path.join(data,'instance.json');
const read=async file=>JSON.parse(await readFile(file,'utf8'));
const load=async url=>{
  const r=await fetch(url,{signal:AbortSignal.timeout(4000),redirect:'error'});
  assert(r.ok);
  return r.json();
};
const choose=async()=>{
  if(!lan)return '127.0.0.1';
  const options=[];
  for(const [name,addresses] of Object.entries(os.networkInterfaces())){
    if(!/^en[0-9]+$/.test(name))continue;
    for(const {address,family,internal}of addresses){
      if(!internal&&family==='IPv4'&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address))options.push(address);
    }
  }
  if(options.length===1)return options[0];
  if(!options.length)throw Error('没有找到可用的局域网，请先连接 Wi-Fi 或网线。单人游戏可以双击「开始办公守夜」。');
  const ui=createInterface({input:process.stdin,output:process.stdout});
  console.log('请选择好友可以连接的网络');
  options.forEach((ip,i)=>console.log('  '+(i+1)+'   '+ip));
  try{
    const ip=options[Number((await ui.question('输入序号，按回车确认  ')).trim())-1];
    if(!ip)throw Error('已取消。重新打开可以选择网络。');
    return ip;
  }finally{ui.close()}
};
function show(origin){
 console.log('\nOffice99   ·   办公守夜与天台花园\n');
 console.log('大厅   '+origin+'/');
 if(lan)console.log('局域网组队已开启，请将上方地址交给同一网络里的队友。');
 else console.log('仅限本机。守夜与联机对战需要账号，花园可直接进入。');
 if(!args.has('--no-open')&&!qa){
    const p=spawn('/usr/bin/open',[origin+'/'],{stdio:'ignore'});
    p.on('error',()=>console.log('请在浏览器打开上方地址。'));
    p.unref();
 }
}
const verify=async proof=>{
 for(const [name,digest] of Object.entries(proof.files)){
   assert(path.resolve(web,name).startsWith(web+path.sep));
   if(/\.(pck|wasm|js)$/.test(name)&&(/\.pck$/.test(name)||name.startsWith('index.')))continue;
   const file=await readFile(path.join(web,name));
   assert.equal(createHash('sha256').update(file).digest('hex'),digest,'文件校验未通过 '+name);
 }
 return previewDelivery(web,proof);
};
const boot=async()=>{
 const ip=await choose();
 const proof=await read(path.join(web,'candidate.json'));
 const asset=await verify(proof);
 await mkdir(data,{recursive:true,mode:0o700});
 assert(!(await lstat(data)).isSymbolicLink());
 const claim=()=>open(marker,'wx',0o600);
 let lock;
 try{lock=await claim()}catch(e){
   if(e.code!=='EEXIST')throw e;
   const old=await read(marker);
   assert(old.kind==='office99-watch'&&Number.isSafeInteger(old.pid)&&old.pid>0);
   try{process.kill(old.pid,0)}catch(err){
     if(err.code!=='ESRCH')throw err;
     assert.equal((await read(marker)).pid,old.pid);
     await unlink(marker);
     lock=await claim();
   }
   if(!lock){
     if(old.host!==ip)throw Error('另一种试玩方式正在使用这份存档。请先回到原窗口按回车保存退出。');
     if(!old.port)throw Error('试玩正在启动，请稍后重试。');
     const url='http://'+ip+':'+old.port;
     assert.equal((await load(url+'/health')).pid,old.pid);
     assert.equal((await load(url+'/candidate.json')).files['play.html'],proof.files['play.html'],'另一版正在使用这份存档，请先关掉原试玩。');
     const active=await load(url+'/candidate.json');
     assert.equal(active.sha256,proof.sha256);
     assert.deepEqual(active.files,proof.files,'另一版正在使用这份存档，请先关掉原试玩。');
     show(url);console.log('已打开原来的试玩窗口。');return;
   }
 }
 let host;
 const own=async port=>{
   const bytes=Buffer.from(JSON.stringify({kind:'office99-watch',pid:process.pid,host:ip,port})+'\n');
   await lock.write(bytes,0,bytes.length,0);
   await lock.truncate(bytes.length);
   await lock.sync();
 };
 const launch=port=>createGameServer({port,host:ip,platform:true,moba:true,shutdownToken:'',economyVersion:1,webRoot:web,
    saveFile:path.join(data,'save.json'),platformDataDir:path.join(data,'platform-p1'),serveVerifiedAsset:asset});
 const finished=new Promise(resolve=>{
   for(const signal of ['SIGINT','SIGTERM','SIGHUP'])process.once(signal,resolve);
   if(process.stdin.isTTY)process.stdin.once('data',resolve);
 });
 try{
   await own(0);
   try{host=await launch(qa?0:preview?18997:18996)}
   catch(e){if(qa||e.code!=='EADDRINUSE')throw e;host=await launch(0)}
   const origin='http://'+host.host+':'+host.port;
   const health=await load(origin+'/health');
   assert(health.ready&&health.platform?.ready&&health.moba?.enabled&&health.pid===process.pid&&host.host===ip);
   const live=await load(origin+'/candidate.json');
   assert.equal(live.files['play.html'],proof.files['play.html']);
   await own(host.port);
   if(qa)console.log(JSON.stringify({watch:true,pid:process.pid,origin}));
   show(origin);
   console.log('请保留这个窗口。回到大厅后，在这里按回车或 Ctrl+C 停止试玩。');
   console.log('存档   '+data+'\n');
   await finished;process.stdin.pause();
 }finally{
   try{await host?.stop()}finally{
     await lock.close();
     if((await read(marker)).pid===process.pid)await unlink(marker);
   }
 }
 console.log('已停止试玩。');
};
boot().catch(e=>{console.error(e.message);process.exitCode=1});
