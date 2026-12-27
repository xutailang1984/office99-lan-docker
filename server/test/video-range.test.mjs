import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createGameServer } from '../server.mjs';

test('lobby MP4 supports probing and seeking without changing other assets', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'office99-video-'));
  const webRoot = path.join(root, 'web');
  let server;
  t.after(async () => {
    await server?.stop();
    assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
    assert(path.basename(root).startsWith('office99-video-'));
    await rm(root, { recursive: true });
    await assert.rejects(stat(root), { code: 'ENOENT' });
  });
  const bytes = Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 254, 255]);
  await mkdir(webRoot);
  await writeFile(path.join(webRoot, 'reel.mp4'), bytes);
  await writeFile(path.join(webRoot, 'empty.mp4'), '');
  await writeFile(path.join(webRoot, 'sound.bin'), bytes);
  await writeFile(path.join(webRoot, 'candidate.json'), '{"files":{}}');
  server = await createGameServer({
    host: '127.0.0.1', port: 0, platform: false, webRoot, cacheWeb: true,
    saveFile: path.join(root, 'data', 'save.json'),
  });
  t.diagnostic(`Isolated MP4 fixture ${path.basename(root)} on loopback port ${server.port}`);
  const load = async (range, { file = 'reel.mp4?v=1', method = 'GET', headers = {} } = {}) => {
    const response = await fetch(`http://127.0.0.1:${server.port}/${file}`, {
      method, headers: range ? { ...headers, Range: range } : headers, signal: AbortSignal.timeout(5000),
    });
    const body = Buffer.from(await response.arrayBuffer());
    if (file.includes('.mp4')) assert.equal(response.headers.get('accept-ranges'), 'bytes');
    assert.equal(response.headers.get('content-length'), String(method === 'HEAD' ? bytes.length : body.length));
    return { body, status: response.status, headers: response.headers };
  };
  for (const [range, first, last] of [
    ['bytes=0-1', 0, 1], ['bytes=4-4', 4, 4], ['bytes=5-', 5, 9],
    ['bytes=-2', 8, 9], ['bytes=7-99', 7, 9], ['bytes=-100', 0, 9],
  ]) {
    const { status, headers, body } = await load(range);
    assert.equal(status, 206, range);
    assert.equal(headers.get('content-type'), 'video/mp4');
    assert.equal(headers.get('content-range'), `bytes ${first}-${last}/10`);
    assert.deepEqual(body, bytes.subarray(first, last + 1));
  }
  for (const range of ['bytes=10-', 'bytes=-0', 'bytes=8-2', 'bytes=999999999999999999999-']) {
    const { status, headers, body } = await load(range);
    assert.equal(status, 416, range);
    assert.equal(headers.get('content-range'), 'bytes */10');
    assert.equal(body.length, 0);
  }
  const empty = await load('bytes=0-', { file: 'empty.mp4' });
  assert.equal(empty.status, 416);
  assert.equal(empty.headers.get('content-range'), 'bytes */0');
  for (const range of [undefined, 'bytes=-', 'items=1-2', 'bytes=0-1,4-6', 'bytes=abc']) {
    const { status, headers, body } = await load(range);
    assert.equal(status, 200);
    assert.equal(headers.get('content-range'), null);
    assert.deepEqual(body, bytes);
  }
  const conditional = await load('bytes=1-2', { headers: { 'If-Range': '"old"' } });
  assert.equal(conditional.status, 200);
  assert.deepEqual(conditional.body, bytes);
  for (const range of [undefined, 'bytes=0-1']) {
    const head = await load(range, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(head.headers.get('content-type'), 'video/mp4');
    assert.equal(head.headers.get('content-range'), null);
    assert.equal(head.body.length, 0);
  }
  const other = await load('bytes=1-2', { file: 'sound.bin' });
  assert.equal(other.status, 200);
  assert.equal(other.headers.get('accept-ranges'), null);
  assert.equal(other.headers.get('content-range'), null);
  assert.deepEqual(other.body, bytes);
});
