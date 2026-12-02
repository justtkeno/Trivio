import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Writes a brotli and a gzip copy next to every script and stylesheet, once, at the highest setting.
 * The server sends them to browsers that accept them (src/server/precompressed.ts), at no cost per request.
 */
function precompress(): Plugin {
  return {
    name: 'trivio-precompress',
    apply: 'build',
    enforce: 'post',
    // After the files are written: Vite still adjusts scripts while generating the bundle, so compress the final files.
    writeBundle(options, bundle) {
      for (const name of Object.keys(bundle)) {
        if (!/^assets\/.*\.(js|css|svg)$/.test(name)) continue;
        const path = join(options.dir!, name);
        const raw = readFileSync(path);
        if (raw.length < 1024) continue;
        writeFileSync(`${path}.br`, brotliCompressSync(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 11, [constants.BROTLI_PARAM_SIZE_HINT]: raw.length } }));
        writeFileSync(`${path}.gz`, gzipSync(raw, { level: 9 }));
      }
    },
  };
}

/**
 * The fonts the home screen draws with, fetched with the page instead of after the stylesheet asks for them.
 * Without this the first screen showed in a stand-in font and then jumped when these arrived (subtitles wrapped
 * onto a second line and the choices shrank).
 */
const FIRST_SCREEN_FONTS = [/ibm-plex-sans-condensed-latin-400-normal/, /ibm-plex-sans-condensed-latin-700-normal/];
function preloadFonts(): Plugin {
  return {
    name: 'trivio-preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => f.endsWith('.woff2') && FIRST_SCREEN_FONTS.some((re) => re.test(f)));
        return files.map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' }, injectTo: 'head' as const }));
      },
    },
  };
}

export default defineConfig({
  root: 'src/client',
  plugins: [react(), precompress(), preloadFonts()],
  build: { outDir: '../../dist/client', emptyOutDir: true },
  server: {
    port: 5173,
    proxy: { '/socket.io': { target: 'http://localhost:3000', ws: true }, '/api': 'http://localhost:3000' },
  },
  test: { root: '.', include: ['tests/**/*.test.ts'] },
} as any);
