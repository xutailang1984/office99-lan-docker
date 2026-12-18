// [button, simulation ticks until next input]. Shared by both the gallery
// and the playable practice tests. A negative button starts a real run.
export const combos={
 printer:[[2,16],[3,34],[1,40],[0,27]],
 lecturer:[[2,18],[1,17],[3,108]],
 stapler:[[2,15],[3,22],[0,29],[0,31],[1,21]],
 archer:[[0,30],[0,30],[0,30],[1,9],[0,20],[2,14],[3,36]],
 courier:[[3,24],[2,30],[1,17],[0,24]],
 mechanic:[[1,10],[3,24],[2,12],[0,12],[0,22]],
 barista:[[1,13],[0,35],[2,20],[3,27],[0,71]],
 broadcaster:[[0,47],[3,20],[1,15],[2,64]],
 guardian:[[1,9],[0,19],[2,13],[3,75]],
 custodian:[[-1,41],[3,31],[-1,25],[1,37],[2,26]]
};
// In the garden there is no run-up before spawning. Two short laps in the
// training court give the cart a real charged opener without a free buff.
export const courtCombos={...combos,custodian:[
 [-1,27],[-2,27],[-1,27],[-2,27],...combos.custodian.slice(1)
]};
export function input(s,slot){
 if(slot<0){s.start();s.dir={x:slot===-2?-1:1,z:0};return true}
 s.dir={x:0,z:0};
 return s.request(slot,null);
}

export function performDemo(s){
 const {marks:m,t}=s;
 if(m.show){
  const a=.19*Math.sin((t-m.show.start)*.073);
  s.steer({x:Math.cos(a),z:Math.sin(a)});
 }
 if(m.spin){
  const a=-1.04+.15*(t-m.spin.start);
  s.dir={x:Math.cos(a),z:Math.sin(a)};
 }
 if(s.id==='stapler'&&m.belt&&m.belt.ammo<6)s.selected=s.foes[1];
}
