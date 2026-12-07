import type { Tossup } from '../../types';
import * as literature from './literature';
import * as history from './history';
import * as science from './science';
import * as fineArts from './fine-arts';
import * as religion from './religion';
import * as mythology from './mythology';
import * as philosophy from './philosophy';
import * as socialScience from './social-science';
import * as geography from './geography';
import * as currentEvents from './current-events';
import * as otherAcademic from './other-academic';
import * as popCulture from './pop-culture';

/** A third batch of original questions, one file per category: tossups plus lightning prompts. */
const FILES: { TOSSUPS: Tossup[]; LIGHTNING: Tossup[] }[] = [literature, history, science, fineArts, religion, mythology, philosophy, socialScience, geography, currentEvents, otherAcademic, popCulture];

export const EXTRA_TOSSUPS = FILES.flatMap((f) => f.TOSSUPS);
export const EXTRA_LIGHTNING = FILES.flatMap((f) => f.LIGHTNING);
