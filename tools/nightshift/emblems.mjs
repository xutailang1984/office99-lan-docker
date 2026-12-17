/**
 * Hand-designed pixel emblems. Each tile has a two-level relief, a dark
 * silhouette and one key light. The entire sheet is a single inlined PNG.
 * No canvas, filesystem loads or image rasterizer during a match.
 */
import {crc32,deflateSync} from 'node:zlib';
import {strict as assert} from 'node:assert';

const width=32, cols=4, rows=12;
const sheet=new Uint8Array(width*width*cols*rows*4);
const index=new Map();
const themes={
  stapler:['f68630','ffd359','ffffce','fff4e2','ce4935'],
  courier:['14b5ad','66ffdb','dafffe','ffbb68','fa6255'],
  printer:['f43768','ff8397','fff2cd','ffcb55','a558e4'],
  guardian:['2379ea','53d1ff','eaffff','ffcf60','a67dff'],
  barista:['ff5676','ff9c96','fff8df','5bf0cf','ffc349'],
  archer:['35b674','bcf74e','ffffd6','3ff7d0','ffa538'],
  mechanic:['f96919','ffba39','fff6c4','7fefff','889af5'],
  lecturer:['9152ee','ce97ff','fff1fc','5deafa','ffcd56'],
  custodian:['008aac','43e7e1','e8ffff','fee463','82a7ff'],
  broadcaster:['cc51ed','ff99f9','fff0ff','74f3ff','ffc64e'],
  common:['287cd9','75e5ff','f1fff1','ffd672','ff9148']
};
const color=h=>[0,2,4].map(x=>parseInt(h.slice(x,x+2),16));
const ink=color('10122f');
const rgb=(col,f)=>col.map(c=>Math.min(255,Math.round(c*f)));
const put=(x,y,rgb,a=255)=>sheet.set([...rgb,a],(y*cols*width+x)*4);
const coord=(x,y)=>Math.round(x)+Math.round(y)*width;

function tile(hero,key,draw){
  const id=index.size;
  assert(!index.has(hero+'-'+key)&&id<rows*cols);
  index.set(hero+'-'+key,id);
  const palette=[null,...themes[hero].map(color),ink,color('3d255d')];
  const image=new Uint8Array(width*width);
  function dot(x,y,v=3){
    x=Math.round(x);y=Math.round(y);
    assert(x>=1&&x<31&&y>=1&&y<31,hero+key+' '+x+','+y);
    image[coord(x,y)]=v;
  }
  function bar(x,y,w,h,c=3){
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)dot(i,j,c);
  }
  function oval(x,y,w,h,c=3,inner=0){
    for(let j=-h;j<=h;j++)for(let i=-w;i<=w;i++){
      if((i/w)**2+(j/h)**2>1.05)continue;
      if(inner>0&&(i/(w-inner))**2+(j/(h-inner))**2<1)continue;
      dot(x+i,y+j,c);
    }
  }
  function line(x,y,u,v,w=2,c=3){
    const n=Math.max(Math.abs(v-y),Math.abs(u-x),1);
    for(let i=0;i<=n;i++)bar(x+(u-x)*i/n-Math.floor(w/2),y+(v-y)*i/n-Math.floor(w/2),w,w,c);
  }
  function stroke(points,w,c){
    for(let i=1;i<points.length;i++)line(...points[i-1],...points[i],w,c);
  }
  function poly(points,c=3){
    for(let y=1;y<31;y++){
      const xs=[];
      for(let i=0;i<points.length;i++){
        const [x0,y0]=points[i], [x1,y1]=points[(i+1)%points.length];
        if((y0>y)!==(y1>y))xs.push(x0+(x1-x0)*(y-y0)/(y1-y0));
      }
      xs.sort((a,b)=>a-b);
      for(let i=0;i<xs.length;i+=2){
        for(let x=Math.ceil(xs[i]);x<=xs[i+1];x++)dot(x,y,c);
      }
    }
  }
  function spark(x,y,r=3,c=4){
    for(let i=-r;i<=r;i++){
      const k=Math.floor((1-Math.abs(i)/r)**3*r);
      bar(x-k,y+i,k*2+1,1,c);
    }
    dot(x,y,3);
  }
  function cross(x,y,r=5,c=4){
    const n=r>3?2:1;
    bar(x-n,y-r,n*2+1,2*r+1,c);bar(x-r,y-n,2*r+1,n*2+1,c);
  }
  function shield(x=16,y=15,r=11){
    const path=t=>[[x,y-t],[x+t,y-t+4],[x+t-1,y+3],[x+Math.floor(.6*t),y+t-2],
      [x,y+t+2],[x-Math.floor(.6*t),y+t-2],[x-t+1,y+3],[x-t,y-t+4]];
    poly(path(r),2);poly(path(r-3),1);
    stroke(path(r).slice(-1).concat(path(r).slice(0,2)),2,3);
  }
  function arrow(x,y,s=5,c=3){
    poly([[x,y],[x-s*2,y+Math.floor(s*.65)],[x-s,y+s],[x-Math.floor(s*.65),y+s*2]],c);
  }
  function wing(x,y,n,c=2){
    poly([[x,y],[x-n,y],[x-3,y+3],[x-6,y+3],[x+2,y+8],[x+6,y+8]],c);
    bar(x-n,y,n,1,3);
  }
  function flash(x,y,c=4){
    poly([[x+5,y-11],[x-5,y-2],[x-6,y+2],[x,y+2],[x-4,y+12],[x+7,y-2],[x+1,y-2]],c);
  }
  function cup(x,y,s=0,c=3){
    oval(x+7-s,y,4,4,2,2);
    bar(x-7+s,y-4,14-s*2,7,c);bar(x-5+s,y+3,10-s*2,2,2);
    bar(x-10+s,y+6,20-s*2,2,4);
    bar(x-5+s,y-3,10-s*2,2,1);
  }
  function monitor(x,y){
    bar(x-11,y-7,23,16,2);
    bar(x-9,y-5,19,12,7);
    bar(x-12,y-8,25,3,3);bar(x-1,y+8,3,4,2);bar(x-6,y+11,13,2,3);
  }
  function stamp(x,y){
    oval(x,y-5,5,5,4);bar(x-3,y-4,7,6,4);bar(x-2,y-8,3,2,3);
    bar(x-7,y,15,3,2);bar(x-10,y+2,21,5,1);bar(x-10,y+2,21,2,3);bar(x-10,y+8,21,2,4);
  }
  function sound(x,y,c=3){
    bar(x-7,y-3,6,7,c);
    poly([[x-2,y-3],[x+4,y-9],[x+4,y+10],[x-2,y+3]],c);
  }
  function waves(x,y,n=2){
    for(let i=0;i<n;i++){
      const xx=x+5*i,dy=4+i*2;
      stroke([[xx,y-dy],[xx+2,y-dy+3],[xx+2,y+dy-3],[xx,y+dy]],2,4);
    }
  }
  function filing(x,y){
    bar(x-7,y-8,15,17,3);bar(x-6,y-6,13,6,1);bar(x-6,y+1,13,6,1);
    bar(x-2,y-5,5,2,4);bar(x-2,y+2,5,2,4);
  }
  const tools={bar,oval,line,poly,stroke,spark,cross,shield,arrow,wing,flash,cup,monitor,stamp,sound,waves,filing};
  draw(tools);
  const ox=id%cols*width,oy=Math.floor(id/cols)*width;
  let filled=0;
  for(let y=0;y<width;y++)for(let x=0;x<width;x++){
    const i=coord(x,y),v=image[i];
    const rim=image[i-width]||image[i+width]||image[i-1]||image[i+1];
    const down=image[i-2*width]||image[i-width-1]||image[i-width+1];
    if(v){
      const factor=!image[i-width] ? 1.18 : !image[i+width] ? .78 : !image[i+1] ? .90 : 1;
      put(ox+x,oy+y,rgb(palette[v],factor));filled++;
    }else if(rim)put(ox+x,oy+y,ink);
    else if(down)put(ox+x,oy+y,rgb(palette[1],.62),230);
    else{
      const light=Math.max(0,1-Math.hypot((x-15)/16,(y-17)/15));
      if(light>.07)put(ox+x,oy+y,palette[1],Math.round(155*light));
    }
  }
  assert(filled>=65,'Empty emblem '+hero+' '+key);
}

const art={
  // Rows use input order: passive, Q, E, R. The same pixels are packed
  // for web controls, exported labels and the game HUD.
  stapler:[
    ({bar,line,oval})=>{
      for(let j=0;j<5;j++){
        const x=4+j*5,y=18-j*3;bar(x,y,4,26-y,j===4?4:2);bar(x,y,4,2,3);
      }
      line(4,12,16,5,2,4);oval(18,5,2,2,3);
    },
    ({line,oval,poly,bar})=>{
      line(9,23,20,12,5,3);oval(21,10,7,7,2);
      poly([[20,3],[26,3],[27,6],[23,11],[18,9]],6);
      bar(3,14,7,2,4);bar(6,10,7,2,2);oval(8,24,4,4,2);oval(8,24,2,2,6);
    },
    ({stroke,bar,oval,spark})=>{
      oval(16,23,12,5,1);bar(6,19,21,5,2);bar(6,19,21,2,3);
      for(const x of [8,16,24])stroke([[x,20],[x-3,15],[x+2,11]],2,4);
      spark(18,7,5,3);
    },
    ({line,bar,oval,poly,spark})=>{
      line(12,16,23,9,7,1);line(12,14,23,7,3,3);line(20,7,25,13,4,2);
      line(12,18,5,26,4,2);line(18,18,25,26,4,2);
      bar(7,17,15,5,3);oval(15,16,5,5,1);oval(15,16,3,3,4);spark(27,5,3,4);
    }
  ],
  courier:[
    ({bar,flash})=>{
      bar(7,6,18,22,3);bar(12,3,8,4,2);bar(9,8,14,18,7);
      for(let i=0;i<3;i++)bar(10,21-6*i,12,4,[5,4,2][i]);
      flash(17,16,3);
    },
    ({poly,line,bar})=>{
      poly([[3,15],[16,6],[28,10],[19,25],[12,25],[15,16]],2);
      poly([[3,15],[16,6],[28,10],[15,16]],3);line(16,16,26,11,2,5);
      bar(3,20,8,2,4);bar(6,24,5,2,2);
    },
    ({line,poly,cross})=>{
      for(let i=-2;i<=2;i++){
        const x=23+3-Math.abs(i)*2,y=15+5*i;
        line(x-12,y+3,x-3,y,2,i?2:3);poly([[x-5,y-2],[x+2,y-1],[x-3,y+2]],3);
      }
      cross(7,19,5,4);
    },
    ({oval,spark,line,poly})=>{
      oval(16,23,13,5,1,2);line(7,4,13,17,3,2);
      poly([[12,4],[21,4],[18,15],[23,12],[16,24],[8,12],[14,15]],3);
      spark(23,17,5,4);spark(6,19,3,5);
    }
  ],
  printer:[
    ({bar,poly,line})=>{
      for(let i=0;i<3;i++)poly([[3,11+6*i],[15,4+6*i],[28,11+6*i],[16,17+6*i]],i===2?1:2);
      line(6,10,15,5,2,3);line(15,5,25,10,2,3);bar(13,10,6,3,4);
    },
    ({bar,line,poly,stroke})=>{
      for(let i=0;i<3;i++){
        const y=24-i*7;stroke([[4,y+1],[11,y-3],[20,y-3],[28,y+1]],3,i===2?3:i===1?2:1);
      }
      line(16,19,16,8,3,4);poly([[10,10],[16,2],[22,10]],4);
    },
    ({bar,line,oval,poly})=>{
      bar(4,8,23,16,3);line(5,9,16,17,2,1);line(26,9,16,17,2,1);
      poly([[12,16],[20,16],[22,28],[16,24],[11,28]],1);
      oval(16,16,6,6,1);oval(16,15,4,4,4);bar(14,13,4,4,3);
    },
    ({oval,bar,poly,spark})=>{
      for(const [x,y] of [[5,16],[10,7],[21,7],[26,16],[16,25]]){
        oval(x,y-2,3,3,4);bar(x-4,y,9,4,1);bar(x-4,y+1,9,2,3);
      }
      spark(16,15,5,2);
    }
  ],
  guardian:[
    ({filing,cross,stroke})=>{
      filing(13,16);cross(23,21,6,4);
      stroke([[4,10],[11,4],[22,5],[27,10]],2,2);
    },
    ({bar,poly,line})=>{
      bar(5,6,19,16,2);bar(8,9,13,9,6);poly([[11,20],[15,20],[9,26]],2);
      line(5,26,26,5,5,1);line(5,26,26,5,3,3);
      bar(4,11,5,2,4);bar(18,23,9,2,4);
    },
    ({bar,oval,line})=>{
      oval(16,15,13,8,2,2);
      for(const [x,y] of [[9,16],[22,15]]){
        bar(x-4,y-7,9,14,3);bar(x-2,y-5,5,10,1);bar(x-1,y-1,3,3,4);
      }
      line(10,24,15,27,2,4);
    },
    ({poly,oval,line,bar})=>{
      oval(16,23,13,6,1,3);bar(14,3,5,14,2);bar(8,7,17,4,3);
      poly([[10,14],[22,14],[16,25]],4);line(4,14,8,19,2,2);line(28,14,24,19,2,2);
    }
  ],
  barista:[
    ({bar,oval,line,cross,poly})=>{
      for(const x of [5,11,17])bar(x,6,4,8,3);
      bar(6,11,14,16,2);bar(11,14,4,6,6);bar(10,22,6,5,1);
      line(23,5,17,18,3,4);cross(23,22,6,4);
    },
    ({cup,shield,stroke})=>{
      shield(16,15,12);cup(15,17,2,3);
      for(const x of [13,18])stroke([[x,12],[x+1,10],[x,8]],2,4);
    },
    ({poly,spark,stroke})=>{
      for(const side of [-1,1]){
        const points=[[4,-8],[10,-10],[13,-5],[13,6],[9,11],[4,8],[8,4],[8,-4]].map(([x,y])=>[16+side*x,16+y]);
        poly(points,2);stroke(points.slice(0,3),2,3);
      }
      spark(16,16,7,5);
    },
    ({cup,oval,poly,spark})=>{
      oval(16,18,13,7,4,2);cup(15,12,2);poly([[5,20],[13,24],[5,29]],3);
      poly([[22,15],[28,15],[27,7]],5);spark(9,6,3,5);
    }
  ],
  archer:[
    ({line,oval,stroke})=>{
      for(let i=0;i<3;i++){const x=7+8*i;line(x,26,x,10,3,2);oval(x,8,3,4,i===1?3:4)}
      stroke([[3,24],[15,28],[28,24]],2,3);
    },
    ({line,poly})=>{
      for(let i of [-1,0,1]){
        const x=16+10*i,y=i===0?3:8;
        line(16,27,x,y+4,2,2);
        poly([[x,y],[x+4-i*2,y+7-i*2],[x-4-i*2,y+7+i*2]],i===0?3:4);
      }
    },
    ({oval,poly,line,spark})=>{
      oval(15,23,12,5,2,2);
      for(let i=0;i<3;i++){
        const x=5+8*i,y=i===1?9:4;line(x+4,y,x,y+9,3,3);
        poly([[x-2,y+6],[x+4,y+9],[x-1,y+13]],4);
      }
      spark(24,24,4,5);
    },
    ({line,arrow,poly,stroke})=>{
      poly([[3,13],[28,3],[18,28],[14,17]],3);
      poly([[7,13],[26,5],[14,15]],4);
      line(15,17,25,6,2,1);line(4,25,10,19,2,5);line(8,28,12,24,2,2);
    }
  ],
  mechanic:[
    ({bar,oval,line,stroke})=>{
      oval(16,17,12,11,1);oval(16,17,9,8,6);
      for(const a of [0,.63,1.26,1.88,2.51,3.14])bar(15+10*Math.cos(a),16-10*Math.sin(a),3,3,3);
      line(15,20,23,11,3,4);oval(15,20,3,3,2);
    },
    ({line,oval,poly,stroke})=>{
      line(7,24,20,11,5,3);oval(20,11,7,7,2);poly([[19,10],[24,3],[28,3],[28,8],[23,13]],6);
      stroke([[12,5],[6,9],[3,16]],2,4);stroke([[16,27],[23,24],[27,18]],3,1);
    },
    ({poly,bar,line})=>{
      poly([[8,4],[17,4],[18,12],[26,15],[26,20],[8,20]],2);bar(8,18,19,3,3);bar(9,9,8,2,6);
      for(const sx of [-1,1]){
        const x=16+sx*8;line(x,24,x+sx*4,26,2,4);line(x,24,16,27,2,1);
      }
    },
    ({oval,line,poly,spark})=>{
      line(12,15,22,5,5,2);line(9,8,19,18,8,3);line(6,11,16,21,3,1);
      poly([[4,25],[10,24],[20,26],[25,17],[23,24],[28,28],[4,28]],4);spark(6,20,4,2);
    }
  ],
  lecturer:[
    ({oval,line,bar,spark})=>{
      oval(16,20,8,8,1);oval(16,20,5,5,5);
      for(const x of [10,16,22])line(x-2,5,x+1,11,2,3);
      spark(16,20,4,3);
    },
    ({oval,line})=>{
      for(let i=-2;i<=2;i++){
        const x=16+6*i,y=6+Math.abs(i)*2;
        line(x,y,16,25,2,1);oval(x,y,2,3,i===0?3:4);
      }
      oval(16,24,4,4,3);
    },
    ({oval,stroke})=>{
      oval(16,14,11,11,3);oval(16,14,9,9,1);
      for(let i=0;i<4;i++)oval(16+5*Math.cos(i*1.57),14+5*Math.sin(i*1.57),3,3,4);
      stroke([[24,18],[22,24],[17,27],[7,27],[3,24]],3,2);
    },
    ({poly,bar,line,oval})=>{
      poly([[8,13],[28,5],[28,26],[8,18]],4);
      poly([[8,15],[28,11],[28,19],[8,17]],3);
      bar(3,9,7,14,1);bar(5,10,3,12,2);oval(11,16,3,6,3);
    }
  ],
  custodian:[
    ({oval,bar,line})=>{
      oval(18,16,11,11,2);oval(18,16,8,8,6);oval(18,16,4,4,3);
      for(let j=0;j<3;j++)line(3,11+5*j,12,11+5*j,2,4);
    },
    ({bar,line,poly,stroke})=>{
      line(16,15,25,5,5,4);poly([[6,12],[19,16],[22,24],[3,18]],3);
      for(let j=0;j<4;j++)line(5+j*5,18+j*2,4+j*5,22+j*2,3,2);
      stroke([[6,7],[11,5],[16,6]],2,4);
    },
    ({bar,line,stroke,poly})=>{
      bar(12,17,8,10,1);bar(10,15,12,5,2);bar(3,25,25,3,4);
      stroke([[4,18],[7,10],[14,6],[22,7],[27,14]],3,3);poly([[20,14],[29,17],[28,8]],3);
    },
    ({bar,stroke,poly})=>{
      for(let i=-1;i<=1;i++){
        const x=16+9*i,y=i===0?4:9;bar(x-3,y+7,7,11,2);bar(x-2,y+9,5,4,6);
        poly([[x-4,y+7],[x,y],[x+4,y+7]],3);
        bar(x-2,y+19,5,2,4);
      }
    }
  ],
  broadcaster:[
    ({sound,line,oval})=>{
      oval(16,16,12,12,2,2);sound(15,16,3);line(6,26,26,6,4,6);line(6,26,26,6,2,4);
    },
    ({poly,oval,line})=>{
      for(const side of [-1,1])poly([[16+side*12,8],[16+side*12,14],[16+side*3,21],[16+side*4,12]],4);
      poly([[16,3],[20,11],[16,19],[12,11]],3);oval(16,23,4,4,2);
    },
    ({sound,waves,bar,oval})=>{
      sound(12,15);waves(20,15);bar(8,19,4,6,1);oval(9,24,6,2,2);
    },
    ({shield,oval,bar})=>{
      shield(16,15,12);
      for(const [x,y]of [[11,15],[21,15],[16,12]]){oval(x,y,2,2,3);bar(x-2,y+3,5,4,4)}
    }
  ],
  common:[
    ({flash,line})=>{flash(16,15,4);line(5,24,9,20,2,3);line(21,10,26,5,2,2)},
    ({cross,oval})=>{oval(16,16,12,12,1,2);cross(16,16,8,3)},
    ({poly,oval,spark})=>{
      poly([[2,16],[11,9],[21,9],[30,16],[21,23],[11,23]],2);oval(16,16,7,7,3);
      oval(16,16,4,4,1);spark(17,14,3,4);
    },
    ({bar,stroke,oval})=>{
      oval(16,23,13,5,2,2);bar(9,13,15,10,3);bar(14,16,5,8,1);
      stroke([[5,15],[16,5],[27,15]],4,4);
    },
    ({bar,line,oval})=>{
      bar(6,12,20,13,5);bar(6,13,20,4,4);bar(14,14,4,6,3);
      bar(5,9,22,3,3);bar(10,6,12,3,4);oval(23,22,5,5,4);bar(22,19,2,6,3);
    }
  ]
};

function chunk(tag,data){
  const part=Buffer.alloc(12+data.length);
  part.writeUInt32BE(data.length,0);part.write(tag,4);part.set(data,8);
  part.writeUInt32BE(crc32(part.subarray(4,-4)),part.length-4);
  return part;
}
function encode(pixels=sheet,w=width*cols,h=width*rows){
  const header=Buffer.alloc(13);
  header.writeUInt32BE(w,0);header.writeUInt32BE(h,4);header.set([8,6],8);
  const lines=Buffer.alloc((4*w+1)*h);
  for(let y=0;y<h;y++)lines.set(pixels.subarray(4*w*y,4*w*(y+1)),1+(4*w+1)*y);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
    chunk('IDAT',deflateSync(lines,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
const keys=['passive','q','e','r'];
const shared=['skill-d','skill-f','skill-ward','recall','shop-open'];
for(const [id,assets] of Object.entries(art)){
  const kit=id==='common'?shared:keys;
  assert.equal(assets.length,kit.length);
  assets.forEach((draw,i)=>tile(id,kit[i],draw));
}
export const png=encode();
export function symbols(ids){
  const out={};
  for(const id of ids)out[id]=keys.map(k=>{
    const item=index.get(id+'-'+k);
    assert(Number.isInteger(item));
    const tile=Buffer.alloc(width*width*4);
    for(let y=0;y<width;y++){
      const start=((Math.floor(item/cols)*width+y)*cols+item%cols)*width*4;
      tile.set(sheet.subarray(start,start+width*4),y*width*4);
    }
    return 'data:image/png;base64,'+encode(tile,width,width).toString('base64');
  });
  return out;
}
export function emblemStyles(heroes){
  assert.deepEqual(Object.keys(art).filter(id=>id!=='common').sort(),Object.keys(heroes).sort());
  const pos=k=>{
    const id=index.get(k);
    assert(Number.isInteger(id));
    return (100*(id%cols)/(cols-1)).toFixed(5)+'% '+(100*Math.floor(id/cols)/(rows-1)).toFixed(5)+'%';
  };
  const base=':root{--emblems:url(data:image/png;base64,'+png.toString('base64')+');--tiles:'+cols*100+'% '+rows*100+'%}\n';
  let studio=base,match=base;
  for(const [id,hero] of Object.entries(heroes)){
    const vars=keys.map(k=>{
      assert(k==='passive'?hero.passiveName:hero.skills[k]);
      return '--move-'+k+':'+pos(id+'-'+k);
    }).join(';');
    studio+='body[data-presenting="'+id+'"]{'+vars+'}\n';
    match+='#skill-buttons[data-presenting="'+id+'"],#passive[data-presenting="'+id+'"]{'+vars+'}\n';
  }
  for(const k of keys){
    if(k==='passive')continue;
    studio+='#action-set [data-move="'+k+'"]{--tile:var(--move-'+k+')}\n';
    match+='#skill-'+k+'{--tile:var(--move-'+k+')}\n';
  }
  for(const id of shared)match+='#'+id+'{--tile:'+pos('common-'+id)+'}\n';
  return {studio,match};
}
