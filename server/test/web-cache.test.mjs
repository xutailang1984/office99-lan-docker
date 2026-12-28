import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtemp, mkdir, realpath, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {createGameServer} from '../server.mjs';

const digest=data=>createHash('sha256').update(data).digest('hex');
const source='window.hello="a";\n'.repeat(200);
const video=Buffer.from('0123456789');

async function fixture(t,extra={}) {
  const base=await realpath(tmpdir());
  const root=await mkdtemp(path.join(base,'office99-cache-'));
  const webRoot=path.join(root,'web');
  let server;
  t.after(async()=>{
    await server?.stop();
    assert.equal(path.dirname(root),base);
    assert(path.basename(root).startsWith('office99-cache-'));
    await rm(root,{recursive:true});
  });
  await mkdir(path.join(webRoot,'platform'),{recursive:true});
  await mkdir(path.join(webRoot,'watch'));
  const assets={'index.html':source,'platform/app.mjs':source,'platform/reel.mp4':video,
    'watch/desk.bin':video,'watch/bank.json':'{}','campus-fx.mp3':video,'campus-score.mp3':video,...extra};
  for(const [name,data] of Object.entries(assets))await writeFile(path.join(webRoot,name),data);
  const files=Object.fromEntries(Object.entries(assets).map(([name,data])=>[name,digest(data)]));
  return {
    webRoot,
    async start(withProof=true){
      if(withProof)await writeFile(path.join(webRoot,'candidate.json'),JSON.stringify({files}));
      server=await createGameServer({
        host:'127.0.0.1',port:0,platform:true,moba:true,economyVersion:0,cacheWeb:true,
        webRoot,saveFile:path.join(root,'data','save.json'),
      });
      return (resource,headers={},method='GET')=>fetch('http://127.0.0.1:'+server.port+'/'+resource,{
        headers,method,signal:AbortSignal.timeout(5000),
      });
    },
  };
}

test('only exact versioned static references may skip revalidation',async t=>{
  const f=await fixture(t),get=await f.start(),q='?v='+digest(source);
  const asset='platform/app.mjs';
  const pinned=await get(asset+q);
  assert.equal(pinned.headers.get('cache-control'),'private, max-age=31536000, immutable');
  assert.equal(await pinned.text(),source);
  for(const url of ['index.html'+q,asset,asset+'?v='+digest('old'),asset+q+'&v=duplicate']){
    const r=await get(url);
    assert.equal(r.headers.get('cache-control'),'private, no-cache, must-revalidate',url);
    await r.arrayBuffer();
  }
  await writeFile(path.join(f.webRoot,asset),'new version');
  const changed=await get(asset+q);
  assert.equal(changed.headers.get('cache-control'),'no-cache');
  assert.equal(await changed.text(),'new version');
});

test('packaged sound banks and their index support conditional reads',async t=>{
  const get=await (await fixture(t)).start();
  for(const file of ['watch/desk.bin','watch/bank.json','campus-fx.mp3','campus-score.mp3']){
    const r=await get(file);
    const etag=r.headers.get('etag');
    assert(etag);
    await r.arrayBuffer();
    const hit=await get(file,{'If-None-Match':etag});
    assert.equal(hit.status,304);
    assert.equal((await hit.arrayBuffer()).byteLength,0);
  }
});

test('only verified shared parts with matching filename fingerprints skip revalidation',async t=>{
  const hash=digest(video),suffix=hash.slice(0,20)+'.bin';
  const pinned=['font','rigs','wild','shared'].map(kind=>'gallery-'+kind+'-'+suffix);
  const stale='gallery-wild-'+digest('old').slice(0,20)+'.bin';
  const unknown=['gallery-preview-'+suffix,'gallery-rigs-x.bin','watch/gallery-shared-'+suffix];
  const f=await fixture(t,Object.fromEntries([...pinned,stale,...unknown].map(name=>[name,video])));
  const absent='gallery-rigs-'+digest(source).slice(0,20)+'.bin';
  await writeFile(path.join(f.webRoot,absent),source);
  const get=await f.start();
  for(const file of pinned){
    const r=await get(file);
    assert.equal(r.headers.get('cache-control'),'private, max-age=31536000, immutable');
    assert.equal(r.headers.get('etag'),'W/"'+hash+'"');
    assert.equal(r.headers.get('content-encoding'),null);
    assert.deepEqual(Buffer.from(await r.arrayBuffer()),video);
    const hit=await get(file,{'If-None-Match':r.headers.get('etag')});
    assert.equal(hit.status,304);
    assert.equal((await hit.arrayBuffer()).byteLength,0);
  }
  const old=await get(stale,{},'HEAD');
  assert.equal(old.headers.get('cache-control'),'private, no-cache, must-revalidate');
  await writeFile(path.join(f.webRoot,pinned[1]),'edited');
  for(const file of [...unknown,absent,pinned[1]]){
    const r=await get(file,{'If-None-Match':'*'},'HEAD');
    assert.equal(r.status,200,file);
    assert(!r.headers.has('etag'),file);
    assert.equal(r.headers.get('cache-control'),'no-cache',file);
  }
});

test('verified shell and modules share validators across gzip and identity, never stale content',async t=>{
  const f=await fixture(t),get=await f.start();
  const tag='"'+digest(source)+'"';
  for(const name of ['','platform/app.mjs']){
    const r=await get(name,{'Accept-Encoding':'gzip'});
    assert.equal(r.status,200);
    assert.equal(r.headers.get('etag'),'W/'+tag);
    assert.equal(r.headers.get('content-encoding'),'gzip');
    assert.equal(r.headers.get('cache-control'),'private, no-cache, must-revalidate');
    assert.equal(await r.text(),source);
    const hit=await get(name,{'If-None-Match':'"old", '+tag});
    assert.equal(hit.status,304);
    assert.equal(hit.headers.get('vary'),'Accept-Encoding');
    assert.equal(await hit.text(),'');
    const stale=await get(name,{'If-None-Match':'W/"old"','Accept-Encoding':'gzip;q=0, *;q=1'});
    assert.equal(stale.status,200);
    assert.equal(stale.headers.get('content-encoding'),null);
    assert.equal(await stale.text(),source);
  }
  const changed=source+'// updated';
  await writeFile(path.join(f.webRoot,'index.html'),changed);
  const update=await get('',{'If-None-Match':'W/'+tag});
  assert.equal(update.status,200);
  assert(!update.headers.has('etag'));
  assert.equal(await update.text(),changed);
});

test('verified MP4 resumes only for a strong matching entity tag',async t=>{
  const get=await (await fixture(t)).start();
  const etag='"'+digest(video)+'"';
  const probe=await get('platform/reel.mp4',{},'HEAD');
  assert.equal(probe.headers.get('etag'),etag);
  assert.equal(probe.headers.get('accept-ranges'),'bytes');
  const hit=await get('platform/reel.mp4',{'If-None-Match':'W/'+etag,Range:'bytes=4-'});
  assert.equal(hit.status,304);
  for(const validator of [etag,'W/'+etag,'"old"']){
    const part=await get('platform/reel.mp4',{Range:'bytes=4-','If-Range':validator});
    const match=validator===etag;
    assert.equal(part.status,match?206:200);
    assert.equal(part.headers.get('content-range'),match?'bytes 4-9/10':null);
    assert.equal(part.headers.get('etag'),etag);
    assert.deepEqual(Buffer.from(await part.arrayBuffer()),match?video.subarray(4):video);
  }
});

test('static validators do not apply to dynamic routes, unknown files or unverified builds',async t=>{
  const get=await (await fixture(t)).start();
  for(const [name,status] of [['health',200],['moba/status',200],['api/platform/me',401],['candidate.json',200],['missing.css',404]]){
    const r=await get(name,{'If-None-Match':'*'});
    assert.equal(r.status,status,name);
    assert(!r.headers.has('etag'));
    if(!name.includes('.'))assert.equal(r.headers.get('cache-control'),'no-store');
    await r.arrayBuffer();
  }
  const uncached=await (await fixture(t)).start(false);
  const raw=await uncached('',{'If-None-Match':'*'});
  assert.equal(raw.status,200);
  assert(!raw.headers.has('etag'));
  assert.equal(await raw.text(),source);
});

test('the server refuses to prime a cached resource with a mismatching digest',async t=>{
  const f=await fixture(t);
  await writeFile(path.join(f.webRoot,'platform','app.mjs'),'changed');
  await assert.rejects(f.start(),{code:'ERR_ASSERTION'});
});
