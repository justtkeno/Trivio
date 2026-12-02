import type { PublicState } from '../../shared/types';
import { act, roles } from './util';

/**
 * How the reader reads: keeping pace with the app's moving cursor (players may follow the words on screen) or at
 * their own pace (players only listen). The reader's choice alone; everyone else sees what it is.
 */
export function ReadingMode({ s, compact }: { s: PublicState; compact?: boolean }) {
  const r = roles(s);
  const own = !!s.settings.ownPace;
  const words = s.settings.showTextToPlayers && !own;
  if (!r.isReader) {
    return <p className="muted small reading-mode-note">{own ? 'The reader reads at their own pace: listen, the words aren’t on screen.' : words ? 'Players follow along with the words as the reader reads.' : 'Players listen to the reader; the words aren’t on screen.'}</p>;
  }
  return (
    <div className={`reading-mode ${compact ? 'compact' : ''}`}>
      <div className="seg" role="group" aria-label="Reading pace">
        <button className={own ? '' : 'on'} aria-pressed={!own} onClick={() => own && act('settings:update', { ownPace: false })} title="A cursor moves through the question at the reading speed; you read along with it">With cursor</button>
        <button className={own ? 'on' : ''} aria-pressed={own} onClick={() => !own && act('settings:update', { ownPace: true })} title="Read as fast or slow as you like; press Done reading at the end">Own pace</button>
      </div>
      <label className={`check ${own ? 'disabled' : ''}`}>
        <input type="checkbox" checked={words} disabled={own} onChange={(e) => act('settings:update', { showTextToPlayers: e.target.checked })} />
        <span>Players follow along with the words</span>
      </label>
      {!compact && <p className="muted small">{own
        ? 'Read at your own pace. Players only listen, so the words stay off their screens. Tap a word to mark your place (buzzes land there), and press Done reading at the end.'
        : 'A cursor moves through the question at the reading speed and you read along with it.'}</p>}
    </div>
  );
}
