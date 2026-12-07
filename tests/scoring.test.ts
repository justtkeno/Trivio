import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, type Ruling } from '../src/shared/types';
import { computePlayerStats, computeTeamTotals, parseTossupText, scoreTossup } from '../src/server/game/scoring';

const S = DEFAULT_SETTINGS;

describe('parseTossupText', () => {
  it('finds the power mark as its own token', () => {
    const t = parseTossupText('one two (*) three four');
    expect(t.words).toEqual(['one', 'two', 'three', 'four']);
    expect(t.powerIndex).toBe(2);
  });
  it('handles a mark glued to a word', () => {
    expect(parseTossupText('one two(*) three').powerIndex).toBe(2);
    expect(parseTossupText('one (*)two three').powerIndex).toBe(1);
  });
  it('returns null without a mark', () => expect(parseTossupText('a b c').powerIndex).toBeNull());
});

describe('scoreTossup', () => {
  it('scores the tossup value for a right answer and 0 for a wrong one, wherever the buzz came', () => {
    expect(scoreTossup(true, S)).toEqual({ points: 10, kind: 'ten' });
    expect(scoreTossup(false, S)).toEqual({ points: 0, kind: 'zero' });
  });
  it('uses a custom tossup value', () => expect(scoreTossup(true, { ...S, tenValue: 20 }).points).toBe(20));
});

describe('stats', () => {
  const r = (over: Partial<Ruling>): Ruling => ({
    id: Math.random().toString(), type: 'tossup', num: 1, playerId: 'p1', playerName: 'P', teamId: 't1', category: 'Science',
    given: 'x', correct: true, overridden: false, points: 10, kind: 'ten', wordIndex: 5, totalWords: 10, ...over,
  });
  it('derives player and team totals from rulings', () => {
    const rulings = [
      r({ num: 1, points: 10, kind: 'ten', wordIndex: 2 }),
      r({ num: 2, points: 0, kind: 'zero', correct: false }),
      r({ num: 2, playerId: 'p2', points: 10, kind: 'ten', wordIndex: 8, category: 'History' }),
      r({ type: 'bonus', num: 1, points: 10, partIndex: 0 }),
      r({ type: 'bonus', num: 1, points: 0, correct: false, partIndex: 1 }),
    ];
    const heard = [{ num: 1, category: 'Science', playerIds: ['p1', 'p2'] }, { num: 2, category: 'History', playerIds: ['p1', 'p2'] }];
    const stats = computePlayerStats(['p1', 'p2'], rulings, [{ playerId: 'p1', teamId: 't1', delta: 5 }], heard);
    expect(stats.p1).toMatchObject({ points: 15, tens: 1, buzzes: 2, heard: 2 });
    expect(stats.p1.avgCorrectDepth).toBeCloseTo(0.2);
    expect(stats.p2.categories.History).toMatchObject({ heard: 1, points: 10, tens: 1 });
    expect(computeTeamTotals('t1', rulings, [])).toEqual({ points: 30, bonusPoints: 10, bonusesHeard: 1, bonusPartsCorrect: 1 });
  });
});
