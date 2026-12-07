import type { Tossup } from '../../types';
import * as literature from './literature';
import * as history from './history';
import * as fineArts from './fine-arts';
import * as musicals from './musicals';
import * as religion from './religion';
import * as mythology from './mythology';
import * as philosophy from './philosophy';
import * as geography from './geography';
import * as currentEvents from './current-events';
import * as economics from './economics';

/** More original questions, one file per category or topic: tossups plus lightning prompts. */
const FILES: { TOSSUPS: Tossup[]; LIGHTNING: Tossup[] }[] = [literature, history, fineArts, musicals, religion, mythology, philosophy, geography, currentEvents, economics];

export const MORE_TOSSUPS = FILES.flatMap((f) => f.TOSSUPS);
export const MORE_LIGHTNING = FILES.flatMap((f) => f.LIGHTNING);
