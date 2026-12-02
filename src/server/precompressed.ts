import { existsSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import type { RequestHandler } from 'express';

/**
 * Serves the build's own compressed copies of scripts and styles (`.br` / `.gz`, written next to each file by the
 * `precompress` plugin in vite.config.ts) to browsers that accept them. They're made once at build time at the
 * highest setting, so the server spends nothing per request: the main script goes over the wire at about a quarter
 * of its size, which is most of the wait for the first screen on a slow phone connection.
 *
 * Only files listed at startup are served this way (a fixed set, so no path from a request ever reaches the disk).
 */
export function precompressedAssets(clientDir: string): RequestHandler {
  const dir = join(clientDir, 'assets');
  const files = existsSync(dir) ? new Set(readdirSync(dir)) : new Set<string>();
  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    const name = req.path.slice('/assets/'.length);
    if (!req.path.startsWith('/assets/') || name.includes('/') || !files.has(name)) return next();
    const accepts = String(req.headers['accept-encoding'] ?? '');
    const enc = /\bbr\b/.test(accepts) && files.has(`${name}.br`) ? 'br' : /\bgzip\b/.test(accepts) && files.has(`${name}.gz`) ? 'gzip' : null;
    res.setHeader('Vary', 'Accept-Encoding');
    if (!enc) return next();
    res.setHeader('Content-Encoding', enc);
    res.type(extname(name)); // the original file's type, not the compressed copy's
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(join(dir, `${name}${enc === 'br' ? '.br' : '.gz'}`), (err) => { if (err) next(err); });
  };
}
