import type { Country, CountryID, LocalKey } from '@/features/journey/types/journey';
import { getT } from '@/lib/i18n/strings';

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
  ie: {
    id: 'ie',
    name: 'Ireland',
    cities: ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford'],
    language: 'English',
    govURL: 'https://www.citizensinformation.ie',
    crisisName: 'Samaritans',
    crisisPhone: '116 123',
    local: {
      address: 'Proof of address',
      tax: 'Revenue myAccount',
      permit: 'IRP',
      health: 'GP',
      bank: 'Bank account',
      social: 'PPS number',
      employment: 'Intreo',
      language: 'English course (ETB)',
      recognition: 'QQI',
      licence: 'NDLS',
      localid: 'IRP card',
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
      health: 'Basisverzekering',
      bank: 'Bankrekening',
      social: 'BSN',
      employment: 'UWV',
      language: 'Inburgering',
      recognition: 'Diplomawaardering',
      licence: 'Rijbewijs omwisselen',
      localid: 'Verblijfsdocument',
    },
  },
  eu: {
    id: 'eu',
    name: 'Other European country',
    cities: ['Brussels', 'Vienna', 'Milan', 'Copenhagen', 'Warsaw'],
    language: 'Local language',
    govURL: 'https://europa.eu/youreurope/citizens/index_en.htm',
    crisisName: 'Befrienders Worldwide',
    crisisPhone: '112',
    // Generic names, translated through t.world.local when shown.
    local: {
      address: 'Address registration',
      tax: 'Tax number',
      permit: 'Residence permit',
      health: 'Health insurance',
      bank: 'Bank account',
      social: 'Social security number',
      employment: 'Public employment service',
      language: 'Language course',
      recognition: 'Degree recognition',
      licence: 'Licence exchange',
      localid: 'Residence card',
    },
  },
};

export const COUNTRY_LIST: Country[] = Object.values(COUNTRIES);

export function countryName(id: CountryID): string {
  const t = getT();
  return t.places.countries[id]?.name ?? t.world.countries[id]?.name ?? COUNTRIES[id].name;
}

export function countryLanguage(id: CountryID): string {
  const t = getT();
  return t.places.countries[id]?.language ?? t.world.countries[id]?.language ?? COUNTRIES[id].language;
}

export function cityName(city: string): string {
  return getT().places.cities[city] ?? city;
}

/** The name the app shows for where the person lives: the translated city name when the place is a known city. */
export function placeName(p: { place: string; city: string; nearest: string }): string {
  if (p.place && p.nearest) return p.place;
  return cityName(p.city || p.place);
}

/** The local name of a step ("Anmeldung"); the general guide uses translated generic names. */
export function localName(id: CountryID, key: LocalKey): string {
  if (id === 'eu') return getT().world.local[key];
  return COUNTRIES[id].local[key];
}

/** The city the links and portals are built for: the place itself, or its nearest big city. */
export function linkCity(p: { city: string; nearest: string }): string {
  return p.nearest || p.city;
}
