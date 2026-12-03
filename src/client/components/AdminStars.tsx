import { useState } from 'react';
import { SHOP_ITEMS, type ShopItem } from '../../shared/profile';
import { STAR } from '../../shared/stars';
import { adminSetItems, adminSetStars } from '../account';

type Run = (fn: () => Promise<string | void>) => Promise<void>;

/** Asks for a whole number of stars (commas and spaces allowed); null when cancelled or not a number. */
function ask(text: string, allowZero = false) {
  const raw = prompt(text);
  const n = Math.trunc(Number(String(raw ?? '').replace(/[,\s]/g, '')));
  return raw && Number.isFinite(n) && (n > 0 || (allowZero && n === 0)) ? n : null;
}

/** Admin star tools for one account (yours too): add, take away or set an exact balance. Calls `onChange` with the new balance. */
export function AdminStars({ username, mine, run, busy, onChange }: {
  username: string; mine?: boolean; run: Run; busy: boolean; onChange?: (stars: number) => void;
}) {
  const who = mine ? 'You have' : `@${username} has`;
  const done = (r: { stars: number }) => { onChange?.(r.stars); return `${who} ${r.stars.toLocaleString()} ${STAR} now.`; };
  const add = (sign: 1 | -1) => {
    const n = ask(`How many stars to ${sign > 0 ? 'give' : 'take away from'}${mine ? ' yourself' : ` @${username}`}?\n(A game usually pays 5–25; Shop items cost 150–10,000.)`);
    if (n) void run(async () => done(await adminSetStars(username, { add: sign * n })));
  };
  const set = () => {
    const n = ask(`Set ${mine ? 'your' : `@${username}’s`} stars to exactly:`, true);
    if (n !== null) void run(async () => done(await adminSetStars(username, { set: n })));
  };
  return (
    <>
      <button type="button" className="btn small" disabled={busy} onClick={() => add(1)}>+ Stars</button>
      <button type="button" className="btn small" disabled={busy} onClick={() => add(-1)}>− Stars</button>
      <button type="button" className="btn small" disabled={busy} onClick={set}>Set stars</button>
    </>
  );
}

const GROUPS: [ShopItem['kind'], string][] = [['jingle', 'Victory jingles'], ['frame', 'Avatar frames'], ['color', 'Profile colors']];

/**
 * Admin: give or take any Shop item (jingles, frames, colors) for free, one tap each. The owner's own color and
 * frame aren't here: they stay yours. Taking away one they wear puts it back to the default.
 */
export function AdminItems({ username, items, onChange }: { username: string; items: string[]; onChange: (items: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const save = async (next: string[]) => {
    setBusy(true); setErr(null);
    try { onChange(await adminSetItems(username, next)); } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  };
  const toggle = (key: string) => save(items.includes(key) ? items.filter((k) => k !== key) : [...items, key]);
  const all = SHOP_ITEMS.map((i) => i.key);
  return (
    <>
      {GROUPS.map(([kind, label]) => (
        <div key={kind}>
          <h5 className="muted small">{label}</h5>
          <div className="chips">
            {SHOP_ITEMS.filter((i) => i.kind === kind).map((i) => {
              const on = items.includes(i.key);
              return (
                <button key={i.key} type="button" className={`chip ${on ? 'on' : ''}`} aria-pressed={on} disabled={busy} title={`${i.price.toLocaleString()} ${STAR} in the Shop`} onClick={() => toggle(i.key)}>
                  {on ? '✓ ' : ''}{i.name}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="row gap">
        <button type="button" className="btn small" disabled={busy || items.length === all.length} onClick={() => save(all)}>Give everything</button>
        <button type="button" className="btn small ghost" disabled={busy || !items.length} onClick={() => { if (confirm(`Take every Shop item away from @${username}? Stars they spent don’t come back.`)) void save([]); }}>Take all away</button>
      </div>
      {err && <p className="error small">{err}</p>}
    </>
  );
}
