export type CreoleCode = 'hat' | 'gcf' | 'mart' | 'guy' | 'reu' | 'stl';
export type BaseLangCode = 'fr' | 'en' | 'es';
export type LangCode = BaseLangCode | CreoleCode;

// Tags de securite de contenu : adult/vulgar/sexual sont masques aux mineurs et non-inscrits
export type ContentTag = 'standard' | 'adult' | 'vulgar' | 'sexual' | 'humor' | 'religious' | 'political';
export type WordType = 'word' | 'synonym' | 'homonym' | 'expression' | 'proverb' | 'saying' | 'idiom';
export type Register = 'formal' | 'informal' | 'vulgar' | 'literary' | 'regional';

export interface CreoleLanguage {
  code: CreoleCode; name: string; fullName: string; flag: string; color: string;
  region: string; speakers: string; isoCode: string; description: string;
}
export interface SourceLanguage { code: LangCode; name: string; flag: string; }

export interface Synonym { word: string; nuance: string; register: Register; contentTags?: ContentTag[]; }
export interface Homonym { word: string; meaning: string; partOfSpeech: string; example: string; langCode: LangCode; }
export interface TranslationVariant { text: string; context: string; register: Register; isDefault: boolean; contentTags?: ContentTag[]; }

export interface DictEntry {
  id: string; word: string; langCode: LangCode; wordType: WordType; contentTags: ContentTag[];
  translations: Partial<Record<LangCode, TranslationVariant[]>>;
  synonyms: Synonym[]; homonyms: Homonym[];
  phonetic: string; partOfSpeech: string; definition: string;
  example: string; exampleTranslation: string;
  tags: string[]; category: string; etymology?: string;
}

export interface TranslationResult {
  text: string; phonetic: string; grammarNote?: string;
  variants?: TranslationVariant[]; synonymsAvailable?: boolean;
}

export interface Proverb {
  id: string; langCode: CreoleCode; text: string; contentTags: ContentTag[];
  translations: Partial<Record<LangCode, string>>; meaning: string; category: string;
}
export interface Expression {
  id: string; langCode: CreoleCode; text: string; contentTags: ContentTag[];
  translationFr: string; translationEn?: string; context: string; category: string;
}
export interface GrammarRule {
  id: string; langCode: CreoleCode; title: string; explanation: string;
  examples: { creole: string; french: string }[]; category: string;
}

export interface HistoryItem {
  id: string; sourceText: string; sourceLang: LangCode; targetLang: LangCode;
  translatedText: string; phonetic: string; grammarNote?: string; selectedVariant?: string;
  createdAt: string; isFavorite: boolean; synced: boolean;
}

export type UserPlan = 'incognito' | 'free' | 'individual_1' | 'individual_2' | 'individual_all' | 'pro_1' | 'pro_2' | 'pro_all';
export type UserType = 'particulier' | 'professionnel' | 'etudiant';
export type AgeStatus = 'minor' | 'adult' | 'unverified';

export interface UserProfile {
  id: string; email: string; pseudo?: string; firstName?: string; lastName?: string;
  phone?: string; birthDate?: string; avatarUrl?: string;
  defaultSourceLang: LangCode; defaultCreoleLang: CreoleCode;
  plan: UserPlan; userType: UserType; ageStatus: AgeStatus; isVerified: boolean;
  unlockedLangs: CreoleCode[];
  promoCodeUsed?: string; promoDiscountPercent?: number;
  companyName?: string; siretNumber?: string; siretVerified?: boolean;
  schoolName?: string; studentCardNumber?: string; studentVerified?: boolean;
  country?: string; detectedCreoleRegion?: CreoleCode;
  createdAt: string; updatedAt: string;
}

export interface CreditState {
  weekKey: string; monthKey: string;
  weekUsed: number; monthUsed: number; firstUseAt: string;
}

export interface SubscriptionPlan {
  id: UserPlan; name: string; description: string;
  monthlyPrice: number; yearlyPrice: number; features: string[];
  maxLangs: number | 'all'; isIncognito?: boolean; isPro?: boolean; minUsers?: number;
  monthlyCredits?: number; weeklyCredits?: number;
}

export interface LearningResource {
  id: string; title: string; author: string;
  type: 'book' | 'website' | 'course' | 'institution' | 'app';
  langCode: CreoleCode | 'all'; url?: string; description: string;
  countries: string[]; price: 'free' | 'paid' | 'freemium'; emoji: string;
}

export interface FeedbackItem {
  type: 'bug' | 'suggestion' | 'translation_error' | 'other';
  content: string; translationId?: string; severity?: 'low' | 'medium' | 'high';
}
