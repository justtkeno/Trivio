// Stars: a currency earned from finished games saved to an account, spent in the Shop (profile → Shop) on
// cosmetics: victory jingles, avatar frames and profile colors. Never anything that changes a score.
// The balance is stored on the account (`users.stars`); each saved game keeps what it paid (`GameRecord.stars`).

import type { GameRecord } from './accounts';
import { fmtMultiplier, type XpPart } from './levels';

export const STAR = '★';
/** "12 ★" */
export const fmtStars = (n: number) => `${n.toLocaleString('en-US')} ${STAR}`;

/** Tossups heard that pay, per game (like XP's cap). */
const HEARD_CAP = 60;
/** One star per this many tossups heard. */
const TOSSUPS_PER_STAR = 4;
export const WIN_STARS = 10;
export const DAILY_STARS = 10;
/**
 * Games without another person on another side (solo, against bots only, survival) pay at most this many stars in
 * any 24 hours, so a room full of easy bots isn't a star farm. Versus games and the daily challenge aren't limited.
 */
export const SOLO_STARS_PER_DAY = 60;
/** A new account's first balance, from what it already played: one star per this much XP. */
export const XP_PER_STARTING_STAR = 10;

/**
 * Games where the score is trustworthy: ordinary games nobody changed by hand (`ranked`), the daily challenge and
 * survival. Other games (scores adjusted, a reader overruling the checker, an uploaded packet) still pay for the
 * tossups played, but not for answers or a win.
 */
const scoresCount = (g: GameRecord) => !!(g.ranked || g.daily || g.survival);

/** Games that count toward the 24-hour solo limit. */
export const isSoloGame = (g: GameRecord) => !g.versus && !g.daily;

/** What one finished game pays, in parts, before the solo limit. A star boost (admin Abuse tab) multiplies it. */
export function starParts(g: GameRecord): XpPart[] {
  const parts: XpPart[] = [];
  const add = (label: string, n: number) => { if (n > 0) parts.push({ label, xp: Math.round(n) }); };
  add('Tossups played', Math.floor(Math.max(0, Math.min(HEARD_CAP, g.heard ?? 0)) / TOSSUPS_PER_STAR));
  if (scoresCount(g)) {
    add('Correct answers', (g.powers ?? 0) + (g.tens ?? 0));
    if (g.won) add('Win', WIN_STARS);
  }
  if (g.daily) add('Daily challenge', DAILY_STARS);
  const boost = g.starBoost ?? 1;
  if (boost > 1) add(`${fmtMultiplier(boost)} star boost`, parts.reduce((n, p) => n + p.xp, 0) * (boost - 1));
  return parts;
}

/**
 * Stars this game pays, given the solo stars already earned in the last 24 hours. `capped` is true when the solo
 * limit took some away.
 */
export function starsForGame(g: GameRecord, soloSoFar = 0): { stars: number; capped: boolean } {
  const full = starParts(g).reduce((n, p) => n + p.xp, 0);
  if (!isSoloGame(g)) return { stars: full, capped: false };
  const left = Math.max(0, SOLO_STARS_PER_DAY - soloSoFar);
  return { stars: Math.min(full, left), capped: full > left };
}

// ---------- the shop ----------

/** What the shop sells. Frames and colors live with the other rewards in shared/profile.ts (they carry a `price`). */
export type ShopKind = 'jingle' | 'frame' | 'color';

/** An owned item's key on the account: '<kind>:<id>'. */
export const shopKey = (kind: ShopKind, id: string) => `${kind}:${id}`;

/**
 * Victory jingles: a short tune everyone in the room hears when its owner wins a game (the results page, a game
 * with at least two sides). Made by the sound engine (client/sounds.ts `playJingle`), no audio files.
 */
export interface Jingle { id: string; name: string; price: number; blurb: string }
export const JINGLES: Jingle[] = [
  { id: 'chimes', name: 'Chimes', price: 200, blurb: 'A soft bell arpeggio' },
  { id: 'fanfare', name: 'Fanfare', price: 300, blurb: 'Four bright notes, the classic' },
  { id: 'musicbox', name: 'Music box', price: 350, blurb: 'A little wind-up melody' },
  { id: 'arcade', name: 'Arcade', price: 450, blurb: 'Level clear, eight-bit style' },
  { id: 'march', name: 'Victory march', price: 600, blurb: 'A short brass-band flourish' },
];
const JINGLE_BY_ID = new Map(JINGLES.map((j) => [j.id, j]));
export const jingleById = (id: string | null | undefined) => JINGLE_BY_ID.get(id ?? '') ?? null;
export const isJingle = (id: unknown): id is string => typeof id === 'string' && JINGLE_BY_ID.has(id);

/** A stored jingle choice, if it's a real jingle the account owns. */
export const ownedJingle = (jingle: string | null | undefined, owned: readonly string[] | null | undefined) =>
  jingle && isJingle(jingle) && owned?.includes(shopKey('jingle', jingle)) ? jingle : null;
