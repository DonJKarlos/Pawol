# `src/services/`
| Service | Rôle |
|---|---|
| `translator.ts` | Moteur : phrases connues → dictionnaire (variantes/synonymes/homonymes) → traduction IA en ligne (Edge Function) |
| `contentPolicy.ts` | Âge, `canSeeAdultContent()` (inscrit **et** majeur) |
| `credits.ts` | Crédits gratuits : 15 mots/semaine, 60/mois, 2 mois max, langue unique |
| `location.ts` | Géolocalisation → pays → langue créole |
| `auth.ts` | Inscription, connexion, profil, avatar, mot de passe, suppression de compte |
| `verification.ts` | Majorité, SIRET (format + Sirene), justificatif étudiant |
| `promo.ts` | Codes promo (RPC serveur) |
| `purchases.ts` | Achats / restauration via RevenueCat |
| `sync.ts` | Synchro automatique (contenus ↓, historique/feedbacks ↑) |
| `feedback.ts` | Feedback/bugs (file hors-ligne) |
| `tts.ts` | Lecture audio (voix la plus proche, pas de voix créole native) |
| `supabase.ts` | Client Supabase |
