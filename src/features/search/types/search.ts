import type { CountryID } from '@/features/journey/types/journey';

export type SearchKind = 'housing' | 'jobs';

/** How exact the link is: your area within 50 km, a search by your town's name, or Google inside the site. */
export type LinkMode = 'direct' | 'name' | 'google';

export interface SearchQuery {
  country: CountryID;
  /** The exact town, in its local spelling. */
  place: string;
  /** The town as the app shows it, in the app's language. */
  label: string;
  region: string;
  lat: number | null;
  lon: number | null;
  maxRent: number | null;
  sector: string;
  /** Basic or no local language: add "English" to job searches. */
  english: boolean;
  origin: string;
  uiLang: string;
}

export interface Platform {
  id: string;
  name: string;
  kind: SearchKind | 'both';
  mode: LinkMode;
  url: string;
}

export interface PlatformDef {
  id: string;
  name: string;
  kind: SearchKind | 'both';
  build: (q: SearchQuery) => { mode: LinkMode; url: string };
}

export interface Tips {
  key: string;
  tips: string[];
  savedAt: string;
}
