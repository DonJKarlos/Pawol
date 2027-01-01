import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CreoleCode, HistoryItem, LangCode, UserProfile, CreditState } from '../types';
import { translate, applyChoice, type EngineResult } from '../services/translator';
import { canSeeAdultContent } from '../services/contentPolicy';
import { countWords, canSpend, spend, loadCredits, getFreeLang, setFreeLang } from '../services/credits';
import { saveHistoryLocal, loadHistoryLocal, deleteHistoryLocal } from '../db/localDb';
import { isPaidPlan, PLAN_MAX_LANGS } from '../constants/subscriptions';

interface State {
  user: UserProfile | null; incognito: boolean; guestStarted: boolean;
  sourceLang: LangCode; targetLang: LangCode; inputText: string;
  result: EngineResult | null; isTranslating: boolean; showPhonetic: boolean; error: string | null;
  history: HistoryItem[]; credits: CreditState | null; freeLang: CreoleCode | null;
  setUser: (u: UserProfile | null) => void; startIncognito: () => void; logout: () => void;
  setSourceLang: (l: LangCode) => void; setTargetLang: (l: LangCode) => void; swapLangs: () => void;
  setInput: (t: string) => void; setShowPhonetic: (v: boolean) => void;
  doTranslate: () => Promise<void>; chooseVariant: (idx: number, text: string) => void;
  loadAll: () => Promise<void>; toggleFavorite: (id: string) => void; removeHistory: (id: string) => void;
  allowAdult: () => boolean; canUseCreole: (c: CreoleCode) => boolean; plan: () => string; hasCreditLimit: () => boolean;
}

export const useApp = create<State>((set, get) => ({
  user: null, incognito: false, guestStarted: false,
  sourceLang: 'fr', targetLang: 'hat', inputText: '', result: null, isTranslating: false, showPhonetic: false, error: null,
  history: [], credits: null, freeLang: null,

  setUser: u => set({ user: u, incognito: false, guestStarted: !!u, ...(u ? { sourceLang: u.defaultSourceLang, targetLang: u.defaultCreoleLang } : {}) }),
  startIncognito: () => set({ user: null, incognito: true, guestStarted: true }),
  logout: () => set({ user: null, incognito: false, guestStarted: false, result: null }),
  setSourceLang: l => set({ sourceLang: l, result: null }),
  setTargetLang: l => set({ targetLang: l, result: null }),
  swapLangs: () => { const { sourceLang, targetLang } = get(); set({ sourceLang: targetLang, targetLang: sourceLang, result: null }); },
  setInput: t => set({ inputText: t }),
  setShowPhonetic: v => set({ showPhonetic: v }),

  // Regles d'acces
  allowAdult: () => canSeeAdultContent(get().user),                      // jamais pour mineurs / non-inscrits / incognito
  plan: () => get().user?.plan ?? (get().incognito ? 'incognito' : 'free'),
  hasCreditLimit: () => !isPaidPlan(get().plan() as never),
  canUseCreole: c => {
    const { user, freeLang } = get();
    if (!user || !isPaidPlan(user.plan)) return !freeLang || freeLang === c;           // gratuit / incognito : 1 seule langue
    return PLAN_MAX_LANGS[user.plan] >= 6 || user.unlockedLangs.includes(c);          // forfaits payants : langues choisies
  },

  doTranslate: async () => {
    const { inputText, sourceLang, targetLang, user } = get();
    const text = inputText.trim();
    if (!text) return;
    const creole = (['fr', 'en', 'es'].includes(sourceLang) ? targetLang : sourceLang) as CreoleCode;
    if (!get().canUseCreole(creole)) { set({ error: "Cette langue n'est pas incluse dans votre forfait." }); return; }
    const words = countWords(text);
    if (get().hasCreditLimit()) {
      const c = await canSpend(words);
      if (!c.ok) {
        set({ credits: c.state, error: c.reason === 'expired' ? 'Les 2 mois gratuits sont ecoules : choisissez un forfait.' : c.reason === 'week' ? 'Credit hebdomadaire epuise (15 mots/semaine). Il se renouvelle automatiquement chaque semaine.' : 'Credit mensuel epuise (60 mots/mois).' });
        return;
      }
    }
    set({ isTranslating: true, error: null });
    const r = await translate(text, sourceLang, targetLang, get().allowAdult());
    if (r.origin === 'none') { set({ isTranslating: false, result: null, error: r.grammarNote ?? 'Aucune traduction trouvee.' }); return; }
    if (get().hasCreditLimit()) {
      const s = await spend(words); set({ credits: s });
      if (!get().freeLang) { await setFreeLang(creole); set({ freeLang: creole }); }
    }
    const item: HistoryItem = { id: `${Date.now()}`, sourceText: text, sourceLang, targetLang, translatedText: r.text, phonetic: r.phonetic, grammarNote: r.grammarNote,
      createdAt: new Date().toISOString(), isFavorite: false, synced: false };
    if (!get().incognito) { await saveHistoryLocal(item); set(s => ({ history: [item, ...s.history] })); }   // incognito : aucun historique
    set({ result: r, isTranslating: false });
  },

  chooseVariant: (idx, text) => {
    const r = get().result; if (!r) return;
    set({ result: applyChoice(r, idx, text) });
  },

  loadAll: async () => {
    const [history, credits, freeLang] = await Promise.all([loadHistoryLocal(), loadCredits(), getFreeLang()]);
    set({ history, credits, freeLang });
  },
  toggleFavorite: id => {
    const h = get().history.map(i => i.id === id ? { ...i, isFavorite: !i.isFavorite, synced: false } : i);
    set({ history: h }); const it = h.find(i => i.id === id); if (it) saveHistoryLocal(it);
  },
  removeHistory: id => { set(s => ({ history: s.history.filter(i => i.id !== id) })); deleteHistoryLocal(id); },
}));
