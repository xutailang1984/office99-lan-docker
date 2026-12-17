/** A retired playtest port may forward bookmarks, never game traffic or credentials. */
import {createServer} from 'node:http';
import {isIPv4} from 'node:net';
import {pathToFileURL} from 'node:url';

const garden = new Set(['choose','mode','hero','zone','demo','subject','route','camp','layer','shot']);
const room = new Set(['view','id','action','closeup']);
const bookmark = (requestUrl, origin) => {
  const from = new URL(requestUrl, 'http://localhost/');
  const dest = new URL('/', origin);
  let keys;
  switch (from.pathname.toLowerCase()) {
    case '/campus.html':
    case '/office99-campus.html':
      dest.pathname = '/campus.html';
      keys = garden;
      break;
    case '/studio.html':
    case '/office99-studio.html':
      dest.pathname = '/studio.html';
      keys = room;
      break;
    case '/moba':
    case '/moba/':
    case '/moba/index.html':
      dest.pathname = '/moba/index.html';
      break;
  }
  if (keys) {
    for (const key of keys) {
      const value = from.searchParams.get(key);
      if (value && /^[a-z0-9_-]{1,36}$/i.test(value)) dest.searchParams.set(key,value);
    }
  }
  return dest.href;
};

export function createRedirect(origin) {
  const target = new URL(origin);
  if (target.protocol !== 'http:' || target.port !== '8199' || !isIPv4(target.hostname) ||
      !/^(?:127\.|10\.|172\.(?:1[6-9]|2\d|3[01])\.|192\.168\.)/.test(target.hostname) ||
      origin !== target.origin) throw Error('Expected http://<LAN IPv4>:8199');
  const server = createServer((req,res) => {
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Content-Length','0');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(410,{'Connection':'close'}).end();
      return;
    }
    try {
      // The configured target is independent of Host, Referer and request parameters.
      res.writeHead(302,{Location:bookmark(req.url,origin)}).end();
    } catch {
      res.writeHead(400).end();
    }
  });
  server.on('upgrade',(_req,socket)=>socket.end('HTTP/1.1 410 Gone\r\nConnection: close\r\n\r\n'));
  return server;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const server = createRedirect(process.env.OFFICE99_REDIRECT_ORIGIN);
  server.listen(8090, '0.0.0.0', () => console.log('Office99 bookmark redirects ready'));
  process.once('SIGTERM', () => server.close());
}
