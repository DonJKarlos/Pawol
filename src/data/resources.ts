import type { LearningResource } from '../types';

export const LEARNING_RESOURCES: LearningResource[] = [
  { id:'r1', title:'Dictionnaire du creole haitien', author:'Albert Valdman et al.', type:'book', langCode:'hat', description:'Reference academique du creole haitien.', countries:['HT','FR','US','CA'], price:'paid', emoji:'📚' },
  { id:'r2', title:'Le creole guadeloupeen de poche', author:'Hector Poullet', type:'book', langCode:'gcf', description:'Introduction, grammaire et expressions.', countries:['FR','GP'], price:'paid', emoji:'📗' },
  { id:'r3', title:'Dictionnaire creole martiniquais-francais', author:'Raphael Confiant', type:'book', langCode:'mart', description:'Dictionnaire de reference du creole martiniquais.', countries:['FR','MQ'], price:'paid', emoji:'📘' },
  { id:'r4', title:'Dictionnaire creole reunionnais', author:'Michel Carayol', type:'book', langCode:'reu', description:'Lexique du kreol reunionnais.', countries:['FR','RE'], price:'paid', emoji:'📙' },
  { id:'r5', title:'Kweyol Dictionary', author:'Ministere de l Education, Sainte-Lucie', type:'book', langCode:'stl', description:'Dictionnaire du Kweyol saint-lucien.', countries:['LC','DM'], price:'free', emoji:'📕' },
  { id:'r6', title:'Centre de recherche en langues creoles', author:'Universite des Antilles', type:'institution', langCode:'all', description:'Cours et ressources universitaires sur les creoles.', countries:['GP','MQ','GF','FR'], price:'paid', emoji:'🎓' },
  { id:'r7', title:'Haitian Creole Online', author:'University of Texas at Austin', type:'website', langCode:'hat', url:'https://www.laits.utexas.edu', description:'Cours en ligne gratuit.', countries:['US','CA','HT','FR'], price:'free', emoji:'🌐' },
  { id:'r8', title:'Cours de creole - associations locales', author:'Associations culturelles', type:'course', langCode:'all', description:'Ateliers de creole proposes par des associations pres de chez vous.', countries:['GP','MQ','GF','RE','HT','LC','FR'], price:'freemium', emoji:'🎯' },
];

export function getResourcesByCountry(country: string): LearningResource[] {
  return LEARNING_RESOURCES.filter(r => r.countries.includes(country));
}
export function getResourcesByLang(lang: string): LearningResource[] {
  return LEARNING_RESOURCES.filter(r => r.langCode === lang || r.langCode === 'all');
}
