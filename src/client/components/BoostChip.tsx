import { useEffect, useState } from 'react';
import { fmtMultiplier } from '../../shared/levels';
import { useStarBoost, useXpBoost } from '../account';
import { STAR } from '../../shared/stars';
import type { BoostView } from '../../shared/levels';

const left = (ms: number) => {
  const m = Math.max(1, Math.ceil(ms / 60_000));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h} h${m % 60 ? ` ${m % 60} min` : ''}` : `${Math.floor(h / 24)} d${h % 24 ? ` ${h % 24} h` : ''}`;
};

/** Small "2× XP · 41 min left" and "3× ★" chips while an XP or star boost is on this player. Nothing otherwise. */
export function BoostChip({ className = '' }: { className?: string }) {
  const xp = useXpBoost();
  const stars = useStarBoost();
  const [, tick] = useState(0);
  useEffect(() => {
    if (!xp && !stars) return;
    const t = setInterval(() => tick((n) => n + 1), 20_000);
    return () => clearInterval(t);
  }, [xp, stars]);
  const now = Date.now();
  const chip = (b: BoostView | null, what: string, unit: string) => (b && b.endsAt > now ? (
    <span className={`boost-chip ${className}`} title={b.personal ? `A ${what} boost just for you` : `A ${what} boost for everyone`}>
      <b>{fmtMultiplier(b.multiplier)} {unit}</b>{b.personal ? ' for you' : ''} · {left(b.endsAt - now)} left
    </span>
  ) : null);
  return <>{chip(xp, 'XP', 'XP')}{chip(stars, 'star', STAR)}</>;
}
