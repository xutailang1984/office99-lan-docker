/* A one-shot local motion test. Stop if the graphics policy changes during a sample. */
(() => {
  const byId=id=>document.getElementById(id);
  const button=byId('run-test'),panel=byId('measure'),report=byId('result');
  const status=byId('measure-status');
  const testMs=12000,warmMs=3500;
  const quantile=(a,f)=>[...a].sort((x,y)=>x-y)[Math.ceil(a.length*f)-1];
  let session;
  function message(text){
    report.textContent=text;
    report.hidden=false;
  }
  function reset(){
    if(session)cancelAnimationFrame(session.handle);
    session=null;
    button.disabled=false;
    button.textContent='测试设备';
    status.textContent='12 秒 · 保持视角';
  }
  function stop(reason){
    reset();
    message(reason);
  }
  function allowed(){
    const d=window.lastStudio;
    return d?.view==='arena' && d.action==='cast' && d.cast===10 && d.minions===24 && d.zones===4 && d.flights===6;
  }
  function tick(now){
    if(!session)return;
    if(!allowed()||document.hidden)return stop('测试已中止。请保持技能开启，留在当前页面重测。');
    const s=session,d=window.lastStudio;
    if(s.relief!==d.relief)return stop('画质已自动调整。请保持视角，等画面稳定后重测。');
    if(s.w!==innerWidth||s.h!==innerHeight||s.zoom!==d.zoom||Math.abs(s.yaw-d.yaw)>.001||d.time<s.clock){
      return stop('画面尺寸或视角已变动，请重新测量。');
    }
    if(now-s.born<Math.max(500,warmMs-s.clock*1000)||d.fps<1){
      if(now-s.born>10000)return stop('尚未取得帧率，请等场景稳定后重试。');
      if(now-s.lastText>250){button.textContent='正在预热';s.lastText=now}
    }else{
      if(!s.start){s.start=now;s.last=now}
      else{
        s.frames.push(now-s.last);
        s.last=now;
      }
      if(s.prev!==d.time){s.readings.push(d.fps);s.prev=d.time}
      const elapsed=now-s.start;
      if(elapsed>=testMs){
        if(s.frames.length<10||s.readings.length<3)return stop('有效样本太少，请关闭其他高负载应用后重试。');
        const fps=Math.min(Math.round(s.frames.length*1000/elapsed),quantile(s.readings,.50));
        const p95=quantile(s.frames,.95);
        const misses=s.frames.filter(v=>v>1000/30).length;
        const skip=misses/s.frames.length;
        const good=fps>=55&&p95<=22&&skip<=.01;
        const fair=fps>=30&&p95<=36&&skip<=.1;
        const suggestion=good?'当前画质流畅。':d.lite?(fair?'建议保留流畅档。':'建议缩小窗口，关闭其他高负载页面后复测。'):d.modelTier==='studio'&&fair?'建议再测均衡档。':'建议再测流畅档。';
        const name=window.office99Tiers[d.modelTier].label;
        const data={profile:name,viewport:[s.w,s.h],fps,p95:+p95.toFixed(1),slow:misses,count:s.frames.length,ms:Math.round(elapsed)};
        window.office99Measurement=data;
        reset();
        button.textContent='重新测量';
        return message(name+' · '+s.w+' × '+s.h+'\n'+fps+' 帧/秒 · P95 '+data.p95+' 毫秒\n'+misses+' / '+data.count+' 帧超过 33.3 毫秒\n'+suggestion);
      }
      if(now-s.lastText>=240){
        button.textContent='正在测量';
        status.textContent='剩余 '+Math.ceil((testMs-elapsed)/1000)+' 秒';
        s.lastText=now;
      }
    }
    s.handle=requestAnimationFrame(tick);
  }
  button.addEventListener('click',()=>{
    const d=window.lastStudio;
    if(!allowed())return message('请先点「开启技能」，等画面加载后再试。');
    if(byId('spin').getAttribute('aria-pressed')==='true')return message('请先关闭旋转。');
    button.disabled=true;
    button.textContent='正在预热';
    status.textContent='12 秒 · 保持视角';
    report.hidden=true;
    window.office99Measurement=null;
    session={relief:d.relief,born:performance.now(),clock:d.time,lastText:0,w:innerWidth,h:innerHeight,zoom:d.zoom,yaw:d.yaw,frames:[],readings:[]};
    session.handle=requestAnimationFrame(tick);
  });
  new MutationObserver(()=>{
    if(document.body.dataset.scene!=='arena'){reset();report.hidden=true}
  }).observe(document.body,{attributes:true,attributeFilter:['data-scene']});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&session)stop('离开页面会影响帧率，请回到前台重测。')});
  panel.hidden=false;
})();
