import { lookupLocal } from '../data/translations';
import { readDictionary } from '../db/localDb';
import { getVariants } from '../data/dictionary';
import { supabase, isSupabaseConfigured } from './supabase';
import { isOnline } from './sync';
import { isCreole } from '../data/languages';
import type { DictEntry, LangCode, TranslationResult, TranslationVariant, Synonym, Homonym } from '../types';

/** Un mot ambigu : plusieurs variantes / synonymes / homonymes -> l'utilisateur choisit la meilleure selon le contexte (comme Google Traduction). */
export interface WordChoice {
  index: number; source: string; chosen: string;
  variants: TranslationVariant[]; synonyms: Synonym[]; homonyms: Homonym[];
}
export interface EngineResult extends TranslationResult { choices: WordChoice[]; tokens: string[]; origin: 'phrase' | 'dictionary' | 'online' | 'none'; }

const norm = (s: string) => s.toLowerCase().replace(/[.,!?;:]/g, '').trim();

function findEntry(dict: DictEntry[], token: string, from: LangCode): DictEntry | undefined {
  const t = norm(token);
  return dict.find(e => (from === 'hat' && norm(e.word) === t) || (e.translations[from] ?? []).some(v => norm(v.text) === t));
}

/** Traduction mot-a-mot enrichie : variantes par registre/contexte + synonymes + homonymes. */
export async function translateOffline(text: string, from: LangCode, to: LangCode, allowAdult: boolean): Promise<EngineResult> {
  // 1) phrases completes connues
  const phrase = lookupLocal(text, from, to);
  if (phrase) return { ...phrase, choices: [], tokens: [text], origin: 'phrase' };
  // 2) dictionnaire (deja filtre au niveau SQL selon allowAdult)
  const dict = await readDictionary(allowAdult);
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  const out: string[] = []; const phon: string[] = []; const choices: WordChoice[] = [];
  let found = 0;
  tokens.forEach((tok, index) => {
    const e = findEntry(dict, tok, from);
    const vs = e ? getVariants(e, to) : [];
    if (e && vs.length) {
      found++;
      const best = vs[0].text;
      out.push(best); phon.push(isCreole(to) ? e.phonetic : '');
      if (vs.length > 1 || e.synonyms.length || e.homonyms.length) choices.push({ index, source: tok, chosen: best, variants: vs, synonyms: e.synonyms, homonyms: e.homonyms });
    } else { out.push(tok); phon.push(''); }
  });
  if (!found) return { text: '', phonetic: '', choices: [], tokens, origin: 'none' };
  return { text: out.join(' '), phonetic: phon.filter(Boolean).join(' '), choices, tokens, origin: 'dictionary',
    grammarNote: found < tokens.length ? 'Traduction partielle : certains mots ne sont pas encore dans le dictionnaire hors-ligne.' : undefined };
}

/** Quand l'utilisateur choisit une autre variante, on reconstruit la phrase. */
export function applyChoice(result: EngineResult, choiceIndex: number, newText: string): EngineResult {
  const out = result.text.split(' ');
  out[choiceIndex] = newText;
  return { ...result, text: out.join(' '), choices: result.choices.map(c => c.index === choiceIndex ? { ...c, chosen: newText } : c) };
}

/** Traduction en ligne (Edge Function Supabase : IA + filtre de contenu serveur). Retourne null si hors-ligne. */
export async function translateOnline(text: string, from: LangCode, to: LangCode, allowAdult: boolean): Promise<EngineResult | null> {
  if (!isSupabaseConfigured || !(await isOnline())) return null;
  const { data, error } = await supabase.functions.invoke('translate', { body: { text, from, to, allowAdult } });
  if (error || !data?.text) return null;
  return { text: data.text, phonetic: data.phonetic ?? '', grammarNote: data.grammarNote, choices: [], tokens: text.split(' '), origin: 'online' };
}

export async function translate(text: string, from: LangCode, to: LangCode, allowAdult: boolean): Promise<EngineResult> {
  const local = await translateOffline(text, from, to, allowAdult);
  if (local.origin === 'phrase' || (local.origin === 'dictionary' && !local.grammarNote)) return local;
  const online = await translateOnline(text, from, to, allowAdult);
  return online ?? (local.origin === 'none' ? { ...local, grammarNote: 'Hors-ligne : aucun resultat dans le dictionnaire local.' } : local);
}
