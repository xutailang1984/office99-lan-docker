// Synchronized portrait and silhouette plates. All panels are rendered from
// the production rig, including the two full-size close-ups in the movie.
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(path.resolve(process.env.LINEUP_BROWSER,'package.json'))('playwright');
const root=path.resolve(process.env.LINEUP_OUTPUT),work=path.resolve(process.env.LINEUP_DEPS);
const dest=path.resolve(process.env.LINEUP_DELIVERY),preview=process.argv.includes('--preview');
const out=path.join(root,process.env.LINEUP_RUN||(preview?'tailoring-layout':'portraits'));
fs.mkdirSync(out,{recursive:true});
const movie=path.join(dest,'Office99-portraits.mp4'),music=path.join(work,'audio/print/score.wav');
const audit=JSON.parse(fs.readFileSync(path.join(root,'geometry-audit.json'))).tiers.studio;
const fps=30,perHero=7*fps,h=1080,w=1920;
const sample=[0,25,80,104,105,142,171,190,209];
const timeline=preview?Array.from({length:10},(_,i)=>sample.map(v=>perHero*i+v)).flat():Array.from({length:10*perHero},(_,i)=>i);
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
const status={start:new Date(),pid:process.pid,version:browser.version(),files:{},errors:[],fps,total:timeline.length,done:0};
let encoder,closed;
function note(step){
 status.step=step;status.time=new Date();status.elapsed=(status.time-status.start)/1000;
 status.eta=status.done?Math.round((status.total-status.done)*status.elapsed/status.done):null;
 fs.writeFileSync(path.join(out,'status.json'),JSON.stringify(status,null,2)+'\n');
 console.log(status.time,step,status.done,status.total,status.errors.length,status.eta);
}
page.on('pageerror',e=>status.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')status.errors.push(m.text())});
await page.route(/^https?:/,r=>{status.errors.push('network');return r.abort()});
try{
 await page.goto(pathToFileURL(path.join(dest,'Office99-compare.html')).href);
 await page.waitForFunction(()=>window.O99_COMPARE_STATE?.().ready,null,{timeout:9500});
 const names=await page.evaluate(async({fps,perHero,audit})=>{
   const {rosters}=O99_COMPARE;
   const host=document.createElement('div');
   host.style.cssText='position:fixed;inset:0;overflow:hidden;z-index:9999;background:#0b1728';document.body.append(host);
   function make(w,h,place=true){
     const el=document.createElement('canvas');
     el.width=w;el.height=h;el.style.cssText=`position:absolute;inset:0;width:${w}px;height:${h}px`;
     if(place)host.append(el);
     return el;
   }
   const studios=[O99_BEFORE,O99].map(a=>new a.Theatre(make(1140,1040)));
   const movie=make(1920,1080),c=movie.getContext('2d',{alpha:false});
   const dark='#0f1c32',yellow='#ffcf60',ice='#90f6d7',paper='#fffbf4',blue='#b6c6de';
   const card={
    printer:['双排礼服收短，亮出腰带和短靴','短方下巴，鼻梁托起金丝镜框','短方脸','双排短礼服'],
    lecturer:['肩窄袖宽，两侧衣摆一长一短','挑起的眼尾，鼻尖和下巴更突出','尖下巴','长摆宽袖'],
    stapler:['短马甲收腰，双腿分开稳住重心','宽下颌、雀斑和歪向一侧的笑','宽下颌','短背心'],
    archer:['轻护臂和单边衣摆，留出蹬跳空间','细长的眼睛，偏向一边的嘴角','尖下颌','轻护臂'],
    courier:['肩腰最窄，脚踝收紧，适合快速转向','包裹贴近手腕，背带顺着前倾的姿势','原面罩','窄肩轻鞋'],
    mechanic:['左侧收窄，右肩留给机械臂','机械手套突出，背部气罐收进肩宽','原面罩','单臂负重'],
    barista:['袖口收短，围裙下摆向两边展开','笑时脸颊鼓起，短鼻尖微微上翘','短圆脸','杯花围裙'],
    broadcaster:['短夹克配高腰，节拍灯收在胸前','一边眉毛挑高，麦克风让开嘴角','扬眉笑','短夹克'],
    guardian:['肩甲向外展开，重靴撑开站距','双侧档案柜靠近胸甲，留出手臂空间','原面罩','阔肩重甲'],
    custodian:['厚围领、低重心，腰腹留足分量','低底盘稳住身形，手臂撑起路牌','原面罩','厚围领']
   };
   const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
   function block(g,x,y,w,h,fill,r=0){
      g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();
   }
   function label(g,msg,x,y,n,col=paper,weight=640,alignment='left',max=3000){
      g.font=`${weight} ${n}px "PingFang SC","Microsoft Yahei",system-ui,sans-serif`;
      g.textBaseline='middle';g.textAlign=alignment;g.fillStyle=col;
      if(g.measureText(msg).width>max)throw Error('Caption too wide '+msg);
      g.fillText(msg,x,y);
   }
   const mark=(g,x,y,scale)=>{
    for(const [dx,dy,col]of [[0,0,yellow],[1,0,yellow],[0,1,yellow],[1,1,ice]]){
     block(g,x+dx*scale*1.24,y+dy*scale*1.24,scale,scale,col,2);
    }
   };
   const select=async h=>{
    for(const s of studios){s.mode='close';s.spin=-.399}
    await Promise.all(studios.map(s=>s.choose(h.id,false,false,.185)));
   };
   function render(g,s,x,y,w,h,kind,turn,zoom=1,look=.07,rest=true,r=0){
     if(kind==='kit'){s.spin=turn-.967;s.seek(.185);}
     else O99.study(s,{kind,turn,look,zoom,flat:rest});
     const cv=s.canvas,a=w/h;
     const cw=Math.min(cv.width,cv.height*a),ch=cw/a;
     g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();
     g.imageSmoothingQuality='high';
     g.drawImage(cv,(cv.width-cw)/2,(cv.height-ch)/2,cw,ch,x,y,w,h);g.restore();
   }
   function scene(t,h,i){
      const key=h.id,hasFace=!!audit.faces[key];
      const second=t>=perHero/2,k=(t%(perHero/2))/(perHero/2-1);
      const head=second&&hasFace;
      const kind=!second?'shape':head?'portrait':'kit';
      const turn=second?head?(-.04+.69*ease(k/.42)+.88*ease((k-.45)/.34)-.68*ease((k-.80)/.2)):(.01+1.37*ease(k)-.42*ease((k-.7)/.30)):
        -.35+.35*ease(k/.27)+.84*ease((k-.36)/.63);
      const fill=c.createLinearGradient(0,0,1920,0);fill.addColorStop(0,'#142841');fill.addColorStop(1,'#0d192c');
      block(c,0,0,1920,1080,fill);
      const areaY=127,areaH=790,W=898;
      for(let j=0;j<2;j++){
        const x=j?974:48;
        render(c,studios[j],x,areaY,W,areaH,kind,turn,second?1.052+.066*ease(k):1.018,head?.071:.059,true,25);
        const rect=c.createLinearGradient(0,areaY,0,areaY+159);
        rect.addColorStop(0,'#08132852');rect.addColorStop(1,'#0a0d2b00');
        block(c,x,areaY,W,158,rect,[25,25,0,0]);
        block(c,x+23,areaY+23,165,62,'#0d172de0',13);
        block(c,x+43,areaY+46,14,14,j?ice:blue,2);
        label(c,j?'本次':'上一版',x+73,areaY+54,31,j?ice:paper,710);
      }
      mark(c,52,47,15);
      label(c,'OFFICE',104,65,34,paper,820);label(c,'99',235,65,34,yellow,820);
      label(c,'天台夜班',319,65,29,blue,650);
      label(c,h.name,960,63,58,paper,780,'center');
      label(c,h.lane+'    /    '+h.role,1870,64,34,yellow,690,'right',550);
      label(c,head?'五官近景':second?'保留面罩':'去掉道具',49,980,39,ice,680);
      label(c,card[key][+second],962,980,42,paper,650,'center',1078);
      label(c,String(i+1).padStart(2,'0')+'   /   10',1870,980,39,blue,670,'right');
      for(let j=0;j<10;j++){
       block(c,50+j*183,1046,170,7,j<i?yellow:'#344b67',2);
       if(j===i)block(c,50+j*183,1046,170*(t+1)/perHero,7,yellow,2);
      }
   }
   window.filmFrame=async(n,preview)=>{
     const i=Math.floor(n/perHero),h=rosters[i];
     if(studios[0].id!==h.id)await select(h);
     scene(n%perHero,h,i);
     return movie.toDataURL(preview?'image/png':'image/jpeg',.967).split(',')[1];
   };

   const plate=(w,h,n,first,second)=>{
     const el=make(w,h,false),g=el.getContext('2d',{alpha:false});
     block(g,0,0,w,h,dark);
     mark(g,58,60,20);
     label(g,'OFFICE',129,83,46,paper,870);
     label(g,'99',305,83,46,yellow,870);
     label(g,first,441,82,61,paper,780);
     label(g,second,w-58,84,34,blue,620,'right',w-1060);
     label(g,'天台夜班    /    十人造型',58,h-49,29,blue,620);
     label(g,n,w-58,h-49,25,ice,650,'right');
     return g;
   };
   const save=g=>g.canvas.toDataURL('image/png').split(',')[1];
   async function silhouette(ink=false){
     const g=plate(2240,1612,'统一比例     /     正面站姿',ink?'只看剪影':'五路十人',ink?'去掉道具与颜色，观察重心和肩腰比例':'去掉道具，看看体型和分路的关系');
     const order=[4,0,1,2,3],lanes=['法师','射手','刺客与战士','辅助','坦克'];
     const accents=['#bf9ff7','#ffd480','#84e9cc','#ffa3c6','#81bcff'];
     for(const [lane,r]of order.entries()){
       const x=54+lane*430;
       block(g,x,167,412,77,'#213553',12);
       block(g,x+21,191,10,28,accents[r],2);
       label(g,rosters[r*2].lane,x+48,205,36,paper,735);
       label(g,lanes[r],x+390,206,28,accents[r],635,'right',229);
       for(const j of [0,1]){
          const k=r*2+j,h=rosters[k],y=262+625*j;
          await select(h);
          const id=h.id;
          render(g,studios[1],x,y,412,500,ink?'ink':'shape',0,1.031,.061,true,16);
          label(g,h.name,x+206,y+542,39,paper,730,'center');
          const metric=card[id][3]+'    /    '+h.role.replace('切后排的','突进').replace('借墙进出的','');
          label(g,metric,x+206,y+589,24,accents[r],620,'center',410);
       }
     }
     return save(g);
   }
   async function pairs(){
     const g=plate(3016,1680,'同一比例     /     双脚站稳     /     手持物已移除','十人身形','每组左为上一版，右为本次造型');
     const order=[4,0,1,2,3];
     const accent=['#cfadff','#ffd480','#84e9cc','#ffa3c6','#81bcff'];
     const lean=['宽袖与长衣','轻装与窄腰','突进与负重','托盘与节拍','重甲与低重心'];
     for(const [column,lane]of order.entries()){
       const x=52+column*587;
       block(g,x,155,564,77,'#213553',12);
       block(g,x+20,177,10,32,accent[lane],2);
       label(g,rosters[lane*2].lane,x+48,192,38,paper,735);
       label(g,lean[lane],x+541,194,28,accent[lane],635,'right');
       for(const j of [0,1]){
         const k=lane*2+j,h=rosters[k],y=252+669*j;
         await select(h);
         for(const i of [0,1]){
           const dx=x+286*i;
           render(g,studios[i],dx,y,278,465,'shape',0,.975,.061,true,14);
           label(g,i?'本次':'上一版',dx+139,y+500,27,i?ice:blue,650,'center');
         }
         label(g,h.name,x+282,y+558,40,paper,740,'center');
         label(g,card[h.id][0],x+282,y+610,27,accent[lane],595,'center',552);
       }
     }
     return save(g);
   }
   async function six(mode){
     const grid=mode==='grain',clay=mode==='features';
     const g=plate(2220,1576,grid?'发型、身体与照明均相同':clay?'六人同光位     /     右侧仅显示面部体素':'同一机位     /     每组左旧右新',grid?'同脸换格':clay?'五官起伏':'六张脸',grid?'同一版造型，只改变五官格距':clay?'彩色近景和去掉头饰的面部灰模':'对照眼窝、鼻梁和下巴的转折');
     const panels=rosters.filter(r=>audit.faces[r.id]);
     for(const [k,h] of panels.entries()){
       const col=k%2,row=Math.floor(k/2),x=52+col*1068,y=165+row*441;
       await select(h);
       const id=h.id,s=studios[1];
       const params=[.59,.71,.58,.52,.55,.53];
       const a=params[k];
       const gridface=grid?await O99_FaceControl(id):null;
       for(let j=0;j<2;j++){
         const it=clay||grid?s:studios[j];
         const faceMode=clay&&j?'bones':'portrait';
         if(grid&&!j){
           const cv=it.canvas;
           O99.study(it,{kind:'portrait',turn:a,look:.073,zoom:1.12,flat:true,alternate:gridface});
           g.save();g.beginPath();g.roundRect(x,y,518,371,16);g.clip();
           const rh=cv.width*371/518;g.drawImage(cv,0,(cv.height-rh)/2,cv.width,rh,x,y,518,371);g.restore();
         }else render(g,it,x+526*j,y,518,371,faceMode,clay&&j?1.073:a,clay&&j?.922:1.12,.073,true,16);
       }
       label(g,h.name,x+3,y+407,35,paper,725);
       label(g,card[id][2],x+240,y+407,25,blue,650);
       label(g,grid?'16 毫米     /     8 毫米':clay?'本次     /     净脸':'上一版     /     本次',x+1040,y+407,27,ice,610,'right');
     }
     return save(g);
   }
   window.plate=k=>k==='bodies'?pairs():k==='lineup'?silhouette():k==='silhouette'?silhouette(true):six(k);
   return rosters.map(v=>v.id);
 },{fps,perHero,audit});
 note('ready');
 if(preview||process.argv.includes('--stills')){
    for(const kind of ['lineup','bodies','silhouette','faces','features','grain']){
      const img=Buffer.from(await page.evaluate(k=>plate(k),kind),'base64');
      const name='Office99-'+kind+'.png';
      assert(img.length>25000);fs.writeFileSync(path.join(dest,name),img);status.files[name]=img.length;note(name);
    }
 }
 if(process.argv.includes('--stills'))timeline.length=status.total=0;
 if(!preview&&timeline.length){
   encoder=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-i',music,
    '-c:v','libx264','-threads','4','-preset','fast','-crf','15','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',
    '-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata',
    'title=Office99 · 天台夜班 · 身形与五官',movie],{stdio:['pipe','ignore','inherit']});
   closed=once(encoder,'close');status.encoder=encoder.pid;encoder.stdin.on('error',e=>status.errors.push(e.message));
 }
 for(const n of timeline){
   const img=Buffer.from(await page.evaluate(([n,p])=>filmFrame(n,p),[n,preview]),'base64');
   assert(img.length>17000);assert.deepEqual(status.errors,[]);
   if(preview)fs.writeFileSync(path.join(out,'at-'+n+'.png'),img);
   else if(!encoder.stdin.write(img))await once(encoder.stdin,'drain');
   status.done++;status.frame=n;
   if(status.done===1||status.done%(preview?sample.length:35)===0)note(names[Math.floor(n/perHero)]);
 }
 if(encoder){encoder.stdin.end();assert.equal((await closed)[0],0)}
 status.complete=true;note('done');
}catch(e){
 console.error(e);status.errors.push(e.message);
 if(encoder&&!encoder.stdin.destroyed)encoder.stdin.end();
 await page.screenshot({path:path.join(out,'first-error.png')}).catch(()=>{});note('failure');process.exitCode=1;
 if(process.env.ART_PRESERVE==='1'){console.log('waiting for SIGUSR2',process.pid);await new Promise(r=>process.once('SIGUSR2',r))}
}finally{await browser.close()}
