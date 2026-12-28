// Embedded only in the three-tier MOBA shell. Keep common assets on the same URL
// as the showroom, even on LAN origins without a service worker.
function prepareMatchParts(parts,engine,transport,disposed){
 const bridge=window.office99MatchPacks={
  monstersReady:false,
  mounted(key,ok){
   if(disposed())return;
   performance.mark('office99-'+key+(ok?'-mounted':'-failed'));
   if(!ok)transport.loading({phase:'error'});
  }
 };
 async function read({file,bytes},timeout){
  for(let attempt=0;attempt<2;attempt++){
   if(disposed())return;
   const controller=new AbortController();
   const timer=setTimeout(()=>controller.abort(),timeout);
   try{
    const response=await fetch(file,{signal:controller.signal,cache:attempt?'reload':'default'});
    if(!response.ok)throw Error('Missing match part '+file);
    const data=await response.arrayBuffer();
    if(data.byteLength!==bytes||new DataView(data).getUint32(0)!==0x47445043)throw Error('Invalid match part '+file);
    return data;
   }catch(error){
    if(attempt)throw error;
   }finally{clearTimeout(timer)}
  }
 }
 const initial=Promise.all([read(parts.font,45000),read(parts.shared,45000)]);
 async function monsters(){
  const [rigs,wild]=await Promise.all([read(parts.rigs,12000),read(parts.wild,12000)]);
  if(disposed())return;
  engine.copyToFS('/match-rigs.pck',rigs);
  engine.copyToFS('/match-wild.pck',wild);
  bridge.monstersReady=true;
 }
 return {
  initial,
  async install(){
   const [font,shared]=await initial;
   if(disposed())return;
   engine.copyToFS('/match-font.pck',font);
   engine.copyToFS('/match-shared.pck',shared);
   // A new match has no jungle units for 30 s. Other entries can already
   // have live monsters and must finish both transfers before callMain.
   if(!transport.freshMatch?.())return monsters();
   void monsters().catch(()=>bridge.mounted('monsters',false));
  }
 };
}
