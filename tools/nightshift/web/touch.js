/** Browser-side controls for touch-first devices. Rendering quality is independent. */
(()=>{
  if(!matchMedia('(pointer:coarse)').matches)return;
  const battle=location.pathname.endsWith('/moba-play.html');
  const canvas=document.getElementById('canvas');
  canvas.style.touchAction='none';
  const css=document.createElement('link');
  css.rel='stylesheet';css.href='/touch.css';document.head.append(css);
  const portrait=document.createElement('div');
  portrait.id='turn-device';portrait.textContent='横屏游玩，左右两侧留给操作';
  document.body.append(portrait);
  const lost=fn=>{
    for(const event of ['blur','pagehide','resize'])addEventListener(event,fn);
    document.addEventListener('visibilitychange',fn);
  };
  if(battle){
    // Commit on release so a drag can place an aimed skill. A cancelled tap sends nothing.
    let point='',finger=null;
    canvas.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse'||finger!==null)return;
      finger=e.pointerId;canvas.setPointerCapture(finger);
    });
    canvas.addEventListener('pointerup',e=>{
      if(finger!==e.pointerId)return;
      finger=null;
      const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      if(x>=0&&y>=0&&x<=1&&y<=1)point=JSON.stringify([x,y]);
    });
    for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(e.pointerId===finger)finger=null});
    lost(()=>{point='';finger=null});
    window.office99Touch={tap:()=>{const s=point;point='';return s}};
    return;
  }
  const pane=document.createElement('div');
  pane.id='touch-pad';pane.hidden=true;
  pane.innerHTML='<div id="move-pad" data-control="move" aria-label="移动"><i></i></div>'+
    '<div id="touch-top"><button data-control="settings">画质</button><button data-control="menu">菜单</button><button data-control="bag">背包</button></div>'+
    '<div id="touch-slots"><button data-control="one">主手</button><button data-control="two">工具</button><button data-control="three">近战</button><button data-control="four">快捷</button></div>'+
    '<div id="touch-actions"><button data-control="jump">跳跃</button><button data-control="other">维护</button><button data-control="focus">瞄准</button><button data-control="reload">装填</button><button data-control="use">交互</button><button data-control="act">行动</button></div>'+
    '<output id="touch-tip"></output>';
  document.body.append(pane);
  const sheet=document.createElement('dialog');
  sheet.id='touch-quality';
  sheet.setAttribute('aria-labelledby','touch-quality-title');
  sheet.innerHTML='<h2 id="touch-quality-title">画质</h2><div></div><p aria-live="polite"></p><button id="quality-done">返回游戏</button>';
  document.body.append(sheet);
  const policy=window.office99Graphics;
  const describe=()=>{
    const {preference}=policy.state();
    for(const button of sheet.querySelectorAll('[data-grade]')){
      button.setAttribute('aria-pressed',button.dataset.grade===preference);
    }
    sheet.querySelector('p').textContent=policy.describe()+'。'+(preference==='auto'?'光影自动调整，模型进场时载入。':'已记住选择。');
  };
  for(const key of policy.menuKeys().split(',')){
    const item=document.createElement('div');
    const button=document.createElement('button');
    const detail=document.createElement('small');
    const [name,parameter]=policy.forMenu(key).split(' · ');
    button.dataset.grade=key;
    button.textContent=name;
    detail.id='touch-grade-'+key;
    detail.textContent=parameter||'自动调节';
    button.setAttribute('aria-describedby',detail.id);
    button.onclick=()=>{policy.choose(key);describe()};
    item.append(button,detail);
    sheet.querySelector('div').append(item);
  }
  addEventListener('office99:quality',()=>{if(sheet.open)describe()});
  sheet.querySelector('#quality-done').onclick=()=>sheet.close();
  sheet.onclose=()=>canvas.focus({preventScroll:true});
  const active=new Map(),pending=[],pad=pane.querySelector('#move-pad'),tip=pane.querySelector('output');
  const slots=Array.from(pane.querySelectorAll('#touch-slots button'));
  let ax=0,ay=0,dx=0,dy=0,dirty=false,slot=-1;
  const stick=(x,y)=>{
    const r=pad.clientWidth*.34,k=Math.max(1,Math.hypot(x,y)/r);
    ax=x/(r*k);ay=y/(r*k);
    if(Math.hypot(ax,ay)<.11)ax=ay=0;
    pad.firstChild.style.transform='translate('+ax*r+'px,'+ay*r+'px)';
    dirty=true;
  };
  const end=id=>{
    const hit=active.get(id);if(!hit)return;
    active.delete(id);
    if(hit.key==='move')stick(0,0);
    if(hit.key!=='look'&&hit.key!=='move'){
      hit.node.classList.remove('down');pending.push([hit.key,false]);
    }
    dirty=true;
  };
  const reset=()=>{
    for(const id of active.keys())end(id);
    dx=dy=0;dirty=true;
  };
  const change=e=>{
    const item=active.get(e.pointerId);if(!item)return;
    if(item.key==='move')stick(e.clientX-item.x,e.clientY-item.y);
    if(item.key==='look'||item.key==='act'||item.key==='focus'){
      const rate=1650/Math.max(400,innerWidth);
      dx+=(e.clientX-item.x)*rate;dy+=(e.clientY-item.y)*rate;
      item.x=e.clientX;item.y=e.clientY;dirty=true;
    }
  };
  pane.addEventListener('contextmenu',e=>e.preventDefault());
  pane.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const node=e.target.closest('[data-control]')||pane,key=node.dataset.control||'look';
    if(key==='settings'){
      reset();describe();sheet.showModal();return;
    }
    if([...active.values()].some(p=>p.key===key))return;
    const hit={key,node,x:e.clientX,y:e.clientY};
    node.setPointerCapture(e.pointerId);
    active.set(e.pointerId,hit);
    if(key==='move'){
      const b=pad.getBoundingClientRect();hit.x=b.left+b.width/2;hit.y=b.top+b.height/2;change(e);
    }else if(key!=='look'){
      node.classList.add('down');pending.push([key,true]);dirty=true;
    }
  });
  pane.addEventListener('pointermove',change);
  for(const event of ['pointerup','pointercancel','lostpointercapture'])pane.addEventListener(event,e=>end(e.pointerId));
  lost(reset);
  window.office99Touch={
    poll(enabled,index,hint){
      if(pane.hidden===enabled){
        reset();pane.hidden=!enabled;pending.length=0;
        if(!enabled&&sheet.open)sheet.close();
      }
      if(!enabled)return '';
      if(index!==slot){slot=index;slots.forEach((b,i)=>b.setAttribute('aria-pressed',i===slot))}
      if(tip.textContent!==hint)tip.textContent=hint;
      if(!dirty)return '';
      const result=JSON.stringify([ax,ay,dx,dy,pending]);
      dx=dy=0;pending.length=0;dirty=false;return result;
    }
  };
})();
