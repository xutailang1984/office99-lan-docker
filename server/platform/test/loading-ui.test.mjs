import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createLoadingUI} from '../../../client/platform/loading-ui.mjs';

function fixture(t) {
  const node = () => ({textContent:'', hidden:false, classList:{add(){},remove(){},toggle(){}}});
  const elements = Object.fromEntries(['b','small','progress','button','.spinner'].map(tag=>[tag,node()]));
  const element = {...node(), querySelector:tag=>elements[tag]};
  let returns=0;
  const loading = createLoadingUI({element,back:()=>returns++,transport:()=>({ready:true})});
  t.after(()=>loading.stop());
  loading.start();
  return {loading,title:elements.b,bar:elements.progress,button:elements.button,returns:()=>returns};
}

test('PVE download and warmup report separate progress, without regressions or stale frames',t=>{
  const {loading,title,bar}=fixture(t);
  loading.report({phase:'download',current:4,total:5});
  assert.equal(bar.value,80);
  loading.report({phase:'download',current:5,total:5});
  loading.report({phase:'engine'});
  loading.report({phase:'warmup'});
  assert.equal(title.textContent,'正在准备画面');
  assert.equal(bar.hidden,true);
  for(const [current,total,expected] of [[1,10,10],[3,10,30],[2,10,30],[1,0,30],[NaN,10,30],[42,10,100]]){
    loading.report({phase:'warmup',current,total});
    assert.equal(bar.hidden,false);
    assert.equal(bar.value,expected);
  }
  loading.loaded();
  assert.equal(loading.status().active,false);
  loading.report({phase:'error'});
  assert.equal(loading.status().error,false);
  loading.start();
  loading.report({phase:'engine'});
  loading.report({phase:'warmup',current:1,total:10});
  assert.equal(bar.value,10);
});

test('an interrupted warmup keeps the exit path open and the first error visible',async t=>{
  const {loading,title,bar,button,returns}=fixture(t);
  loading.report({phase:'engine'});
  loading.report({phase:'warmup',current:3,total:10});
  loading.fail('测试中断','暂停检查');
  loading.report({phase:'warmup',current:5,total:10});
  assert.equal(title.textContent,'暂停检查');
  assert.equal(bar.hidden,true);
  await button.onclick();
  assert.equal(returns(),1);
  loading.start();
  assert.equal(loading.status().error,false);
  assert.equal(loading.status().engine,false);
  assert.equal(loading.status().downloadPercent,0);
});
