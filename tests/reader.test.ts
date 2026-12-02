import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Room, type RoomIO } from '../src/server/rooms/room';
import type { QuestionProvider } from '../src/server/questions/types';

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

describe('how the reader reads', () => {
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

  it('only the reader turns follow-along words on or off', async () => {
    const { room, host, reader, player } = await withHost();
    expect(() => room.updateSettings(host, { showTextToPlayers: true })).toThrow('Only the reader');
    expect(() => room.updateSettings(host, { ownPace: true })).toThrow('Only the reader');
    // Mixed in with other rules (a preset, a full settings save) the host's choice is left out, the rest applies.
    room.updateSettings(host, { showTextToPlayers: true, wpm: 300 });
    expect(room.s.settings).toMatchObject({ showTextToPlayers: false, wpm: 300 });
    room.updateSettings(reader, { showTextToPlayers: true });
    expect(room.s.settings.showTextToPlayers).toBe(true);
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(3000);
    expect(room.snapshot(player).tossup?.textVisible).toBe(true);
    expect(room.snapshot(player).tossup?.revealed[0]).toBe('Question');
    room.updateSettings(reader, { showTextToPlayers: false });
    expect(room.snapshot(player).tossup?.textVisible).toBe(false);
    expect(room.snapshot(player).tossup?.revealed[0]).toBe('');
  });

  it('at their own pace: nothing moves by itself, players only listen, Done reading opens the last chance', async () => {
    const { room, reader, player } = await withHost();
    room.updateSettings(reader, { ownPace: true, showTextToPlayers: true });
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(10_000);
    expect(room.s.tossup?.revealed).toBe(0);
    expect(room.snapshot(player).tossup?.textVisible).toBe(false);
    expect(room.snapshot(reader).tossup?.words?.length).toBe(7);
    room.revealTo(reader, 7);
    expect(room.s.tossup?.deadline).toBeTruthy();
    expect(room.snapshot(player).tossup?.revealed.every((w) => w === '')).toBe(true);
  });

  it('a buzz before anything is marked counts after the (*); the reader can place it earlier for a power', async () => {
    const { room, reader, player } = await withHost();
    room.updateSettings(reader, { ownPace: true, readerRules: true });
    room.start(reader);
    await flush();
    room.buzz(player, 0); // allowed before any word: the reader is reading aloud
    await vi.advanceTimersByTimeAsync(500);
    expect(room.s.phase).toBe('buzz');
    expect(room.s.buzz?.wordIndex).toBe(5);
    expect(() => room.markBuzz(player, 2)).toThrow('Only the reader');
    room.markBuzz(reader, 2);
    expect(room.s.buzz?.wordIndex).toBe(2);
    expect(room.s.tossup?.markers.at(-1)?.wordIndex).toBe(2);
    room.submitAnswer(player, 'answer t1');
    room.rule(reader, 'correct');
    expect(room.s.rulings.at(-1)).toMatchObject({ kind: 'power', wordIndex: 2 });
  });

  it('after a wrong answer the reader just reads on (no pause), and buzzes land on the marked word', async () => {
    const { room, host, reader, player } = await withHost();
    room.updateSettings(reader, { ownPace: true, readerRules: false });
    room.start(reader);
    await flush();
    room.revealTo(reader, 3);
    room.buzz(player, 0);
    await vi.advanceTimersByTimeAsync(500);
    expect(room.s.buzz?.wordIndex).toBe(3);
    room.submitAnswer(player, 'nope');
    expect(room.s.phase).toBe('reading');
    expect(room.s.tossup?.paused).toBe(false);
    expect(room.s.rulings.at(-1)).toMatchObject({ kind: 'neg' });
    await vi.advanceTimersByTimeAsync(5000);
    expect(room.s.tossup?.revealed).toBe(3);
    room.buzz(host, 0);
    await vi.advanceTimersByTimeAsync(500);
    expect(room.s.buzz?.playerId).toBe(host);
  });

  it('switching back to the moving cursor mid-question carries on reading', async () => {
    const { room, reader } = await withHost();
    room.updateSettings(reader, { ownPace: true });
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(3000);
    expect(room.s.tossup?.revealed).toBe(0);
    room.updateSettings(reader, { ownPace: false });
    await vi.advanceTimersByTimeAsync(3000);
    expect(room.s.tossup?.revealed).toBeGreaterThan(0);
  });

  it('if the reader drops at their own pace, the app reads on by itself', async () => {
    const { room, reader, player } = await withHost();
    room.updateSettings(reader, { ownPace: true });
    room.start(reader);
    await flush();
    room.disconnect(reader);
    await vi.advanceTimersByTimeAsync(3000);
    expect(room.s.tossup?.revealed).toBeGreaterThan(0);
    expect(room.snapshot(player).tossup?.textVisible).toBe(true);
  });

  it('a reader who never finishes reading: the last chance to buzz starts after 5 minutes', async () => {
    const { room, reader } = await withHost();
    room.updateSettings(reader, { ownPace: true });
    room.start(reader);
    await flush();
    await vi.advanceTimersByTimeAsync(5 * 60_000 + 1000);
    expect(room.s.tossup?.revealed).toBe(7);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(room.s.phase).toBe('tossupEnd');
  });
});
