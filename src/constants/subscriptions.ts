import type { SubscriptionPlan, UserPlan } from '../types';

export const WEEKLY_CREDITS = 15;
export const MONTHLY_CREDITS = 60;
export const FREE_MAX_MONTHS = 2;

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  { id: 'free', name: 'Gratuit', description: 'Incognito ou compte gratuit - 2 mois max',
    monthlyPrice: 0, yearlyPrice: 0, maxLangs: 1, monthlyCredits: MONTHLY_CREDITS, weeklyCredits: WEEKLY_CREDITS,
    features: ['60 mots/mois (15 par semaine)', '1 langue creole au choix', 'Renouvellement automatique des credits', 'Gratuit pendant 2 mois max'] },
  { id: 'individual_1', name: 'Particulier - 1 langue', description: '1 langue creole complete',
    monthlyPrice: 0.99, yearlyPrice: 9.99, maxLangs: 1,
    features: ['1 langue creole', 'Dictionnaire complet', 'Histoire & culture', 'Proverbes, dictons, expressions', 'Phonetique & grammaire'] },
  { id: 'individual_2', name: 'Particulier - 2 langues', description: '2 langues creoles completes',
    monthlyPrice: 1.99, yearlyPrice: 18.99, maxLangs: 2,
    features: ['2 langues creoles', 'Dictionnaires complets', 'Histoires & cultures', 'Proverbes, dictons, expressions', 'Phonetique & grammaire'] },
  { id: 'individual_all', name: 'Particulier - Complet', description: 'Toutes les langues creoles',
    monthlyPrice: 2.99, yearlyPrice: 28.99, maxLangs: 'all',
    features: ['6 langues creoles', 'Tous les dictionnaires', 'Toutes les histoires & cultures', 'Tous les proverbes, dictons, expressions', 'Phonetique & grammaire'] },
  { id: 'pro_1', name: 'Pro - 1 langue', description: '1 langue creole, minimum 25 comptes',
    monthlyPrice: 0.39, yearlyPrice: 2.99, maxLangs: 1, isPro: true, minUsers: 25,
    features: ['Prix par utilisateur', 'Minimum 25 comptes', '1 langue creole', 'Gestion des profils', 'Inscriptions par email entreprise', 'Acces entreprise via page web'] },
  { id: 'pro_2', name: 'Pro - 2 langues', description: '2 langues creoles, minimum 25 comptes',
    monthlyPrice: 1.39, yearlyPrice: 13.99, maxLangs: 2, isPro: true, minUsers: 25,
    features: ['Prix par utilisateur', 'Minimum 25 comptes', '2 langues creoles', 'Gestion des profils', 'Inscriptions par email entreprise', 'Acces entreprise via page web'] },
  { id: 'pro_all', name: 'Pro - Complet', description: 'Toutes les langues, minimum 25 comptes',
    monthlyPrice: 2.39, yearlyPrice: 25.99, maxLangs: 'all', isPro: true, minUsers: 25,
    features: ['Prix par utilisateur', 'Minimum 25 comptes', '6 langues creoles', 'Gestion des profils', 'Inscriptions par email entreprise', 'Acces entreprise via page web'] },
];

export const PLAN_MAX_LANGS: Record<UserPlan, number> = {
  incognito: 1, free: 1, individual_1: 1, individual_2: 2, individual_all: 6, pro_1: 1, pro_2: 2, pro_all: 6,
};
export const isPaidPlan = (p: UserPlan) => !['incognito', 'free'].includes(p);
export const isProPlan = (p: UserPlan) => p.startsWith('pro_');

// Identifiants produits stores (App Store Connect / Google Play) -> RevenueCat
export const STORE_PRODUCTS: Record<string, UserPlan> = {
  'pawol_ind1_monthly': 'individual_1', 'pawol_ind1_yearly': 'individual_1',
  'pawol_ind2_monthly': 'individual_2', 'pawol_ind2_yearly': 'individual_2',
  'pawol_indall_monthly': 'individual_all', 'pawol_indall_yearly': 'individual_all',
};
