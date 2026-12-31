import type { LangCode, TranslationResult } from '../types';

const P = (t: string, p: string, g?: string): TranslationResult => ({ text: t, phonetic: p, grammarNote: g });
type Row = Partial<Record<LangCode, TranslationResult>>;
const same = (t: string, p: string): Row => ({ hat:P(t,p), gcf:P(t,p), mart:P(t,p), guy:P(t,p), reu:P(t,p), stl:P(t,p) });

export const TRANSLATION_DB: Partial<Record<LangCode, Record<string, Row>>> = {
  fr: {
    'Bonjour': { ...same('Bonjou','Bon-jou'), reu:P('Bonjour','Bon-jou') },
    'Bonsoir': { ...same('Bonswa','Bon-swa'), reu:P('Bonswe','Bon-swe') },
    'Merci': { ...same('Mesi','Me-si'), reu:P('Mersi','Mer-si') },
    'Merci beaucoup': { ...same('Mesi anpil','Me-si an-pil'), reu:P('Mersi boukou','Mer-si bou-kou','boukou = beaucoup') },
    'Au revoir': { hat:P('Orevwa','O-rev-wa'), gcf:P('Orewa','O-re-wa'), mart:P('Orewa','O-re-wa'), guy:P('Orewa','O-re-wa'), reu:P('Orevwar','O-re-vwar'), stl:P('Orvwa','Or-vwa') },
    "Je t'aime": { hat:P('Mwen renmen w','Mwen ren-men-w','renmen = aimer ; w = ou'), gcf:P('Man enmen w','Man en-men-w'), mart:P('Mwen enmen w','Mwen en-men-w'), guy:P('Mo laime w','Mo lai-me-w'), reu:P('Mwin aime w','Mwin ai-me-w'), stl:P('Mwen enmen w','Mwen en-men-w') },
    'Bonjour, comment allez-vous ?': { hat:P('Bonjou, kijan ou ye ?','Bon-jou ki-jan ou ye'), gcf:P('Bonjou, koman ou ye ?','Bon-jou ko-man ou ye'), mart:P('Bonjou, koman ou ale ?','Bon-jou ko-man ou a-le'), guy:P('Bonjou, kouman ou ye ?','Bon-jou kou-man ou ye'), reu:P('Bonjou, koman ou le ?','Bon-jou ko-man ou le'), stl:P('Bonjou, koman ou ye ?','Bon-jou ko-man ou ye') },
    "S'il vous plait": { hat:P('Souple','Soup-le'), gcf:P('Souple','Soup-le'), mart:P('Souple','Soup-le'), guy:P('Souple','Soup-le'), reu:P('Si ou ple','Si ou ple'), stl:P('Souple','Soup-le') },
    'Je ne comprends pas': { hat:P('Mwen pa konprann','Mwen pa kon-prann'), gcf:P('Man pa konprann','Man pa kon-prann'), mart:P('Mwen pa konprann','Mwen pa kon-prann'), guy:P('Mo pa konpann','Mo pa kon-pann'), reu:P('Mwin konprann pa','Mwin kon-prann pa'), stl:P('Mwen pa konprann','Mwen pa kon-prann') },
  },
  en: {
    'Hello': same('Bonjou','Bon-jou'),
    'Thank you': { ...same('Mesi','Me-si'), reu:P('Mersi','Mer-si') },
    'I love you': { hat:P('Mwen renmen w','Mwen ren-men-w'), gcf:P('Man enmen w','Man en-men-w'), mart:P('Mwen enmen w','Mwen en-men-w'), guy:P('Mo laime w','Mo lai-me-w'), reu:P('Mwin aime w','Mwin ai-me-w'), stl:P('Mwen enmen w','Mwen en-men-w') },
    'Goodbye': { hat:P('Orevwa','O-rev-wa'), gcf:P('Orewa','O-re-wa'), mart:P('Orewa','O-re-wa'), guy:P('Orewa','O-re-wa'), reu:P('Orevwar','O-re-vwar'), stl:P('Orvwa','Or-vwa') },
  },
  es: {
    'Hola': same('Bonjou','Bon-jou'),
    'Gracias': { ...same('Mesi','Me-si'), reu:P('Mersi','Mer-si') },
    'Te quiero': { hat:P('Mwen renmen w','Mwen ren-men-w'), gcf:P('Man enmen w','Man en-men-w'), mart:P('Mwen enmen w','Mwen en-men-w'), guy:P('Mo laime w','Mo lai-me-w'), reu:P('Mwin aime w','Mwin ai-me-w'), stl:P('Mwen enmen w','Mwen en-men-w') },
  },
};

export const QUICK_PHRASES: Partial<Record<LangCode, string[]>> = {
  fr: ['Bonjour','Bonsoir','Merci beaucoup',"Je t'aime",'Au revoir',"S'il vous plait",'Je ne comprends pas'],
  en: ['Hello','Thank you','I love you','Goodbye'],
  es: ['Hola','Gracias','Te quiero'],
};

export function lookupLocal(text: string, src: LangCode, tgt: LangCode): TranslationResult | null {
  return TRANSLATION_DB[src]?.[text.trim()]?.[tgt] ?? null;
}
