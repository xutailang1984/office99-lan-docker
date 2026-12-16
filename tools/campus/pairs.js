const kits=[
 ['快递兵','runner','前排小兵','观察头盔、车轮和腰间的包裹。'],
 ['传单兵','glider','远程小兵','顶部先掉块，车身随后露出缺口。'],
 ['运输兵','carrier','运输小车','留意货架上方怎样逐渐腾空。'],
 ['值班塔','tower','防御建筑','塔冠先碎，击破时柱体向下坍塌。'],
 ['核心机房','core','双方基地','核心外缘剥落，机房整体下沉。']
];
export const pairs=kits.map(([title,art,area,line])=>({title,area,line,a:art+'-ally',b:art+'-bot'}));
pairs.push(
 {title:'野区机械',area:'普通营地',line:'对比扇叶、外罩与纸卷的缺口。',a:'fan-neutral',b:'roller-neutral'},
 {title:'河道首领',area:'首领营地',line:'巨蟹掉钳甲，锅炉的盖板向外打开。',a:'crab-neutral',b:'boiler-neutral'},
 {title:'纸箱与瓷杯',area:'材质试验',line:'纸片会在空中飘旋，瓷片落地后弹起。',a:'crate-test',b:'cup-test'},
 {title:'文件车与分拣机',area:'材质试验',line:'车轮滚落，分拣机抛出纸页。在花园里还能触发连锁。',a:'cart-test',b:'relay-test'}
);
