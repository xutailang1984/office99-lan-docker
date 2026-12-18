import {bakeMotifs,verifyMotifs} from '../moba/motifs.mjs';
/** Per-tier immutable model packs. Keep the host client directory untouched. */
import path from 'node:path';
import {readFile,writeFile,copyFile,mkdtemp,rm,cp,readdir,stat,mkdir,access} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
import {gear} from './gear.mjs';
import {audit} from './check-grid.mjs';
import {fileURLToPath} from 'node:url';
const root=path.resolve(import.meta.dirname,'../..');
const workshop=path.join(root,'art/nightshift');
const project=path.join(root,'client');
const godot=process.env.GODOT||(process.platform==='darwin'?'/Applications/Godot.app/Contents/MacOS/Godot':'godot');
const blender=process.env.BLENDER||(process.platform==='darwin'?'/Applications/Blender.app/Contents/MacOS/Blender':'blender');
const specs=JSON.parse(await readFile(path.join(workshop,'profiles.json'),'utf8'));
const hash=data=>createHash('sha256').update(data).digest('hex');
const run=(exe,args,env=process.env)=>{
  const result=spawnSync(exe,args,{env,cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});
  if(result.error)throw result.error;
  const log=result.stdout+'\n'+result.stderr;
  if(result.status!==0||/(^|\s)(SCRIPT |SHADER )?ERROR:|^FAIL /m.test(log))throw new Error(log.slice(-5500));
  return log;
};
const exists=async f=>{try{await access(f);return true}catch(e){if(e.code!=='ENOENT')throw e;return false}};
const values=Object.keys(specs);
assert.deepEqual(values,['studio','balanced','light']);
const excluded={
  index:[],
  pve:['crew','squad','arcade'],
  moba:['crew','kit','props','district','details']
};
export async function buildTiers(web,{study,logDir,watch}={}){
  // Without a companion Blender build, the editor only has the native Watch mesh.
  const clips=bakeMotifs(),compact=bakeMotifs(true);
  verifyMotifs(await readFile(path.join(project,'moba/motifs.bin')),clips.bytes);
  assert.deepEqual(Object.keys(compact.clips),Object.keys(clips.clips));
  const profiles=watch?values:['studio'];
  const scratch=await mkdtemp(path.join(root,'.runtime/nightshift-export-'));
  const catalog={},tiers={},names=(await readdir(path.join(project,'nightshift/assets'))).filter(f=>f.endsWith('.glb')).sort();
  const primary=audit();
  const baseline={};
  for(const name of names){
    const file=name.replace('.glb','.json');
    baseline[file]=JSON.parse(await readFile(path.join(workshop,file),'utf8'));
  }
  const cache=watch?path.join(watch,'work/grids'):path.join(root,'.runtime/nightshift-grids');
  const code=(await readdir(workshop)).filter(f=>/\.(cc|py)$|^profiles\.json$/.test(f)).sort();
  const inputs=[...code.map(f=>path.join(workshop,f)),path.join(root,'art/campus/hero-inputs.zip'),path.join(root,'tools/lineup/gridwork.py')];
  const id=hash(Buffer.concat(await Promise.all(inputs.map(f=>readFile(f)))));
  try{
    const isolated=path.join(scratch,'client');
    await cp(project,isolated,{recursive:true,filter:f=>path.basename(f)!=='.godot'&&!f.endsWith('export_credentials.cfg')});
    const preset=path.join(isolated,'export_presets.cfg'),source=await readFile(preset,'utf8');
    assert.equal(source.split('exclude_filter=""').length,2,'Unexpected export exclusions');
    for(const tier of profiles){
      await writeFile(path.join(isolated,'moba/motifs.bin'),(tier==='studio'?clips:compact).bytes);
      const spec=specs[tier],dir=path.join(cache,tier),file=path.join(dir,'.source.json');
      const info=tiers[tier]={head:spec.head,overview:spec.overview,label:spec.label,scale:spec.scale,msaa:spec.msaa};
      console.log('TIER',new Date().toISOString(),tier,spec.head);
      if(tier!=='studio'){
        let models;
        if(await exists(file)){
          const old=JSON.parse(await readFile(file,'utf8'));
          if(old.source===id&&await Promise.all(names.flatMap(n=>[n,n.replace('.glb','.json')]).map(async n=>{
            const p=path.join(dir,n);
            return await exists(p)&&hash(await readFile(p))===old.hashes[n];
          })).then(a=>a.every(Boolean)))models=dir;
        }
        if(!models){
          models=path.join(scratch,'build-'+tier);
          const env={...process.env,OFFICE99_TIER:tier,OFFICE99_VOX_OUT:models};
          for(const k of ['OFFICE99_VOX_SCALE','OFFICE99_VOX_GROUP','OFFICE99_FINE_CONTROL','OFFICE99_VOX_LIB'])delete env[k];
          const output=run(blender,['--background','--factory-startup','--threads','6','--python-exit-code','2','--python',path.join(workshop,'build.py')],env);
          assert.equal(output.match(/^PACK /gm)?.length,names.length);
          if(logDir)await writeFile(path.join(logDir,tier+'-blender.log'),output);
          if(await exists(cache))assert.equal((await readFile(path.join(cache,'.owner'),'utf8')).trim(),'office99-nightshift');
          else{await mkdir(cache);await writeFile(path.join(cache,'.owner'),'office99-nightshift\n')}
          await mkdir(dir,{recursive:true});
          const hashes={};
          for(const n of names.flatMap(n=>[n,n.replace('.glb','.json')])){
            const bytes=await readFile(path.join(models,n));
            hashes[n]=hash(bytes);
            await writeFile(path.join(dir,n),bytes);
          }
          await writeFile(file,JSON.stringify({source:id,hashes}));
        }
        info.grid=audit(models,models);
        for(const n of names){
          const f=n.replace('.glb','.json'),meta=JSON.parse(await readFile(path.join(models,f)));
          assert.deepEqual(Object.keys(meta).sort(),Object.keys(baseline[f]).sort(),f+' groups');
          for(const k of Object.keys(meta))assert.deepEqual(meta[k].anchors,baseline[f][k].anchors,f+' pivots '+k);
          await copyFile(path.join(models,n),path.join(isolated,'nightshift/assets',n));
        }
      }else info.grid=primary;
      assert.equal(info.grid.head*1000,spec.head);
      assert.equal(info.grid.meshes,primary.meshes);
      info.wear=gear(isolated,tier==='studio'?workshop:dir,tier==='studio');
      const profile=['extends RefCounted','const ID := "'+tier+'"','const HEAD := '+spec.head,
        'const SCALE := '+spec.scale.toFixed(2),'const MSAA := '+spec.msaa,''].join('\n');
      await writeFile(path.join(isolated,'nightshift/profile.gd'),profile);
      if(watch){
        const models=path.join(watch,'work/models',tier);
        const uniform=JSON.parse(await readFile(path.join(models,'crew.json')));
        const roster=JSON.parse(await readFile(path.join(tier==='studio'?workshop:dir,'crew.json')));
        for(const id of ['stapler','barista','printer','broadcaster']){
          assert.equal(uniform[id].anchors.length,11);
          for(const part of uniform[id].anchors){
            assert.deepEqual(uniform[id].voxel[part],roster[id].voxel[part],tier+' '+id+' '+part);
          }
        }
        if(tier==='studio')assert.equal(hash(await readFile(path.join(models,'crew.glb'))),hash(await readFile(path.join(project,'watch/watch.glb'))),'Update the native Watch model');
        await copyFile(path.join(models,'crew.glb'),path.join(isolated,'watch/watch.glb'));
      }
      await writeFile(preset,source);
      // Keep editor notifications on the main thread during a clean import.
      run(godot,['--headless','--single-threaded-scene','--path',isolated,'--import']);
      // Parse the actual HUD and game scene too. A successful import alone can miss a lazy preload.
      const startup=run(godot,['--headless','--path',isolated,'--','--smoke-survival']);
      assert.match(startup,/SURVIVAL_CLIENT_READY/);
      const command=['--headless','--path',isolated,'--script',path.resolve(import.meta.dirname,'verify.gd'),'--','--nightshift'];
      const validation=run(godot,command);
      const stats=info.verification=JSON.parse(validation.match(/^NIGHTSHIFT_QA (.+)$/m)[1]);
      assert.deepEqual(stats.problems,[]);
      assert.equal(stats.lite,tier==='light');
      assert.equal(stats.tier,tier);
      assert.equal(stats.meshes,primary.meshes);
      assert.equal(stats.heroes.portrait,info.grid.portrait);
      assert.equal(stats.heroes.overview,info.grid.overview);
      console.log('VERIFIED',tier,stats.checks,info.grid.triangles);
      if(logDir)await writeFile(path.join(logDir,'tier-'+tier+'-validate.log'),validation);
      {
        const v=run(godot,['--headless','--path',isolated,'--script',path.join(root,'tools/watch/verify.gd'),'--','--nightshift','--watch']);
        info.watch=JSON.parse(v.match(/^WATCH_QA (.+)$/m)[1]);
        assert.equal(info.watch.tier,tier);
        console.log('WATCH',tier,info.watch);
        if(logDir)await writeFile(path.join(logDir,'watch-'+tier+'.log'),v);
      }
      {
        const v=run(godot,['--headless','--path',isolated,'--script',path.resolve(import.meta.dirname,'check-impacts.gd'),'--','--nightshift','--watch']);
        info.impacts=JSON.parse(v.match(/^IMPACT_QA (.+)$/m)[1]);
        assert.equal(info.impacts.tier,tier);
        assert.deepEqual(info.impacts.issues,[]);
        console.log('IMPACT',tier,info.impacts);
        if(logDir)await writeFile(path.join(logDir,'impact-'+tier+'.log'),v);
      }
      if(study&&tier!=='studio')await study({tier,isolated,godot,run});
      catalog[tier]={};
      for(const [mode,omit] of Object.entries(excluded)){
        const file=mode+(tier==='studio'?'':'-'+tier)+'.pck';
        const filter=omit.map(n=>'nightshift/assets/'+n+'.glb').concat(mode==='moba'?['watch/watch.glb','moba/rehearsal.json','nightshift/display.glb']:mode==='pve'?['nightshift/display.glb','moba/gear.glb','moba/masonry.glb','moba/motifs.bin','moba/terrace.png','moba/fixtures.json','moba/rehearsal.json']:[]).join(',');
        await writeFile(preset,source.replace('exclude_filter=""','exclude_filter="'+filter+'"'));
        const target=path.join(web,file);
        const manifest=run(godot,['--headless','--path',isolated,'--export-pack','Web',target]);
        for(const file of Object.keys(info.wear)){
          const included=file==='nightshift/display'?mode==='index':file==='survival/plates'||mode!=='pve';
          assert.equal(manifest.includes('res://'+file+'.glb.import'),included,mode+' '+file);
        }
        assert.equal(manifest.includes('res://moba/rehearsal.json'),mode==='index','gallery '+mode);
        assert.equal(manifest.includes('res://moba/motifs.bin'),mode!=='pve','clip pack '+mode);
        assert.equal(manifest.includes('res://moba/fixtures.json'),mode!=='pve','arena walls '+mode);
        assert.equal(manifest.includes('res://moba/terrace.png.import'),mode!=='pve','terrain '+mode);
        const included=names.filter(n=>manifest.includes('res://nightshift/assets/'+n+'.import'));
        assert.equal(manifest.includes('res://watch/watch.glb.import'),mode!=='moba');
        assert.deepEqual(included,names.filter(n=>!omit.includes(path.parse(n).name)),tier+' '+mode);
        catalog[tier][mode]={file,bytes:(await stat(target)).size,sha256:hash(await readFile(target)),included};
        console.log('PCK',file,catalog[tier][mode].bytes,included.length);
      }
    }
    if(watch)for(const mode of Object.keys(excluded)){
      const [a,b,c]=values.map(k=>catalog[k][mode].bytes);
      assert(a>b&&b>c,'Expected lighter '+mode+' models to save bytes');
    }
    return {catalog,tiers};
  }finally{
    await rm(scratch,{recursive:true});
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const home=path.join(root,'.runtime');
  await mkdir(home,{recursive:true});
  const out=await mkdtemp(path.join(home,'nightshift-check-'));
  try{await buildTiers(out)}finally{await rm(out,{recursive:true})}
}
