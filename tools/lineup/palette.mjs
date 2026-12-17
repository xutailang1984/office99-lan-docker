export const mix=(a,b,k)=>a+(b-a)*k,clamp=k=>Math.max(0,Math.min(1,k));
export function ease(v,a,b){const k=clamp((v-a)/(b-a));return k*k*(3-2*k)}
export const arc=(v,a,b)=>Math.sin(Math.PI*clamp((v-a)/(b-a)));
export const windowed=(v,a,b,c,d)=>ease(v,a,b)-ease(v,c,d);
export const ink=0x19283c,white=0xfff8e8,navy=0x2e4361,mint=0x50ffcf,pink=0xff526d,gold=0xffce52,ice=0xbbe7ff;
