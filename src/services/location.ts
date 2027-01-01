import * as Location from 'expo-location';
import { COUNTRY_TO_CREOLE } from '../data/languages';
import type { CreoleCode } from '../types';

export interface DetectedPlace { country?: string; region?: string; city?: string; creole?: CreoleCode; }

/** Detecte le pays/region actuel et en deduit la langue creole locale (Haiti, Guadeloupe, Martinique, Guyane, Reunion, Sainte-Lucie). */
export async function detectPlace(): Promise<DetectedPlace | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;
    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
    const [g] = await Location.reverseGeocodeAsync(pos.coords);
    const country = g?.isoCountryCode ?? undefined;
    return { country, region: g?.region ?? undefined, city: g?.city ?? undefined, creole: country ? (COUNTRY_TO_CREOLE[country] as CreoleCode | undefined) : undefined };
  } catch { return null; }
}
