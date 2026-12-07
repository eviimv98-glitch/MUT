import type { CountryID } from '@/features/journey/types/journey';

/** Country and city names by id. English lives with the country data; missing entries fall back to it. */
export interface PlacesContent {
  countries: Partial<Record<CountryID, { name: string; language: string }>>;
  cities: Record<string, string>;
}

const en: PlacesContent = { countries: {}, cities: {} };

const COUNTRIES_ES: PlacesContent['countries'] = {
  de: { name: 'Alemania', language: 'Alemán' },
  es: { name: 'España', language: 'Español' },
  fr: { name: 'Francia', language: 'Francés' },
  pt: { name: 'Portugal', language: 'Portugués' },
  nl: { name: 'Países Bajos', language: 'Neerlandés' },
};

const CITIES_ES: PlacesContent['cities'] = {
  Berlin: 'Berlín',
  Munich: 'Múnich',
  Brussels: 'Bruselas',
  Antwerp: 'Amberes',
  Copenhagen: 'Copenhague',
  Stockholm: 'Estocolmo',
  Gothenburg: 'Gotemburgo',
  Vienna: 'Viena',
  Milan: 'Milán',
  Rome: 'Roma',
  Turin: 'Turín',
  Florence: 'Florencia',
  Naples: 'Nápoles',
  Paris: 'París',
  Geneva: 'Ginebra',
  Zurich: 'Zúrich',
  Dublin: 'Dublín',
  Warsaw: 'Varsovia',
  Prague: 'Praga',
  Hamburg: 'Hamburgo',
  Frankfurt: 'Fráncfort',
  Cologne: 'Colonia',
  Marseille: 'Marsella',
  Lisbon: 'Lisboa',
  'The Hague': 'La Haya',
};

const es: PlacesContent = { countries: COUNTRIES_ES, cities: CITIES_ES };

export const places = { en, es };
