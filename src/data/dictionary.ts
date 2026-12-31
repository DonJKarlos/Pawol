import type { DictEntry, ContentTag, Register, Synonym, Homonym, LangCode, TranslationVariant } from '../types';

type V = [string, string?, Register?, boolean?];  // [texte, contexte, registre, defaut]
const tv = (arr: V[]): TranslationVariant[] =>
  arr.map((v, i) => ({ text: v[0], context: v[1] ?? '', register: v[2] ?? 'informal', isDefault: v[3] ?? i === 0 }));

interface Seed {
  id: string; word: string; phon: string; pos: string; cat: string; def: string; ex: string; exTr: string;
  tr: Partial<Record<LangCode, V[]>>; syn?: Synonym[]; hom?: Homonym[]; tags?: string[];
  ct?: ContentTag[]; type?: DictEntry['wordType']; ety?: string;
}
const E = (s: Seed): DictEntry => ({
  id: s.id, word: s.word, langCode: 'hat', wordType: s.type ?? 'word', contentTags: s.ct ?? ['standard'],
  translations: Object.fromEntries(Object.entries(s.tr).map(([k, v]) => [k, tv(v as V[])])) as DictEntry['translations'],
  synonyms: s.syn ?? [], homonyms: s.hom ?? [], phonetic: s.phon, partOfSpeech: s.pos, definition: s.def,
  example: s.ex, exampleTranslation: s.exTr, tags: s.tags ?? [s.cat], category: s.cat, etymology: s.ety,
});
const S = (word: string, nuance: string, register: Register = 'informal'): Synonym => ({ word, nuance, register });
const H = (word: string, meaning: string, pos: string, example: string): Homonym => ({ word, meaning, partOfSpeech: pos, example, langCode: 'hat' });
// Meme mot dans les 6 creoles sauf variantes
const cr = (base: string, o: Partial<Record<'gcf'|'mart'|'guy'|'reu'|'stl', string>> = {}) => ({
  gcf: [[o.gcf ?? base]] as V[], mart: [[o.mart ?? base]] as V[], guy: [[o.guy ?? base]] as V[],
  reu: [[o.reu ?? base]] as V[], stl: [[o.stl ?? base]] as V[],
});

export const DICTIONARY: DictEntry[] = [
  E({ id: 's1', word: 'Bonjou', phon: 'bon-jou', pos: 'interjection', cat: 'salutation', def: 'Salutation de la journee.', ex: 'Bonjou, kijan ou ye ?', exTr: 'Bonjour, comment allez-vous ?',
    tr: { fr: [['Bonjour'], ['Salut', 'Plus familier', 'informal', false]], en: [['Hello'], ['Good morning', 'Le matin', 'informal', false]], es: [['Hola'], ['Buenos dias', 'Le matin', 'informal', false]], ...cr('Bonjou', { reu: 'Bonjour' }) },
    syn: [S('Bon maten', 'Specifique au matin')] }),
  E({ id: 's2', word: 'Bonswa', phon: 'bon-swa', pos: 'interjection', cat: 'salutation', def: 'Salutation du soir.', ex: 'Bonswa tout moun', exTr: 'Bonsoir tout le monde',
    tr: { fr: [['Bonsoir']], en: [['Good evening']], es: [['Buenas tardes'], ['Buenas noches', 'Plus tard', 'informal', false]], ...cr('Bonswa', { reu: 'Bonswe' }) } }),
  E({ id: 's3', word: 'Orevwa', phon: 'o-rev-wa', pos: 'interjection', cat: 'salutation', def: 'Formule de conge.', ex: 'Orevwa, a demen', exTr: 'Au revoir, a demain',
    tr: { fr: [['Au revoir'], ['A bientot', 'Plus chaleureux', 'informal', false]], en: [['Goodbye'], ['See you', 'Familier', 'informal', false]], es: [['Adios'], ['Hasta luego', 'Familier', 'informal', false]],
      ...cr('Orewa', { reu: 'Orevwar', stl: 'Orvwa' }) }, syn: [S('Alo', 'Familier, selon la region')] }),
  E({ id: 'p1', word: 'Mesi', phon: 'me-si', pos: 'interjection', cat: 'politesse', def: 'Remerciement.', ex: 'Mesi anpil', exTr: 'Merci beaucoup',
    tr: { fr: [['Merci'], ['Je vous remercie', 'Formel', 'formal', false]], en: [['Thank you'], ['Thanks', 'Familier', 'informal', false]], es: [['Gracias']], ...cr('Mesi', { reu: 'Mersi' }) },
    syn: [S('Mesi anpil', 'Merci beaucoup, plus expressif')] }),
  E({ id: 'p2', word: 'Souple', phon: 'soup-le', pos: 'adverbe', cat: 'politesse', def: "S'il vous plait (formule haitienne).", ex: 'Ba m dlo souple', exTr: "Donne-moi de l'eau s'il te plait",
    tr: { fr: [["S'il vous plait"]], en: [['Please']], es: [['Por favor']], ...cr('Souple', { reu: 'Si ou ple' }) } }),
  E({ id: 'c1', word: 'Tet', phon: 'tet', pos: 'nom', cat: 'corps', def: 'Tete (partie du corps) ; au sens figure : chef.', ex: 'Tet mwen fe m mal', exTr: "J'ai mal a la tete",
    tr: { fr: [['Tete', 'Partie du corps'], ['Chef', 'Sens figure', 'informal', false]], en: [['Head', 'Body part'], ['Leader', 'Figurative', 'informal', false]], es: [['Cabeza'], ['Jefe', 'Figurado', 'informal', false]], ...cr('Tet') },
    hom: [H('Tet', 'Chef, dirigeant', 'nom', 'Li se tet fanmi an')] }),
  E({ id: 'c2', word: 'Kè', phon: 'ke', pos: 'nom', cat: 'corps', def: 'Coeur (organe) ; au sens figure : courage, sentiments.', ex: 'Kè m ap bat vit', exTr: 'Mon coeur bat vite',
    tr: { fr: [['Coeur', 'Organe'], ['Courage', 'Sens figure', 'informal', false]], en: [['Heart', 'Organ'], ['Courage', 'Figurative', 'informal', false]], es: [['Corazon'], ['Valor', 'Figurado', 'informal', false]], ...cr('Ke', { reu: 'Ker' }) },
    hom: [H('Kè', 'Courage', 'nom', 'Li gen kè')], syn: [S('Kè', 'Variante orthographique : Kev')] }),
  E({ id: 'c3', word: 'Men', phon: 'men', pos: 'nom', cat: 'corps', def: 'Main ; aussi conjonction "mais".', ex: 'Men m cho', exTr: "J'ai les mains chaudes",
    tr: { fr: [['Main', 'Partie du corps'], ['Mais', 'Conjonction', 'informal', false]], en: [['Hand', 'Body part'], ['But', 'Conjunction', 'informal', false]], es: [['Mano'], ['Pero', 'Conjuncion', 'informal', false]], ...cr('Men', { reu: 'Lame' }) },
    hom: [H('Men', 'Mais (conjonction)', 'conjonction', 'Mwen vle, men mwen pa kapab')] }),
  E({ id: 'n1', word: 'Dlo', phon: 'dlo', pos: 'nom', cat: 'nature', def: 'Eau.', ex: 'Mwen swaf, ba m dlo', exTr: "J'ai soif, donne-moi de l'eau",
    tr: { fr: [['Eau']], en: [['Water']], es: [['Agua']], ...cr('Dlo', { reu: 'Delo' }) }, syn: [S('Dilo', 'Variante regionale (Antilles)', 'regional')] }),
  E({ id: 'n2', word: 'Solèy', phon: 'so-ley', pos: 'nom', cat: 'nature', def: 'Soleil.', ex: 'Solèy la cho jodi a', exTr: "Le soleil est chaud aujourd'hui",
    tr: { fr: [['Soleil']], en: [['Sun']], es: [['Sol']], ...cr('Soley') } }),
  E({ id: 'n3', word: 'Lapli', phon: 'la-pli', pos: 'nom', cat: 'nature', def: 'Pluie.', ex: 'Lapli ap tonbe', exTr: 'Il pleut',
    tr: { fr: [['Pluie']], en: [['Rain']], es: [['Lluvia']], ...cr('Lapli') } }),
  E({ id: 'n4', word: 'Lanmè', phon: 'lan-me', pos: 'nom', cat: 'nature', def: 'Mer.', ex: 'Mwen renmen lanmè', exTr: "J'aime la mer",
    tr: { fr: [['Mer'], ['Ocean', 'Plus vaste', 'informal', false]], en: [['Sea'], ['Ocean', 'Plus vaste', 'informal', false]], es: [['Mar']], ...cr('Lanme', { reu: 'Lanmer' }) },
    hom: [H('Lanmè', 'Mere (en patois)', 'nom', 'Lanmè mwen')] }),
  E({ id: 'f1', word: 'Lanmou', phon: 'lan-mou', pos: 'nom', cat: 'sentiment', def: 'Amour.', ex: 'Lanmou se fòs', exTr: "L'amour est une force",
    tr: { fr: [['Amour'], ['Affection', 'Plus doux', 'formal', false]], en: [['Love'], ['Affection', 'Plus doux', 'formal', false]], es: [['Amor'], ['Carino', 'Plus doux', 'informal', false]], ...cr('Lanmou', { guy: 'Lamou', reu: 'Lamour' }) },
    syn: [S('Afeksyon', "Affection, plus doux", 'formal')] }),
  E({ id: 'f2', word: 'Renmen', phon: 'ren-men', pos: 'verbe', cat: 'sentiment', def: 'Aimer.', ex: 'Mwen renmen ou', exTr: "Je t'aime",
    tr: { fr: [['Aimer'], ['Adorer', 'Plus intense', 'informal', false]], en: [['To love'], ['To like', 'Plus leger', 'informal', false]], es: [['Amar'], ['Querer', 'Courant', 'informal', false]], ...cr('Enmen', { guy: 'Laime', reu: 'Aimer' }) },
    syn: [S('Adore', 'Plus intense')] }),
  E({ id: 'f3', word: 'Kontan', phon: 'kon-tan', pos: 'adjectif', cat: 'sentiment', def: 'Content, heureux.', ex: 'Mwen kontan anpil', exTr: 'Je suis tres content',
    tr: { fr: [['Content'], ['Heureux', 'Plus fort', 'informal', false]], en: [['Happy'], ['Glad', 'Plus leger', 'informal', false]], es: [['Contento'], ['Feliz', 'Plus fort', 'informal', false]], ...cr('Kontan', { reu: 'Content' }) } }),
  E({ id: 'no1', word: 'Manje', phon: 'man-je', pos: 'nom/verbe', cat: 'nourriture', def: 'Nourriture ; manger.', ex: 'Manje a bon anpil', exTr: 'Le repas est tres bon',
    tr: { fr: [['Manger', 'Verbe'], ['Nourriture', 'Nom', 'informal', false]], en: [['To eat', 'Verb'], ['Food', 'Noun', 'informal', false]], es: [['Comer', 'Verbo'], ['Comida', 'Sustantivo', 'informal', false]], ...cr('Manje', { reu: 'Manze' }) },
    hom: [H('Manje', 'Nourriture (nom)', 'nom', 'Manje a pare')] }),
  E({ id: 'no2', word: 'Kasav', phon: 'ka-sav', pos: 'nom', cat: 'nourriture', def: 'Galette de manioc, aliment traditionnel des Antilles.', ex: 'Kasav la santi bon', exTr: 'La cassave sent bon',
    tr: { fr: [['Cassave'], ['Galette de manioc', 'Description', 'informal', false]], en: [['Cassava bread']], es: [['Casabe']], ...cr('Kasav') }, ety: "Du taino 'casabi'." }),
  E({ id: 'fa1', word: 'Manman', phon: 'man-man', pos: 'nom', cat: 'famille', def: 'Mere.', ex: 'Manman m renmen m', exTr: "Ma mere m'aime",
    tr: { fr: [['Mere'], ['Maman', 'Affectueux', 'informal', false]], en: [['Mother'], ['Mom', 'Familier', 'informal', false]], es: [['Madre'], ['Mama', 'Familier', 'informal', false]], ...cr('Manman', { guy: 'Moman', reu: 'Maman' }) } }),
  E({ id: 'fa2', word: 'Pitit', phon: 'pi-tit', pos: 'nom/adjectif', cat: 'famille', def: 'Enfant ; petit.', ex: 'Pitit la ap jwe', exTr: "L'enfant joue",
    tr: { fr: [['Enfant'], ['Petit', 'Adjectif', 'informal', false]], en: [['Child'], ['Small', 'Adjectif', 'informal', false]], es: [['Nino'], ['Pequeno', 'Adjectif', 'informal', false]], ...cr('Pitit', { guy: 'Piti', reu: 'Piti' }) },
    syn: [S('Timoun', 'Enfant (usage tres courant)')] }),
  E({ id: 'v1', word: 'Kay', phon: 'kay', pos: 'nom', cat: 'vie', def: 'Maison, foyer ; aussi "chez".', ex: 'Kay mwen bèl', exTr: 'Ma maison est belle',
    tr: { fr: [['Maison'], ['Chez', 'Preposition', 'informal', false]], en: [['House'], ['Home', 'Foyer', 'informal', false]], es: [['Casa'], ['Hogar', 'Foyer', 'informal', false]], ...cr('Kay', { reu: 'Lakaz' }) },
    hom: [H('Kay', 'Chez', 'preposition', 'Mwen prale kay doktè')] }),
  E({ id: 'v2', word: 'Travay', phon: 'tra-vay', pos: 'nom/verbe', cat: 'vie', def: 'Travail ; travailler.', ex: 'Mwen travay chak jou', exTr: 'Je travaille tous les jours',
    tr: { fr: [['Travail'], ['Travailler', 'Verbe', 'informal', false]], en: [['Work'], ['To work', 'Verbe', 'informal', false]], es: [['Trabajo'], ['Trabajar', 'Verbo', 'informal', false]], ...cr('Travay') },
    syn: [S('Djob', "Emprunt a l'anglais (job)")] }),
  E({ id: 'v3', word: 'Lajan', phon: 'la-jan', pos: 'nom', cat: 'vie', def: 'Argent.', ex: 'Lajan pa tout', exTr: "L'argent n'est pas tout",
    tr: { fr: [['Argent'], ['Sous', 'Tres familier', 'informal', false]], en: [['Money'], ['Cash', 'Familier', 'informal', false]], es: [['Dinero']], ...cr('Lajan', { reu: 'Larjan' }) },
    syn: [S('Kòb', 'Tres familier (haitien)'), S('Lajan', 'Standard')] }),
  E({ id: 'co1', word: 'Wouj', phon: 'wouj', pos: 'adjectif', cat: 'couleur', def: 'Rouge.', ex: 'Flè sa wouj', exTr: 'Cette fleur est rouge',
    tr: { fr: [['Rouge']], en: [['Red']], es: [['Rojo']], ...cr('Wouj', { reu: 'Rouz' }) } }),
  E({ id: 'cu1', word: 'Gwoka', phon: 'gwo-ka', pos: 'nom', cat: 'culture', def: "Tambour et musique traditionnels de Guadeloupe, patrimoine UNESCO (2014).", ex: 'Gwoka ap rele nou', exTr: 'Le gwoka nous appelle',
    tr: { fr: [['Gwoka (tambour traditionnel)']], en: [['Gwoka (traditional drum)']], es: [['Gwoka (tambor tradicional)']], gcf: [['Gwoka']], mart: [['Bele']], guy: [['Kawina']], reu: [['Maloya']], stl: [['Bele']] } }),
  E({ id: 'cu2', word: 'Doudou', phon: 'dou-dou', pos: 'nom', cat: 'culture', def: 'Terme affectueux : cheri(e).', ex: 'Doudou mwen', exTr: 'Mon cheri / ma cherie',
    tr: { fr: [['Cheri(e)'], ['Mon amour', 'Plus tendre', 'informal', false]], en: [['Darling'], ['Sweetheart', 'Plus tendre', 'informal', false]], es: [['Carino']], ...cr('Doudou') },
    hom: [H('Doudou', "Peluche d'enfant", 'nom', 'Bebe a bezwen doudou li')] }),
  E({ id: 'cu3', word: 'Zouk', phon: 'zouk', pos: 'nom', cat: 'culture', def: 'Genre musical antillais ; fete.', ex: 'Nou prale zouk', exTr: 'On va faire la fete',
    tr: { fr: [['Zouk', 'Musique'], ['Fete', 'Sens familier', 'informal', false]], en: [['Zouk', 'Music'], ['Party', 'Informal', 'informal', false]], es: [['Zouk'], ['Fiesta', 'Informal', 'informal', false]], ...cr('Zouk') },
    hom: [H('Zouk', 'Fete, soiree', 'nom', 'Nou ale zouk aswè a')] }),
  // Exemples de contenu filtre (visible seulement pour adultes verifies)
  E({ id: 'ad1', word: '(terme vulgaire)', phon: '-', pos: 'expression', cat: 'adulte', def: 'Entree de demonstration du filtre : contenu vulgaire reserve aux adultes verifies.', ex: '-', exTr: '-',
    tr: { fr: [['(terme vulgaire)', 'Adultes verifies', 'vulgar']], en: [['(vulgar term)', 'Verified adults', 'vulgar']] }, ct: ['adult', 'vulgar'], type: 'expression' }),
  E({ id: 'ad2', word: '(terme a caractere sexuel)', phon: '-', pos: 'expression', cat: 'adulte', def: 'Entree de demonstration du filtre : contenu a caractere sexuel reserve aux adultes verifies.', ex: '-', exTr: '-',
    tr: { fr: [['(terme sexuel)', 'Adultes verifies', 'vulgar']], en: [['(sexual term)', 'Verified adults', 'vulgar']] }, ct: ['adult', 'sexual'], type: 'expression' }),
];

export const BLOCKED_TAGS: ContentTag[] = ['adult', 'vulgar', 'sexual'];
export const isBlocked = (tags?: ContentTag[]) => !!tags?.some(t => BLOCKED_TAGS.includes(t));

/** Filtre de securite : mineurs et non-inscrits (allowAdult=false) ne voient jamais les contenus adult/vulgar/sexual,
 *  ni les synonymes/variantes portant ces tags. */
export function sanitizeEntry(e: DictEntry, allowAdult: boolean): DictEntry | null {
  if (allowAdult) return e;
  if (isBlocked(e.contentTags)) return null;
  const translations = Object.fromEntries(Object.entries(e.translations).map(([k, v]) => [k, (v ?? []).filter(x => x.register !== 'vulgar' && !isBlocked(x.contentTags))])) as DictEntry['translations'];
  return { ...e, translations, synonyms: e.synonyms.filter(s => s.register !== 'vulgar' && !isBlocked(s.contentTags)) };
}

export function searchDictionary(query: string, opts: { category?: string; allowAdult: boolean; reverseLang?: LangCode }): DictEntry[] {
  const q = query.trim().toLowerCase();
  return DICTIONARY.map(e => sanitizeEntry(e, opts.allowAdult)).filter((e): e is DictEntry => !!e).filter(e => {
    if (opts.category && opts.category !== 'all' && e.category !== opts.category) return false;
    if (!q) return true;
    if (e.word.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q)) return true;
    if (e.synonyms.some(s => s.word.toLowerCase().includes(q))) return true;
    return Object.values(e.translations).some(vs => (vs ?? []).some(v => v.text.toLowerCase().includes(q)));
  });
}

/** Retourne les variantes ordonnees (defaut en premier) pour une langue cible - base du selecteur contextuel. */
export function getVariants(e: DictEntry, target: LangCode): TranslationVariant[] {
  const vs = e.translations[target] ?? [];
  return [...vs].sort((a, b) => Number(b.isDefault) - Number(a.isDefault));
}

/** Dictionnaire inverse : de n'importe quelle langue vers le mot creole (haitien de reference). */
export function reverseLookup(text: string, from: LangCode, allowAdult: boolean): DictEntry[] {
  const q = text.trim().toLowerCase();
  return DICTIONARY.map(e => sanitizeEntry(e, allowAdult)).filter((e): e is DictEntry => !!e)
    .filter(e => (e.translations[from] ?? []).some(v => v.text.toLowerCase() === q));
}

export const DICT_CATEGORIES = [
  { id: 'all', label: 'Tous', emoji: '🌍' }, { id: 'salutation', label: 'Salutations', emoji: '👋' }, { id: 'politesse', label: 'Politesse', emoji: '🙏' },
  { id: 'corps', label: 'Corps', emoji: '🫀' }, { id: 'nature', label: 'Nature', emoji: '🌿' }, { id: 'nourriture', label: 'Nourriture', emoji: '🍽️' },
  { id: 'famille', label: 'Famille', emoji: '👨‍👩‍👧' }, { id: 'sentiment', label: 'Sentiments', emoji: '❤️' }, { id: 'vie', label: 'Vie quotidienne', emoji: '🏠' },
  { id: 'couleur', label: 'Couleurs', emoji: '🎨' }, { id: 'culture', label: 'Culture', emoji: '🥁' }, { id: 'adulte', label: '18+', emoji: '🔞' },
];
