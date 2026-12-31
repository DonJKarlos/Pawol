# `src/data/` — Contenu linguistique embarqué
| Fichier | Contenu |
|---|---|
| `languages.ts` | 6 créoles + fr/en/es, couleurs, descriptions/histoire, mapping **pays → créole** |
| `dictionary.ts` | Dictionnaire : traductions par langue avec **contexte/registre**, **synonymes**, **homonymes**, **tags de contenu** + fonctions de recherche, recherche inverse, filtre de sécurité |
| `translations.ts` | Phrases complètes pré-traduites + phrases rapides |
| `proverbs.ts` | Proverbes, dictons, expressions, règles de grammaire (+ `filterSafe`) |
| `resources.ts` | Livres et lieux d'apprentissage par pays |

**Tags de contenu** : `standard · adult · vulgar · sexual · humor · religious · political`. Les tags `adult/vulgar/sexual` sont masqués pour les mineurs, non-inscrits et incognito.
⚠️ Socle de démonstration : à faire relire et enrichir par des locuteurs de chaque créole. Le contenu de production vit dans Supabase et se synchronise vers le téléphone.
