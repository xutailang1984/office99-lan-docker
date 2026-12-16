/** Optional HTTP delivery for a verified Web export. Never cache API replies or save data. */
import {readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {gzip} from 'node:zlib';
import {promisify} from 'node:util';
import assert from 'node:assert/strict';
const compress=promisify(gzip);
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
  for(const [name,digest] of Object.entries(proof.files)){
    if(!/^(campus\.html|index\.(wasm|js)|(?:index|pve|moba)(?:-(?:balanced|light))?\.pck)$/.test(name))continue;
    const full=path.join(directory,name);
    const info=await stat(full),buf=await readFile(full);
    assert.equal(createHash('sha256').update(buf).digest('hex'),digest);
    // PCKs are already compressed; keep only the much smaller engine bytes.
    const zipped=name.endsWith('.pck')?null:await compress(buf,{level:4});
    files.set(full,{digest,zipped,size:buf.length,mtimeMs:info.mtimeMs,ino:info.ino});
  }
  return (req,res,file,info,type)=>{
    if(req.method!=='GET'&&req.method!=='HEAD')return false;
    const cached=files.get(file);
    if(!cached||info.size!==cached.size||info.ino!==cached.ino||info.mtimeMs!==cached.mtimeMs)return false;
    const zip=cached.zipped&&acceptsGzip(req.headers['accept-encoding']);
    const tag='W/"'+cached.digest+'"';
    res.setHeader('ETag',tag);
    res.setHeader('Cache-Control','private, no-cache, must-revalidate');
    if(cached.zipped)res.setHeader('Vary','Accept-Encoding');
    if(req.headers['if-none-match']?.split(',').some(x=>x.trim()===tag||x.trim()==='*')){
      res.writeHead(304);res.end();return true;
    }
    if(!zip)return false;
    res.writeHead(200,{'Content-Type':type,'Content-Length':cached.zipped.length,'Content-Encoding':'gzip'});
    res.end(req.method==='HEAD'?undefined:cached.zipped);
    return true;
  };
}
