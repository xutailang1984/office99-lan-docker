/** Reuse the isolated project while all the selected models are imported. */
import path from 'node:path';
import {mkdir,writeFile} from 'node:fs/promises';
import {strict as assert} from 'node:assert';
export async function studyTier({work,tier,isolated,godot,run}){
  const base=path.join(work,'probe-tiers-'+tier);
  await mkdir(base,{recursive:true});
  for(const stage of ['bench','clock','battle','grain']){
    const dir=path.join(base,stage);
    const script=path.join(import.meta.dirname,stage==='grain'?'grain.gd':'study.gd');
    const env={...process.env,OFFICE99_STUDY:dir,OFFICE_GRAIN:dir,OFFICE_SAMPLE:'',OFFICE_ROLES:'lecturer,barista,guardian,printer,broadcaster,auditor'};
    const log=run(godot,['--disable-vsync','--path',isolated,'--resolution','640x360','--audio-driver','Dummy','--position','48,48','--script',script,'--','--nightshift','--'+stage],env);
    if(stage!=='grain')assert.match(log,/STUDY_DONE/);
    else assert.equal(log.match(/^CAPTURE /gm)?.length,24);
    await writeFile(path.join(work,'logs',tier+'-'+stage+'.log'),log);
    console.log('PHOTOS',tier,stage,new Date().toISOString());
  }
}
