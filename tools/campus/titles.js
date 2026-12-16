export const W=1920,H=1080,ivory='#fff8e7',lemon='#ffdb71',fog='#cee9ec',ink='#0b2034';
export function lettering(c){
 const rect=(x,y,w,h,fill,r=0)=>{c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
 const text=(s,x,y,size,col=ivory,bold=670,align='left',limit=1800)=>{
  c.font=`${bold} ${size}px "PingFang SC","Hiragino Sans GB","Noto Sans CJK SC",sans-serif`;
  c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';
  if(c.measureText(s).width>limit*1.14)throw Error(s+' overset at '+size);
  c.fillText(s,x,y,limit);
 };
 const icon=(id,slot,x,y,size,color)=>{
  c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);
  c.lineWidth=1.8;c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.stroke(new Path2D(O99_GLYPHS.shapes[id][slot]));c.restore();
 };
 const mark=(x,y,n,color=lemon)=>{
  const w=n/9;
  for(const [a,b] of [[0,0],[5,0],[0,5]])rect(x+a*w,y+b*w,3.81*w,3.81*w,color,.64*w);
  c.save();c.translate(x+7*w,y+7*w);c.rotate(.54);rect(-1.56*w,-1.56*w,3.12*w,3.12*w,ivory,.58*w);c.restore();
  text('OFFICE99',x+n*1.38,y+n*.525,.89*n,ivory,860);
 };
 const gradient=(x,y,u,v,stops)=>{
  const g=c.createLinearGradient(x,y,u,v);for(const [t,col]of stops)g.addColorStop(t,col);
  return g;
 };
 return {rect,text,icon,mark,gradient};
}
export const ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
export const mix=(a,b,t)=>a+(b-a)*t;
export const two=n=>String(n).padStart(2,'0');
