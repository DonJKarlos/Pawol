# `src/db/`
`localDb.ts` — base **SQLite** locale (`expo-sqlite`), miroir des tables Supabase :
- `content` (dictionnaire, proverbes, expressions, grammaire) avec colonne `content_tags` → lecture filtrée **au niveau SQL** pour les profils non adultes.
- `history` (historique, drapeau `synced`), `pending_ops` (feedbacks créés hors-ligne), `meta` (date de dernière synchro).
Au premier lancement, la base est alimentée depuis `src/data/` ; ensuite `services/sync.ts` la tient à jour.
