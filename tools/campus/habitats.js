// Resource and encounter data in Office99 units. One team owns each half;
// both halves keep their own original flanks and share the same budgets.
export const wildlife={
 frost:  ['冷萃机','chiller', 1660,56,3.6,1.56,3.05,15,12,195,91,90,'blue'],
 ember:  ['烘焙炉','roaster',1640,64,2.6,1.45,3.16,12,15,195,91,90,'red'],
 spool:  ['卷纸机','roller', 884,44,2.3,1.32,3.74,16, 6,115,62,70],
 breeze: ['送风机','fan',    862,39,4.6,1.54,2.92, 5,17,115,62,70],
 file:   ['归档钳','clamp',  627,36,2.2,1.42,3.46,13, 8, 77,43,70],
 paper:  ['折页仔','roller', 293,20,2.7,1.68,3.68, 7, 6, 36,21,70],
 mail:   ['邮袋熊','post',   652,32,2.4,1.38,3.29, 8,12, 77,43,70],
 note:   ['便签仔','fan',    296,19,3.3,1.61,3.28, 7, 5, 36,21,70],
 vault:  ['保险柜','vault',  971,57,2.5,1.71,2.49,39, 5, 94,70,70],
 parcel: ['飞件鸥','gull',   863,46,4.1,1.50,3.38, 6,21, 94,70,70],
 ferry:  ['换乘钟','clock', 1210,38,3.5,1.69,2.40,12,12,82,34,60],
 coin:   ['零钞鸥','gull',   925,29,3.3,1.57,3.08, 8,10, 70,45,0]
};
export const nests=[
 ['frost', -30.85,-8.1,'blue'], ['spool',-42.35,-20.8,'blue'],
 ['file',-23.7,-3.15,'blue'], ['paper',-22.1,-2.4,'blue','file'],
 ['vault',-48.15,-40.15,'blue'],
 ['ember', 8.8,31.45,'red'], ['breeze',20.65,42.3,'red'],
 ['mail',3.16,23.7,'red'], ['note',2.25,22,'red','mail'],
 ['parcel',39.7,48.15,'red']
];
export const openers={
 blue:['frost','spool','file','mail','ember','breeze'],
 red:['ember','breeze','mail','file','frost','spool']
};
export function encamp(code,x,z,owner,zone,parent){
 const [title,kind,hp,attack,range,interval,speed,armor,mr,xp,gold,delay,grant]=wildlife[code];
 return {x,z,title,kind,code,owner,zone,nest:parent||code,minor:!!parent,grant,xp,gold,delay,
  start:code==='ferry'?60:30,side:'neutral',stats:{health:hp,attack,range,interval,speed,armor,mr}};
}
export const buffTitle={blue:'冷萃',red:'烘焙'};
export const courierStop={x:-48,z:-48},dropoff={x:37,z:37};
