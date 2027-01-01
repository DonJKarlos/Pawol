# `src/store/`
`useAppStore.ts` (Zustand) : utilisateur / incognito, langues, résultat de traduction, historique, crédits. Contient les **règles d'accès** : `allowAdult()`, `canUseCreole()`, `hasCreditLimit()`, et l'orchestration `doTranslate()` (vérif. forfait → crédits → traduction → historique).
