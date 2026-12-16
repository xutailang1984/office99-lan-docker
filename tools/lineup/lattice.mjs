// Replay construction in the same x, y, z order as the Blender authoring grid.
// Two empty cells on each side allow all six neighbour and contact tests.
export function lattice(plan){
 const axes=[0,1,2],lo=axes.map(a=>Math.min(...plan.blocks.map(b=>b[0][a]))-2);
 const size=axes.map(a=>Math.max(...plan.blocks.map(b=>b[1][a]))-lo[a]+2);
 const [w,h,d]=size,steps=[h*d,d,1],cells=new Uint16Array(w*h*d);
 for(const [a,b,c] of plan.blocks){
   const [i,j,k]=a.map((v,t)=>v-lo[t]),[u,v,n]=b.map((q,t)=>q-lo[t]);
   for(let x=i;x<u;x++)for(let y=j;y<v;y++){
     const p=(x*h+y)*d;
     cells.fill(c,p+k,p+n);
   }
 }
 return {lo,size,steps,cells,pitch:.032/plan.scale};
}

// A rigid pivot can face any direction. Rank cells by the world-space height
// of their centers in the posed mesh. An indivisible cell never gets sliced.
export function heights(volume,world,unit){
 const {lo,size:[w,h,d],cells,pitch,steps}=volume;
 const [ax,ay,az]=[1,5,9].map(i=>world[i]*pitch/unit);
 const bias=world[13]/unit+(lo[0]+.5)*ax+(lo[1]+.5)*ay+(lo[2]+.5)*az;
 const y=new Int16Array(cells.length);
 const jump=Math.ceil(Math.max(Math.abs(ax),Math.abs(ay),Math.abs(az)))+1;
 let lower=1e5,upper=-1e5,total=0,exposed=0;
 for(let i=0;i<cells.length;i++){
   if(!cells[i])continue;
   const q=Math.floor(i/d),a=Math.floor(q/h),b=q%h,c=i%d;
   const level=Math.floor(bias+a*ax+b*ay+c*az);
   y[i]=level;lower=Math.min(lower,level);upper=Math.max(upper,level);total++;
   for(let k=0;k<3;k++)exposed+=(!cells[i+steps[k]])+(!cells[i-steps[k]]);
 }
 const n=upper-lower+1;
 const start=new Int32Array(n+1),faces=new Uint32Array(n+1);
 for(let i=0;i<cells.length;i++)if(cells[i])start[y[i]-lower+1]++;
 for(let i=1;i<=n;i++)start[i]+=start[i-1];
 const idx=start.slice(),order=new Uint32Array(total);
 for(let i=0;i<cells.length;i++)if(cells[i])order[idx[y[i]-lower]++]=i;
 let capacity=0;
 for(let level=0;level<n;level++){
   const end=start[level+1],begin=start[Math.max(0,level+1-jump)];
   // An occupied cell has at most one higher neighbour per positive/negative pair.
   capacity=Math.max(capacity,3*(end-begin));
 }
 return {lower,upper,y,jump,order,start,faces,total,exposed,capacity};
}
