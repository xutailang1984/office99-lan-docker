import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../../docs/lineup/assets/sound.js';

// Keep the bank and the Web Audio mixer identical to the standalone garden.
// No score, demo timelines or additional audio fetch in the network client.
const {fx,index}=globalThis.O99_SOUND;
assert.equal(Object.keys(index).length,64);
const mixer=readFileSync(new URL('../../docs/lineup/foley.js',import.meta.url),'utf8');
const controls=readFileSync(new URL('./sound-controls.js',import.meta.url),'utf8');
export const soundBank='globalThis.O99_SOUND='+JSON.stringify({index,fx})+';\n'+mixer+'\n'+controls;
