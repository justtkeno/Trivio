import { mkdtempSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Accounts } from '../src/server/accounts/accounts';
import { FileAccountStore } from '../src/server/accounts/store';
import type { GameRecord } from '../src/shared/accounts';
import { LEVEL_STARS, levelFor, starsForXp, xpAtLevel, xpForGame } from '../src/shared/levels';
import { AVATAR_FRAMES, PROFILE_COLORS, colorById, frameById, isUnlocked, lookFor, ownedOf } from '../src/shared/profile';

const game = (over: Partial<GameRecord> = {}): GameRecord => ({
  at: Date.now(), room: 'TEST', mode: 'ffa', sides: 2, rank: 1, standings: [], tossups: 20,
  points: 100, powers: 2, tens: 7, negs: 1, buzzes: 10, heard: 20, correctDepthSum: 9 * 0.6,
  bestStreak: 3, bonusPoints: 0, bonusesHeard: 0, categories: {},
  ...over,
});

describe('Stars', () => {
  it('earns 1 per 5 XP plus a bonus for every level reached', () => {
    expect(starsForXp(0)).toBe(0);
    expect(starsForXp(99)).toBe(19);
    expect(starsForXp(100)).toBe(20 + LEVEL_STARS);
    expect(starsForXp(xpAtLevel(10))).toBe(Math.floor(xpAtLevel(10) / 5) + 9 * LEVEL_STARS);
    expect(starsForXp(-50)).toBe(0);
    // A game that doesn't level up is worth a fifth of its XP.
    const g = game({ sides: 1 });
    expect(levelFor(xpForGame(g)).level).toBe(1);
    expect(starsForXp(xpForGame(g))).toBe(Math.floor(xpForGame(g) / 5));
  });

  it('prices everything earnable except the three earn-only frames', () => {
    const unpriced = [...PROFILE_COLORS, ...AVATAR_FRAMES].filter((r) => (r.badge || r.level) && !r.price).map((r) => r.id);
    expect(unpriced).toEqual(['frost', 'storm', 'nova']);
    for (const r of [...PROFILE_COLORS, ...AVATAR_FRAMES]) if (r.price) expect(r.price).toBeGreaterThan(0);
    // Free defaults aren't for sale.
    expect(colorById('orange').price).toBeUndefined();
    expect(frameById('none').price).toBeUndefined();
  });

  it('unlocks a bought item for its own kind only', () => {
    const owned = ['color:gold', 'frame:plasma'];
    expect(ownedOf(owned, 'color')).toEqual(new Set(['gold']));
    expect(ownedOf(owned, 'frame')).toEqual(new Set(['plasma']));
    expect(isUnlocked(frameById('plasma'), new Set(), 1, ownedOf(owned, 'frame'))).toBe(true);
    // The Gold color and the Gold ring frame share an id.
    expect(isUnlocked(frameById('gold'), new Set(), 1, ownedOf(owned, 'frame'))).toBe(false);
    expect(lookFor({ color: 'gold', frame: 'gold', owned, xp: 0 }, new Set())).toMatchObject({ color: 'gold', frame: 'none' });
    expect(lookFor({ color: 'gold', frame: 'plasma', owned: null, xp: 0 }, new Set())).toMatchObject({ color: 'orange', frame: 'none' });
  });
});

describe('the Stars shop over HTTP', () => {
  let server: Server;
  let base: string;
  let dir: string;
  let accounts: Accounts;
  let store: FileAccountStore;

  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), 'bb-stars-'));
    store = new FileAccountStore(join(dir, 'accounts.json'));
    accounts = new Accounts(store);
    await accounts.init();
    const app = express();
    app.use(express.json());
    app.use('/api', accounts.router());
    server = createServer(app);
    await new Promise<void>((r) => server.listen(0, r));
    base = `http://localhost:${(server.address() as { port: number }).port}/api`;
  });
  afterAll(() => { server.close(); rmSync(dir, { recursive: true, force: true }); });

  const req = (method: string, path: string, body?: unknown, cookie?: string) =>
    fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
  const signup = async (username: string) => {
    const res = await req('POST', '/signup', { username, password: 'long-enough-pw' });
    return { cookie: res.headers.get('set-cookie')!.split(';')[0], user: (await res.json()).user };
  };
  const me = async (cookie: string) => (await (await req('GET', '/me', undefined, cookie)).json()).user;

  it('earns Stars from saved games, buys a frame with them and wears it', async () => {
    const { cookie, user } = await signup('shopper');
    expect(user).toMatchObject({ stars: 0, owned: [] });

    const [gain] = await accounts.record([{ accountId: user.id, game: game() }]);
    expect(gain.stars).toEqual({ gained: starsForXp(gain.after.xp), total: starsForXp(gain.after.xp) });
    const [again] = await accounts.record([{ accountId: user.id, game: game() }]);
    expect(again.stars!.gained).toBe(starsForXp(again.after.xp) - starsForXp(again.before.xp));
    const have = again.stars!.total;
    expect((await me(cookie)).stars).toBe(have);

    // Too few Stars, unknown items, and earn-only frames.
    expect((await req('POST', '/me/buy', { kind: 'frame', id: 'plasma' }, cookie)).status).toBe(402);
    expect((await req('POST', '/me/buy', { kind: 'frame', id: 'nope' }, cookie)).status).toBe(400);
    expect((await req('POST', '/me/buy', { kind: 'hat', id: 'ring' }, cookie)).status).toBe(400);
    expect((await req('POST', '/me/buy', { kind: 'frame', id: 'nova' }, cookie)).status).toBe(400);
    expect((await req('POST', '/me/buy', { kind: 'frame', id: 'none' }, cookie)).status).toBe(400);
    expect((await req('POST', '/me/buy', { kind: 'frame', id: 'ring' })).status).toBe(401);

    // Only an admin gives Stars.
    expect((await req('POST', '/admin/users/shopper/stars', { add: 5000 }, cookie)).status).toBe(403);
    const admin = await signup('Hao');
    expect((await req('POST', '/admin/users/shopper/stars', { add: 0 }, admin.cookie)).status).toBe(400);
    const gift = await (await req('POST', '/admin/users/shopper/stars', { add: 2000 }, admin.cookie)).json();
    expect(gift.stars).toBe(have + 2000);

    expect((await req('PATCH', '/me', { frame: 'plasma' }, cookie)).status).toBe(403);
    const bought = await req('POST', '/me/buy', { kind: 'frame', id: 'plasma' }, cookie);
    expect(bought.status).toBe(200);
    expect((await bought.json()).user).toMatchObject({ stars: have + 2000 - 1500, owned: ['frame:plasma'] });
    // Bought once only, and not put on until saved.
    expect((await req('POST', '/me/buy', { kind: 'frame', id: 'plasma' }, cookie)).status).toBe(409);
    expect((await me(cookie)).frame).toBe('none');
    const worn = await req('PATCH', '/me', { frame: 'plasma' }, cookie);
    expect(worn.status).toBe(200);
    expect((await worn.json()).user.frame).toBe('plasma');

    // A bought Gold color doesn't unlock the Gold ring frame.
    expect((await req('POST', '/me/buy', { kind: 'color', id: 'gold' }, cookie)).status).toBe(200);
    expect((await req('PATCH', '/me', { color: 'gold' }, cookie)).status).toBe(200);
    expect((await req('PATCH', '/me', { frame: 'gold' }, cookie)).status).toBe(403);
    expect((await me(cookie)).stars).toBe(have + 2000 - 1500 - 150);
  });

  it('starts an older account with what its XP would have earned', async () => {
    const { cookie, user } = await signup('veteran');
    // Signing up doesn't set a balance yet; games from before Stars existed are in the XP total.
    await store.setXp(user.id, xpAtLevel(10));
    expect((await me(cookie)).stars).toBe(starsForXp(xpAtLevel(10)));
  });

  it('never spends the same Stars twice', async () => {
    const { user } = await signup('racer');
    await store.setStars(user.id, 150);
    const results = await Promise.all([store.buyItem(user.id, 'frame:ring', 100), store.buyItem(user.id, 'frame:dashed', 100)]);
    expect(results.filter((r) => r != null)).toEqual([50]);
    expect(await store.buyItem(user.id, 'frame:ring', 10)).toBeNull();
    expect(await store.addStars(user.id, -1000)).toBe(0);
  });
});
