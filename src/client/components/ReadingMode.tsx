import { useEffect, useState } from 'react';
import type { PublicState } from '../../shared/types';
import { act, roles } from './util';

/**
 * Whether players follow along with the words while the reader reads, shown at the reading speed. The reader's choice
 * alone; everyone else sees what it is. `compact`: inside the reader's controls, which already have the speed slider.
 */
export function ReadingMode({ s, compact }: { s: PublicState; compact?: boolean }) {
  const r = roles(s);
  const on = s.settings.showTextToPlayers;
  const [wpm, setWpm] = useState(s.settings.wpm);
  useEffect(() => setWpm(s.settings.wpm), [s.settings.wpm]);
  const saveWpm = () => wpm !== s.settings.wpm && act('settings:update', { wpm });
  if (!r.isReader) {
    return <p className="muted small reading-mode-note">{on ? `Players follow along with the words as the reader reads (${s.settings.wpm} wpm).` : 'Players listen to the reader; the words aren’t on screen.'}</p>;
  }
  return (
    <div className="reading-mode">
      <label className="check">
        <input type="checkbox" checked={on} onChange={(e) => act('settings:update', { showTextToPlayers: e.target.checked })} />
        <span>Players follow along with the words</span>
      </label>
      {!compact && (
        <label className="wpm">
          <span>{wpm} wpm</span>
          <input type="range" min={100} max={600} step={10} value={wpm} aria-label="Reading speed" onChange={(e) => setWpm(Number(e.target.value))}
            onPointerUp={saveWpm} onKeyUp={saveWpm} />
        </label>
      )}
      {!compact && <p className="muted small">{on ? 'Words appear on players’ screens at this speed, along with your cursor. Read along with it.' : 'Players only listen. Your cursor still moves at this speed.'}</p>}
    </div>
  );
}
