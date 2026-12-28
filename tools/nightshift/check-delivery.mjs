/** Verify package transport on a loopback preview. Never creates a game account. */
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
import {createRequire} from 'node:module';
import {mkdir,mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
const origin=new URL(process.argv[2]);
assert(origin.protocol==='http:'&&origin.hostname==='127.0.0.1'&&origin.port&&origin.pathname==='/');
const request=(file,options={})=>fetch(new URL(file,origin),{redirect:'error',signal:AbortSignal.timeout(12000),...options});
const pack=await (await request('candidate.json')).json();
const metrics=path.resolve(process.env.OFFICE_STUDIO_METRICS||'.runtime/nightshift-check');
const out=path.resolve(process.env.OFFICE_STUDIO_OUT||metrics);
await Promise.all([out,metrics].map(dir=>mkdir(dir,{recursive:true})));
const report={started:new Date().toISOString(),hash:pack.sha256,assets:{},entry:{},rounds:[],errors:[]};
const save=()=>writeFile(path.join(metrics,'delivery.json'),JSON.stringify(report,null,2)+'\n');
const check=async(file,encoding,assets=report.assets)=>{
  const response=await request(file,{headers:{'Accept-Encoding':encoding}});
  assert.equal(response.status,200);
  const data=Buffer.from(await response.arrayBuffer());
  const sha=createHash('sha256').update(data).digest('hex');
  assert.equal(sha,pack.files[file]);
  assert.equal(response.headers.get('etag'),'W/"'+sha+'"');
  assert(response.headers.get('cache-control').includes('private'));
  if(pack.matches&&/^gallery-(?:font|rigs|wild|shared)-/.test(file)){
    assert(file.endsWith('-'+sha.slice(0,20)+'.bin'),file);
    assert(response.headers.get('cache-control').includes('immutable'),file);
    assert.equal(response.headers.get('content-type'),'application/octet-stream');
  }
  const bytes=+response.headers.get('content-length'),codec=response.headers.get('content-encoding');
  const shouldZip=!/\.(pck|bin)$/.test(file)&&encoding==='gzip';
  if(shouldZip){
    assert.equal(codec,'gzip');assert(bytes<data.length);
    assert.equal(response.headers.get('vary'),'Accept-Encoding');
  }else{
    assert.equal(codec,null);assert.equal(bytes,data.length);
  }
  if(encoding==='gzip'){
    const validate=await request(file,{headers:{'If-None-Match':response.headers.get('etag')}});
    assert.equal(validate.status,304);
    assert.equal((await validate.arrayBuffer()).byteLength,0);
    const stale=await request(file,{method:'HEAD',headers:{'If-None-Match':'W/"old-build"','Accept-Encoding':'gzip'}});
    assert.equal(stale.status,200);
    assets[file]={sha,bytes,decoded:data.length,codec,validated:validate.status,stale:stale.status};
  }
};
for(const filename of Object.keys(pack.files).filter(name=>name.endsWith('.pck')||['index.wasm','index.js','campus.html'].includes(name)))await check(filename,'gzip');
report.exhibits={};
for(const file of Object.keys(pack.files).filter(name=>name.startsWith('gallery-')))await check(file,'gzip',report.exhibits);
if(pack.matches){
  for(const {index,moba} of Object.values(pack.catalog)){
    const parts=pack.matches[moba.file];
    assert.deepEqual(Object.keys(parts).sort(),['font','rigs','shared','wild']);
    for(const [kind,item] of Object.entries(parts)){
      assert.deepEqual(item,pack.gallery[index.file][kind],moba.file+' '+kind);
      assert.equal(item.file,'gallery-'+kind+'-'+report.exhibits[item.file].sha.slice(0,20)+'.bin');
      assert.equal(report.exhibits[item.file].decoded,item.bytes);
    }
  }
}
await check('index.wasm','identity');await check('index.js','gzip;q=0, *;q=1');
assert.equal(Object.keys(report.assets).length,pack.files['campus.html']?12:11);
for(const file of ['index.html','platform/app.mjs','platform/auth.css','combat-sound.js','moba/app.mjs']){
  await check(file,'gzip',report.entry);
}
for(const [page,dir] of [['index.html','platform'],['moba/index.html','moba']]){
  const entry=dir+'/entry.mjs',digest=pack.files[entry];
  if(!digest)continue; // Unbundled editor export.
  const reference='/'+entry+'?v='+digest;
  const html=await request(page);
  assert(html.headers.get('cache-control').includes('no-cache'));
  assert((await html.text()).includes('src="'+reference+'"'));
  const pinned=await request(reference);
  assert(pinned.headers.get('cache-control').includes('immutable'));
  assert.equal(createHash('sha256').update(Buffer.from(await pinned.arrayBuffer())).digest('hex'),digest);
  const stale=await request(entry+'?v=previous',{method:'HEAD'});
  assert(stale.headers.get('cache-control').includes('no-cache'));
}
for(const target of ['health','candidate.json']){
  const r=await request(target,{headers:{'If-None-Match':'*'}});
  assert.equal(r.status,200);
  assert(!r.headers.has('etag'));await r.body.cancel();
}
console.log('HASHES_OK',Object.keys(report.assets).length,report.assets['index.wasm'].bytes);
await save();
const {chromium}=createRequire(path.resolve(process.env.OFFICE99_SMOKE_BROWSER_DIR||'.runtime/browser','package.json'))('playwright');
const dir=await mkdtemp(path.join(tmpdir(),'office99-network-'));
const browser=await chromium.launchPersistentContext(dir,{viewport:{width:844,height:390},deviceScaleFactor:2,isMobile:true,hasTouch:true,headless:true,executablePath:process.env.OFFICE99_SMOKE_CHROMIUM||undefined,
  args:['--no-proxy-server','--host-resolver-rules=MAP office99-preview.test 127.0.0.1','--enable-unsafe-swiftshader']});
const page=browser.pages()[0]||await browser.newPage();
const session=await browser.newCDPSession(page);
await session.send('Network.enable');
const requests=new Map();
session.on('Network.requestWillBeSent',e=>{
  if(/\.(pck|wasm)$|\/index\.js$/.test(e.request.url))requests.set(e.requestId,{id:new URL(e.request.url).pathname.slice(1)});
});
session.on('Network.responseReceivedExtraInfo',e=>{if(requests.has(e.requestId))requests.get(e.requestId).status=e.statusCode});
session.on('Network.requestServedFromCache',e=>{if(requests.has(e.requestId))requests.get(e.requestId).cached=true});
page.on('pageerror',e=>report.errors.push(e.message.slice(0,190)));
page.on('console',m=>{if(/SCRIPT ERROR|SHADER ERROR|^ERROR:/.test(m.text()))report.errors.push(m.text().slice(0,190))});
const base='http://office99-preview.test:'+origin.port;
try{
  for(const [i,id] of ['light','light','balanced','studio','light'].entries()){
    requests.clear();
    await page.goto(base+'/studio.html?view=arena&quality='+id);
    await page.waitForFunction(id=>window.office99Graphics?.state().verified&&window.lastStudio?.modelTier===id&&lastStudio.time>=1.1&&lastStudio.cast===10,id,{timeout:30000});
    const round=await page.evaluate(()=>performance.getEntriesByType('resource')
      .filter(x=>x.name.endsWith('.pck')||x.name.endsWith('.wasm')||x.name.endsWith('/index.js'))
      .map(x=>({file:new URL(x.name).pathname.slice(1),wire:x.transferSize,encoded:x.encodedBodySize,decoded:x.decodedBodySize})));
    const net=[...requests.values()];
    report.rounds.push({id,round,net});await save();
    console.log(i,id,round.map(x=>x.file+' '+x.wire).join(' / '));
    assert.equal(round.length,3);
    assert.deepEqual(round.filter(r=>r.file.endsWith('.pck')).map(r=>r.file),[pack.catalog[id].index.file]);
    for(const r of round){
      const expected=report.assets[r.file];
      const cached=i>0&&(!r.file.endsWith('.pck')||i===1||i===4);
      const response=net.find(d=>d.id===r.file);
      if(cached){
        assert(r.wire<1024,'retransmission '+r.file+' '+r.wire);
        assert(response?.status===304||response?.cached||r.wire===0,'missing revalidation '+r.file);
      }else{
        assert.equal(r.decoded,expected.decoded);assert.equal(r.encoded,expected.bytes);
        assert(r.wire>=r.encoded);
      }
    }
  }
  assert.deepEqual(report.errors,[]);report.finished=new Date().toISOString();report.passed=true;await save();
  console.log('DELIVERY_OK',report.rounds.length);
}catch(error){
  await page.screenshot({path:path.join(out,'diagnostic.png')}).catch(()=>{});
  console.error(error.message,report.errors);await save();
  if(process.env.ART_PRESERVE==='1')await new Promise(resolve=>process.once('SIGUSR2',resolve));
  throw error;
}finally{await browser.close();await rm(dir,{recursive:true})}
