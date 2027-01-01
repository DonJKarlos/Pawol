# `src/` — Code applicatif
```
components/  composants UI réutilisables
constants/   thème (couleurs, polices) et forfaits/tarifs
data/        contenu embarqué : dictionnaire, proverbes, expressions, grammaire, langues, ressources
db/          base SQLite locale (offline-first)
services/    logique métier (auth, traduction, crédits, localisation, achats, sync, ...)
store/       état global (Zustand)
types/       types TypeScript partagés
```
Règle de dépendance : `app/` → `store/` → `services/` → `db/` + `data/` + `types/`. Les `data/` ne dépendent de rien.
