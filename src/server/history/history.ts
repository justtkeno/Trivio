import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import pg from 'pg';

/** How many question ids each player's history keeps (newest first); older ones may come up again. */
export const HISTORY_MAX = 3000;
/** File histories untouched this long are dropped (old guest browsers). */
const FILE_KEEP_MS = 180 * 86_400_000;

/** Where each player's past questions are kept: one newest-first list of ids per player key (`a:` account, `g:` guest browser). */
export interface HistoryStore {
  init(): Promise<void>;
  get(key: string): Promise<string[]>;
  /** Save these players' lists. */
  put(rows: { key: string; ids: string[] }[]): Promise<void>;
  flush(): void;
}

export class FileHistoryStore implements HistoryStore {
  private rows: Record<string, { ids: string[]; at: number }> = {};
  constructor(private file: string | null) {}
  async init() {
    if (!this.file || !existsSync(this.file)) return;
    try { this.rows = JSON.parse(readFileSync(this.file, 'utf8')).rows ?? {}; } catch (e) { console.error(`Could not read ${this.file}:`, e); }
    const cutoff = Date.now() - FILE_KEEP_MS;
    for (const [k, r] of Object.entries(this.rows)) if (!(r.at > cutoff)) delete this.rows[k];
  }
  async get(key: string) { return [...(this.rows[key]?.ids ?? [])]; }
  async put(rows: { key: string; ids: string[] }[]) {
    const at = Date.now();
    for (const r of rows) this.rows[r.key] = { ids: [...r.ids], at };
    this.flush();
  }
  flush() {
    if (!this.file) return;
    try {
      mkdirSync(dirname(this.file), { recursive: true });
      writeFileSync(`${this.file}.tmp`, JSON.stringify({ rows: this.rows }));
      renameSync(`${this.file}.tmp`, this.file);
    } catch (e) { console.error('Could not save question history:', e); }
  }
}

export class PgHistoryStore implements HistoryStore {
  private pool: pg.Pool;
  constructor(url: string) {
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
    this.pool = new pg.Pool({ connectionString: url, max: 2, ssl: local ? undefined : { rejectUnauthorized: false } });
    this.pool.on('error', (e) => console.error('Postgres pool error (history):', e.message));
  }
  async init() {
    await this.pool.query(`CREATE TABLE IF NOT EXISTS question_history (
      player_key TEXT PRIMARY KEY, ids TEXT NOT NULL, updated_at BIGINT NOT NULL
    )`);
  }
  async get(key: string) {
    const r = await this.pool.query<{ ids: string }>('SELECT ids FROM question_history WHERE player_key = $1', [key]);
    try { const ids = JSON.parse(r.rows[0]?.ids ?? '[]'); return Array.isArray(ids) ? ids.filter((x) => typeof x === 'string') : []; } catch { return []; }
  }
  async put(rows: { key: string; ids: string[] }[]) {
    const at = Date.now();
    for (const r of rows) {
      await this.pool.query(`INSERT INTO question_history (player_key, ids, updated_at) VALUES ($1, $2, $3)
        ON CONFLICT (player_key) DO UPDATE SET ids = EXCLUDED.ids, updated_at = EXCLUDED.updated_at`, [r.key, JSON.stringify(r.ids), at]);
    }
  }
  flush() {}
}

/**
 * Which questions each player has already had, across every room and game, so a new game doesn't deal them
 * the same questions again. Lists are read from the store the first time a player is seen and kept in memory;
 * new questions are written back every few seconds (and on shutdown).
 */
export class QuestionHistory {
  private lists = new Map<string, string[]>();
  private loading = new Map<string, Promise<string[]>>();
  private dirty = new Set<string>();
  ready: Promise<void>;

  constructor(private store: HistoryStore, saveEveryMs = 15_000) {
    this.ready = store.init().catch((e) => console.error('Question history unavailable:', e));
    if (saveEveryMs > 0) setInterval(() => void this.save(), saveEveryMs).unref?.();
  }

  /** A player's past questions, newest first (loaded from the store once). */
  async get(key: string): Promise<string[]> {
    const have = this.lists.get(key);
    if (have) return have;
    let p = this.loading.get(key);
    if (!p) {
      p = this.ready.then(() => this.store.get(key)).catch((e) => { console.error('Could not read question history:', e?.message ?? e); return []; });
      this.loading.set(key, p);
    }
    const ids = await p;
    this.loading.delete(key);
    // A question added while this was loading is already in the list.
    if (!this.lists.has(key)) this.lists.set(key, ids.slice(0, HISTORY_MAX));
    return this.lists.get(key)!;
  }

  /** These players just got this question. */
  async add(keys: string[], id: string) {
    for (const key of new Set(keys)) {
      const list = await this.get(key);
      const at = list.indexOf(id);
      if (at === 0) continue;
      if (at > 0) list.splice(at, 1);
      list.unshift(id);
      if (list.length > HISTORY_MAX) list.length = HISTORY_MAX;
      this.dirty.add(key);
    }
  }

  /** Write changed lists to the store. */
  async save() {
    if (!this.dirty.size) return;
    const rows = [...this.dirty].map((key) => ({ key, ids: this.lists.get(key) ?? [] }));
    this.dirty.clear();
    try { await this.store.put(rows); } catch (e: any) {
      console.error('Could not save question history:', e?.message ?? e);
      for (const r of rows) this.dirty.add(r.key);
    }
  }

  /** On shutdown: the file store writes synchronously. */
  flush() {
    if (!this.dirty.size) return this.store.flush();
    void this.save();
    this.store.flush();
  }

  /** Forget the in-memory copies of lists that are saved (to keep memory small); they load again on demand. */
  trim(keep: (key: string) => boolean) {
    for (const key of this.lists.keys()) if (!this.dirty.has(key) && !keep(key)) this.lists.delete(key);
  }
}
