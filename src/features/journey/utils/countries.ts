import type { Country, CountryID } from '@/features/journey/types/journey';
import { pick } from '@/lib/i18n/lang-store';

export const COUNTRIES: Record<CountryID, Country> = {
  de: {
    id: 'de',
    name: 'Germany',
    cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne'],
    language: 'German',
    govURL: 'https://www.make-it-in-germany.com/en',
    crisisName: 'TelefonSeelsorge',
    crisisPhone: '0800 111 0 111',
    local: {
      address: 'Anmeldung',
      tax: 'Steuer-ID',
      permit: 'Aufenthaltstitel',
      health: 'Krankenversicherung',
      bank: 'Girokonto',
      social: 'Sozialversicherungsnummer',
      employment: 'Agentur für Arbeit',
      language: 'Integrationskurs',
      recognition: 'Anerkennung',
      licence: 'Führerscheinumschreibung',
      localid: 'Elektronischer Aufenthaltstitel',
    },
  },
  es: {
    id: 'es',
    name: 'Spain',
    cities: ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Málaga'],
    language: 'Spanish',
    govURL: 'https://administracion.gob.es',
    crisisName: 'Línea 024',
    crisisPhone: '024',
    local: {
      address: 'Empadronamiento',
      tax: 'NIE',
      permit: 'Autorización de residencia',
      health: 'Tarjeta sanitaria',
      bank: 'Cuenta bancaria',
      social: 'Número de la Seguridad Social',
      employment: 'SEPE',
      language: 'Curso de español',
      recognition: 'Homologación',
      licence: 'Canje de permiso',
      localid: 'TIE',
    },
  },
  fr: {
    id: 'fr',
    name: 'France',
    cities: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Lille'],
    language: 'French',
    govURL: 'https://www.service-public.fr',
    crisisName: 'Numéro national 3114',
    crisisPhone: '3114',
    local: {
      address: 'Justificatif de domicile',
      tax: 'Numéro fiscal',
      permit: 'Titre de séjour',
      health: 'Carte Vitale',
      bank: 'Compte bancaire',
      social: 'Numéro de sécurité sociale',
      employment: 'France Travail',
      language: 'Cours de français',
      recognition: 'Reconnaissance des diplômes',
      licence: 'Échange de permis',
      localid: 'Carte de séjour',
    },
  },
  pt: {
    id: 'pt',
    name: 'Portugal',
    cities: ['Lisbon', 'Porto', 'Braga', 'Coimbra', 'Faro'],
    language: 'Portuguese',
    govURL: 'https://eportugal.gov.pt',
    crisisName: 'SNS 24',
    crisisPhone: '808 24 24 24',
    local: {
      address: 'Atestado de residência',
      tax: 'NIF',
      permit: 'Autorização de residência',
      health: 'Número de utente',
      bank: 'Conta bancária',
      social: 'NISS',
      employment: 'IEFP',
      language: 'Português Língua de Acolhimento',
      recognition: 'Reconhecimento de diplomas',
      licence: 'Troca de carta de condução',
      localid: 'Cartão de residência',
    },
  },
  nl: {
    id: 'nl',
    name: 'Netherlands',
    cities: ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven'],
    language: 'Dutch',
    govURL: 'https://www.government.nl',
    crisisName: '113 Zelfmoordpreventie',
    crisisPhone: '0800 0113',
    local: {
      address: 'BRP-inschrijving',
      tax: 'BSN',
      permit: 'Verblijfsvergunning',
      health: 'Zorgverzekering',
      bank: 'Bankrekening',
      social: 'BSN',
      employment: 'UWV',
      language: 'Inburgering',
      recognition: 'Diplomawaardering',
      licence: 'Rijbewijs omwisselen',
      localid: 'Verblijfsdocument',
    },
  },
};

export const COUNTRY_LIST: Country[] = Object.values(COUNTRIES);

const ES_NAMES: Record<CountryID, { name: string; language: string }> = {
  de: { name: 'Alemania', language: 'Alemán' },
  es: { name: 'España', language: 'Español' },
  fr: { name: 'Francia', language: 'Francés' },
  pt: { name: 'Portugal', language: 'Portugués' },
  nl: { name: 'Países Bajos', language: 'Neerlandés' },
};

const ES_CITIES: Record<string, string> = {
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

export function countryName(id: CountryID): string {
  return pick(COUNTRIES[id].name, ES_NAMES[id].name);
}

export function countryLanguage(id: CountryID): string {
  return pick(COUNTRIES[id].language, ES_NAMES[id].language);
}

export function cityName(city: string): string {
  return pick(city, ES_CITIES[city]);
}
