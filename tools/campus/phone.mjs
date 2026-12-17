// A manually started, foreground preview. The entire server payload is held in RAM.
import {createServer} from 'node:http';
import {createConnection} from 'node:net';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {once} from 'node:events';
import {createInterface} from 'node:readline/promises';
import assert from 'node:assert/strict';
import {privateHost} from '../nightshift/phone.mjs';
import {readFileSync} from 'node:fs';
const pack=()=>({html:readFileSync(process.env.CAMPUS_DIR?process.env.CAMPUS_DIR+'/deliverables/Office99-campus.html':new URL('../../docs/campus/index.html',import.meta.url),'utf8')});

const script=fileURLToPath(new URL('../nightshift/qr.jxa',import.meta.url));
const token=()=>'/'+randomBytes(18).toString('base64url');
function makeCard(url){
 const qr=spawnSync('/usr/bin/osascript',['-l','JavaScript',script,url],{encoding:'utf8',timeout:8000});
 const png=qr.status===0?qr.stdout.trim():'';
 const page=`<!doctype html><html lang="zh-CN">
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <link rel="icon" href="data:,"><title>天台花园 · 扫码</title><style>
 *{box-sizing:border-box}body{margin:0;background:#101b30;color:#fcf9ef;font:16px/1.68 system-ui,sans-serif;min-height:100dvh;display:grid;place-items:center}
 main{max-width:460px;padding:26px;text-align:center}header{letter-spacing:2px;color:#ffd26a;font-weight:800}
 img{width:min(310px,75vw);border-radius:14px;image-rendering:pixelated}a{color:#68edcd;overflow-wrap:anywhere}
 h1{font-size:30px;line-height:1.3}p{color:#bbccdc;margin:12px 0}
 strong{color:#ffda81}footer{margin-top:20px;border-top:1px solid #394a62;padding-top:16px;font-size:14px}
 </style>
 <main><header>OFFICE99 · 天台花园</header><h1>${png?'手机扫码，直接上场':'在手机浏览器打开'}</h1>
 ${png?`<img src="data:image/png;base64,${png}" alt="手机试玩二维码">`:''}
 <p>连接同一局域网。先用「挂号急件」定住对手，再用「五枚终审」和「整页推印」。点开记录，选「一递四件」试连锁。右上角可开声音或进入 5 对 5 人机局。</p>
 <a href="${url}">${url}</a><footer>只在信任的局域网使用，连接为 HTTP。<br><strong>回到终端按回车结束本次分享。</strong></footer></main></html>`;
 return {page,valid:!!png};
}

async function chooseHost(reader){
 try{return privateHost()}catch(error){
  const ips=[...error.message.matchAll(/OFFICE99_LAN_IP=([0-9.]+)/g)].map(m=>m[1]);
  if(!ips.length)throw error;
  console.log('有多个局域网地址，请选与手机相同的网络。');
  for(const [i,ip] of ips.entries())console.log(i+1,ip);
  const answer=(await reader.question('输入序号，直接按回车取消　')).trim();
  const ip=ips[Number(answer)-1];
  if(!ip)throw Error('已取消。');
  return privateHost(undefined,ip);
 }
}

export async function preview(host,{check=false}={}){
 if(check)assert.equal(host,'127.0.0.1');else assert.equal(host,privateHost(undefined,host));
 const {html}=pack(),data=Buffer.from(html),gz=gzipSync(data,{level:3});
 const landing=token(),route=token();
 let card,origin;
 const server=createServer((request,response)=>{
  const local=request.socket.remoteAddress===host;
  response.setHeader('Cache-Control','no-store');
  response.setHeader('Referrer-Policy','no-referrer');
  response.setHeader('X-Content-Type-Options','nosniff');
  response.setHeader('X-Frame-Options','DENY');
  response.setHeader('Content-Security-Policy',"default-src 'none'; base-uri 'none'; connect-src data: blob:; img-src data: blob:; media-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'");
  if(!origin||request.headers.host!==origin.slice(7)||!['GET','HEAD'].includes(request.method)||
    request.url!==route&&!(request.url===landing&&local)){
   response.writeHead(404);response.end();return;
  }
  const zipped=request.url===route&&/\bgzip\b/.test(request.headers['accept-encoding']||'');
  const payload=request.url===landing?card.page:zipped?gz:data;
  response.setHeader('Content-Type','text/html; charset=utf-8');
  response.setHeader('Content-Length',Buffer.byteLength(payload));
  response.setHeader('Vary','Accept-Encoding');
  if(zipped)response.setHeader('Content-Encoding','gzip');
  response.end(request.method==='HEAD'?undefined:payload);
 });
 server.listen(0,host);
 await once(server,'listening');
 const port=server.address().port;
 origin='http://'+host+':'+port;
 const url=origin+route;
 async function close(){
  const done=once(server,'close');
  server.close();server.closeAllConnections();await done;
 }
 try{
  card=makeCard(url+'#garden');
  return {origin,port,home:origin+landing,url,bytes:data.length,gzip:gz.length,qr:card.valid,close};
 }catch(e){await close();throw e}
}

export async function released(port){
 const s=createConnection({host:'127.0.0.1',port});
 const code=await new Promise(resolve=>{
  s.once('connect',()=>resolve('IN_USE'));s.once('error',e=>resolve(e.code));
 });
 s.destroy();assert.equal(code,'ECONNREFUSED');return code;
}
async function check(){
 const p=await preview('127.0.0.1',{check:true});
 try{
  assert(p.qr);
  const qr=await fetch(p.home).then(r=>r.text());
  assert(qr.includes(p.url+'#garden')&&qr.includes('data:image/png;base64,'));
  const body=await fetch(p.url).then(r=>r.text());
  assert.equal(body,pack().html);
  const head=await fetch(p.url,{method:'HEAD',headers:{'accept-encoding':'identity'}});
  assert(head.ok);assert.equal(Number(head.headers.get('content-length')),p.bytes);
  for(const f of ['/','/Office99.html','/data','/server','/../package.json',p.url.slice(p.origin.length)+'?x=1']){
   assert.equal((await fetch(p.origin+f)).status,404);
  }
  assert.equal((await fetch(p.url,{method:'POST'})).status,404);
  console.log(JSON.stringify({port:p.port,qr:p.qr,bytes:p.bytes,gzip:p.gzip,denied:7,host:'127.0.0.1'}));
 }finally{await p.close();console.log('closed',p.port,await released(p.port))}
}
async function main(){
 if(process.argv[2]==='--check')return check();
 if(process.argv[2]||!process.stdin.isTTY)throw Error('请在访达中双击「手机试玩.command」，或从终端启动。');
 const rl=createInterface({input:process.stdin,output:process.stdout});
 let room;
 try{
  const host=await chooseHost(rl);
  room=await preview(host);
  const {url,home,qr}=room;
  console.log('请让手机和电脑接入同一可信局域网。只分享本次试玩页，不读存档，不用游戏账号。');
  console.log('手机试玩　'+url+'#garden');
  console.log('在电脑上看二维码　'+home);
  if(!qr)console.warn('生成二维码失败，请使用文字链接。');
  spawnSync('/usr/bin/open',[home],{timeout:4500});
  console.log('在此按回车结束分享。');
  await new Promise(resolve=>{
   for(const signal of ['SIGINT','SIGTERM','SIGHUP'])process.once(signal,resolve);
   for(const signal of ['line','close','SIGINT'])rl.once(signal,resolve);
  });
 }finally{
  rl.close();if(room){await room.close();console.log('已结束分享。')}
 }
}
if(process.argv[1]===fileURLToPath(import.meta.url))main().catch(e=>{console.error(e.message);process.exitCode=1});
