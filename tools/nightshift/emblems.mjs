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
  stapler:[
    ({poly,line,bar})=>{
      poly([[4,14],[17,6],[28,12],[16,19]],2);line(7,14,18,8,2,3);
      for(const x of [5,23])bar(x,16,4,9,1);bar(14,19,4,9,4);
    },
    ({bar,oval,line})=>{
      oval(16,15,11,11,1);oval(16,14,9,9,2);oval(16,14,4,4,6);
      for(let i=0;i<3;i++){bar(8+i*7,22,4,6,3);line(10+i*7,21,10+i*7,23,2,4)}
    },
    ({line,poly,stroke})=>{
      poly([[13,8],[25,8],[29,18],[17,18]],2);line(15,10,24,10,2,3);
      stroke([[6,12],[3,18],[7,23]],3,4);line(4,18,17,18,2,3);line(14,23,25,23,2,1);
    },
    ({stroke,bar,spark})=>{
      for(let i=0;i<3;i++)stroke([[4+i*7,9],[10+i*7,15],[4+i*7,21]],4,[1,2,3][i]);
      spark(24,6,4,4);bar(13,25,9,2,1);
    }
  ],
  courier:[
    ({poly,line,bar})=>{
      poly([[3,15],[16,6],[28,10],[19,25],[12,25],[15,16]],2);
      poly([[3,15],[16,6],[28,10],[15,16]],3);line(16,16,26,11,2,5);
      bar(3,20,8,2,4);bar(6,24,5,2,2);
    },
    ({wing,shield,stroke})=>{
      wing(12,7,9);wing(9,12,6,4);shield(20,17,8);
      stroke([[17,17],[19,19],[24,14]],2,3);
    },
    ({line,stroke,arrow})=>{
      line(25,5,13,17,4,5);
      stroke([[12,17],[17,22],[13,26],[8,26],[5,23],[5,17]],4,3);arrow(12,12,4,2);
      line(14,5,7,12,2,4);
    },
    ({oval,spark,line,poly})=>{
      oval(16,16,11,11,2,2);line(6,24,23,7,4,5);spark(18,14,9,3);spark(7,6,3,4);
      poly([[20,24],[28,19],[23,27]],4);
    }
  ],
  printer:[
    ({stamp,line})=>{stamp(18,15);line(10,6,3,13,2,2);line(7,15,3,19,2,5)},
    ({oval,stroke,spark})=>{
      oval(16,20,12,6,1,3);oval(16,20,7,3,2,2);
      stroke([[23,15],[15,8],[7,14]],4,3);spark(24,7,3,4);
    },
    ({bar,oval,line})=>{
      oval(16,15,11,11,2,2);bar(11,9,4,13,3);bar(18,9,4,13,3);
      line(4,26,8,22,3,4);line(24,8,28,4,3,4);
    },
    ({stamp,line,poly})=>{
      stamp(16,12);for(let i=0;i<3;i++)line(6+10*i,24,3+13*i,28,2,3);
      poly([[3,17],[3,9],[8,15]],4);poly([[24,15],[29,9],[29,17]],4);
    }
  ],
  guardian:[
    ({filing,bar,poly})=>{
      filing(17,16);bar(2,10,7,2,4);bar(4,14,5,2,2);bar(3,20,6,2,3);
      poly([[24,9],[30,16],[24,23]],4);
    },
    ({oval,bar,poly})=>{
      oval(16,21,13,6,2,2);bar(10,5,12,12,3);bar(12,8,8,7,1);bar(14,8,4,2,4);
      poly([[10,19],[22,19],[16,25]],4);
    },
    ({shield,bar})=>{
      shield();for(let j=0;j<2;j++){bar(10,10+j*6,13,5,6);bar(14,11+j*6,5,2,4)}
    },
    ({line,poly,oval})=>{
      oval(16,21,13,6,2,2);poly([[10,4],[22,4],[19,11],[24,11],[16,22],[8,11],[13,11]],4);
      line(5,15,3,9,3,3);line(26,15,28,9,3,3);
    }
  ],
  barista:[
    ({cup,cross})=>{cup(14,20);cross(16,8,5,4)},
    ({poly,oval,line,spark})=>{
      poly([[17,3],[25,18],[9,18]],2);oval(17,19,8,7,1);oval(15,17,3,4,3);
      spark(24,8,3,4);line(8,8,4,14,2,5);
    },
    ({cup,shield,stroke})=>{
      shield(16,15,12);cup(15,17,2,3);
      for(let x of [13,18])stroke([[x,12],[x+1,10],[x,8]],2,4);
    },
    ({oval,cup,cross,spark})=>{
      oval(16,22,13,6,4,2);cup(15,15,1);cross(24,7,4,4);spark(6,7,4,5);
    }
  ],
  archer:[
    ({bar,poly,stroke})=>{
      poly([[6,13],[26,13],[22,25],[10,25]],2);bar(6,12,21,4,3);
      for(const x of [9,15])stroke([[x,20],[x+2,6],[x+6,6],[x+7,20]],2,4);
    },
    ({line,poly})=>{
      for(let i of [-1,0,1]){
        const x=16+11*i,y=i===0?3:8;
        line(16,27,x,y+4,2,2);
        poly([[x,y],[x+4-i*2,y+7-i*2],[x-4-i*2,y+7+i*2]],i===0?3:4);
      }
    },
    ({line,stroke,poly})=>{
      stroke([[6,23],[6,17],[11,12],[18,12],[22,16],[22,20],[16,24],[12,21]],3,2);
      poly([[11,5],[24,5],[28,10],[14,9],[8,14]],3);line(13,26,24,26,2,4);
    },
    ({line,stroke,arrow,spark})=>{
      stroke([[5,4],[14,7],[21,14],[26,26]],3,2);line(5,4,26,26,1,4);
      line(7,24,25,6,3,3);arrow(28,3,5,5);spark(6,25,4,2);
    }
  ],
  mechanic:[
    ({line,oval,poly,stroke})=>{
      line(7,24,20,11,5,3);oval(20,11,7,7,2);poly([[19,10],[24,3],[28,3],[28,8],[23,13]],6);
      stroke([[12,5],[6,9],[3,16]],2,4);stroke([[16,27],[23,24],[27,18]],3,1);
    },
    ({shield,line,bar})=>{
      shield();bar(11,11,11,7,6);bar(13,12,7,3,4);
      line(9,9,12,5,2,5);line(22,9,19,5,2,5);
    },
    ({bar,line,poly})=>{
      poly([[15,5],[22,5],[20,16],[28,20],[28,24],[9,24],[9,19]],2);
      line(11,23,27,23,3,3);bar(3,8,8,2,4);bar(6,12,5,2,3);bar(2,16,6,2,2);
    },
    ({flash,oval,line})=>{
      for(let j=0;j<8;j++)line(16+9*Math.cos(j*.7854),16+9*Math.sin(j*.7854),16+12*Math.cos(j*.7854),16+12*Math.sin(j*.7854),4,1);
      oval(16,16,10,10,2,4);flash(16,16,3);
    }
  ],
  lecturer:[
    ({oval,poly,spark,bar})=>{
      oval(16,22,12,5,4,2);poly([[12,10],[20,10],[25,21],[7,21]],1);
      bar(10,5,13,4,2);bar(12,6,7,2,3);spark(16,16,6,3);
    },
    ({shield,poly,oval})=>{
      shield(16,15,12);poly([[5,15],[12,10],[20,10],[27,15],[20,20],[12,20]],3);
      oval(16,15,5,5,4);oval(16,15,3,3,6);oval(17,14,1,1,3);
    },
    ({bar,spark,oval})=>{
      for(const x of [4,22])for(const y of [5,25]){
        bar(x,y,7,3,4);bar(x===4?4:26,y===5?5:20,3,7,2);
      }
      spark(16,16,7,3);oval(16,16,2,2,5);
    },
    ({monitor,spark})=>{monitor(16,14);spark(13,14,5,5);spark(21,17,3,4)},
  ],
  custodian:[
    ({line,poly,spark})=>{
      line(14,18,24,5,3,4);poly([[7,11],[23,21],[18,28],[3,19]],2);
      line(7,12,22,22,3,3);line(6,19,9,15,2,1);line(13,23,16,19,2,1);
      spark(6,7,3,4);spark(24,16,3,3);
    },
    ({oval,poly,bar})=>{
      oval(16,24,13,4,2,2);poly([[12,4],[20,4],[26,23],[6,23]],4);
      bar(14,8,4,8,6);bar(14,18,4,3,6);
    },
    ({bar,line,poly})=>{
      poly([[5,7],[16,3],[27,7],[27,25],[16,28],[5,25]],2);
      bar(7,9,8,14,1);bar(18,9,7,14,1);
      line(5,7,16,4,2,3);line(16,4,27,7,2,3);
      line(6,18,14,12,3,4);line(18,18,24,13,3,4);
    },
    ({poly,stroke,spark})=>{
      poly([[2,24],[9,19],[12,10],[17,6],[24,6],[28,10],[22,11],[19,16],[24,23],[28,24],[27,26],[3,26]],2);
      stroke([[5,24],[12,18],[15,10],[19,7],[25,8]],3,3);
      stroke([[12,25],[16,21],[20,22],[23,25]],2,1);spark(6,11,3,4);
    }
  ],
  broadcaster:[
    ({sound,waves,bar})=>{sound(12,15);waves(20,15);bar(8,19,4,6,1)},
    ({oval,bar,stroke})=>{
      for(const x of [8,24]){oval(x,16,3,3,4);bar(x-4,21,8,5,4)}
      oval(16,13,4,4,3);bar(11,19,11,8,2);
      stroke([[10,8],[16,4],[22,8]],3,5);
    },
    ({shield,sound,spark})=>{shield();sound(16,16);spark(23,8,4,4)},
    ({sound,waves,line})=>{
      sound(13,15,2);waves(21,15,2);
      line(5,27,26,5,5,6);line(5,27,26,5,3,5);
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
function encode(){
  const w=width*cols,h=width*rows;
  const header=Buffer.alloc(13);
  header.writeUInt32BE(w,0);header.writeUInt32BE(h,4);header.set([8,6],8);
  const lines=Buffer.alloc((4*w+1)*h);
  for(let y=0;y<h;y++)lines.set(sheet.subarray(4*w*y,4*w*(y+1)),1+(4*w+1)*y);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
    chunk('IDAT',deflateSync(lines,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
const keys=['q','passive','e','r'];
const shared=['skill-d','skill-f','skill-ward','recall','shop-open'];
for(const [id,assets] of Object.entries(art)){
  const kit=id==='common'?shared:keys;
  assert.equal(assets.length,kit.length);
  assets.forEach((draw,i)=>tile(id,kit[i],draw));
}
export const png=encode();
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
