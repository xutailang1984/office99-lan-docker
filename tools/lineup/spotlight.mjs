// Offline camera and typography for the single-hero cut. Same meshes and animation marks as training.
export async function spotlight({fps,chapter}){
 const scene=new O99.Theatre(document.querySelector('.player'));
 const {heroes,roles}=O99_ROSTER,ids=roles.flatMap(r=>r.pair);
 const screen=document.querySelector('#screen'),c=screen.getContext('2d',{alpha:false});
 const W=1920,H=1080;
 const color='#ffcf63',paper='#fff9ed',pale='#d4e6ed',night='#0b182c';
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const fill=(x,y,w,h,f,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
 const text=(s,x,y,n=32,style=paper,strong=660,align='left',max=1500)=>{
  c.font=strong+' '+n+'px "PingFang SC",system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle';
  c.fillStyle=style;
  if(c.measureText(s).width>max*1.1)throw Error('Caption width '+s);
  c.fillText(s,x,y,max);
 };
 const angles=[-.55,-.54,-.84,-.44,-.82,-.66,-.58,-.56,-.79,-.77];
 const hits=[4.24,4.08,3.39,3.86,3.413,3.596,4.73,4.383,4.16,3.56];
 const icons={printer:[1,2,3],lecturer:[1,2,3],stapler:[1,0,3],archer:[1,2,3],courier:[1,3,1],mechanic:[0,2,3],barista:[1,2,3],broadcaster:[1,2,3],guardian:[2,1,3],custodian:[1,2,3]};
 const grad=c.createLinearGradient(0,0,W*.617,0);
 grad.addColorStop(0,'#0b172deb');grad.addColorStop(.48,'#0b172dbb');grad.addColorStop(1,'#0c1d3300');
 const bar=c.createLinearGradient(0,0,0,H);
 for(const [at,tone]of [[0,'#05172eda'],[.177,'#0b182c00'],[.795,'#08132600'],[.966,'#041122ef'],[1,'#061329ff']])bar.addColorStop(at,tone);
 let zoom=1,slide=0,tilt=.0,jump=0;
 const draw=scene.renderer.render.bind(scene.renderer);
 scene.renderer.render=(stage,camera)=>{
  camera.zoom=zoom;
  camera.setViewOffset(W,H,-W*slide,jump,W,H);
  camera.rotateZ(tilt);camera.updateProjectionMatrix();draw(stage,camera);camera.clearViewOffset();
  camera.zoom=1;camera.updateProjectionMatrix();
 };
 const badge=(x,y,size,accent)=>{
  const d=size/8;c.fillStyle=accent;
  for(const [a,b] of [[0,0],[1,0],[0,1]])fill(x+a*4*d,y+b*4*d,d*3.1,d*3.1,accent,d*.58);
  c.save();c.translate(x+5.58*d,y+5.58*d);c.rotate(-Math.PI*.25);
  fill(-1.34*d,-1.34*d,2.68*d,2.68*d,paper,d*.47);c.restore();
 };
 window.output=async(n,review)=>{
  const i=Math.floor(n/(fps*chapter)),v=n/fps-i*chapter,id=ids[i],h=heroes[id],role=roles[i>>1].name;
  const intro=v<1.4,t=intro?.04+v*.315:Math.min(5.6,v-1.4),tick=hits[i];
  const p=smooth(v/1.4);
  const impact=t-tick,wave=impact>=0&&impact<.21?Math.sin(impact*Math.PI*20)*Math.exp(-14*impact):0;
  zoom=intro?(id==='broadcaster'?.941+p*.049:id==='lecturer'?1.053+p*.087:1.076+p*.119):1.015+.042*smooth(t/4.54)+.027*Math.exp(-((impact/.18)**2));
  jump=intro&&id==='broadcaster'?-44:wave*6.22;slide=intro?.19-.025*p:0;
  tilt=intro?-.025+.025*p:wave*.001;
  scene.mode=intro?'close':'play';
  scene.spin=intro?angles[i]-.487+.884*p:0;
  if(id!==scene.id)await scene.choose(id,false,false,t);
  scene.time=t;scene.render();
  c.drawImage(scene.canvas,0,0,W,H);
  c.fillStyle=intro?grad:bar;c.fillRect(0,0,W,H);
  const accent=h.color;
  const index=(i+1).toString().padStart(2,'0');
  if(intro){
    c.save();c.translate(0,18*(1-smooth(v/.28)));
    badge(87,77,40,color);text('OFFICE99',148,97,35,paper,830);
    text('天台夜班',351,97,31,pale,610);
    text(index,83,344,100,color,830);
    fill(240,311,3,62,'#b9d1eb6e');
    text(role+'   /   '+h.role,278,345,42,paper,680,'left',670);
    text(h.name,77,501,135,paper,860,'left',861);
    fill(88,625,154,9,accent,5);fill(252,625,17,9,paper,4);
    text(h.pattern,87,727,55,paper,605,'left',858);
    for(let j=0;j<10;j++)fill(88+53*j,953,39,7,j===i?color:'#a2b6c46b',4);
    c.restore();
  }else{
    badge(59,50,36,color);text('OFFICE99',111,69,31,paper,820);
    fill(309,44,2,44,'#b4cbe396');
    text(role,343,68,34,color,700);
    text(index+' / 10',1860,67,36,paper,670,'right');
    const limits=O99.cuts[id][1],a=t<limits[0]?0:t<limits[1]?1:t<4.91?2:3;
    const stage=a===3?3:icons[id][a];
    const desc=a===3?h.result[0]:h.demo[a];
    c.save();
    c.shadowColor='#021024';c.shadowBlur=12;c.shadowOffsetY=3;
    text(h.name,66,977,60,paper,815);
    text(desc,966,976,53,paper,680,'center',954);
    text(a===3?'结果':h.skills[stage].name,1852,978,40,a===3?'#81fcd4':color,700,'right',295);
    c.restore();
    if(a<3){
     c.save();c.translate(1855-36-h.skills[stage].name.length*40-55,947);c.scale(2.21,2.21);
     c.lineJoin='round';c.lineCap='round';c.lineWidth=1.87;c.strokeStyle=color;c.stroke(new Path2D(O99_GLYPHS.shapes[id][stage]));c.restore();
    }
    fill(63,1033,1794,5,'#b9ceee45',2);fill(63,1033,1794*t/5.6,5,accent,2);
    for(const hit of limits)fill(59+1794*hit/5.6,1030,8,11,paper,3);
  }
  if(i===9&&v>6.73){c.fillStyle='rgba(5,16,35,'+smooth((v-6.73)/.27)+')';c.fillRect(0,0,W,H)}
  return screen.toDataURL(review?'image/png':'image/jpeg',.953).split(',')[1];
 };
}
