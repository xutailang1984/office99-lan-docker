import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createRedirect} from './redirect-previews.mjs';

test('Retired ports redirect public bookmarks to a fixed origin and drop private data',async t=>{
  const dest='http://192.168.1.10:8199';
  const app=createRedirect(dest);
  t.after(()=>new Promise(resolve=>app.close(resolve)));
  app.listen(0,'127.0.0.1');
  await once(app,'listening');
  const base='http://127.0.0.1:'+app.address().port;
  for(const [input,output] of [
    ['/','/'], ['/classic.html?token=foo','/'], ['/legacy.html','/'],
    ['/unknown?next=https://example.org','/'],['//example.org/','/'],
    ['/moba/','/moba/index.html'],
    ['/campus.html?choose=1&hero=barista&secret=x','/campus.html?choose=1&hero=barista'],
    ['/Office99-campus.html?mode=match','/campus.html?mode=match'],
    ['/studio.html?view=bosses&id=auditor&quality=classic','/studio.html?view=bosses&id=auditor'],
    ['/studio.html?id=foo%0d%0a&token=x','/studio.html']
  ])for(const method of ['HEAD','GET']){
    const res=await fetch(base+input,{method,redirect:'manual'});
    assert.equal(res.status,302);
    assert.equal(res.headers.get('location'),dest+output,input);
    assert.equal(res.headers.get('cache-control'),'no-store');
    assert.equal(res.headers.get('referrer-policy'),'no-referrer');
    assert.equal(await res.text(),'');
  }
  for(const method of ['POST','PUT','DELETE']){
    const res=await fetch(base+'/api/platform/login',{method,body:'test',redirect:'manual'});
    assert.equal(res.status,410);
    assert.equal(res.headers.get('location'),null);
  }
});
test('Redirect target must be an unambiguous local game origin',()=>{
  for(const url of ['http://example.org:8199','http://192.168.1.10:8199/path','http://10.0.0.1:18996','http://abc@127.0.0.1:8199'])assert.throws(()=>createRedirect(url));
});
