import type { Proverb, Expression, GrammarRule } from '../types';

export const PROVERBS: Proverb[] = [
  { id:'p1', langCode:'hat', text:'Deye mon gen mon', contentTags:['standard'],
    translations:{fr:'Derriere les montagnes, il y a des montagnes',en:'Behind mountains there are mountains',es:'Detras de las montanas hay montanas'},
    meaning:'Les defis sont infinis ; il faut perseverer.', category:'sagesse' },
  { id:'p2', langCode:'gcf', text:'Chien ka konnet se mait li', contentTags:['standard'],
    translations:{fr:'Un chien connait son maitre',en:'A dog knows its master',es:'Un perro conoce a su amo'},
    meaning:'Chacun sait d ou il vient et n oublie pas ses racines.', category:'identite' },
  { id:'p3', langCode:'mart', text:'Pawol se van, zecri se pwen', contentTags:['standard'],
    translations:{fr:'La parole est du vent, l ecrit est le poing',en:'Words are wind, writing is the fist',es:'Las palabras son viento'},
    meaning:'Les paroles s envolent, les ecrits restent.', category:'sagesse' },
  { id:'p4', langCode:'reu', text:'Kann la pa rounn dann karo', contentTags:['standard'],
    translations:{fr:'La canne ne pousse pas dans le caniveau',en:'Cane does not grow in the gutter',es:'La cana no crece en la cuneta'},
    meaning:'On ne recolte que ce qu on seme.', category:'travail' },
  { id:'p5', langCode:'stl', text:'Bone leve, bone rive', contentTags:['standard'],
    translations:{fr:'Qui se leve tot arrive tot',en:'Early riser, early arrival',es:'Al que madruga...'},
    meaning:'L effort matinal porte ses fruits.', category:'travail' },
  { id:'p6', langCode:'hat', text:'Men anpil, chay pa lou', contentTags:['standard'],
    translations:{fr:'A plusieurs mains la charge est legere',en:'Many hands make light work',es:'Muchas manos aligeran la carga'},
    meaning:'L union fait la force.', category:'solidarite' },
  { id:'p7', langCode:'mart', text:'Piti piti zwazo fe nich li', contentTags:['standard'],
    translations:{fr:'Petit a petit l oiseau fait son nid',en:'Little by little the bird builds its nest',es:'Poco a poco el pajaro hace su nido'},
    meaning:'La patience mene a la reussite.', category:'patience' },
  { id:'p8', langCode:'hat', text:'Kreyon Bondye pa gen gom', contentTags:['standard','religious'],
    translations:{fr:'Le crayon de Dieu n a pas de gomme',en:'God s pencil has no eraser',es:'El lapiz de Dios no tiene goma'},
    meaning:'Le destin ne s efface pas.', category:'destin' },
  { id:'p9', langCode:'gcf', text:'(Dicton grivois - reserve aux adultes)', contentTags:['adult','sexual','vulgar'],
    translations:{fr:'(Contenu reserve aux adultes verifies)',en:'(Adult-only content)',es:'(Solo adultos)'},
    meaning:'Exemple de dicton filtre : visible uniquement pour les profils majeurs verifies.', category:'adulte' },
];

export const EXPRESSIONS: Expression[] = [
  { id:'e1', langCode:'hat', text:'Pa gen pwoblem!', contentTags:['standard'], translationFr:'Pas de probleme !', translationEn:'No problem!', context:'Expression tres courante.', category:'quotidien' },
  { id:'e2', langCode:'mart', text:'Mwen las!', contentTags:['standard'], translationFr:'Je suis fatigue !', translationEn:'I am tired!', context:'Fatigue physique ou morale.', category:'quotidien' },
  { id:'e3', langCode:'reu', text:'La vi en rose!', contentTags:['standard'], translationFr:'La vie est belle !', translationEn:'Life is good!', context:'Optimisme reunionnais.', category:'optimisme' },
  { id:'e4', langCode:'hat', text:'Bondye bon', contentTags:['standard','religious'], translationFr:'Dieu est bon', translationEn:'God is good', context:'Expression de gratitude et de foi.', category:'foi' },
  { id:'e5', langCode:'gcf', text:'(Expression vulgaire - adultes)', contentTags:['adult','vulgar'], translationFr:'(Reserve adultes)', translationEn:'(Adults only)', context:'Filtree pour mineurs et non-inscrits.', category:'adulte' },
];

export const GRAMMAR_RULES: GrammarRule[] = [
  { id:'g1', langCode:'hat', title:'Marqueurs de temps (haitien)', category:'temps',
    explanation:'Pas de conjugaison : des particules avant le verbe marquent le temps.',
    examples:[{creole:'Mwen manje',french:'Je mange'},{creole:'Mwen ap manje',french:'Je suis en train de manger'},{creole:'Mwen te manje',french:'J ai mange'},{creole:'Mwen pral manje',french:'Je vais manger'}] },
  { id:'g2', langCode:'gcf', title:'La particule ka (guadeloupeen)', category:'aspect',
    explanation:'ka marque l aspect progressif ou habituel.',
    examples:[{creole:'Man ka travay',french:'Je travaille'},{creole:'Nou ka chante',french:'Nous chantons'}] },
  { id:'g3', langCode:'reu', title:'Article postpose (reunionnais)', category:'articles',
    explanation:'L article la se place apres le nom.',
    examples:[{creole:'Kann la',french:'La canne'},{creole:'Soley la',french:'Le soleil'}] },
  { id:'g4', langCode:'mart', title:'Negation (martiniquais)', category:'negation',
    explanation:'pa se place avant le verbe ou la particule.',
    examples:[{creole:'Mwen pa konprann',french:'Je ne comprends pas'},{creole:'I pa ka manje',french:'Il ne mange pas'}] },
];

export function filterSafe<T extends { contentTags: string[] }>(items: T[], allowAdult: boolean): T[] {
  if (allowAdult) return items;
  const blocked = ['adult','vulgar','sexual'];
  return items.filter(i => !i.contentTags.some(t => blocked.includes(t)));
}
