import { supabase, isSupabaseConfigured } from './supabase';
import { calcAge } from './contentPolicy';
import type { UserProfile } from '../types';

export interface SignUpInput { email: string; password: string; pseudo: string; firstName: string; lastName: string; birthDate: string; phone?: string; }

export async function signUp(i: SignUpInput) {
  if (!isSupabaseConfigured) return { error: 'Supabase non configure (voir README).' };
  const { data, error } = await supabase.auth.signUp({ email: i.email.trim(), password: i.password,
    options: { data: { pseudo: i.pseudo, first_name: i.firstName, last_name: i.lastName, birth_date: i.birthDate, phone: i.phone } } });
  return { error: error?.message, user: data.user };
}
export async function signIn(email: string, password: string) {
  if (!isSupabaseConfigured) return { error: 'Supabase non configure (voir README).' };
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  return { error: error?.message, user: data.user };
}
export const signOut = () => supabase.auth.signOut();
export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: 'pawol://reset-password' });
  return { error: error?.message };
}
export async function changePassword(newPassword: string) {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  return { error: error?.message };
}
export async function deleteAccount() { const { error } = await supabase.rpc('delete_my_account'); return { error: error?.message }; }

const fromRow = (r: any): UserProfile => ({
  id: r.id, email: r.email, pseudo: r.pseudo, firstName: r.first_name, lastName: r.last_name, phone: r.phone, birthDate: r.birth_date, avatarUrl: r.avatar_url,
  defaultSourceLang: r.default_source_lang ?? 'fr', defaultCreoleLang: r.default_creole_lang ?? 'hat', plan: r.plan ?? 'free', userType: r.user_type ?? 'particulier',
  ageStatus: r.birth_date ? ((calcAge(r.birth_date) ?? 0) >= 18 ? 'adult' : 'minor') : 'unverified', isVerified: !!r.is_verified,
  unlockedLangs: r.unlocked_langs ?? [], promoCodeUsed: r.promo_code_used, promoDiscountPercent: r.promo_discount_percent,
  companyName: r.company_name, siretNumber: r.siret_number, siretVerified: r.siret_verified, schoolName: r.school_name, studentCardNumber: r.student_card_number,
  studentVerified: r.student_verified, country: r.country, detectedCreoleRegion: r.detected_creole_region, createdAt: r.created_at, updatedAt: r.updated_at,
});
const toRow = (p: Partial<UserProfile>) => ({
  pseudo: p.pseudo, first_name: p.firstName, last_name: p.lastName, phone: p.phone, birth_date: p.birthDate, avatar_url: p.avatarUrl,
  default_source_lang: p.defaultSourceLang, default_creole_lang: p.defaultCreoleLang, user_type: p.userType, unlocked_langs: p.unlockedLangs,
  company_name: p.companyName, siret_number: p.siretNumber, school_name: p.schoolName, student_card_number: p.studentCardNumber, country: p.country,
  detected_creole_region: p.detectedCreoleRegion,
});

export async function fetchProfile(userId: string): Promise<UserProfile | null> {
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
  return data ? fromRow(data) : null;
}
export async function updateProfile(userId: string, patch: Partial<UserProfile>) {
  const clean = Object.fromEntries(Object.entries(toRow(patch)).filter(([, v]) => v !== undefined));
  const { error } = await supabase.from('profiles').update(clean).eq('id', userId);
  return { error: error?.message };
}
export async function uploadAvatar(userId: string, uri: string) {
  const blob = await (await fetch(uri)).blob();
  const path = `${userId}/avatar.jpg`;
  const { error } = await supabase.storage.from('avatars').upload(path, blob, { upsert: true, contentType: 'image/jpeg' });
  if (error) return { error: error.message };
  return { url: supabase.storage.from('avatars').getPublicUrl(path).data.publicUrl };
}
