import { calcAge } from './contentPolicy';
import { supabase, isSupabaseConfigured } from './supabase';

export function checkMajority(birthDate: string) {
  const age = calcAge(birthDate);
  if (age === null) return { valid: false, adult: false, message: 'Date de naissance invalide (AAAA-MM-JJ).' };
  if (age < 0 || age > 120) return { valid: false, adult: false, message: 'Date de naissance incoherente.' };
  return { valid: true, adult: age >= 18, age, message: age >= 18 ? 'Majorite confirmee.' : 'Profil mineur : contenus adultes masques.' };
}

/** Validation de format SIRET (14 chiffres + algorithme de Luhn, avec exception La Poste). */
export function validateSiretFormat(raw: string): boolean {
  const s = raw.replace(/\s/g, '');
  if (!/^\d{14}$/.test(s)) return false;
  if (s.startsWith('356000000')) return [...s].reduce((a, c) => a + Number(c), 0) % 5 === 0;
  let sum = 0;
  for (let i = 0; i < 14; i++) { let d = Number(s[13 - i]); if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; } sum += d; }
  return sum % 10 === 0;
}

/** Verification cote serveur (Edge Function -> API Sirene INSEE) : confirme que l'etablissement existe et est actif. */
export async function verifySiretRemote(siret: string, companyName: string) {
  if (!isSupabaseConfigured) return { ok: false, pending: true, message: 'Verification en attente de connexion.' };
  const { data, error } = await supabase.functions.invoke('verify-siret', { body: { siret: siret.replace(/\s/g, ''), companyName } });
  if (error) return { ok: false, pending: true, message: 'Verification differee.' };
  return data as { ok: boolean; pending?: boolean; message: string };
}

/** Eleve/etudiant : le justificatif (photo carte) est envoye au storage prive puis valide par un moderateur. */
export async function submitStudentProof(userId: string, schoolName: string, cardNumber: string, imageUri: string) {
  if (!schoolName.trim() || !cardNumber.trim()) return { ok: false, message: "Nom de l'ecole et numero de carte requis." };
  if (!isSupabaseConfigured) return { ok: false, message: 'Connexion requise pour envoyer le justificatif.' };
  const blob = await (await fetch(imageUri)).blob();
  const path = `${userId}/student-card-${Date.now()}.jpg`;
  const up = await supabase.storage.from('verification-docs').upload(path, blob, { contentType: 'image/jpeg' });
  if (up.error) return { ok: false, message: up.error.message };
  const { error } = await supabase.from('verification_requests').insert({ user_id: userId, kind: 'student', school_name: schoolName, document_number: cardNumber, document_path: path });
  return error ? { ok: false, message: error.message } : { ok: true, message: 'Justificatif envoye : validation sous 48 h.' };
}
