import { supabase, isSupabaseConfigured } from './supabase';

export interface PromoResult { valid: boolean; message: string; discountPercent?: number; freeMonths?: number; }

/** Validation + enregistrement cote serveur (RPC redeem_promo_code) : limite d'usage, dates de validite, un code par compte. */
export async function redeemPromo(code: string): Promise<PromoResult> {
  const c = code.trim().toUpperCase();
  if (!/^[A-Z0-9-]{4,24}$/.test(c)) return { valid: false, message: 'Format de code invalide.' };
  if (!isSupabaseConfigured) return { valid: false, message: 'Connexion requise pour valider un code.' };
  const { data, error } = await supabase.rpc('redeem_promo_code', { p_code: c });
  if (error) return { valid: false, message: error.message };
  return data as PromoResult;
}
