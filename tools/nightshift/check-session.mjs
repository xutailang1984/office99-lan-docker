/** Reproduce transient session/list failures in one disposable browser account. */
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import path from 'node:path';

const [address,flag]=process.argv.slice(2),url=new URL(address);
assert(flag==='--isolated'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'&&url.port&&
 !['8080','8199'].includes(url.port)&&url.pathname==='/'&&!url.username&&!url.password&&!url.search&&!url.hash,
 'Use an isolated loopback preview and disposable data');
const status=await (await fetch(new URL('/health',url),{redirect:'error',signal:AbortSignal.timeout(5000)})).json();
assert(status.ready&&status.platform.ready&&status.moba.enabled&&!status.platform.rooms&&!status.moba.rooms);
const pkg=path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser','package.json');
const {chromium}=createRequire(pkg)('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,
 args:['--no-proxy-server','--host-resolver-rules=MAP office99-preview.test 127.0.0.1']});
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}});
 p.setDefaultTimeout(12000);
 url.hostname='office99-preview.test';
 const errors=[],writes=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(r.method()==='POST')writes.push(new URL(r.url()).pathname);});
 const fail=endpoint=>p.route('**/api/platform/'+endpoint,
  r=>r.fulfill({status:503,json:{error:{message:'Temporary outage'}}}),{times:1});
 const lobby=async()=>{await p.waitForSelector('#moba-open');await p.waitForSelector('#career-open');};
 await p.goto(url.href);
 await p.click('#auth-toggle');
 await p.fill('#username','check-'+randomBytes(7).toString('hex'));
 await p.fill('#password',randomBytes(16).toString('hex'));
 await p.fill('#display-name','会话回归');
 await p.click('#auth-submit');await lobby();

 let resume;
 const barrier=new Promise(resolve=>{resume=resolve;});
 await p.route('**/api/platform/me',async route=>{await barrier;await route.continue();},{times:1});
 try{
  const request=p.waitForRequest('**/api/platform/me');
  await p.reload({waitUntil:'commit'});await request;
  assert(await p.isDisabled('#auth-submit')&&await p.isDisabled('#auth-toggle'));
  assert.equal(await p.getAttribute('video','src'),null);
  await p.evaluate(()=>document.querySelector('#auth-form').requestSubmit());
 }finally{resume();}
 await lobby();
 await fail('me');await p.reload({waitUntil:'commit'});
 await p.waitForSelector('#auth-submit:enabled');
 assert.equal(await p.textContent('#auth-submit'),'重新连接');
 await p.click('#auth-submit');await lobby();

 for(const [kind,other] of [['room','adventure'],['adventure','room']]){
  await fail(kind+'s');await p.reload({waitUntil:'commit'});await lobby();
  await p.waitForFunction(k=>document.getElementById(k+'-list').textContent.includes('未更新'),kind);
  await p.waitForFunction(k=>document.getElementById(k+'-count').textContent!=='—',other);
  await p.click('#refresh');
  await p.waitForFunction(k=>document.getElementById(k+'-count').textContent!=='—',kind);
 }
 await fail('me');await p.click('#moba-open');await p.waitForSelector('#reconnect');
 assert.equal(new URL(p.url()).pathname,'/moba/index.html');
 assert(await p.isDisabled('#create'));
 await p.click('#reconnect');await p.waitForSelector('#create:enabled');
 await p.context().clearCookies();await p.reload({waitUntil:'commit'});
 await p.waitForSelector('#auth-submit:enabled');
 assert.equal(await p.textContent('#auth-submit'),'登录账号');
 assert.deepEqual(writes,['/api/platform/register']);
 assert.deepEqual(errors,[]);
 console.log('Session recovery, partial lists, MOBA reconnect, expiry and no duplicate writes passed.');
}finally{await browser.close();}
