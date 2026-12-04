import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Room, type RoomIO } from '../src/server/rooms/room';
import { FileHistoryStore, QuestionHistory } from '../src/server/history/history';
import { LocalProvider } from '../src/server/questions/providers';
import type { Tossup } from '../src/server/questions/types';

const POOL: Tossup[] = Array.from({ length: 6 }, (_, i) => ({
  id: `q${i + 1}`, category: 'Science', subcategory: 'Biology',
  question: 'w1 w2 w3 w4 (*) w5 w6 w7 w8 w9 w10', answer: '<b><u>alpha</u></b>',
}));

const flush = () => vi.advanceTimersByTimeAsync(0);

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

/** Plays `count` tossups in a new room as the player with this history key; returns the question ids. */
async function play(history: QuestionHistory, key: string, count: number) {
  const io: RoomIO = {
    emitEach: () => {}, emitTo: () => {},
    pastQuestions: (keys) => Promise.all(keys.map((k) => history.get(k))),
    questionPlayed: (keys, id) => void history.add(keys, id),
  };
  const room = new Room('TEST', io, { qbreader: new LocalProvider(POOL, []) });
  const host = room.join('Ann', undefined, undefined, key).playerId;
  room.updateSettings(host, { bonuses: false, gameLength: count });
  room.start(host);
  const ids: string[] = [];
  for (let i = 0; i < count; i++) {
    while (room.s.tossup?.num !== i + 1) await vi.advanceTimersByTimeAsync(50);
    ids.push(room.s.tossup.q.id);
    room.next(host); // skip it
    room.next(host); // and move on
    await flush();
  }
  await flush();
  return ids;
}

describe('question history across games', () => {
  it('never deals a player a question from an earlier game while fresh ones are left', async () => {
    const history = new QuestionHistory(new FileHistoryStore(null), 0);
    const first = await play(history, 'g:abc', 3);
    const second = await play(history, 'g:abc', 3);
    expect(new Set([...first, ...second]).size).toBe(6);
    // Someone else still gets any question.
    expect(await play(history, 'g:other', 3)).toHaveLength(3);
  });

  it('brings back the questions seen longest ago once everything has been seen', async () => {
    const history = new QuestionHistory(new FileHistoryStore(null), 0);
    await play(history, 'g:abc', 3);
    await play(history, 'g:abc', 3);
    const third = await play(history, 'g:abc', 2);
    expect(third).toHaveLength(2);
    // The newest-first list now leads with the repeats, and keeps every id once.
    const list = await history.get('g:abc');
    expect(list.slice(0, 2)).toEqual([...third].reverse());
    expect(new Set(list).size).toBe(6);
  });
});
