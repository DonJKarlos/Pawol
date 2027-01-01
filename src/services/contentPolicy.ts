import type { UserProfile } from '../types';

export function calcAge(birthDate?: string, now = new Date()): number | null {
  if (!birthDate) return null;
  const b = new Date(birthDate);
  if (isNaN(b.getTime())) return null;
  let age = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
  return age;
}
export const isAdultByBirthDate = (birthDate?: string) => (calcAge(birthDate) ?? -1) >= 18;

/** Regle centrale : contenu adulte/vulgaire/sexuel uniquement pour un compte INSCRIT, MAJEUR (date de naissance) et non incognito. */
export function canSeeAdultContent(user: UserProfile | null): boolean {
  if (!user) return false;                                  // non inscrit / incognito
  if (user.ageStatus !== 'adult') return false;             // mineur ou non verifie
  return isAdultByBirthDate(user.birthDate);                // double verification sur la date
}
