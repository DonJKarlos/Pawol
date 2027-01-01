import AsyncStorage from '@react-native-async-storage/async-storage';
import { WEEKLY_CREDITS, MONTHLY_CREDITS, FREE_MAX_MONTHS } from '../constants/subscriptions';
import type { CreditState, CreoleCode } from '../types';

const KEY = 'pawol_credits_v1';
const LANG_KEY = 'pawol_free_lang_v1';

export const countWords = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const pad = (n: number) => String(n).padStart(2, '0');
export const monthKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
export function weekKey(d = new Date()) {                       // semaine ISO
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return `${t.getUTCFullYear()}-W${pad(Math.ceil(((+t - +y0) / 86400000 + 1) / 7))}`;
}

export async function loadCredits(): Promise<CreditState> {
  const raw = await AsyncStorage.getItem(KEY);
  const now = new Date();
  let s: CreditState = raw ? JSON.parse(raw) : { weekKey: weekKey(now), monthKey: monthKey(now), weekUsed: 0, monthUsed: 0, firstUseAt: now.toISOString() };
  if (s.weekKey !== weekKey(now)) s = { ...s, weekKey: weekKey(now), weekUsed: 0 };         // renouvellement hebdomadaire auto
  if (s.monthKey !== monthKey(now)) s = { ...s, monthKey: monthKey(now), monthUsed: 0, weekUsed: 0 }; // renouvellement mensuel auto
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
  return s;
}

export function isFreePeriodExpired(s: CreditState, now = new Date()): boolean {
  const end = new Date(s.firstUseAt); end.setMonth(end.getMonth() + FREE_MAX_MONTHS);
  return now > end;
}
export const remainingWeek = (s: CreditState) => Math.max(0, Math.min(WEEKLY_CREDITS - s.weekUsed, MONTHLY_CREDITS - s.monthUsed));
export const remainingMonth = (s: CreditState) => Math.max(0, MONTHLY_CREDITS - s.monthUsed);

export async function canSpend(words: number): Promise<{ ok: boolean; reason?: 'expired' | 'week' | 'month'; state: CreditState }> {
  const s = await loadCredits();
  if (isFreePeriodExpired(s)) return { ok: false, reason: 'expired', state: s };
  if (s.weekUsed + words > WEEKLY_CREDITS) return { ok: false, reason: 'week', state: s };
  if (s.monthUsed + words > MONTHLY_CREDITS) return { ok: false, reason: 'month', state: s };
  return { ok: true, state: s };
}
export async function spend(words: number): Promise<CreditState> {
  const s = await loadCredits();
  const n = { ...s, weekUsed: s.weekUsed + words, monthUsed: s.monthUsed + words };
  await AsyncStorage.setItem(KEY, JSON.stringify(n));
  return n;
}

// Langue unique choisie par l'utilisateur gratuit / incognito
export const getFreeLang = async () => (await AsyncStorage.getItem(LANG_KEY)) as CreoleCode | null;
export const setFreeLang = (l: CreoleCode) => AsyncStorage.setItem(LANG_KEY, l);
