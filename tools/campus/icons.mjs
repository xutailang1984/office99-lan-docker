import {compile} from './build.mjs';
import {local,work} from './chrome.mjs';
import fs from 'node:fs';
const source=await compile('icons.js',false);
await local(async p=>{
 await p.setContent('<!DOCTYPE html><meta charset="utf-8"><canvas width=192 height=192></canvas>');
 await p.addScriptTag({content:source});
 const faces=await p.evaluate(()=>portraits());
 fs.writeFileSync(work+'/faces.json',JSON.stringify(faces));
 console.log(Object.keys(faces),JSON.stringify(faces).length);
},'faces');
