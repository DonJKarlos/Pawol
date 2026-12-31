import type { CreoleLanguage, SourceLanguage, LangCode } from '../types';

export const CREOLE_LANGUAGES: CreoleLanguage[] = [
  { code: 'hat', name: 'Haiti', fullName: 'Creole haitien', flag: '🇭🇹', color: '#003087', region: 'Caraibes', speakers: '12 millions', isoCode: 'hat',
    description: "Langue maternelle de la quasi-totalite des Haitiens et langue officielle depuis 1987. Nee au XVIIe siecle du contact entre le francais colonial et des langues africaines (fon, ewe, wolof), elle a une grammaire propre et systematique." },
  { code: 'gcf', name: 'Guadeloupe', fullName: 'Creole guadeloupeen', flag: '🇬🇵', color: '#006B6B', region: 'Antilles francaises', speakers: '450 000', isoCode: 'gcf',
    description: "Parle en Guadeloupe et dans la diaspora. Influences francaises, africaines et amerindiennes. Etroitement lie au gwoka, inscrit au patrimoine immateriel de l'UNESCO en 2014." },
  { code: 'mart', name: 'Martinique', fullName: 'Creole martiniquais', flag: '🇲🇶', color: '#C8372D', region: 'Antilles francaises', speakers: '400 000', isoCode: 'gcf',
    description: "Langue d'Aime Cesaire et de la Creolite d'Edouard Glissant, portee par la biguine et le zouk. Proche du guadeloupeen mais avec sa phonologie et son lexique propres." },
  { code: 'guy', name: 'Guyane', fullName: 'Creole guyanais', flag: '🌿', color: '#2D7A3A', region: 'Amerique du Sud', speakers: '200 000', isoCode: 'gcr',
    description: "Parle en Guyane francaise, avec des influences amerindiennes, bushinenge, bresiliennes et surinamaises qui la distinguent des creoles antillais." },
  { code: 'reu', name: 'La Reunion', fullName: 'Creole reunionnais', flag: '🇷🇪', color: '#E87722', region: 'Ocean Indien', speakers: '700 000', isoCode: 'rcf',
    description: "Seul creole francophone de l'ocean Indien : influences malgaches, indiennes, comoriennes et chinoises. Le maloya, musique de resistance classee UNESCO, en est l'un des vecteurs." },
  { code: 'stl', name: 'Sainte-Lucie', fullName: 'Kweyol saint-lucien', flag: '🇱🇨', color: '#65B32E', region: 'Caraibes', speakers: '170 000', isoCode: 'acf',
    description: "Creole a base francaise avec influences anglaises, fruit d'une histoire coloniale alternee. Aussi parle en Dominique et dans la diaspora caribeenne." },
];

export const ALL_LANGS: SourceLanguage[] = [
  { code: 'fr', name: 'Francais', flag: '🇫🇷' }, { code: 'en', name: 'English', flag: '🇬🇧' }, { code: 'es', name: 'Espanol', flag: '🇪🇸' },
  { code: 'hat', name: 'Haiti', flag: '🇭🇹' }, { code: 'gcf', name: 'Guadeloupe', flag: '🇬🇵' }, { code: 'mart', name: 'Martinique', flag: '🇲🇶' },
  { code: 'guy', name: 'Guyane', flag: '🌿' }, { code: 'reu', name: 'La Reunion', flag: '🇷🇪' }, { code: 'stl', name: 'Sainte-Lucie', flag: '🇱🇨' },
];
export const BASE_LANGS = ALL_LANGS.slice(0, 3);

export const CREOLE_MAP = Object.fromEntries(CREOLE_LANGUAGES.map(l => [l.code, l])) as Record<string, CreoleLanguage>;
export const LANG_MAP = Object.fromEntries(ALL_LANGS.map(l => [l.code, l])) as Record<string, SourceLanguage>;
export const isCreole = (c: string) => c in CREOLE_MAP;
export const getLangName = (c: LangCode) => LANG_MAP[c]?.name ?? c;
export const getLangFlag = (c: LangCode) => LANG_MAP[c]?.flag ?? '🌐';
export const getTerritoryColor = (c: string) => CREOLE_MAP[c]?.color ?? '#0C6E6E';

// Pays (ISO-2) -> langue creole detectee automatiquement via la geolocalisation
export const COUNTRY_TO_CREOLE: Record<string, string> = {
  HT: 'hat', GP: 'gcf', MQ: 'mart', GF: 'guy', RE: 'reu', LC: 'stl', DM: 'stl',
};
