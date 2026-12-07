import type { Bonus, Tossup } from '../types';

const SET = 'Trivio Catalog';

/** One tossup. `question` must contain a single (*) power mark; `answer` uses <b><u>required</u></b> markup. */
export const tu = (id: string, category: string, subcategory: string, question: string, answer: string, difficulty = 3, topics?: string[]): Tossup =>
  ({ id: `cat-t-${id}`, category, subcategory, question, answer, difficulty, setName: SET, year: 2026, ...(topics ? { topics } : {}) });

/** One three-part bonus. */
export const bn = (id: string, category: string, subcategory: string, leadin: string, parts: string[], answers: string[], difficulty = 3, topics?: string[]): Bonus =>
  ({ id: `cat-b-${id}`, category, subcategory, leadin, parts, answers, difficulty, setName: SET, year: 2026, ...(topics ? { topics } : {}) });

/** One lightning prompt: a short question (25 words at most) with no power mark. */
export const lt = (id: string, category: string, subcategory: string, question: string, answer: string, difficulty: number, topics?: string[]): Tossup =>
  ({ id: `lt-${id}`, category, subcategory, question, answer, difficulty, setName: 'Trivio Lightning', year: 2026, ...(topics ? { topics } : {}) });
