/** Keep independently packaged entry points on the same cast. No GPU or downloads. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readGlyphs,verifyGlyphs,verifyPng} from './verify-png.mjs';
import {png,symbols} from './emblems.mjs';
import {soundBank} from '../moba/sound-bank.mjs';
import {unpack} from './scene-packs.mjs';
import {guestTracks} from '../watch/lobby.mjs';
import {HEROES} from '../../server/moba/catalog.mjs';

const root=path.resolve(import.meta.dirname,'../..');
const raw=f=>readFileSync(path.resolve(root,f));
const read=f=>raw(f).toString('utf8');
const hash=f=>createHash('sha256').update(raw(f)).digest('hex');
const json=f=>JSON.parse(read(f));
const equal=(a,b)=>assert.equal(hash(a),hash(b),a+' differs from '+b);
const ids=Object.keys(HEROES).sort();
function nodes(file){
  const b=raw(file);
  assert.equal(b.toString('ascii',0,4),'glTF');
  return JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12))).nodes.map(n=>n.name).sort();
}
export function checkArt(web){
  for(const obsolete of ['client/nightshift/assets/staff.glb','client/platform/office-lobby-background.png',
    'client/assets/office/pistol.gltf','client/main.tscn','tools/nightshift/web/cover.webp']){
    assert(!existsSync(path.join(root,obsolete)),'Obsolete art in export inputs: '+obsolete);
  }
  const docs=read('docs/campus/index.html');
  const faces=JSON.parse(docs.match(/globalThis\.O99_FACES=(\{[^}]+\});/)[1]);
  const sourceSymbols=symbols(ids);
  assert.equal(new Set(Object.values(sourceSymbols).flat()).size,40);
  verifyGlyphs(readGlyphs(docs),sourceSymbols);
  const portraits='tools/nightshift/web/portraits/';
  assert.deepEqual(Object.keys(faces).sort(),ids);
  assert.equal(ids.length,10);
  assert(docs.includes('data:image/svg+xml;base64,'+raw('tools/icon.svg').toString('base64')),'garden icon');
  const stills=read('docs/lineup/assets/stills.js');
  const roster=json('art/nightshift/crew.json'),squad=json('art/nightshift/squad.json');
  const anatomy=json('docs/lineup/geometry.json');
  const rigs=read('client/moba/hero_bind.gd');
  assert(rigs.includes('const SOURCE := "'+hash('tools/lineup/rig.js')+'"'),'Regenerate Godot bindings');
  const outfits=nodes('client/watch/watch.glb');
  const slots=['stapler','barista','printer','broadcaster'];
  const full=nodes('client/nightshift/assets/crew.glb');
  assert.equal(hash('client/nightshift/assets/crew.glb'),anatomy.studio.sha256);
  assert.equal(full.length,154);
  assert.deepEqual(full,nodes('client/nightshift/assets/squad.glb').map(k=>k.replace(/^squad_/,'')));
  assert.equal(full.filter(k=>k.endsWith('__Face')).length,6);
  for(const [tier,file] of Object.entries({studio:'models',light:'mobile'})){
    const model=read('docs/lineup/assets/'+file+'.js').trim();
    assert(docs.includes(model)&&model.includes(anatomy[tier].sha256),'Garden / lineup '+tier);
    const mesh=JSON.parse(model.slice(model.indexOf('globalThis.')).split('=').slice(1).join('=').replace(/;$/,''));
    assert.deepEqual(Object.keys(mesh).sort(),ids);
    for(const id of ids)assert.deepEqual(Object.keys(mesh[id].anchors).sort(),[...roster[id].anchors].sort(),id);
  }
  for(const id of ids){
    assert(stills.includes(faces[id]),'Roster portrait '+id);
    assert.equal('data:image/webp;base64,'+raw(portraits+id+'.webp').toString('base64')===faces[id],true,'Garden portrait '+id);
    assert.equal(roster[id].triangles,anatomy.studio.byId[id].triangles);
    assert.deepEqual(roster[id].anchors,squad['squad_'+id].anchors);
    for(const joint of roster[id].anchors)assert(full.includes(id+'__'+joint));
    if(slots.includes(id))assert.equal(outfits.filter(k=>k.startsWith(id+'__')).length,11);
  }
  const tools=JSON.parse(read('client/survival/item_icon.gd').match(/const SLOT_IDS := (.*)/)[1]);
  assert.equal(new Set(tools).size,23);
  for(const id of tools.slice(0,8)){
    for(const part of ['Field','Token'])assert(outfits.includes('watch__'+part+'_'+id),id);
  }
  assert.deepEqual(Object.keys(json('art/nightshift/kit.json')).sort(),tools.slice(8).map(k=>'kit_'+k).sort());
  const pictures=readdirSync(path.join(root,portraits)).filter(f=>f.endsWith('.webp')).sort();
  assert.equal(pictures.length,17);
  assert.equal(new Set(pictures.map(f=>hash(portraits+f))).size,17);
  const record={heroes:ids.length,parts:full.length,watch:slots.length,portraits:pictures.length,equipment:tools.length};
  if(!web)return record;
  const dir=path.resolve(web);
  const file=f=>path.join(dir,f);
  const proof=json(file('candidate.json'));
  assert.equal(proof.sha256,proof.files['index.pck'],'Default showroom digest differs from file manifest');
  for(const style of ['nightshift.css','studio.css']){
    const sheets=[...read(file(style)).matchAll(/--emblems:url\(([^)]+)\)/g)];
    assert.equal(sheets.length,1,style+' skill sheets');
    verifyPng(sheets[0][1],png,style+' skill icons');
  }
  verifyGlyphs(readGlyphs(read(file('campus.html'))),sourceSymbols);
  assert.deepEqual(proof.profiles,['auto','studio','balanced','light']);
  assert.deepEqual(readdirSync(file('portraits')).filter(f=>f.endsWith('.webp')).sort(),pictures);
  for(const picture of pictures)equal(portraits+picture,file('portraits/'+picture));
  for(const [src,dst]of Object.entries({'art/watch/cover.webp':'cover.webp','tools/icon.svg':'icon.svg',
    'client/nightshift/boot.png':'index.png','art/watch/sound/desk.bin':'watch/desk.bin',
    'tools/nightshift/web/studio.js':'studio.js','tools/nightshift/web/quality.js':'quality.js'}))equal(src,file(dst));
  for(const n of ['day','night','return','rush'])equal('art/watch/sound/'+n+'.mp3',file('watch/music/'+n+'.mp3'));
  for(const f of ['classic.html','legacy.html','platform/index.html']){
    const s=read(file(f));assert(s.includes('url=/')&&!s.includes('index.js'),f);
  }
  assert(!existsSync(file('platform/office-lobby-background.png')));
  assert(read(file('campus.html')).includes('globalThis.O99_FACES='+JSON.stringify(faces)));
  assert(read(file('studio.html')).includes('data-scene="staff"'));
  assert(read(file('index.html')).includes('/studio.html'));
  assert(read(file('combat-sound.js'))===soundBank,'Outdated foley bank');
  const campus=read(file('campus.html')),studio=read(file('studio.html')),mixer=read(file('studio-sound.js'));
  assert(studio.includes('src="/studio-sound.js"')&&!studio.includes('/combat-sound.js'));
  assert(proof.files['studio-sound.js']&&mixer.includes(guestTracks.fx)&&!mixer.includes(guestTracks.score));
  assert(campus.includes('location.hash==="#choose"')&&campus.includes('get("choose")==="1"'));
  for(const page of ['index.html','moba/index.html'])assert(read(file(page)).includes('/campus.html#choose'),page);
  for(const [key,track] of Object.entries(guestTracks)){
    const encoded=globalThis.O99_SOUND[key];
    assert(proof.files[track]&&raw(file(track)).toString('base64')===encoded,track);
    assert(docs.includes(encoded)&&campus.includes(track)&&!campus.includes(encoded)&&!mixer.includes(encoded),track);
  }
  assert(!read(file('moba/index.html')).includes('combat-sound.js'),'Do not download the sound bank in the lobby');
  assert(read(file('moba/app.mjs')).includes('/combat-sound.js'),'Missing on-demand match sound bank');
  assert(!read(file('play.html')).includes('combat-sound.js'));
  assert(read(file('play.html')).includes('--watch'));
  assert(read(file('moba-play.html')).includes('--moba'));
  assert(!read(file('quality.js')).includes('classic'));
  for(const [f,expected]of Object.entries(proof.files)){
    assert(file(f).startsWith(dir+path.sep));
    assert.equal(hash(file(f)),expected,f);
  }
  const packs=new Set(),parts=new Set();
  const shared={font:['IslandSans.ttf'],rigs:['machines.glb','plates.glb'],wild:['distance.glb','field.glb'],
    shared:['gear.glb','squad.glb','terrace.png']};
  const exhibits={cast:['watch.glb'],world:['details.glb','district.glb','kit.glb','props.glb']};
  // Older exports keep the shared rigs and terrain in the original two exhibits.
  const groups=proof.matches?{...exhibits,...shared}:{font:shared.font,
    cast:[...exhibits.cast,...shared.rigs],world:[...exhibits.world,...shared.wild,...shared.shared]};
  if(proof.gallery){
    assert(read(file('studio.html')).includes('window.office99Gallery='+JSON.stringify(proof.gallery)+'</script>'));
    assert(read(file('moba-play.html')).includes('window.islandAudioFallback=true;'));
  }
  if(proof.matches){
    assert(proof.gallery,'Split matches require the shared gallery packs');
    assert.deepEqual(Object.keys(proof.matches).sort(),Object.values(proof.catalog).map(t=>t.moba.file).sort());
    assert(read(file('moba-play.html')).includes('window.office99Matches='+JSON.stringify(proof.matches)+'</script>'),'Stale MOBA pack index');
  }
  for(const [i,tier]of ['studio','balanced','light'].entries()){
    const stats=proof.tiers[tier];
    assert.equal(stats.head,[16,24,32][i]);
    assert.equal(stats.grid.head,stats.head/1000);
    assert.equal(stats.grid.eye,stats.head/2000);
    assert.deepEqual(stats.verification.problems,[]);
    assert.deepEqual(stats.watch.issues,[]);
    assert.deepEqual(stats.impacts.issues,[]);
    assert.equal(stats.impacts.tier,tier);
    assert.equal(stats.impacts.pieces,236);
    assert(stats.impacts.poses>=9000 && stats.impacts.footDrift<.00001);
    for(const [key,num] of Object.entries({'moba/gear':80,'nightshift/display':80,'survival/plates':60,'moba/masonry':16})){
      assert.equal(stats.wear[key][0],num);
      if(tier==='studio')assert.equal(nodes('client/'+key+'.glb').length,num);
    }
    assert.equal(stats.watch.tools,tools.length);
    assert.equal(stats.verification.hero_casts,30);
    assert.equal(stats.verification.aim_previews,30);
    assert.equal(stats.verification.basic_tracks,30);
    assert(stats.verification.batches>=147);
    assert(stats.verification.gallery_scenarios>=60);
    assert.equal(stats.verification.heroes.portrait,stats.grid.portrait);
    const assetsByGroup={};
    for(const k of ['index','pve','moba']){
      const {file:name,sha256,included}=proof.catalog[tier][k];
      assert.equal(proof.files[name],sha256);
      assert(!included.includes('staff.glb'));
      assert.equal(included.includes('crew.glb'),k==='index');
      assert.equal(included.includes('squad.glb'),k!=='pve');
      assert.equal(included.includes('kit.glb'),k!=='moba');
      if(proof.gallery&&k==='index'){
        const exhibit=proof.gallery[name];
        assert.deepEqual(Object.keys(exhibit).sort(),Object.keys(groups).sort());
        const entries=unpack(raw(file(name)));
        assert([...entries.keys()].some(f=>f.includes('/crew.glb-')));
        for(const [group,{file:part,bytes}] of Object.entries(exhibit)){
          assert.equal(part,'gallery-'+group+'-'+proof.files[part].slice(0,20)+'.bin');
          const data=raw(file(part)),extra=unpack(data);
          assert.equal(bytes,data.length);
          assert.equal(bytes,proof.bytes[part]);
          const assets=assetsByGroup[group]=[...extra.keys()];
          assert.deepEqual(assets.map(k=>path.basename(k).split('-')[0]).sort(),[...groups[group]].sort(),part);
          for(const key of extra.keys()){
            assert(key.startsWith('.godot/imported/')&&!entries.has(key),key);
            entries.set(key,extra.get(key));
          }
          parts.add(part);
        }
        for(const model of included)assert([...entries.keys()].some(key=>key.includes('/'+model+'-')),model);
      }
      if(proof.matches&&k==='moba'){
        const info=proof.matches[name];
        const exhibit=proof.gallery[proof.catalog[tier].index.file];
        assert.deepEqual(Object.keys(info).sort(),Object.keys(shared).sort());
        const main=raw(file(name)),entries=new Set(unpack(main).keys());
        assert.equal(main.length,proof.catalog[tier].moba.bytes);
        assert.equal(main.length,proof.bytes[name]);
        for(const group of Object.keys(shared)){
          // Compare against the validated exhibit for this exact tier; both
          // references must point to the same content-addressed bytes.
          assert.deepEqual(info[group],exhibit[group],name+' mismatched '+group);
          for(const key of assetsByGroup[group]){
            assert(!entries.has(key),name+' duplicate '+key);
            entries.add(key);
          }
        }
        for(const model of included)assert([...entries].some(key=>key.includes('/'+model+'-')),model);
      }
      packs.add(name);
    }
  }
  assert.deepEqual(readdirSync(dir).filter(f=>f.startsWith('gallery-')).sort(),[...parts].sort());
  assert.equal(packs.size,9);
  assert.deepEqual(readdirSync(dir).filter(f=>f.endsWith('.pck')).sort(),[...packs].sort());
  return {...record,packs:packs.size,verified:Object.keys(proof.files).length};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log('ART_OK',checkArt(process.argv[2]));
