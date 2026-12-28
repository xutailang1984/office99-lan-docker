/** Optional HTTP delivery for a verified Web export. Never cache API replies or save data. */
import {readFile,realpath,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {gzip} from 'node:zlib';
import {promisify} from 'node:util';
import assert from 'node:assert/strict';
const compress=promisify(gzip);
// Only packaged public assets are eligible. In particular, never cache a data
// directory, the build manifest itself, or an arbitrary file under the web root.
const engine=/^(?:gallery-(?:cast|world)-[0-9a-f]{20}\.bin|index\.wasm|(?:index|pve|moba)(?:-(?:balanced|light))?\.pck)$/;
const sharedPart=/^gallery-(?:font|rigs|wild|shared)-([0-9a-f]{20})\.bin$/;
const webAsset=/^(?:(?:platform|moba|portraits)\/(?:[\w-]+\/)*)?[\w.-]+\.(?:html|m?js|css|svg|png|webp|mp4)$/;
const webConfig=/^platform\/(?:[\w-]+\/)*[\w.-]+\.json$/;
const soundAsset=/^(?:watch\/(?:bank\.json|desk\.bin|music\/[\w-]+\.mp3)|campus-(?:fx|score)\.mp3)$/;
const compressible=/\.(?:html|m?js|css|json|svg|wasm)$/;
const acceptsGzip=header=>{
  let fallback=false;
  for(const part of (header||'').toLowerCase().split(',')){
    const [algorithm,...params]=part.trim().split(';');
    const value=params.map(p=>p.trim()).find(p=>p.startsWith('q='));
    const ok=value===undefined||Number(value.slice(2))>0;
    if(algorithm.trim()==='gzip')return ok;
    if(algorithm.trim()==='*')fallback=ok;
  }
  return fallback;
};

export async function previewDelivery(directory,proof){
  const files=new Map();
  const root=await realpath(directory);
  for(const [name,digest] of Object.entries(proof.files)){
    const part=sharedPart.exec(name);
    if(!part&&!engine.test(name)&&!webAsset.test(name)&&!webConfig.test(name)&&!soundAsset.test(name))continue;
    const full=path.join(directory,name);
    assert.equal(await realpath(full),path.join(root,name),'Unexpected asset link: '+name);
    const info=await stat(full),buf=await readFile(full);
    assert.equal(createHash('sha256').update(buf).digest('hex'),digest,name);
    // Compress once at startup. Already encoded images, packs and videos stay on disk.
    const zip=compressible.test(name)?await compress(buf,{level:4}):null;
    const zipped=zip&&zip.length<buf.length?zip:null;
    const fingerprinted=!!part&&digest.startsWith(part[1]);
    files.set(full,{digest,zipped,fingerprinted,size:buf.length,mtimeMs:info.mtimeMs,ctimeMs:info.ctimeMs,ino:info.ino});
  }
  return (req,res,file,info,type)=>{
    if(req.method!=='GET'&&req.method!=='HEAD')return false;
    const cached=files.get(file);
    if(!cached||info.size!==cached.size||info.ino!==cached.ino||info.mtimeMs!==cached.mtimeMs||info.ctimeMs!==cached.ctimeMs)return false;
    const zip=cached.zipped&&acceptsGzip(req.headers['accept-encoding']);
    // Byte ranges need a strong validator. Other assets share a weak validator
    // between gzip and identity representations of the same verified contents.
    const tag='"'+cached.digest+'"';
    res.setHeader('ETag',type==='video/mp4'?tag:'W/'+tag);
    // Only content-addressed references in a verified export can skip validation.
    // Old bookmarks, HTML and requests crossing a deployment still revalidate.
    const query=req.url.slice(req.url.indexOf('?'));
    const pinned=cached.fingerprinted||(query==='?v='+cached.digest&&/\.(?:m?js|css|webp|png|svg)$/.test(file));
    res.setHeader('Cache-Control',pinned?'private, max-age=31536000, immutable':'private, no-cache, must-revalidate');
    if(cached.zipped)res.setHeader('Vary','Accept-Encoding');
    if(req.headers['if-none-match']?.split(',').some(x=>x.trim().replace(/^W\//,'')===tag||x.trim()==='*')){
      res.writeHead(304);res.end();return true;
    }
    if(!zip)return false;
    res.writeHead(200,{'Content-Type':type,'Content-Length':cached.zipped.length,'Content-Encoding':'gzip'});
    res.end(req.method==='HEAD'?undefined:cached.zipped);
    return true;
  };
}
