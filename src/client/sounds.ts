// Small synthesized sound effects (no audio files). All respect the sound on/off preference.

const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

export const soundOn = () => store.get('qb:sound') !== 'off';
export function setSoundOn(on: boolean) {
  store.set('qb:sound', on ? 'on' : 'off');
  window.dispatchEvent(new Event('qb-sound'));
}

/** Sound effects volume for this device, 0 to 1 (default full). */
export const volume = (): number => {
  const v = Number(store.get('qb:volume'));
  return store.get('qb:volume') !== null && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1;
};
export function setVolume(v: number) {
  store.set('qb:volume', String(Math.min(1, Math.max(0, v))));
}

/** Buzz sounds a player can pick for this device. All short and quiet; other players' buzzes play a lower version. */
export const BUZZ_SOUNDS = { classic: 'Classic', soft: 'Soft', chime: 'Chime', pop: 'Pop', wood: 'Wood' } as const;
export type BuzzSound = keyof typeof BUZZ_SOUNDS;
export const buzzSound = (): BuzzSound => {
  const v = store.get('qb:buzzSound');
  return v && v in BUZZ_SOUNDS ? (v as BuzzSound) : 'classic';
};
export function setBuzzSound(v: BuzzSound) {
  store.set('qb:buzzSound', v);
  play('buzzMine'); // preview
}

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  if (!soundOn()) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch { return null; }
}

/**
 * Get the sound engine ready during a tap, before the first sound is needed. Made at the first sound instead, it
 * cost a hitch on the first buzz, and phones (iPhones above all) keep it silent when that first sound comes from
 * someone else's buzz rather than from a tap. Called from taps in a room only: on iPhones a running sound engine
 * can pause the player's music, which shouldn't happen just from browsing the home screen.
 */
export function warmAudio() {
  const a = audio(); // made (or resumed) here, inside the tap
  if (!a || warmed) return;
  warmed = true;
  // Older iPhones only unlock sound for a page once something has played inside a tap: one silent sample does it.
  try {
    const src = a.createBufferSource();
    src.buffer = a.createBuffer(1, 1, 22050);
    src.connect(a.destination);
    src.start(0);
  } catch { /* no sound on this device */ }
}
let warmed = false;

/** One note: frequency in Hz, start offset and length in seconds. */
function tone(a: AudioContext, freq: number, at: number, len: number, type: OscillatorType = 'triangle', vol = 0.08, slideTo?: number) {
  const t0 = a.currentTime + at;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + len);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * volume()), t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
  osc.connect(gain).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + len + 0.02);
}

export type Cue = 'power' | 'correct' | 'neg' | 'wrong' | 'prompt' | 'buzzMine' | 'buzzOther' | 'tick' | 'streak';

export function play(cue: Cue) {
  const a = audio();
  if (!a) return;
  switch (cue) {
    case 'power': // three soft rising notes
      [659.25, 880, 1174.66].forEach((f, i) => tone(a, f, i * 0.06, 0.22, 'sine', 0.045));
      break;
    case 'correct': // two soft notes
      tone(a, 659.25, 0, 0.16, 'sine', 0.045);
      tone(a, 880, 0.07, 0.24, 'sine', 0.045);
      break;
    case 'neg': // gentle low drop
      tone(a, 293.66, 0, 0.28, 'sine', 0.05, 196);
      break;
    case 'wrong': // muted low note
      tone(a, 261.63, 0, 0.2, 'sine', 0.035, 220);
      break;
    case 'prompt': // light questioning lift
      tone(a, 523.25, 0, 0.12, 'sine', 0.04);
      tone(a, 659.25, 0.09, 0.16, 'sine', 0.04);
      break;
    case 'buzzMine':
    case 'buzzOther':
      buzz(a, cue === 'buzzMine');
      break;
    case 'tick': // faint clock tick for the last seconds of an answer
      tone(a, 1000, 0, 0.04, 'sine', 0.015);
      break;
    case 'streak': // two soft high notes
      tone(a, 880, 0, 0.14, 'sine', 0.035);
      tone(a, 1318.5, 0.08, 0.2, 'sine', 0.035);
      break;
  }
}

/** The chosen buzz sound. Other players' buzzes are pitched lower and a little quieter, so you can tell them apart. */
function buzz(a: AudioContext, mine: boolean) {
  const k = mine ? 1 : 0.6;
  const v = mine ? 1 : 0.85;
  switch (buzzSound()) {
    case 'classic': // the original short square beep
      tone(a, 880 * k, 0, 0.16, 'square', 0.05 * v);
      break;
    case 'soft': // rounded sine bloop
      tone(a, 700 * k, 0, 0.2, 'sine', 0.07 * v, 820 * k);
      break;
    case 'chime': // small bell: a note and its faint fifth
      tone(a, 1046.5 * k, 0, 0.4, 'sine', 0.045 * v);
      tone(a, 1568 * k, 0.005, 0.28, 'sine', 0.018 * v);
      break;
    case 'pop': // quick pitch drop, like a bubble
      tone(a, 950 * k, 0, 0.09, 'sine', 0.08 * v, 320 * k);
      break;
    case 'wood': // short low knock
      tone(a, 440 * k, 0, 0.07, 'triangle', 0.1 * v, 330 * k);
      tone(a, 880 * k, 0, 0.03, 'triangle', 0.03 * v);
      break;
  }
}

// ---------- victory jingles (bought in the Shop, shared/stars.ts JINGLES) ----------

/** One note: frequency, start, length (seconds), wave, loudness. */
type Note = [number, number, number, OscillatorType?, number?];
const C4 = 261.63, E4 = 329.63, G4 = 392, C5 = 523.25, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880,
  C6 = 1046.5, D6 = 1174.66, E6 = 1318.51, G6 = 1567.98, C7 = 2093;

/** Short and soft on purpose: about a second and a half, quieter than a correct-answer chime at its peak. */
const JINGLE_NOTES: Record<string, Note[]> = {
  // A bell arpeggio, each note left to ring.
  chimes: [[C6, 0, 0.7, 'sine', 0.035], [E6, 0.12, 0.7, 'sine', 0.032], [G6, 0.24, 0.8, 'sine', 0.03], [C7, 0.36, 1.1, 'sine', 0.026]],
  // Four bright notes, the last one held over a soft chord.
  fanfare: [[G4, 0, 0.13, 'triangle', 0.07], [C5, 0.13, 0.13, 'triangle', 0.07], [E5, 0.26, 0.13, 'triangle', 0.07], [G5, 0.39, 0.75, 'triangle', 0.07],
    [C5, 0.39, 0.75, 'sine', 0.03], [E5, 0.39, 0.75, 'sine', 0.025]],
  // A little wind-up melody, high and plucked.
  musicbox: [[E6, 0, 0.35, 'sine', 0.035], [C6, 0.16, 0.35, 'sine', 0.035], [G5, 0.32, 0.35, 'sine', 0.035], [C6, 0.48, 0.35, 'sine', 0.035],
    [D6, 0.64, 0.35, 'sine', 0.035], [E6, 0.8, 0.35, 'sine', 0.035], [C7, 0.96, 0.8, 'sine', 0.025]],
  // Level clear: a quick square-wave run up, then a held top note.
  arcade: [[C5, 0, 0.08, 'square', 0.022], [E5, 0.07, 0.08, 'square', 0.022], [G5, 0.14, 0.08, 'square', 0.022], [C6, 0.21, 0.08, 'square', 0.022],
    [E5, 0.32, 0.08, 'square', 0.022], [G5, 0.39, 0.08, 'square', 0.022], [C6, 0.46, 0.5, 'square', 0.022], [C4, 0.46, 0.5, 'triangle', 0.05]],
  // A short brass-band flourish: da-da-da-daaa, then the octave.
  march: [[C5, 0, 0.1, 'triangle', 0.07], [C5, 0.13, 0.1, 'triangle', 0.07], [C5, 0.26, 0.1, 'triangle', 0.07], [G5, 0.4, 0.4, 'triangle', 0.07],
    [E4, 0.4, 0.4, 'triangle', 0.04], [F5, 0.82, 0.12, 'triangle', 0.06], [A5, 0.95, 0.12, 'triangle', 0.06],
    [C6, 1.08, 0.7, 'triangle', 0.065], [E5, 1.08, 0.7, 'sine', 0.03], [G4, 1.08, 0.7, 'sine', 0.03]],
};

/** Plays a victory jingle (on this device's sound setting and volume). Unknown ids play nothing. */
export function playJingle(id: string) {
  const notes = JINGLE_NOTES[id];
  const a = notes && audio();
  if (!a) return;
  for (const [f, at, len, type, vol] of notes) tone(a, f, at, len, type ?? 'sine', vol ?? 0.04);
}
