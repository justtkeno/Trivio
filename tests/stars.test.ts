import { mkdtempSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Accounts } from '../src/server/accounts/accounts';
import { Room, type RoomIO } from '../src/server/rooms/room';
import { FileAccountStore } from '../src/server/accounts/store';
import type { GameRecord } from '../src/shared/accounts';
import { AVATAR_FRAMES, PROFILE_COLORS, SHOP_ITEMS, isUnlocked, lookFor, shopItem } from '../src/shared/profile';
import { JINGLES, SOLO_STARS_PER_DAY, ownedJingle, starParts, starsForGame } from '../src/shared/stars';

const game = (over: Partial<GameRecord> = {}): GameRecord => ({
  at: Date.now(), room: 'TEST', mode: 'ffa', sides: 2, rank: 1, standings: [], tossups: 20,
  points: 100, powers: 2, tens: 7, negs: 1, buzzes: 10, heard: 20, correctDepthSum: 5,
  bestStreak: 3, bonusPoints: 30, bonusesHeard: 5, categories: {}, ...over,
});
/** An ordinary game against another person. */
const versus = (over: Partial<GameRecord> = {}) => game({ ranked: true, versus: true, ...over });

describe('stars per game', () => {
  it('pays for tossups played, correct answers, a win against a person and the daily', () => {
    // 20 heard / 4 = 5, 9 correct, win 10
    expect(starsForGame(versus({ won: true }))).toEqual({ stars: 24, capped: false });
    expect(starsForGame(versus())).toEqual({ stars: 14, capped: false });
    // The daily: 5 + 9 + 10, and never limited.
    expect(starsForGame(game({ sides: 1, daily: 3 }), 1000)).toEqual({ stars: 24, capped: false });
    expect(starParts(versus({ won: true })).map((p) => p.label)).toEqual(['Tossups played', 'Correct answers', 'Win']);
  });

  it('pays only for tossups played when the scores were changed by hand or came from an upload', () => {
    // No `ranked`: adjusted scores, a reader overruling the checker, an uploaded packet.
    expect(starsForGame(game({ versus: undefined }))).toMatchObject({ stars: 5 });
    expect(starsForGame(game({ heard: 200 }))).toMatchObject({ stars: 15 }); // tossups cap at 60
  });

  it('boosts stars with a star boost, not an XP boost', () => {
    expect(starsForGame(versus({ starBoost: 2 })).stars).toBe(28);
    expect(starsForGame(versus({ xpBoost: 2 })).stars).toBe(14);
  });

  it('limits solo and bots-only games to a few stars a day', () => {
    const solo = game({ sides: 1, ranked: true }); // 14
    expect(starsForGame(solo, 0)).toEqual({ stars: 14, capped: false });
    expect(starsForGame(solo, SOLO_STARS_PER_DAY - 4)).toEqual({ stars: 4, capped: true });
    expect(starsForGame(solo, SOLO_STARS_PER_DAY)).toEqual({ stars: 0, capped: true });
    // Survival is solo too.
    expect(starsForGame(game({ sides: 1, survival: true }), SOLO_STARS_PER_DAY).stars).toBe(0);
    // Versus games aren't limited.
    expect(starsForGame(versus(), 10_000).stars).toBe(14);
  });
});

describe('shop items', () => {
  it('lists jingles, frames and colors with unique keys and prices', () => {
    const keys = SHOP_ITEMS.map((i) => i.key);
    expect(new Set(keys).size).toBe(keys.length);
    expect(SHOP_ITEMS.every((i) => i.price > 0)).toBe(true);
    expect(SHOP_ITEMS.filter((i) => i.kind === 'jingle')).toHaveLength(JINGLES.length);
    expect(shopItem('frame:orbit')).toMatchObject({ kind: 'frame', id: 'orbit' });
    expect(shopItem('frame:ring')).toBeNull(); // a badge frame isn't for sale
    expect(shopItem('nonsense')).toBeNull();
  });

  it('unlocks a bought frame or color, and shows the default when it isn’t owned', () => {
    const orbit = AVATAR_FRAMES.find((f) => f.id === 'orbit')!;
    const sky = PROFILE_COLORS.find((c) => c.id === 'sky')!;
    expect(isUnlocked(orbit, new Set(), 100)).toBe(false); // levels don't buy shop items
    expect(isUnlocked(orbit, new Set(), 1, ['frame:orbit'])).toBe(true);
    expect(isUnlocked(sky, new Set(), 1, ['frame:sky'])).toBe(false); // keys are per kind
    expect(isUnlocked(sky, new Set(), 1, ['color:sky'])).toBe(true);
    expect(lookFor({ frame: 'orbit', color: 'sky' }, new Set())).toMatchObject({ frame: 'none', color: 'orange' });
    expect(lookFor({ frame: 'orbit', color: 'sky', owned: ['frame:orbit', 'color:sky'] }, new Set())).toMatchObject({ frame: 'orbit', color: 'sky' });
  });

  it('keeps the owner’s own color and frame for site admins, out of the Shop', () => {
    const quill = AVATAR_FRAMES.find((f) => f.id === 'quill')!;
    const ink = PROFILE_COLORS.find((c) => c.id === 'founder')!;
    expect(isUnlocked(quill, new Set(), 100, ['frame:quill'])).toBe(false);
    expect(isUnlocked(quill, new Set(), 1, [], true)).toBe(true);
    expect(isUnlocked(ink, new Set(), 1, [], true)).toBe(true);
    expect(shopItem('frame:quill')).toBeNull();
    expect(shopItem('frame:constellation')?.price).toBe(10_000);
    expect(lookFor({ frame: 'quill', color: 'founder' }, new Set())).toMatchObject({ frame: 'none', color: 'orange' });
    expect(lookFor({ frame: 'quill', color: 'founder', admin: true }, new Set())).toMatchObject({ frame: 'quill', color: 'founder' });
  });

  it('only plays a jingle the account owns', () => {
    expect(ownedJingle('fanfare', ['jingle:fanfare'])).toBe('fanfare');
    expect(ownedJingle('fanfare', [])).toBeNull();
    expect(ownedJingle('nope', ['jingle:nope'])).toBeNull();
  });
});

describe('stars and the Shop over HTTP', () => {
  let server: Server;
  let base: string;
  let dir: string;
  let accounts: Accounts;
  const jingles: [string, string | null][] = [];

  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), 'bb-stars-'));
    accounts = new Accounts(new FileAccountStore(join(dir, 'accounts.json')));
    accounts.onJingle = (id, j) => { jingles.push([id, j]); };
    await accounts.init();
    const app = express();
    app.use('/api', accounts.router());
    server = createServer(app);
    await new Promise<void>((r) => server.listen(0, r));
    base = `http://localhost:${(server.address() as { port: number }).port}/api`;
  });
  afterAll(() => { server.close(); rmSync(dir, { recursive: true, force: true }); });

  const signup = async (username: string) => {
    const res = await fetch(`${base}/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password: 'longenough1' }) });
    return { cookie: res.headers.get('set-cookie')!.split(';')[0], user: (await res.json()).user };
  };
  const send = (method: string, path: string, cookie: string | null, body?: unknown) =>
    fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
  const me = async (cookie: string) => (await (await send('GET', '/me', cookie)).json()).user;
  /** "Hao" is the local default admin when ADMIN_ACCOUNT_IDS isn't set: signed up the first time, logged in after. */
  const adminCookie = async () => {
    const res = await send('POST', '/login', null, { username: 'Hao', password: 'longenough1' });
    return res.status === 200 ? res.headers.get('set-cookie')!.split(';')[0] : (await signup('Hao')).cookie;
  };

  it('starts new accounts at 0 and adds stars for saved games', async () => {
    const { cookie, user } = await signup('star_user');
    expect(user).toMatchObject({ stars: 0, owned: [], jingle: null });
    const [g] = await accounts.record([{ accountId: user.id, game: versus({ won: true }) }]);
    expect(g.stars).toEqual({ gained: 24, total: 24 });
    expect((await me(cookie)).stars).toBe(24);
    // The game keeps what it paid.
    const store = (accounts as any).store as FileAccountStore;
    expect((await store.games(user.id, 1))[0].stars).toBe(24);
  });

  it('stops paying for solo games past the daily limit, and says so', async () => {
    const { user } = await signup('solo_user');
    const solo = () => game({ sides: 1, ranked: true, heard: 60, powers: 20, tens: 20 }); // 55 each
    const [a] = await accounts.record([{ accountId: user.id, game: solo() }]);
    expect(a.stars).toEqual({ gained: 55, total: 55 });
    const [b] = await accounts.record([{ accountId: user.id, game: solo() }]);
    expect(b.stars).toEqual({ gained: SOLO_STARS_PER_DAY - 55, total: SOLO_STARS_PER_DAY, capped: true });
    const [c] = await accounts.record([{ accountId: user.id, game: versus() }]);
    expect(c.stars?.capped).toBeUndefined();
  });

  it('gives accounts from before stars a starting balance from their XP, once', async () => {
    const { cookie, user } = await signup('old_star');
    const store = (accounts as any).store as FileAccountStore;
    const u = (store as any).d.users.find((x: any) => x.id === user.id);
    u.xp = 4321; u.stars = null;
    expect((await me(cookie)).stars).toBe(432);
    // Their next game adds to it, and the start isn't given again.
    const [g] = await accounts.record([{ accountId: user.id, game: versus() }]);
    expect(g.stars).toEqual({ gained: 14, total: 446 });
  });

  it('buys items, refuses what they can’t afford or already own, and uses them', async () => {
    const { cookie, user } = await signup('shopper');
    expect((await send('POST', '/me/shop/buy', null, { item: 'jingle:chimes' })).status).toBe(401);
    expect((await send('POST', '/me/shop/buy', cookie, { item: 'frame:ring' })).status).toBe(400);
    const poor = await send('POST', '/me/shop/buy', cookie, { item: 'jingle:chimes' });
    expect(poor.status).toBe(402);
    expect((await poor.json()).error).toMatch(/costs 200/);

    const store = (accounts as any).store as FileAccountStore;
    await store.addStars(user.id, 600);
    const ok = await send('POST', '/me/shop/buy', cookie, { item: 'jingle:chimes' });
    expect(ok.status).toBe(200);
    expect((await ok.json()).user).toMatchObject({ stars: 400, owned: ['jingle:chimes'] });
    expect((await send('POST', '/me/shop/buy', cookie, { item: 'jingle:chimes' })).status).toBe(409);
    expect((await me(cookie)).stars).toBe(400);

    // Using: only what they own.
    expect((await send('PATCH', '/me', cookie, { jingle: 'fanfare' })).status).toBe(403);
    expect((await send('PATCH', '/me', cookie, { frame: 'pencil' })).status).toBe(403);
    const on = await send('PATCH', '/me', cookie, { jingle: 'chimes' });
    expect((await on.json()).user.jingle).toBe('chimes');
    expect(jingles.at(-1)).toEqual([user.id, 'chimes']);
    await send('POST', '/me/shop/buy', cookie, { item: 'frame:pencil' });
    const framed = await send('PATCH', '/me', cookie, { frame: 'pencil' });
    expect(framed.status).toBe(200);
    expect((await (await fetch(`${base}/users/shopper`)).json()).profile.frame).toBe('pencil');
    const off = await send('PATCH', '/me', cookie, { jingle: null });
    expect((await off.json()).user.jingle).toBeNull();
    expect(jingles.at(-1)).toEqual([user.id, null]);
  });

  it('lets an admin give and take Shop items, never the owner’s own, and puts a taken one back to the default', async () => {
    const admin = await adminCookie();
    const { cookie, user } = await signup('lucky');
    const items = (who: string, list: string[]) => send('POST', `/admin/users/${who}/items`, admin, { items: list });
    expect((await send('POST', '/admin/users/lucky/items', cookie, { items: [] })).status).toBe(403);
    const r = await (await items('lucky', ['frame:constellation', 'jingle:march', 'frame:quill', 'color:founder', 'junk'])).json();
    expect(r.items).toEqual(['jingle:march', 'frame:constellation']);
    expect((await me(cookie))).toMatchObject({ stars: 0, owned: ['jingle:march', 'frame:constellation'] });
    expect((await send('PATCH', '/me', cookie, { frame: 'constellation', jingle: 'march' })).status).toBe(200);
    // Taking them back takes them off too.
    await items('lucky', []);
    expect(await me(cookie)).toMatchObject({ owned: [], jingle: null, frame: 'none' });
    expect(jingles.at(-1)).toEqual([user.id, null]);
    // The admin's view of the profile carries their stars and items.
    const { profile } = await (await send('GET', '/users/lucky', admin)).json();
    expect(profile).toMatchObject({ stars: 0, ownedItems: [] });
    expect((await (await fetch(`${base}/users/lucky`)).json()).profile.ownedItems).toBeUndefined();
  });

  it('never spends the same stars twice when two buys arrive at once', async () => {
    const { cookie, user } = await signup('double_tap');
    const store = (accounts as any).store as FileAccountStore;
    await store.addStars(user.id, 300);
    const res = await Promise.all(['jingle:chimes', 'jingle:fanfare'].map((item) => send('POST', '/me/shop/buy', cookie, { item })));
    expect(res.map((r) => r.status).sort()).toEqual([200, 402]);
    expect((await me(cookie)).stars).toBeGreaterThanOrEqual(0);
  });

  it('lets an admin give and take stars, never below 0, and only an admin', async () => {
    const admin = { cookie: await adminCookie() };
    const { cookie } = await signup('gifted');
    expect((await send('POST', '/admin/users/gifted/stars', cookie, { add: 50 })).status).toBe(403);
    expect((await (await send('POST', '/admin/users/gifted/stars', admin.cookie, { add: 50 })).json()).stars).toBe(50);
    expect((await (await send('POST', '/admin/users/gifted/stars', admin.cookie, { add: -500 })).json()).stars).toBe(0);
    expect((await send('POST', '/admin/users/gifted/stars', admin.cookie, { add: 0 })).status).toBe(400);
    expect((await (await send('POST', '/admin/users/gifted/stars', admin.cookie, { set: 1234 })).json()).stars).toBe(1234);
    expect((await send('POST', '/admin/users/gifted/stars', admin.cookie, { set: -1 })).status).toBe(400);

    // The owner's own color and frame: the admin can wear them, nobody else can.
    expect((await send('PATCH', '/me', cookie, { frame: 'quill' })).status).toBe(403);
    expect((await send('PATCH', '/me', cookie, { color: 'founder' })).status).toBe(403);
    expect((await send('PATCH', '/me', admin.cookie, { frame: 'quill', color: 'founder' })).status).toBe(200);
    expect((await (await fetch(`${base}/users/Hao`)).json()).profile).toMatchObject({ frame: 'quill', color: 'founder' });
  });
});

describe('victory jingles in rooms', () => {
  const io: RoomIO = { emitEach: () => {}, emitTo: () => {} };
  const provider = { name: 'fake', next: async () => { throw new Error('none'); } } as any;

  it('shows a player’s jingle to the room, follows a new pick, and keeps it on a rejoin', () => {
    const room = new Room('JING', io, { qbreader: provider });
    const { playerId, token } = room.join('Ann', undefined, { id: 'acc1', username: 'ann', jingle: 'fanfare' });
    room.join('Bob');
    const ann = () => room.snapshot(playerId).players.find((p) => p.id === playerId)!;
    expect(ann().jingle).toBe('fanfare');
    room.setJingle('acc1', 'arcade');
    expect(ann().jingle).toBe('arcade');
    room.setJingle('acc1', null);
    expect(ann().jingle).toBeUndefined();
    room.join('Ann', token, { id: 'acc1', username: 'ann', jingle: 'chimes' });
    expect(ann().jingle).toBe('chimes');
  });
});
