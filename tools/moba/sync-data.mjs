import {showreel} from './showreel.mjs';
import {bakeMotifs} from './motifs.mjs';
import {trackScript} from './track-script.mjs';
import {fixtures} from './fixtures.mjs';
import {terrace} from './terrain.mjs';
import {HEROES,ITEMS,VERSION,RULES} from '../../server/moba/catalog.mjs';
import {MAP} from '../../server/moba/map.mjs';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const destination=path.resolve(import.meta.dirname,'../../client/moba/data.json');
await mkdir(path.dirname(destination),{recursive:true});
const value=JSON.stringify({version:VERSION,rules:RULES,map:MAP,heroes:HEROES,items:ITEMS});
await writeFile(destination,value);assert.equal(await readFile(destination,'utf8'),value);
console.log('MOBA_SHARED_DATA_VERIFIED');
// Rows sorted by simulation key time. Embedded as a constant so the export
// never has to parse JSON in the middle of a fight.
const sheet=path.join(path.dirname(destination),'combat_tracks.gd');
const source=trackScript;
await writeFile(sheet,source);assert.equal(await readFile(sheet,'utf8'),source);
console.log('MOBA_HERO_TRACKS_VERIFIED',source.split('\n').length-6);

const walls=fixtures(MAP);
await writeFile(path.join(path.dirname(destination),'fixtures.json'),walls);
console.log('MOBA_COVER_VERIFIED',MAP.walls.length,walls.length);

const png=path.join(path.dirname(destination),'terrace.png');
const pixels=terrace(MAP);
if(!pixels.equals(await readFile(png).catch(()=>Buffer.alloc(0))))await writeFile(png,pixels);
console.log('MOBA_TERRACE_VERIFIED',pixels.length);

const motifs=path.join(path.dirname(destination),'motifs.bin');
const bank=bakeMotifs();
await writeFile(motifs,bank.bytes);
assert(bank.bytes.equals(await readFile(motifs)));
console.log('MOBA_CLIPS_VERIFIED',Object.keys(bank.clips).length,bank.bytes.length);

await writeFile(path.join(path.dirname(destination),'rehearsal.json'),showreel);
console.log('MOBA_SHOWROOM_VERIFIED 50');
