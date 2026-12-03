#!/usr/bin/env node
/**
 * Draws the art for the image avatar frames into src/client/public/frames/*.webp (run `npm run frames`).
 * Everything is generated here from noise and simple shapes, so the art is Trivio's own and easy to tweak.
 *
 * Geometry: each image covers the avatar plus a quarter of its size on every side (CSS `inset: -25%`). In the units
 * used below the avatar's edge is at radius 1 and the image's edge at radius 1.5; angle 0 points right and grows
 * clockwise (screen y points down), so the top is -PI/2.
 *
 * Images are either colour art, or masks (white, only the alpha matters) that CSS fills with the player's colour.
 * Sprite sheets hold their frames side by side, played with `steps()` in accounts.css.
 */
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../src/client/public/frames/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const SS = 3; // drawn this many times larger, then scaled down: smooth edges

// ---------- small math ----------
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const gauss = (d, w) => Math.exp(-(d * d) / (w * w));
function ramp(stops, t) {
  t = clamp(t);
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) { const [p0, c0] = stops[i - 1], [p1, c1] = stops[i]; return mix3(c0, c1, (t - p0) / (p1 - p0 || 1)); }
  }
  return stops[stops.length - 1][1];
}
/** Paint `top` over `bottom` (straight alpha). */
function over(top, bottom) {
  if (!bottom) return top;
  if (!top) return bottom;
  const a = top[3] + bottom[3] * (1 - top[3]);
  if (a <= 0) return null;
  const ch = (i) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a;
  return [ch(0), ch(1), ch(2), a];
}
/** Light added on top (glows): brightens and makes more opaque. */
function add(base, glow, k) {
  if (k <= 0) return base;
  const b = base ?? [0, 0, 0, 0];
  const a = clamp(b[3] + k * (1 - b[3]));
  const w = k / Math.max(a, 1e-4);
  return [clamp(b[0] * b[3] / a + glow[0] * w), clamp(b[1] * b[3] / a + glow[1] * w), clamp(b[2] * b[3] / a + glow[2] * w), a];
}

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Smooth 3D value noise in 0..1. */
function noise(seed) {
  const r = rng(seed);
  const p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  const perm = new Uint8Array(512).map((_, i) => p[i & 255]);
  const val = Float32Array.from({ length: 256 }, () => r());
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const h = (x, y, z) => val[perm[perm[perm[x & 255] + (y & 255)] + (z & 255)]];
  return (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const u = fade(x - xi), v = fade(y - yi), w = fade(z - zi);
    return mix(
      mix(mix(h(xi, yi, zi), h(xi + 1, yi, zi), u), mix(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v),
      mix(mix(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), mix(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v), w);
  };
}
function fbm(n, x, y, z, oct = 4) {
  let s = 0, a = 0.5, f = 1, norm = 0;
  for (let i = 0; i < oct; i++) { s += a * n(x * f + i * 17.3, y * f, z * f); norm += a; a *= 0.5; f *= 2.03; }
  return s / norm;
}
/** Noise that wraps around the ring with no seam: `k` sets how many features fit round it, `z` moves along the radius. */
const around = (n, th, k, z, oct = 4, dx = 0) => fbm(n, Math.cos(th) * k + dx, Math.sin(th) * k, z, oct);

// ---------- drawing ----------
const sizes = [];
/**
 * Draw an image (or a sprite sheet of `frames` frames side by side), each frame `px` square.
 * `fn` gets the point (x, y, r, th) and time t (0..1 over the loop) and returns [r, g, b, a] (0..1),
 * a number (alpha only, for masks), or null for nothing.
 */
async function draw(name, { px = 160, frames = 1, quality = 78, mask = false }, fn) {
  const W = px * SS, row = W * frames, buf = Buffer.alloc(row * W * 4);
  for (let f = 0; f < frames; f++) {
    const t = f / frames;
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const x = ((i + 0.5) / W - 0.5) * 3, y = ((j + 0.5) / W - 0.5) * 3;
      let c = fn({ x, y, r: Math.hypot(x, y), th: Math.atan2(y, x), t, f });
      const k = (j * row + f * W + i) * 4;
      if (mask) { buf[k] = buf[k + 1] = buf[k + 2] = 255; buf[k + 3] = Math.round(clamp(typeof c === 'number' ? c : c ? c[3] : 0) * 255); continue; }
      if (c == null) continue;
      if (typeof c === 'number') c = [1, 1, 1, c];
      for (let q = 0; q < 4; q++) buf[k + q] = Math.round(clamp(c[q]) * 255);
    }
  }
  const file = `${OUT}${name}.webp`;
  await sharp(buf, { raw: { width: row, height: W, channels: 4 } })
    .resize(px * frames, px, { kernel: 'lanczos3' })
    .webp({ quality, alphaQuality: mask ? 70 : 85, effort: 6, smartSubsample: true })
    .toFile(file);
  const size = statSync(file).size;
  sizes.push([name, size]);
  console.log(`${name}.webp`.padEnd(22), `${frames > 1 ? `${frames} frames` : ''}`.padEnd(10), `${(size / 1024).toFixed(1)} KB`);
}

/** A twinkle: a bright dot with four long points and four short ones. */
function glint(dx, dy, s) {
  const core = gauss(Math.hypot(dx, dy), 0.025 * s);
  const arm = (a, b, len) => gauss(a, 0.008 * s) * Math.exp(-Math.abs(b) / (len * s));
  const u = (dx + dy) * Math.SQRT1_2, v = (dx - dy) * Math.SQRT1_2;
  return clamp(core + arm(dx, dy, 0.05) + arm(dy, dx, 0.05) + 0.5 * (arm(u, v, 0.022) + arm(v, u, 0.022)));
}
/** A glowing head with a tail that fades out behind it, on the circle of radius `r0`, head at the top. dir 1 = moving clockwise. */
function comet(p, { r0, head, width, len, dir = 1, track = 0 }) {
  const d = angDiff(p.th, -Math.PI / 2) * dir; // < 0 behind the head
  const hx = 0, hy = -r0;
  let a = Math.max(gauss(Math.hypot(p.x - hx, p.y - hy), head), track * smooth(0.012, 0.004, Math.abs(p.r - r0)));
  if (d < 0 && d > -len) { const k = 1 + d / len; a = Math.max(a, gauss(p.r - r0, width * (0.35 + 0.65 * k)) * k ** 1.6); }
  return clamp(a);
}

// ---------- the frames ----------

// Inferno: flames rising off the avatar, an 8-frame loop.
{
  const n = noise(11), m = noise(12);
  await draw('inferno', { px: 96, frames: 8, quality: 50 }, ({ r, th, t }) => {
    const u = (r - 1.0) / 0.5;
    if (u < -0.02) return null;
    const rise = (tt) => around(n, th, 2.6, u * 2.3 - tt * 2.3, 4);
    const v = rise(t) * (1 - t) + rise(t - 1) * t; // cross-fade: the loop has no jump
    const reach = around(m, th, 1.7, 0.5, 3);
    const heat = v * 1.35 - u * (1.5 - reach * 0.9) + 0.1;
    const a = smooth(0.12, 0.3, heat) * smooth(0.0, 0.06, u);
    if (a <= 0.002) return null;
    const c = ramp([[0, [0.5, 0.03, 0.02]], [0.3, [0.9, 0.2, 0.03]], [0.55, [1, 0.5, 0.07]], [0.78, [1, 0.8, 0.28]], [1, [1, 0.97, 0.8]]], smooth(0.14, 0.9, heat));
    return [...c, a];
  });
}

// Frost: a crown of ice crystals, plus glints that wander from tip to tip.
{
  const r = rng(21), spikes = [];
  for (let i = 0; i < 20; i++) spikes.push({ a: ((i + r() * 0.6) / 20) * TAU, w: 0.1 + r() * 0.07, L: 0.17 + r() * 0.25 });
  for (let i = 0; i < 26; i++) spikes.push({ a: r() * TAU, w: 0.05 + r() * 0.05, L: 0.07 + r() * 0.12 });
  const BASE = 1.05;
  await draw('frost', { px: 176, quality: 80 }, ({ r: rr, th }) => {
    if (rr < 1.035) return null;
    const q = rr - BASE;
    let best = null, h = 0.05;
    for (const s of spikes) {
      const ad = Math.abs(angDiff(th, s.a));
      if (ad >= s.w) continue;
      const hh = s.L * (1 - ad / s.w);
      if (hh > h) { h = hh; best = { s, ad, side: Math.sign(angDiff(th, s.a)) }; }
    }
    if (q > h) return null;
    let edge = h - q;
    let c = [0.66, 0.86, 1];
    if (best) {
      const { s, ad, side } = best;
      edge = Math.min(edge, (s.w * (1 - Math.max(q, 0) / s.L) - ad) * rr);
      c = side > 0 ? [0.84, 0.95, 1] : [0.5, 0.74, 0.95];
      c = mix3(c, [1, 1, 1], clamp(q / s.L) * 0.5);
      if (ad / s.w < 0.06) c = mix3(c, [1, 1, 1], 0.75);
    }
    c = mix3(c, [0.18, 0.47, 0.82], smooth(0.028, 0.004, edge) * 0.85);
    return [...c, smooth(1.035, 1.05, rr)];
  });
  const tips = spikes.slice(0, 20).sort((a, b) => b.L - a.L).slice(0, 7).map((s) => ({ x: Math.cos(s.a) * (BASE + s.L * 0.92), y: Math.sin(s.a) * (BASE + s.L * 0.92) }));
  await draw('frost-glint', { px: 128, frames: 8, quality: 75 }, ({ x, y, f }) => {
    let a = 0;
    tips.forEach((g, j) => {
      const age = (f - Math.round((j * 8) / tips.length) + 8) % 8;
      const b = [1, 0.55, 0.2][age] ?? 0;
      if (b) a = Math.max(a, glint(x - g.x, y - g.y, 1.4) * b);
    });
    return a ? [mix(0.75, 1, a), mix(0.9, 1, a), 1, a] : null;
  });
}

// Nebula: swirling violet and blue gas with stars; a second, sparser star layer turns the other way and twinkles.
{
  const n = noise(31), m = noise(32), r = rng(33);
  const stars = Array.from({ length: 34 }, () => { const a = r() * TAU, d = 1.08 + r() * 0.36; return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: 0.6 + r() * 0.9 }; });
  await draw('nebula', { px: 160, quality: 76 }, ({ x, y, r: rr, th }) => {
    const u = (rr - 1.03) / 0.47;
    if (u < 0) return null;
    const n1 = around(n, th, 2.2, u * 1.7, 5);
    const n2 = around(m, th, 3.4, u * 2.4, 4, 5);
    const env = smooth(0, 0.1, u) * (1 - smooth(0.45, 1, u + (n2 - 0.5) * 0.7));
    const dens = smooth(0.3, 0.72, n1) * env;
    let c = ramp([[0, [0.16, 0.08, 0.42]], [0.45, [0.42, 0.18, 0.86]], [0.7, [0.2, 0.42, 1]], [1, [0.95, 0.45, 0.9]]], n2 * 0.6 + dens * 0.5);
    c = mix3(c, [1, 0.9, 1], dens ** 3 * 0.55);
    let px = dens > 0.002 ? [...c, clamp(dens * 1.1)] : null;
    for (const s of stars) { const g = gauss(Math.hypot(x - s.x, y - s.y), 0.018 * s.s); if (g > 0.02) px = add(px, [1, 1, 1], g); }
    return px;
  });
  const sparse = Array.from({ length: 11 }, () => { const a = r() * TAU, d = 1.1 + r() * 0.3; return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: 0.9 + r() * 0.6 }; });
  await draw('nebula-stars', { px: 128, quality: 75 }, ({ x, y }) => {
    let a = 0;
    for (const s of sparse) a = Math.max(a, glint(x - s.x, y - s.y, s.s));
    return a > 0.004 ? [mix(0.85, 1, a), mix(0.8, 1, a), 1, a] : null;
  });
}

// Storm: rolling thunderclouds, and lightning that cracks across them now and then (CSS flashes the bolt layer).
{
  const n = noise(41), m = noise(42), r = rng(43);
  await draw('storm', { px: 160, quality: 76 }, ({ r: rr, th }) => {
    const u = (rr - 1.0) / 0.5;
    if (u < 0) return null;
    const v = around(n, th, 3, u * 2.1, 5);
    const lit = around(m, th, 3, u * 2.1 - 0.25, 4);
    const cloud = smooth(0.36, 0.56, v + 0.3 - u * 0.85) * smooth(0, 0.07, u);
    if (cloud <= 0.002) return null;
    let c = mix3([0.17, 0.2, 0.28], [0.58, 0.63, 0.74], smooth(0.35, 0.75, lit));
    c = mix3(c, [0.88, 0.9, 0.96], smooth(0.6, 0.78, lit) * 0.75);
    return [...c, clamp(cloud * 1.05)];
  });
  // Bolts: jagged lines along the cloud ring, each with a fork.
  const segs = [];
  const bolt = (a0, len, r0, depth) => {
    let pts = [[a0, r0], [a0 + len, r0 + (r() - 0.5) * 0.14]];
    for (let k = 0; k < 5; k++) {
      const next = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const [a1, d1] = pts[i - 1], [a2, d2] = pts[i];
        next.push([(a1 + a2) / 2 + (r() - 0.5) * 0.06 / (k + 1), clamp((d1 + d2) / 2 + (r() - 0.5) * 0.12 / (k + 1), 1.07, 1.4)], pts[i]);
      }
      pts = next;
    }
    for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1], pts[i], depth]);
    if (depth === 0) { const [fa, fr] = pts[Math.floor(pts.length * (0.35 + r() * 0.3))]; bolt(fa, len * 0.45 * (r() < 0.5 ? 1 : -1), fr, 1); }
  };
  bolt(-2.1, 1.25, 1.17, 0); bolt(0.6, 1.0, 1.22, 0); bolt(2.4, -0.9, 1.14, 0);
  const xy = ([a, d]) => [Math.cos(a) * d, Math.sin(a) * d];
  const lines = segs.map(([p, q, depth]) => [...xy(p), ...xy(q), depth]);
  await draw('storm-bolt', { px: 160, quality: 76 }, ({ x, y }) => {
    let core = 0, glow = 0;
    for (const [x1, y1, x2, y2, depth] of lines) {
      const vx = x2 - x1, vy = y2 - y1, l2 = vx * vx + vy * vy;
      const k = clamp(((x - x1) * vx + (y - y1) * vy) / l2);
      const d = Math.hypot(x - x1 - vx * k, y - y1 - vy * k);
      const w = depth ? 0.6 : 1;
      core = Math.max(core, smooth(0.015 * w, 0.006 * w, d));
      glow = Math.max(glow, gauss(d, 0.065 * w) * 0.9);
    }
    if (core + glow < 0.004) return null;
    return over([1, 1, 1, core], [0.45, 0.68, 1, glow]);
  });
}

// Plasma (mask, in the player's colour): electric filaments that crackle round the ring, an 8-frame loop.
{
  const n = noise(51);
  await draw('plasma', { px: 128, frames: 8, quality: 70, mask: true }, ({ r, th, t }) => {
    if (r < 1.03) return 0;
    let a = gauss(r - 1.14, 0.07) * 0.42;
    for (let k = 0; k < 5; k++) {
      const wob = around(n, th, 2.6 + k * 0.7, k * 5.1 + Math.cos(t * TAU) * 0.55, 3, Math.sin(t * TAU) * 0.55) - 0.5;
      a = Math.max(a, gauss(r - (1.14 + wob * 0.3), k ? 0.013 : 0.02));
    }
    return a * smooth(1.03, 1.06, r);
  });
  await draw('spark', { px: 128, quality: 75, mask: true }, (p) => comet(p, { r0: 1.14, head: 0.07, width: 0.04, len: 1.4 }));
}

// Holo foil: a trading-card foil ring with grain and flakes; a shine sweeps across it (9 frames, the last one empty).
{
  const n = noise(61), m = noise(62);
  const ring = (r) => smooth(1.05, 1.065, r) * smooth(1.25, 1.235, r);
  await draw('holo', { px: 176, quality: 82 }, ({ x, y, r, th }) => {
    const a = ring(r);
    if (a <= 0) return null;
    const hue = (th / TAU + around(n, th, 2.5, r * 3, 3) * 0.9 + (x - y) * 0.35 + 2) % 1;
    const hsl = (h) => { const k = (q) => (q + h * 12) % 12; const f = (q) => 0.74 - 0.22 * Math.max(-1, Math.min(k(q) - 3, 9 - k(q), 1)); return [f(0), f(8), f(4)]; };
    let c = hsl(hue);
    c = mix3(c, [1, 1, 1], 0.12 + 0.1 * Math.sin((x + y) * 90));
    if (around(m, th, 40, r * 60, 1) > 0.8) c = mix3(c, [1, 1, 1], 0.7);
    const outline = smooth(0.014, 0.0, Math.min(r - 1.05, 1.25 - r));
    c = mix3(c, [0.42, 0.4, 0.55], outline * 0.6);
    return [...c, a];
  });
  await draw('holo-sheen', { px: 128, frames: 9, quality: 72, mask: true }, ({ x, y, r, f }) => {
    if (f === 8) return 0;
    const pos = -1.6 + (f / 7) * 3.2;
    return gauss((x + y) * Math.SQRT1_2 - pos, 0.2) * ring(r) * 0.95;
  });
}

// Molten: a crust of cooling lava with glowing cracks; a glow layer over the cracks breathes.
{
  const n = noise(71), m = noise(72);
  const field = (r, th) => {
    const u = (r - 1.03) / 0.42;
    const v = around(n, th, 3.4, u * 2.4, 4);
    const ridge = 1 - Math.abs(2 * v - 1);
    const fine = 1 - Math.abs(2 * around(m, th, 8, u * 5, 3) - 1);
    const env = smooth(0, 0.06, u) * (1 - smooth(0.62, 0.95, u + (v - 0.5) * 0.5));
    return { u, v, ridge: Math.max(ridge, fine * 0.92), env };
  };
  await draw('molten', { px: 160, quality: 78 }, ({ r, th }) => {
    const { u, v, ridge, env } = field(r, th);
    if (u < 0 || env <= 0.002) return null;
    const crack = smooth(0.84 - (1 - u) * 0.08, 0.97, ridge);
    let c = mix3([0.12, 0.05, 0.04], [0.32, 0.13, 0.07], smooth(0.3, 0.8, v));
    c = mix3(c, ramp([[0, [0.9, 0.2, 0.02]], [0.6, [1, 0.55, 0.08]], [1, [1, 0.9, 0.45]]], crack), crack);
    return [...c, env];
  });
  await draw('molten-glow', { px: 128, quality: 72 }, ({ r, th }) => {
    const { u, ridge, env } = field(r, th);
    if (u < 0 || env <= 0.002) return null;
    const g = smooth(0.7, 0.98, ridge) * env;
    return g > 0.003 ? [1, mix(0.35, 0.75, g), 0.08, g * 0.9] : null;
  });
}

// Ink blot (mask, in the player's colour): a splash of ink round the avatar, with droplets. A nod to the printed packet.
{
  const n = noise(91), r = rng(92);
  const lobes = Array.from({ length: 7 }, () => ({ a: r() * TAU, w: 0.18 + r() * 0.2, h: 0.06 + r() * 0.12 }));
  const drops = Array.from({ length: 15 }, () => { const a = r() * TAU, d = 1.3 + r() * 0.15; return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: 0.014 + r() * 0.026 }; });
  await draw('ink', { px: 176, quality: 80, mask: true }, ({ x, y, r: rr, th }) => {
    let edge = 1.11 + 0.07 * (around(n, th, 2.8, 0, 4) - 0.5);
    for (const l of lobes) edge += l.h * gauss(angDiff(th, l.a), l.w);
    let a = smooth(edge + 0.006, edge - 0.006, rr) * smooth(1.035, 1.05, rr);
    for (const d of drops) a = Math.max(a, smooth(d.s + 0.006, d.s - 0.006, Math.hypot(x - d.x, y - d.y)));
    return a;
  });
}

// Supernova: a burst of rays and a hot corona that turns slowly, with glints at the tips.
{
  const n = noise(101), r = rng(102);
  const rays = Array.from({ length: 34 }, (_, i) => ({ a: ((i + r() * 0.7) / 34) * TAU, w: 0.03 + r() * 0.04, L: 0.2 + r() * 0.26 }));
  await draw('nova', { px: 160, quality: 78 }, ({ r: rr, th }) => {
    const q = rr - 1.04;
    if (q < -0.01) return null;
    let ray = 0;
    for (const s of rays) ray = Math.max(ray, gauss(angDiff(th, s.a), s.w * (1 - clamp(q / s.L) * 0.7)) * smooth(s.L, s.L * 0.3, q));
    const corona = Math.exp(-q / 0.1) * (0.6 + 0.4 * around(n, th, 4, q * 6, 3));
    const k = clamp((Math.max(ray, corona) * 1.15) ** 0.85 * smooth(-0.01, 0.015, q));
    if (k < 0.004) return null;
    const c = ramp([[0, [0.93, 0.33, 0.04]], [0.45, [1, 0.58, 0.1]], [0.8, [1, 0.84, 0.42]], [1, [1, 0.98, 0.86]]], k);
    return [...c, k];
  });
  const tips = rays.sort((a, b) => b.L - a.L).slice(0, 6).map((s) => ({ x: Math.cos(s.a) * (1.04 + s.L * 0.75), y: Math.sin(s.a) * (1.04 + s.L * 0.75) }));
  await draw('nova-glint', { px: 128, frames: 8, quality: 75 }, ({ x, y, f }) => {
    let a = 0;
    tips.forEach((g, j) => {
      const age = (f - Math.round((j * 8) / tips.length) + 8) % 8;
      const b = [1, 0.5, 0.15][age] ?? 0;
      if (b) a = Math.max(a, glint(x - g.x, y - g.y, 1.5) * b);
    });
    return a ? [1, mix(0.85, 1, a), mix(0.55, 1, a), a] : null;
  });
}

const total = sizes.reduce((s, [, b]) => s + b, 0);
console.log(`total`.padEnd(32), `${(total / 1024).toFixed(1)} KB`);
