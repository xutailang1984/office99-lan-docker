// One albedo bake for all lanes, spawns and jungle paths. Union distances
// before colouring so two turns can NEVER draw through each other. No physics.
import {deflateSync, crc32} from 'node:zlib';
const {min,max,abs,floor,sqrt,round}=Math;
const sat=x=>min(1,max(0,x));
const ease=x=>sat(x)**2*(3-2*sat(x));
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
function grain(x,y) {
  const n=Math.imul(x,374761393)+Math.imul(y,668265263);
  const k=Math.imul(n^(n>>>13),1274126177);
  return ((k^(k>>>16))>>>0)/4294967296;
}
function brush(x,z){
  const i=floor(x),j=floor(z),u=ease(x-i),v=ease(z-j);
  return (1-v)*((1-u)*grain(i,j)+u*grain(i+1,j))+v*((1-u)*grain(i,j+1)+u*grain(i+1,j+1));
}
function path([x,z,i,j]){
  const u=i-x,v=j-z,inv=1/(u*u+v*v||1);
  return (a,b)=>{
    const dx=a-x,dz=b-z,t=sat((dx*u+dz*v)*inv);
    return (dx-u*t)**2+(dz-v*t)**2;
  };
}
function nearest(x,z,paths){
  let d=1e6;
  for(const p of paths)d=min(d,p(x,z));
  return sqrt(d);
}
const office=['1110111','1010101','1110111','0010001','1110111'];
function mark(x,z,size){
  return office[floor(z/size+2.5)]?.[floor(x/size+3.5)]==='1';
}
const puddles={coffee:[192,149,97],printer:[87,162,201],paper:[105,182,146],crab:[87,153,164],archive:[110,145,180]};
function int(n){
  const b=Buffer.alloc(4);b.writeUInt32BE(n);return b;
}
function chunk(key,bytes){
  const block=Buffer.concat([Buffer.from(key),bytes]);
  return Buffer.concat([int(bytes.length),block,int(crc32(block))]);
}
export function terrace(map){
  const scale=3,w=map.size*scale,stride=w*3+1,raw=Buffer.alloc(w*stride);
  const roads=map.lanes.flatMap(l=>l.slice(1).map((p,i)=>path([l[i].x,l[i].z,p.x,p.z])));
  const trails=map.trails.map(path);
  const rw=map.riverWidth/2,edge=map.laneWidth/2;
  for(let b=0;b<w;b++){
    const z=(b+.5)/scale-map.size/2;
    const walls=map.walls.filter(p=>abs(z-p.z)<p.d/2+3);
    const camps=map.camps.filter(p=>abs(z-p.z)<11);
    const gardens=map.brush.filter(p=>abs(z-p.z)<p.r+1);
    for(let a=0;a<w;a++){
      const x=(a+.5)/scale-map.size/2;
      const out=b*stride+a*3+1;
      const u=(x-z)*Math.SQRT1_2,v=(x+z)*Math.SQRT1_2;
      const road=nearest(x,z,roads),trail=nearest(x,z,trails);
      const tuft=grain(floor(x),floor(z)), speck=grain(a,b);
      const grove=brush(x*.072,z*.072),fern=brush(x*.29,z*.29);
      const scatter=.6*tuft+.4*speck-.5,variation=(fern-.5)+scatter*.55;
      let c=mix([56,127,112],[118,179,123],.56*grove+.44*fern);
      let l=.956+tuft*.068+(speck>.966?.066:0);
      if(trail<4){
        const k=ease((3.36-trail+variation)/1.44);
        c=mix(c,mix([129,175,135],[157,185,158],tuft),k);
        l+=k*.022;
      }
      const canal=abs(u)+variation*.88-rw;
      if(canal<2.2){
        const pond=mix([53,137,169],[79,192,192],.44*grove+.56*fern);
        c=mix(c,mix(pond,[139,205,181],ease((canal+2.18)/3.37)),ease((1.69-canal)/1.65));
        // Low, broken highlights across the current, anchored in map space.
        const cap=grain(floor(x/1.26),floor(z*2.3));
        if(cap>.943&&canal<-.5)c=mix(c,[184,240,215],.26);
        if(canal>-.36&&canal<.4&&tuft>.53)c=mix(c,[176,215,164],.39);
      }
      for(const p of camps){
        const r=sqrt((x-p.x)**2+(z-p.z)**2),big=['crab','archive'].includes(p.kind);
        const k=ease(((big?9.1:4.8)-r+.63*scatter)/(big?2.9:2.1));
        if(k>0)c=mix(c,puddles[p.kind],k*(.61+tuft*.24));
      }
      // Broad, offset courses. There is no stroke around a paving stone.
      const row=floor(v/2.36),tile=grain(floor(u/2.64+(row&1)*.5),row);
      const stone=mix([127,155,166],[180,192,184],.69*tile+.28*grove+.03*speck);
      const bridge=ease((rw+2.41-abs(u))*.36);
      if(road<edge+1.6){
        const path=ease((edge+1.13-road+scatter*.76)/2.16);
        const pavement=mix(stone,mix([172,136,99],[208,176,129],tile),bridge);
        c=mix(c,pavement,path);
        // A small inlay on the causeway and occasional pale kerbstones.
        if(road>edge-1.02&&road<edge+.2&&tile>.44)c=mix(c,[219,211,171],.27*path);
        if(mark(x,z,.76)&&abs(v)<4)c=mix(c,[255,231,174],.44);
        l+=(.984+.023*tuft+.022*speck-l)*path;
      }
      for(const p of map.spawn){
        const side=p.x<0?-1:1,dx=x-p.x,dz=z-p.z;
        const r=max(abs(dx+10*side),abs(dz-10*side),.68*(abs(dx+10*side)+abs(dz-10*side)));
        if(r>24)continue;
        const hue=side<0?[98,161,194]:[194,128,114];
        const shade=mix([99,125,158],[158,177,190],tile*.59+grove*.26);
        const platform=ease((21.2-r+variation)/4.1);
        c=mix(c,mix(shade,hue,.28),platform);
        const start=ease((8.9-sqrt(dx*dx+dz*dz)+scatter)/4.36);
        c=mix(c,mix(hue,side<0?[118,211,208]:[245,184,140],.58),start);
        if(mark(-side*dx,-side*dz,.94))c=mix(c,[239,235,192],.61);
        if(r<16&&r>11&&tile>.78)c=mix(c,hue,.57);
      }
      for(const p of gardens){
        const d=sqrt((x-p.x)**2+(z-p.z)**2)-p.r;
        if(d<1)c=mix(c,[57,124,84],.85*ease((.88-d+scatter*.35)/1.26));
      }
      let shadow=1;
      for(const p of walls){
        const dx=max(0,abs(x-p.x-.38)-p.w/2),dz=max(0,abs(z-p.z-.42)-p.d/2);
        shadow=min(shadow,.655+.345*ease(sqrt(dx*dx+dz*dz)*.46));
      }
      for(let k=0;k<3;k++)raw[out+k]=min(255,round(c[k]*l*shadow/2)*2);
    }
  }
  const meta=Buffer.concat([int(w),int(w),Buffer.from([8,2,0,0,0])]);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',meta),
    chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
