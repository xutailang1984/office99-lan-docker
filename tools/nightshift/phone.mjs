/** Optional, foreground LAN preview. Choose a private physical interface only. */
import {networkInterfaces} from 'node:os';
import {isIPv4} from 'node:net';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {strict as assert} from 'node:assert';

const script=fileURLToPath(new URL('./qr.jxa',import.meta.url));
export function privateHost(interfaces=networkInterfaces(),preferred=process.env.OFFICE99_LAN_IP){
  const ips=[];
  for(const [name,addresses] of Object.entries(interfaces)){
    if(!/^(en\d+|eth\d+|wlan\d+|en[ops]\w+|wl[ops]\w+)$/.test(name))continue;
    for(const {address,internal} of addresses){
      if(internal||!isIPv4(address))continue;
      if(/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address))ips.push(address);
    }
  }
  if(preferred&&ips.includes(preferred))return preferred;
  if(!preferred&&ips.length===1)return ips[0];
  if(!ips.length)throw Error('未找到可用的本地 Wi-Fi 或有线网络。请连接局域网后重试。');
  throw Error('请指定要使用的局域网地址，任选下面一条命令在项目目录运行。\n'+
    ips.map(ip=>'OFFICE99_LAN_IP='+ip+' "./手机试玩 Office99.command"').join('\n'));
}

export function phonePage(origin){
  const url=new URL(origin);
  assert(url.protocol==='http:'&&isIPv4(url.hostname)&&url.port&&origin===url.origin);
  const target=origin+'/';
  const image=spawnSync('/usr/bin/osascript',['-l','JavaScript',script,target],{encoding:'utf8',timeout:8000});
  const qr=image.status===0?image.stdout.trim():'';
  if(!qr)console.warn('无法生成二维码，可在手机浏览器输入上方地址。');
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>办公室的99夜 · 手机试玩</title>
<style>
:root{color-scheme:dark;font:16px/1.65 system-ui;color:#ebf3ff;background:#09142b}
body{display:grid;place-items:center;min-height:100vh;background:radial-gradient(ellipse at 25% 25%,#213e6b,transparent 60%);margin:0}
article{max-width:460px;text-align:center;padding:24px}small{font-weight:800;letter-spacing:.13em;color:#72f8d8}
h1{font-size:clamp(24px,5vw,36px);margin:6px auto 14px}
img{width:min(310px,78vw);border-radius:16px;display:block;margin:0 auto 14px;image-rendering:pixelated}
p{color:#bccee7;margin:12px 0;font-size:14px}a{color:#8effe9;overflow-wrap:anywhere}
nav{display:flex;justify-content:center;gap:10px;padding:12px 0}nav a{background:#73e8ce;color:#0f213d;border-radius:10px;padding:9px 15px;font-weight:bold;text-decoration:none}
nav a+a{background:#fbd078}footer{font-size:13px;color:#abc2df;border-top:1px solid #304465;padding-top:15px;margin-top:10px;text-align:left}
</style></head><body><article><small>OFFICE 99　·　同一局域网</small>
<h1>${qr?'手机扫码，横屏试玩':'用手机浏览器打开'}</h1>
${qr?'<img src="data:image/png;base64,'+qr+'" alt="进入 Office99 大厅">':''}
<a href="${target}">${target}</a>
<p>请用系统浏览器打开。花园免登录，点 5V5 人机可选英雄。<br>进大厅后创建独立试玩账号，建议使用专用密码。</p>
<nav><a href="${origin}/studio.html">打开展示厅</a><a href="${target}">进入大厅</a></nav>
<footer>仅限信任的局域网，连接使用 HTTP。电脑和手机可分别选择画质。同一房间共用游戏进度。退出对局后，回到终端按回车停止共享。</footer></article></body></html>\n`;
}
