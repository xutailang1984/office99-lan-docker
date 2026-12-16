import {preview,released} from './phone.mjs';
const local=await preview('127.0.0.1',{check:true});
try{
 console.log('loopback',local.port,'QR',local.qr);
 process.env.TEST_PAGE=local.url;
 process.env.LINEUP_RUN??='mobile-web';
 await import('./adapter.mjs');
}finally{
 await local.close();
 console.log('closed',local.port,await released(local.port));
}
