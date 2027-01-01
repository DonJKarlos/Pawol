import * as Network from 'expo-network';
import { supabase, isSupabaseConfigured } from './supabase';
import { applyRemoteContent, getMeta, setMeta, unsyncedHistory, markHistorySynced, takePendingOps, clearPendingOp } from '../db/localDb';

let running = false;
let timer: ReturnType<typeof setInterval> | null = null;

export async function isOnline(): Promise<boolean> {
  try { const s = await Network.getNetworkStateAsync(); return !!s.isConnected && s.isInternetReachable !== false; } catch { return false; }
}

/** Synchronisation bidirectionnelle : contenus (pull) + historique & operations en attente (push). */
export async function syncNow(userId?: string | null): Promise<{ ok: boolean; pulled: number; pushed: number }> {
  if (running || !isSupabaseConfigured || !(await isOnline())) return { ok: false, pulled: 0, pushed: 0 };
  running = true;
  let pulled = 0, pushed = 0;
  try {
    // 1) PULL contenus (dictionnaire, proverbes, expressions...) modifies depuis la derniere synchro
    const since = (await getMeta('content_synced_at')) ?? '1970-01-01T00:00:00Z';
    const { data, error } = await supabase.rpc('get_content_since', { since_ts: since });
    if (!error && data) {
      await applyRemoteContent(data as never[]);
      pulled = (data as unknown[]).length;
      await setMeta('content_synced_at', new Date().toISOString());
    }
    // 2) PUSH historique non synchronise
    if (userId) {
      const items = await unsyncedHistory();
      if (items.length) {
        const rows = items.map(h => ({ id: h.id, user_id: userId, source_lang: h.sourceLang, target_lang: h.targetLang, source_text: h.sourceText,
          translated_text: h.translatedText, phonetic: h.phonetic, grammar_note: h.grammarNote, selected_variant: h.selectedVariant, is_favorite: h.isFavorite, created_at: h.createdAt }));
        const { error: e2 } = await supabase.from('translations').upsert(rows);
        if (!e2) { await markHistorySynced(items.map(i => i.id)); pushed += items.length; }
      }
    }
    // 3) PUSH operations en attente (feedbacks, bugs...) crees hors-ligne
    for (const op of await takePendingOps()) {
      const { error: e3 } = await supabase.from(op.table_name).insert(JSON.parse(op.payload));
      if (!e3) { await clearPendingOp(op.id); pushed++; }
    }
    return { ok: true, pulled, pushed };
  } catch { return { ok: false, pulled, pushed }; }
  finally { running = false; }
}

/** Lance la synchro au demarrage puis periodiquement : des que le mobile a internet, tout est synchronise. */
export function startAutoSync(getUserId: () => string | null) {
  if (timer) return;
  syncNow(getUserId());
  timer = setInterval(() => { syncNow(getUserId()); }, 60_000);
}
export function stopAutoSync() { if (timer) clearInterval(timer); timer = null; }
