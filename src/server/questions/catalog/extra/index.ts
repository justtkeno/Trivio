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
import * as literature2 from './literature-2';
import * as literature3 from './literature-3';
import * as history2 from './history-2';
import * as history3 from './history-3';
import * as fineArts2 from './fine-arts-2';
import * as fineArts3 from './fine-arts-3';
import * as religion2 from './religion-2';
import * as religion3 from './religion-3';
import * as mythology2 from './mythology-2';
import * as mythology3 from './mythology-3';
import * as philosophy2 from './philosophy-2';
import * as philosophy3 from './philosophy-3';
import * as socialScience2 from './social-science-2';
import * as socialScience3 from './social-science-3';
import * as geography2 from './geography-2';
import * as geography3 from './geography-3';
import * as currentEvents2 from './current-events-2';
import * as currentEvents3 from './current-events-3';
import * as otherAcademic2 from './other-academic-2';
import * as otherAcademic3 from './other-academic-3';

/** Later batches of original questions, a few files per category: tossups plus lightning prompts. */
const FILES: { TOSSUPS: Tossup[]; LIGHTNING: Tossup[] }[] = [literature, history, science, fineArts, religion, mythology, philosophy, socialScience, geography, currentEvents, otherAcademic, popCulture,
  literature2, literature3, history2, history3, fineArts2, fineArts3, religion2, religion3, mythology2, mythology3, philosophy2, philosophy3, socialScience2, socialScience3, geography2, geography3, currentEvents2, currentEvents3, otherAcademic2, otherAcademic3];

export const EXTRA_TOSSUPS = FILES.flatMap((f) => f.TOSSUPS);
export const EXTRA_LIGHTNING = FILES.flatMap((f) => f.LIGHTNING);
