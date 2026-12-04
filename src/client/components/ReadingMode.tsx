import { useEffect, useState } from 'react';
import type { PublicState } from '../../shared/types';
import { act, roles } from './util';

/** The big-screen view's address, for typing into a TV's browser: "playtrivioqb.onrender.com/watch/ABCD". */
const watchAddress = (code: string) => `${location.host}/watch/${code}`;
export const openBigScreen = (code: string) => window.open(`/watch/${code}`, '_blank', 'noopener');

/**
 * How the reader reads (with the moving cursor, or at their own pace with Done reading, which turns powers and negs
 * off) and where the words show while the reader reads: on players' phones (at the reading speed) and on the big screen (the
 * big-screen view on a TV). The reader's choice alone; everyone else sees what it is. `compact`: inside the reader's controls, which
 * already have the speed slider.
 */
export function ReadingMode({ s, compact }: { s: PublicState; compact?: boolean }) {
  const r = roles(s);
  const own = !!s.settings.ownPace;
  const phones = s.settings.showTextToPlayers && !own;
  const tv = s.settings.bigScreenWords !== false;
  const [wpm, setWpm] = useState(s.settings.wpm);
  useEffect(() => setWpm(s.settings.wpm), [s.settings.wpm]);
  const saveWpm = () => wpm !== s.settings.wpm && act('settings:update', { wpm });
  if (!r.isReader) {
    return <p className="muted small reading-mode-note">{own ? 'The reader reads at their own pace: listen and buzz any time. No powers or negs.' : phones ? `Players follow along with the words as the reader reads (${s.settings.wpm} wpm).` : tv ? 'Listen to the reader. The words show on the big screen, not on phones.' : 'Players listen to the reader; the words aren’t on screen.'}</p>;
  }
  return (
    <div className="reading-mode">
      <div className="seg" role="group" aria-label="Reading pace">
        <button className={own ? '' : 'on'} aria-pressed={!own} onClick={() => own && act('settings:update', { ownPace: false })} title="A cursor moves through the question at the reading speed; you read along with it">With cursor</button>
        <button className={own ? 'on' : ''} aria-pressed={own} onClick={() => !own && act('settings:update', { ownPace: true })} title="Read as fast or slow as you like; press Done reading at the end. Turns powers and negs off">Own pace</button>
      </div>
      <label className={`check ${own ? 'disabled' : ''}`}>
        <input type="checkbox" checked={phones} disabled={own} onChange={(e) => act('settings:update', { showTextToPlayers: e.target.checked })} />
        <span>Players follow along on their phones</span>
      </label>
      <label className="check">
        <input type="checkbox" checked={tv} onChange={(e) => act('settings:update', { bigScreenWords: e.target.checked })} />
        <span>Words on the big screen</span>
      </label>
      {!compact && own && <p className="muted small">Read as fast or slow as you like and press <b>Done reading</b> at the end. Players only listen and can buzz any time. The app can’t tell which word you’d reached, so powers and negs are off.</p>}
      {!compact && !own && (
        <label className="wpm">
          <span>{wpm} wpm</span>
          <input type="range" min={100} max={600} step={10} value={wpm} aria-label="Reading speed" onChange={(e) => setWpm(Number(e.target.value))}
            onPointerUp={saveWpm} onKeyUp={saveWpm} />
        </label>
      )}
      {!compact && (
        <div className="tv-setup">
          <p className="muted small">
            <b>Reading to a TV?</b> Keep this screen for yourself: it has the answers and your controls. Put the big-screen view on the TV: it shows the question as you read it{tv ? '' : ' (with words on the big screen on)'} and the scores, never an answer before the question ends. Open <b className="nw">{watchAddress(s.code)}</b> in the TV’s browser, or open it here and cast that tab or drag the window to the TV.
          </p>
          <button className="btn small" onClick={() => openBigScreen(s.code)}>Open big-screen view</button>
        </div>
      )}
    </div>
  );
}
