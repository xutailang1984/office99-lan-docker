// Only the view turns. World paths, vision tests and all network positions
// keep their original coordinates, including map pings and right-click orders.
const side=team=>team===1?-1:1;
const clamp=(n,r)=>Math.max(-r,Math.min(r,n));
export function project(map,team,n,p){
 const scale=side(team)*n/map.size;
 return {x:n*.5+p.x*scale,y:n*.5+p.z*scale};
}
export function unproject(map,team,bounds,x,y){
 const scale=side(team)*map.size;
 return {x:clamp(((x-bounds.left)/bounds.width-.5)*scale,map.boundary),
         z:clamp(((y-bounds.top)/bounds.height-.5)*scale,map.boundary)};
}
export function localLane(label,team){
 return team===1?label.replace(/^[上下]路/,name=>name==='上路'?'下路':'上路'):label;
}
const teamInk=['#6cdcff','#ff8c70'];
const names={marksman:'射',jungle:'野',mage:'法',tank:'坦',support:'辅'};
const size=380;
function layer(){
 const sheet=document.createElement('canvas');
 sheet.width=sheet.height=size;
 return sheet.getContext('2d');
}
function track(c,points,width,ink){
 c.strokeStyle=ink;c.lineWidth=width;c.beginPath();
 for(const [i,p] of points.entries())i?c.lineTo(p.x,p.z):c.moveTo(p.x,p.z);
 c.stroke();
}
function disc(c,x,y,r,ink){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=ink;c.fill();
}
function terrain(map,team){
 const c=layer(),w=map.size;
 c.fillStyle='#14263f';c.fillRect(0,0,size,size);
 c.translate(size/2,size/2);
 c.scale(side(team)*size/w,side(team)*size/w);
 const b=map.boundary;
 c.fillStyle='#427266';c.fillRect(-b,-b,2*b,2*b);
 c.lineJoin=c.lineCap='round';
 for(const [x,z,x2,z2] of map.trails)track(c,[{x,z},{x:x2,z:z2}],7,'#7f9d7e');
 track(c,[{x:-b+10,z:-b+10},{x:b-10,z:b-10}],map.riverWidth,'#56bfcc');
 for(const lane of map.lanes)track(c,lane,map.laneWidth,'#c7c9ad');
 for(const p of map.brush)disc(c,p.x,p.z,p.r,'#85c957');
 for(const p of map.walls){
  c.fillStyle='#152d42';c.fillRect(p.x-p.w/2,p.z-p.d/2,p.w,p.d);
 }
 for(const [i,p] of map.spawn.entries())disc(c,p.x,p.z,12,teamInk[i]);
 return c.canvas;
}
function fog(vision,team){
 const c=layer(),k=vision.size,t=size/k;
 c.fillStyle='#06162778';
 // Fog comes exclusively from the viewer's team. Reflect its cells as
 // well as icons, so walls and the visible side of each gate line up.
 for(let i=0;i<vision.cells.length;i++)if(vision.cells[i]==='0'){
  const j=team===1?k*k-1-i:i;
  // Adjacent integer boundaries prevent a second coat along the seam.
  const col=j%k,row=Math.floor(j/k),x=Math.round(col*t),y=Math.round(row*t);
  c.fillRect(x,y,Math.round((col+1)*t)-x,Math.round((row+1)*t)-y);
 }
 return c.canvas;
}
export function tacticalMap(canvas,map,heroes){
 const c=canvas.getContext('2d'),n=size/2;
 canvas.width=canvas.height=size;
 c.scale(2,2);
 let team=-1,base,shade,last;
 const to=p=>project(map,team,n,p);
 return function draw(state,camera,pings){
  if(team!==state.team){
   team=state.team;base=terrain(map,team);last=null;shade=null;
  }
  c.drawImage(base,0,0,n,n);
  if(state.vision){
   if(last!==state.vision.cells){shade=fog(state.vision,team);last=state.vision.cells}
   c.drawImage(shade,0,0,n,n);
  }
  if(camera?.viewCorners?.length===4){
   c.beginPath();
   camera.viewCorners.forEach((a,i)=>{const p=to(a);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)});
   c.closePath();c.fillStyle='#fff9de21';c.fill();
   c.strokeStyle='#fff8d6df';c.lineWidth=1.1;c.stroke();
  }
  // Structural icons sit behind heroes. A group can never paint over self.
  const actors=[];
  for(const e of state.entities){
   if(e.hp<=0)continue;
   if(e.kind==='hero'){actors.push(e);continue}
   const p=to(e),ink=teamInk[e.team]||'#ffce77';
   if(['tower','inhibitor','core'].includes(e.kind)){
    const r=e.kind==='core'?4.1:e.kind==='tower'?2.54:1.94;
    c.fillStyle='#102238';c.fillRect(p.x-r-1,p.y-r-1,2*r+2,2*r+2);
    c.fillStyle=ink;c.fillRect(p.x-r,p.y-r,2*r,2*r);
   }else if(e.kind==='ward'||['crab','archive'].includes(e.species)){
    const r=e.kind==='ward'?3:4.55;
    c.beginPath();c.moveTo(p.x,p.y-r);c.lineTo(p.x+r,p.y);c.lineTo(p.x,p.y+r);c.lineTo(p.x-r,p.y);c.closePath();
    c.fillStyle=e.kind==='ward'?'#defb99':'#ffca68';c.fill();c.strokeStyle='#122436';c.lineWidth=1;c.stroke();
   }else disc(c,p.x,p.y,e.kind==='minion'?1.27:1.93,ink);
  }
  c.textAlign='center';c.font='bold 8px Office, sans-serif';
  actors.sort((a,b)=>Number(a.id===state.selfId)-Number(b.id===state.selfId));
  for(const e of actors){
   const p=to(e),mine=e.id===state.selfId,r=mine?6.6:5.3;
   if(mine)disc(c,p.x,p.y,r+2,'#fff6c1');
   disc(c,p.x,p.y,r+.88,'#112039');
   disc(c,p.x,p.y,r,teamInk[e.team]);
   c.fillStyle='#10213a';c.fillText(names[heroes[e.heroId]?.roleId]||'',p.x,p.y+2.9);
  }
  const now=performance.now();
  while(pings.length&&pings[0].until<now)pings.shift();
  for(const ping of pings){
   const p=to(ping);
   c.strokeStyle=ping.kind==='danger'?'#ffad8c':'#a2edf3';c.lineWidth=2;
   c.beginPath();c.arc(p.x,p.y,5+(now%800)/160,0,Math.PI*2);c.stroke();
  }
 };
}
