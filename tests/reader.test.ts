import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Room, type RoomIO } from '../src/server/rooms/room';
import type { QuestionProvider } from '../src/server/questions/types';
import { SPECTATOR } from '../src/shared/types';

function provider(): QuestionProvider {
  let n = 0;
  return {
    nextTossup: async (_f, seen) => {
      const id = `t${++n}`;
      if (seen.has(id)) throw new Error('repeat');
      return { id, category: 'Science', subcategory: 'Biology', question: `Question ${id} has words (*) and ends here`, answer: `<b><u>answer ${id}</u></b>` };
    },
    nextBonus: async () => null,
  };
}
const io: RoomIO = { emitEach: () => {}, emitTo: () => {} };
const flush = () => vi.advanceTimersByTimeAsync(0);

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

async function setup() {
  const room = new Room('READ', io, { qbreader: provider() });
  const reader = room.join('Rae').playerId;
  const player = room.join('Pat').playerId;
  room.setReader(reader, reader);
  await flush();
  return { room, reader, player };
}

describe('reader look-ahead', () => {
  it('shows the reader the next 3 tossups, and nobody else', async () => {
    const { room, reader, player } = await setup();
    expect(room.snapshot(reader).upcoming?.map((q) => q.id)).toEqual(['t1', 't2', 't3']);
    expect(room.snapshot(reader).upcoming?.[0].text).toContain('(*)');
    expect(room.snapshot(player).upcoming).toBeUndefined();
  });

  it('reads the queue in order and keeps it topped up', async () => {
    const { room, reader } = await setup();
    room.start(reader);
    await flush();
    expect(room.s.tossup?.q.id).toBe('t1');
    expect(room.snapshot(reader).upcoming?.map((q) => q.id)).toEqual(['t2', 't3', 't4']);
  });

  it('skipping an upcoming tossup replaces it, and it never comes back', async () => {
    const { room, reader, player } = await setup();
    expect(() => room.skipUpcoming(player, 't2')).toThrow('Only the reader');
    room.skipUpcoming(reader, 't2');
    await flush();
    expect(room.snapshot(reader).upcoming?.map((q) => q.id)).toEqual(['t1', 't3', 't4']);
    room.start(reader);
    await flush();
    room.next(reader); // skip t1 mid-read
    await flush();
    room.next(reader); // load the next one
    await flush();
    expect(room.s.tossup?.q.id).toBe('t3');
    expect(room.s.seenTossups.has('t2')).toBe(true);
  });

  it('changing filters swaps in a fresh queue and frees the unread questions', async () => {
    const { room, reader } = await setup();
    room.updateSettings(reader, { filters: { categories: ['History'], subcategories: [], difficulties: [] } });
    await flush();
    expect(room.snapshot(reader).upcoming?.map((q) => q.id)).toEqual(['t4', 't5', 't6']);
    expect(room.s.seenTossups.has('t1')).toBe(false);
  });

  it('the reader can end the match from mid-game', async () => {
    const { room, reader } = await setup();
    room.start(reader);
    await flush();
    room.end(reader);
    expect(room.s.phase).toBe('gameOver');
  });
});

describe('a reader who walks away (still connected)', () => {
  const FIVE_MIN = 5 * 60_000;

  it('moves on by itself after 5 minutes at the end of a question', async () => {
    const { room, reader } = await setup();
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(2000);
    room.next(reader); // skip: the tossup ends and waits for the reader
    expect(room.s.phase).toBe('tossupEnd');
    await vi.advanceTimersByTimeAsync(FIVE_MIN - 1000);
    expect(room.s.phase).toBe('tossupEnd');
    await vi.advanceTimersByTimeAsync(2000);
    expect(room.s.phase).not.toBe('tossupEnd');
    expect(room.s.tossupNum).toBe(2);
  });

  it('lets the automatic check rule after 5 minutes when the reader rules on answers', async () => {
    const { room, reader, player } = await setup();
    room.updateSettings(reader, { readerRules: true });
    room.start(reader);
    await flush();
    while ((room.s.tossup?.revealed ?? 0) < 2) await vi.advanceTimersByTimeAsync(50);
    room.buzz(player, room.s.tossup!.revealed);
    await vi.advanceTimersByTimeAsync(200);
    room.submitAnswer(player, 'answer t1');
    expect(room.s.buzz?.awaiting).toBeTruthy();
    await vi.advanceTimersByTimeAsync(FIVE_MIN + 1000);
    expect(room.s.buzz?.awaiting).toBeFalsy();
    expect(room.s.rulings.at(-1)).toMatchObject({ playerId: player, correct: true });
  });
});

describe('follow-along words for players', () => {
  it('only the reader turns them on or off, and players get words at the reading speed', async () => {
    const room = new Room('FOLL', io, { qbreader: provider() });
    const host = room.join('Hal').playerId;
    const reader = room.join('Rae').playerId;
    const player = room.join('Pat').playerId;
    room.setReader(reader, reader);
    await flush();
    expect(() => room.updateSettings(host, { showTextToPlayers: true })).toThrow('Only the reader');
    // Mixed in with other rules (a preset, a full settings save) the host's choice is left out and the rest applies.
    room.updateSettings(host, { showTextToPlayers: true, wpm: 300 });
    expect(room.s.settings).toMatchObject({ showTextToPlayers: false, wpm: 300 });
    room.updateSettings(reader, { showTextToPlayers: true, wpm: 120 });
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(3000);
    const seen = room.snapshot(player).tossup!;
    expect(seen.textVisible).toBe(true);
    expect(seen.revealed[0]).toBe('Question');
    expect(seen.revealed.length).toBe(room.s.tossup!.revealed);
    room.updateSettings(reader, { showTextToPlayers: false });
    expect(room.snapshot(player).tossup?.textVisible).toBe(false);
    expect(room.snapshot(player).tossup?.revealed[0]).toBe('');
  });
});

describe('the big screen with a reader', () => {
  it('shows the words as they are read but never the answer early; only the reader turns it off', async () => {
    const room = new Room('TVTV', io, { qbreader: provider() });
    const host = room.join('Hal').playerId;
    const reader = room.join('Rae').playerId;
    const player = room.join('Pat').playerId;
    room.setReader(reader, reader);
    await flush();
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(3000);
    const tv = room.snapshot(SPECTATOR).tossup!;
    expect(tv.textVisible).toBe(true);
    expect(tv.revealed[0]).toBe('Question');
    expect(tv.words).toBeUndefined();
    expect(tv.answerHtml).toBeUndefined();
    expect(room.snapshot(player).tossup?.textVisible).toBe(false); // phones still only listen
    expect(() => room.updateSettings(host, { bigScreenWords: false })).toThrow('Only the reader');
    room.updateSettings(reader, { bigScreenWords: false });
    expect(room.snapshot(SPECTATOR).tossup?.textVisible).toBe(false);
    // Each screen follows its own switch: phones following along don't put the words back on the TV.
    room.updateSettings(reader, { showTextToPlayers: true });
    expect(room.snapshot(player).tossup?.textVisible).toBe(true);
    expect(room.snapshot(SPECTATOR).tossup?.textVisible).toBe(false);
    room.updateSettings(reader, { showTextToPlayers: false });
    // A room saved before the setting existed shows the words.
    delete room.s.settings.bigScreenWords;
    expect(room.snapshot(SPECTATOR).tossup?.textVisible).toBe(true);
  });
});

describe('reading at the reader’s own pace', () => {
  async function withHost() {
    const room = new Room('PACE', io, { qbreader: provider() });
    const host = room.join('Hal').playerId;
    const reader = room.join('Rae').playerId;
    const player = room.join('Pat').playerId;
    room.setReader(reader, reader);
    await flush();
    return { room, host, reader, player };
  }
  // "Question t1 has words (*) and ends here": 7 words, the (*) after the 4th.

  it('a new room has powers, negs and bonuses off', () => {
    const room = new Room('DEFS', io, { qbreader: provider() });
    expect(room.s.settings).toMatchObject({ powers: false, negs: false, bonuses: false });
    const host = room.join('Hal').playerId;
    room.updateSettings(host, { mode: 'teams' });
    expect(room.s.settings.bonuses).toBe(false); // teams no longer turn bonuses on by themselves
  });

  it('only the reader turns it on, and turning it on turns powers and negs off', async () => {
    const { room, host, reader } = await withHost();
    room.updateSettings(host, { powers: true, negs: true });
    expect(() => room.updateSettings(host, { ownPace: true })).toThrow('Only the reader');
    room.updateSettings(reader, { ownPace: true });
    expect(room.s.settings).toMatchObject({ ownPace: true, powers: false, negs: false });
  });

  it('powers and negs stay off while it is on: refused alone, left out of a preset', async () => {
    const { room, host, reader } = await withHost();
    room.updateSettings(reader, { ownPace: true });
    expect(() => room.updateSettings(host, { powers: true })).toThrow('stay off');
    expect(() => room.updateSettings(reader, { negs: true })).toThrow('stay off');
    room.updateSettings(host, { powers: true, negs: true, wpm: 300 });
    expect(room.s.settings).toMatchObject({ powers: false, negs: false, wpm: 300 });
    // Back to the moving cursor: they can be turned on again.
    room.updateSettings(reader, { ownPace: false });
    room.updateSettings(host, { powers: true });
    expect(room.s.settings.powers).toBe(true);
  });

  it('nothing moves by itself, players only listen and can buzz any time, Done reading opens the last chance', async () => {
    const { room, reader, player } = await withHost();
    room.updateSettings(reader, { ownPace: true, showTextToPlayers: true, readerRules: false });
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(10_000);
    expect(room.s.tossup?.revealed).toBe(0);
    expect(room.snapshot(player).tossup?.textVisible).toBe(false);
    // A wrong answer costs nothing and the reader just reads on.
    room.buzz(player, 0);
    await vi.advanceTimersByTimeAsync(500);
    expect(room.s.phase).toBe('buzz');
    room.submitAnswer(player, 'nope');
    expect(room.s.rulings.at(-1)).toMatchObject({ kind: 'zero', points: 0 });
    expect(room.s.phase).toBe('reading');
    expect(room.s.tossup?.paused).toBe(false);
    room.revealTo(reader, 7);
    expect(room.s.tossup?.deadline).toBeTruthy();
  });

  it('a correct buzz before the (*) scores a plain 10', async () => {
    const { room, reader, player } = await withHost();
    room.updateSettings(reader, { ownPace: true, readerRules: false });
    room.start(reader);
    await flush();
    room.buzz(player, 0);
    await vi.advanceTimersByTimeAsync(500);
    room.submitAnswer(player, 'answer t1');
    expect(room.s.rulings.at(-1)).toMatchObject({ kind: 'ten', points: 10 });
  });

  it('ends when the reader leaves the seat, so the host can turn powers back on', async () => {
    const { room, host, reader } = await withHost();
    room.updateSettings(reader, { ownPace: true });
    room.setReader(reader, null);
    expect(room.s.settings.ownPace).toBe(false);
    room.updateSettings(host, { powers: true });
    expect(room.s.settings.powers).toBe(true);
  });

  it('if the reader drops mid-question, the app reads on its own', async () => {
    const { room, reader } = await withHost();
    room.updateSettings(reader, { ownPace: true });
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(3000);
    expect(room.s.tossup?.revealed).toBe(0);
    room.disconnect(reader);
    await vi.advanceTimersByTimeAsync(3000);
    expect(room.s.tossup?.revealed).toBeGreaterThan(0);
  });

  it('the daily challenge keeps powers and negs', () => {
    const room = new Room('DAYP', io, {});
    room.makeDaily({ day: '2026-12-04', playerKey: 'g:x' } as any, []);
    expect(room.s.settings).toMatchObject({ powers: true, negs: true, bonuses: false });
  });
});
