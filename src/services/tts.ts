import * as Speech from 'expo-speech';
import type { LangCode } from '../types';

// Pas de voix creole native : on utilise la voix francaise la plus proche (anglaise pour le kweyol de Sainte-Lucie)
const VOICE: Record<LangCode, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', hat: 'fr-HT', gcf: 'fr-FR', mart: 'fr-FR', guy: 'fr-FR', reu: 'fr-FR', stl: 'en-GB' };

export async function speak(text: string, lang: LangCode) {
  if (await Speech.isSpeakingAsync()) { await Speech.stop(); return; }
  Speech.speak(text, { language: VOICE[lang] ?? 'fr-FR', rate: 0.85 });
}
export const stopSpeaking = () => Speech.stop();
