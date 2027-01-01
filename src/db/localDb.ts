import * as SQLite from 'expo-sqlite';
import { DICTIONARY } from '../data/dictionary';
import { PROVERBS, EXPRESSIONS, GRAMMAR_RULES } from '../data/proverbs';
import type { DictEntry, Proverb, Expression, GrammarRule, HistoryItem } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDb() {
  if (!db) db = await SQLite.openDatabaseAsync('pawol.db');
  return db;
}

/** Cree le schema local (miroir des tables Supabase) et seed les donnees embarquees. */
export async function initLocalDb() {
  const d = await getDb();
  await d.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS content (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL,            -- dictionary | proverb | expression | grammar
      lang_code TEXT, content_tags TEXT NOT NULL DEFAULT '["standard"]',
      payload TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1, updated_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_content_kind ON content(kind);
    CREATE TABLE IF NOT EXISTS history (
      id TEXT PRIMARY KEY, payload TEXT NOT NULL, created_at TEXT NOT NULL, synced INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS pending_ops (
      id INTEGER PRIMARY KEY AUTOINCREMENT, table_name TEXT NOT NULL, op TEXT NOT NULL, payload TEXT NOT NULL, created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);
  `);
  const row = await d.getFirstAsync<{ c: number }>('SELECT COUNT(*) AS c FROM content');
  if (!row || row.c === 0) await seedFromBundle();
}

async function upsert(kind: string, id: string, lang: string | null, tags: string[], payload: unknown, version = 1) {
  const d = await getDb();
  await d.runAsync(
    'INSERT OR REPLACE INTO content (id, kind, lang_code, content_tags, payload, version, updated_at) VALUES (?,?,?,?,?,?,?)',
    [id, kind, lang, JSON.stringify(tags), JSON.stringify(payload), version, new Date().toISOString()]);
}

async function seedFromBundle() {
  for (const e of DICTIONARY) await upsert('dictionary', e.id, e.langCode, e.contentTags, e);
  for (const p of PROVERBS) await upsert('proverb', p.id, p.langCode, p.contentTags, p);
  for (const x of EXPRESSIONS) await upsert('expression', x.id, x.langCode, x.contentTags, x);
  for (const g of GRAMMAR_RULES) await upsert('grammar', g.id, g.langCode, ['standard'], g);
}

/** Lecture filtree : les contenus adult/vulgar/sexual ne sont JAMAIS lus si allowAdult=false (filtrage au niveau SQL). */
export async function readContent<T>(kind: 'dictionary' | 'proverb' | 'expression' | 'grammar', allowAdult: boolean): Promise<T[]> {
  const d = await getDb();
  const sql = allowAdult
    ? 'SELECT payload FROM content WHERE kind = ?'
    : `SELECT payload FROM content WHERE kind = ? AND content_tags NOT LIKE '%"adult"%' AND content_tags NOT LIKE '%"vulgar"%' AND content_tags NOT LIKE '%"sexual"%'`;
  const rows = await d.getAllAsync<{ payload: string }>(sql, [kind]);
  return rows.map(r => JSON.parse(r.payload) as T);
}
export const readDictionary = (a: boolean) => readContent<DictEntry>('dictionary', a);
export const readProverbs = (a: boolean) => readContent<Proverb>('proverb', a);
export const readExpressions = (a: boolean) => readContent<Expression>('expression', a);
export const readGrammar = () => readContent<GrammarRule>('grammar', true);

export async function applyRemoteContent(rows: { id: string; kind: string; lang_code: string; content_tags: string[]; payload: unknown; version: number; deleted?: boolean }[]) {
  const d = await getDb();
  for (const r of rows) {
    if (r.deleted) await d.runAsync('DELETE FROM content WHERE id = ?', [r.id]);
    else await upsert(r.kind, r.id, r.lang_code, r.content_tags, r.payload, r.version);
  }
}

export async function getMeta(key: string) {
  const d = await getDb();
  return (await d.getFirstAsync<{ value: string }>('SELECT value FROM meta WHERE key = ?', [key]))?.value ?? null;
}
export async function setMeta(key: string, value: string) {
  const d = await getDb();
  await d.runAsync('INSERT OR REPLACE INTO meta (key, value) VALUES (?,?)', [key, value]);
}

// ---- Historique local ----
export async function saveHistoryLocal(h: HistoryItem) {
  const d = await getDb();
  await d.runAsync('INSERT OR REPLACE INTO history (id, payload, created_at, synced, deleted) VALUES (?,?,?,?,0)', [h.id, JSON.stringify(h), h.createdAt, h.synced ? 1 : 0]);
}
export async function loadHistoryLocal(): Promise<HistoryItem[]> {
  const d = await getDb();
  const rows = await d.getAllAsync<{ payload: string }>('SELECT payload FROM history WHERE deleted = 0 ORDER BY created_at DESC LIMIT 500');
  return rows.map(r => JSON.parse(r.payload));
}
export async function deleteHistoryLocal(id: string) {
  const d = await getDb();
  await d.runAsync('UPDATE history SET deleted = 1, synced = 0 WHERE id = ?', [id]);
}
export async function unsyncedHistory(): Promise<HistoryItem[]> {
  const d = await getDb();
  const rows = await d.getAllAsync<{ payload: string }>('SELECT payload FROM history WHERE synced = 0 AND deleted = 0');
  return rows.map(r => JSON.parse(r.payload));
}
export async function markHistorySynced(ids: string[]) {
  const d = await getDb();
  for (const id of ids) await d.runAsync('UPDATE history SET synced = 1 WHERE id = ?', [id]);
}
export async function queueOp(table: string, op: string, payload: unknown) {
  const d = await getDb();
  await d.runAsync('INSERT INTO pending_ops (table_name, op, payload, created_at) VALUES (?,?,?,?)', [table, op, JSON.stringify(payload), new Date().toISOString()]);
}
export async function takePendingOps() {
  const d = await getDb();
  return d.getAllAsync<{ id: number; table_name: string; op: string; payload: string }>('SELECT id, table_name, op, payload FROM pending_ops ORDER BY id');
}
export async function clearPendingOp(id: number) {
  const d = await getDb();
  await d.runAsync('DELETE FROM pending_ops WHERE id = ?', [id]);
}
