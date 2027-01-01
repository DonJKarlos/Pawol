import { supabase, isSupabaseConfigured } from './supabase';
import { isOnline } from './sync';
import { queueOp } from '../db/localDb';
import type { FeedbackItem } from '../types';

/** Envoie un feedback / bug : immediat si connecte, sinon mis en file locale et envoye a la prochaine synchro. */
export async function sendFeedback(f: FeedbackItem, userId?: string | null, appVersion = '1.0.0') {
  const row = { user_id: userId ?? null, type: f.type, content: f.content, translation_id: f.translationId ?? null, severity: f.severity ?? 'medium', app_version: appVersion };
  if (isSupabaseConfigured && (await isOnline())) {
    const { error } = await supabase.from('feedbacks').insert(row);
    if (!error) return { ok: true, queued: false };
  }
  await queueOp('feedbacks', 'insert', row);
  return { ok: true, queued: true };
}
