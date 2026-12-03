import { useEffect, useState } from 'react';
import type { Look } from '../../shared/accounts';
import { AVATAR_FRAMES, PROFILE_COLORS, rewardKey, type Reward } from '../../shared/profile';
import { DAILY_STARS, JINGLES, SOLO_STARS_PER_DAY, STAR, WIN_STARS, shopKey } from '../../shared/stars';
import { buyItem, updateMe, useAccount } from '../account';
import { playJingle } from '../sounds';
import { Avatar, tint } from './Account';
import { Icon } from './Icon';

/**
 * The Shop (your own profile → Shop): spend stars on victory jingles, avatar frames and profile colors.
 * Buying takes two taps (Buy, then Confirm), so a stray tap on a phone doesn't spend anything.
 * `onLook` shows a newly used frame or color on the profile at once.
 */
export function Shop({ onLook }: { onLook: (look: Partial<Look>) => void }) {
  const { me } = useAccount();
  const [busy, setBusy] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ text: string; error?: boolean } | null>(null);
  useEffect(() => {
    if (!confirm) return;
    const t = setTimeout(() => setConfirm(null), 4000);
    return () => clearTimeout(t);
  }, [confirm]);
  if (!me) return null;
  const owned = new Set(me.owned);

  const run = async (key: string, fn: () => Promise<string>) => {
    setBusy(key); setMsg(null);
    try { setMsg({ text: await fn() }); } catch (e: any) { setMsg({ text: e.message, error: true }); } finally { setBusy(null); }
  };
  const buy = (key: string, name: string) => {
    if (confirm !== key) { setConfirm(key); return; }
    setConfirm(null);
    void run(key, async () => { await buyItem(key); return `${name} is yours.`; });
  };
  const use = (key: string, patch: { frame?: string; color?: string; jingle?: string | null }, text: string) => run(key, async () => {
    const u = await updateMe(patch);
    if (patch.frame || patch.color) onLook({ color: u.color, frame: u.frame });
    return text;
  });

  /** Buy / Confirm / Use / In use, for one item. */
  const action = (key: string, name: string, price: number, inUse: boolean, onUse: () => void) => {
    if (owned.has(key)) {
      return inUse
        ? <span className="shop-in-use small"><Icon name="check" /> In use</span>
        : <button type="button" className="btn small" disabled={!!busy} onClick={onUse}>Use</button>;
    }
    const short = price - me.stars;
    if (short > 0) return <span className="shop-price muted small" title={`${short.toLocaleString()} more ${STAR} needed`}>{price.toLocaleString()} {STAR}</span>;
    return (
      <button type="button" className={`btn small ${confirm === key ? 'primary' : ''}`} disabled={!!busy} onClick={() => buy(key, name)}
        aria-label={confirm === key ? `Confirm: buy ${name} for ${price} stars` : `Buy ${name} for ${price} stars`}>
        {confirm === key ? `Confirm · ${price.toLocaleString()} ${STAR}` : `Buy · ${price.toLocaleString()} ${STAR}`}
      </button>
    );
  };

  const shopFrames = AVATAR_FRAMES.filter((f) => f.price);
  const shopColors = PROFILE_COLORS.filter((c) => c.price);
  const rewardRow = (r: Reward, kind: 'frame' | 'color', preview: React.ReactNode) => {
    const key = rewardKey(r);
    const inUse = kind === 'frame' ? me.frame === r.id : me.color === r.id;
    return (
      <li key={key} className={`shop-tile ${owned.has(key) ? 'owned' : ''}`}>
        {preview}
        <span className="shop-name">{r.name}</span>
        {action(key, r.name, r.price!, inUse, () => use(key, kind === 'frame' ? { frame: r.id } : { color: r.id }, `Now using ${r.name}.`))}
      </li>
    );
  };

  return (
    <>
      <section className="card shop-head">
        <div className="row between">
          <h2>Shop</h2>
          <span className="star-balance" aria-label={`${me.stars} stars`}>{me.stars.toLocaleString()} <span aria-hidden="true">{STAR}</span></span>
        </div>
        <p className="muted small">
          Stars come from finished games while logged in: 1 for every 4 tossups played, 1 per correct answer, {WIN_STARS} for beating another person
          and {DAILY_STARS} for the daily challenge. Games against nobody or only bots pay up to {SOLO_STARS_PER_DAY} {STAR} a day. Everything here is for looks: nothing changes a score.
        </p>
        {msg && <p className={`small ${msg.error ? 'error' : 'shop-msg'}`} role="status">{msg.text}</p>}
      </section>

      <section className="card shop-section">
        <h3>Victory jingles</h3>
        <p className="muted small">Plays for everyone in the room when you win a game.</p>
        <ul className="shop-list">
          {JINGLES.map((j) => {
            const key = shopKey('jingle', j.id);
            const inUse = me.jingle === j.id;
            return (
              <li key={key} className={`shop-row ${owned.has(key) ? 'owned' : ''}`}>
                <button type="button" className="btn small ghost shop-play" aria-label={`Play ${j.name}`} onClick={() => playJingle(j.id)}><Icon name="play" /></button>
                <span className="grow"><b>{j.name}</b> <span className="muted small">· {j.blurb}</span></span>
                {inUse && <button type="button" className="btn small ghost" disabled={!!busy} onClick={() => use(key, { jingle: null }, 'No jingle when you win.')}>Turn off</button>}
                {action(key, j.name, j.price, inUse, () => use(key, { jingle: j.id }, `${j.name} plays when you win.`))}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card shop-section">
        <h3>Avatar frames</h3>
        <ul className="shop-grid">
          {shopFrames.map((f) => rewardRow(f, 'frame', <Avatar name={me.displayName} color={me.color} frame={f.id} pic={me.pic} force />))}
        </ul>
      </section>

      <section className="card shop-section">
        <h3>Profile colors</h3>
        <ul className="shop-grid">
          {shopColors.map((c) => {
            const t = tint(c.id, true);
            return rewardRow(c, 'color', <span className={`shop-swatch ${t.className}`} style={t.style} aria-hidden="true" />);
          })}
        </ul>
        <p className="muted small">Bought frames and colors also show in Edit profile.</p>
      </section>
    </>
  );
}
