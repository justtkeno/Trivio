import { lazy, Suspense, type ComponentProps, type ComponentType, type ReactNode } from 'react';
import { toast } from './components/util';

/*
 * Screens most visits never open (profiles, admin tools, the tutorial, help) are split out of the main script, so
 * phones download and start less before the home screen shows. They load when first opened, and the common ones are
 * fetched in the background a few seconds after the page settles (the service worker keeps them for offline use).
 */

const RELOADED = 'qb:chunkReload';

/**
 * Load a split-out file, once more after a short wait if the network hiccups. If it's still missing, the site was most
 * likely updated since this page opened (old files are gone): outside a room the page reloads once to pick up the
 * new version; in a room, where a reload would interrupt the game, it says so and shows nothing instead.
 */
async function loadChunk<M>(load: () => Promise<M>): Promise<M | null> {
  try {
    return await load();
  } catch {
    await new Promise((r) => setTimeout(r, 1000));
    try {
      return await load();
    } catch {
      let reloaded = false;
      try { reloaded = Date.now() - Number(sessionStorage.getItem(RELOADED) ?? 0) < 60_000; } catch { /* storage blocked */ }
      if (!location.pathname.startsWith('/r/') && !reloaded) {
        try { sessionStorage.setItem(RELOADED, String(Date.now())); } catch { /* storage blocked */ }
        location.reload();
        return new Promise<never>(() => {});
      }
      toast('Trivio was just updated. Reload the page to open this.');
      return null;
    }
  }
}

const Nothing = () => null;

/** A named export of a split-out file as a component, shown as soon as its file arrives (`fallback` until then). */
export function lazyNamed<M extends Record<K, ComponentType<any>>, K extends keyof M>(load: () => Promise<M>, name: K, fallback: ReactNode = null) {
  const Loaded = lazy(() => loadChunk(load).then((m) => ({ default: (m ? m[name] : Nothing) as ComponentType<any> })));
  function Lazy(props: ComponentProps<M[K]>) {
    return <Suspense fallback={fallback}><Loaded {...props} /></Suspense>;
  }
  Lazy.displayName = `Lazy(${String(name)})`;
  return Lazy;
}

/** Fetch these in the background once the page is idle, so opening them later is instant (and works offline). */
export function prefetchLater(loads: (() => Promise<unknown>)[]) {
  const run = () => { for (const l of loads) l().catch(() => { /* fetched again when opened */ }); };
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  // Well after the first screen and the socket are up; data-saver phones skip it.
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saveData) return;
  setTimeout(() => (idle ? idle(run, { timeout: 5000 }) : run()), 4000);
}

// ---------- the split-out screens ----------
const loadProfile = () => import('./components/Profile');
const loadHelp = () => import('./components/Help');
const loadLeaderboards = () => import('./components/Leaderboards');
const loadTutorial = () => import('./components/Tutorial');

export const Profile = lazyNamed(loadProfile, 'Profile');
export const Help = lazyNamed(loadHelp, 'Help');
export const Leaderboards = lazyNamed(loadLeaderboards, 'Leaderboards');
export const Privacy = lazyNamed(() => import('./components/Privacy'), 'Privacy');
export const Spectate = lazyNamed(() => import('./components/Spectate'), 'Spectate');
export const Tutorial = lazyNamed(loadTutorial, 'Tutorial');
/** Site admins only, so it's never fetched in the background. */
export const SiteAdminPanel = lazyNamed(() => import('./components/SiteAdmin'), 'SiteAdminPanel');

/** What players open most from home: their profile, the boards, How to play, and the invite QR code. */
export function prefetchCommon() {
  prefetchLater([loadProfile, loadLeaderboards, loadTutorial, loadHelp, () => import('qrcode')]);
}
