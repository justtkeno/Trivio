import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { request, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { precompressedAssets } from '../src/server/precompressed';

const JS = 'console.log("hello");'.repeat(200);
let dir: string, server: Server, port: number;

beforeAll(async () => {
  dir = mkdtempSync(join(tmpdir(), 'trivio-pre-'));
  mkdirSync(join(dir, 'assets'));
  writeFileSync(join(dir, 'assets/app-abc.js'), JS);
  writeFileSync(join(dir, 'assets/app-abc.js.br'), brotliCompressSync(JS));
  writeFileSync(join(dir, 'assets/app-abc.js.gz'), gzipSync(JS));
  writeFileSync(join(dir, 'assets/plain-abc.css'), 'body{}');
  const app = express();
  app.use(precompressedAssets(dir));
  app.use(express.static(dir));
  await new Promise<void>((r) => { server = app.listen(0, () => r()); });
  port = (server.address() as { port: number }).port;
});
afterAll(() => { server.close(); rmSync(dir, { recursive: true, force: true }); });

/** The raw response (no automatic decoding). */
const get = (path: string, encoding?: string) => new Promise<{ status: number; headers: Record<string, unknown>; body: Buffer }>((resolve, reject) => {
  const req = request({ port, path, headers: encoding ? { 'accept-encoding': encoding } : {} }, (res) => {
    const chunks: Buffer[] = [];
    res.on('data', (c) => chunks.push(c)).on('end', () => resolve({ status: res.statusCode!, headers: res.headers, body: Buffer.concat(chunks) }));
  });
  req.on('error', reject).end();
});

describe('precompressed build files', () => {
  it('sends the brotli copy to browsers that take it, with the script type', async () => {
    const r = await get('/assets/app-abc.js', 'gzip, deflate, br');
    expect(r.headers['content-encoding']).toBe('br');
    expect(String(r.headers['content-type'])).toMatch(/javascript/);
    expect(r.headers.vary).toMatch(/Accept-Encoding/);
    expect(r.headers['cache-control']).toMatch(/immutable/);
    expect(r.body.length).toBeLessThan(JS.length / 5);
  });

  it('falls back to gzip, then to the plain file', async () => {
    expect((await get('/assets/app-abc.js', 'gzip')).headers['content-encoding']).toBe('gzip');
    const plain = await get('/assets/app-abc.js');
    expect(plain.headers['content-encoding']).toBeUndefined();
    expect(plain.body.toString()).toBe(JS);
  });

  it('leaves files without a compressed copy, and unknown paths, to the next handler', async () => {
    const css = await get('/assets/plain-abc.css', 'br');
    expect(css.headers['content-encoding']).toBeUndefined();
    expect(css.body.toString()).toBe('body{}');
    expect((await get('/assets/../assets/app-abc.js', 'br')).status).not.toBe(500);
    expect((await get('/assets/missing.js', 'br')).status).toBe(404);
  });
});
