import type { CountryID, Profile } from '@/features/journey/types/journey';
import type { LinkMode, Platform, PlatformDef, SearchKind, SearchQuery } from '@/features/search/types/search';

/*
 * Home and job platforms per country, and how each link is built from the person's town.
 * Every site is opened in the browser; nothing is scraped.
 *
 * Modes (checked by hand, Dec 2026):
 *  - direct: the site's own search URL for the town or its coordinates, 50 km radius and max rent where it has them.
 *  - name:   the site has no stable place URL, so its search is opened with the town's name.
 *  - google: the site blocks place URLs, so Google searches inside it for the town.
 */

const RADIUS_KM = 50;

const BUDGET_MAX: Record<string, number | null> = { lt500: 500, b500: 800, b800: 1200, gt1200: null };

const ENGLISH_WORD: Record<CountryID, string> = { es: 'inglés', de: 'Englisch', fr: 'anglais', ie: 'English', nl: 'Engels', eu: 'English' };
const RENT_WORD: Record<CountryID, string> = { es: 'alquiler', de: 'Wohnung mieten', fr: 'location', ie: 'to rent', nl: 'huur', eu: 'rent' };
const IN_WORD: Record<string, string> = { en: 'in', es: 'en', fr: 'à', pt: 'em', ar: 'في', uk: 'в', ro: 'în', ru: 'в' };

/** English exonyms Photon returns for some cities; the sites want the local name. */
const LOCAL_SPELLING: Record<string, string> = {
  Munich: 'München',
  Cologne: 'Köln',
  Nuremberg: 'Nürnberg',
  Hanover: 'Hannover',
  Brunswick: 'Braunschweig',
  'The Hague': 'Den Haag',
  Seville: 'Sevilla',
  Saragossa: 'Zaragoza',
  Corunna: 'A Coruña',
  Marseilles: 'Marseille',
  Lyons: 'Lyon',
};

const enc = encodeURIComponent;

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replaceAll('ß', 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const google = (site: string, words: string) => ({ mode: 'google' as LinkMode, url: `https://www.google.com/search?q=${enc(`site:${site} ${words}`)}` });
const direct = (url: string) => ({ mode: 'direct' as LinkMode, url });
const byName = (url: string) => ({ mode: 'name' as LinkMode, url });

const jobWords = (q: SearchQuery) => [q.sector.trim(), q.english ? ENGLISH_WORD[q.country] : ''].filter(Boolean).join(' ');

/** "County Galway, Connacht" → "galway". */
const irishCounty = (q: SearchQuery) => slug(q.region.match(/County ([A-Za-z]+)/)?.[1] ?? q.place);

const indeed = (cc: string): PlatformDef => ({
  id: 'indeed',
  name: 'Indeed',
  kind: 'jobs',
  build: (q) => direct(`https://${cc}.indeed.com/jobs?q=${enc(jobWords(q))}&l=${enc(q.place)}&radius=${RADIUS_KM}`),
});

const marketplace: PlatformDef = {
  id: 'fb-marketplace',
  name: 'Facebook Marketplace',
  kind: 'housing',
  build: (q) => byName(`https://www.facebook.com/marketplace/search?query=${enc(`${RENT_WORD[q.country]} ${q.place}`)}`),
};

const fbGroups: PlatformDef = {
  id: 'fb-groups',
  name: 'Facebook',
  kind: 'both',
  build: (q) => byName(`https://www.facebook.com/search/groups/?q=${enc(`${q.origin} ${IN_WORD[q.uiLang] ?? 'in'} ${q.place}`.trim())}`),
};

const PLATFORMS: Record<CountryID, PlatformDef[]> = {
  es: [
    { id: 'idealista', name: 'Idealista', kind: 'housing', build: (q) => google('idealista.com', `alquiler ${q.place}`) },
    { id: 'fotocasa', name: 'Fotocasa', kind: 'housing', build: (q) => google('fotocasa.es', `alquiler ${q.place}`) },
    { id: 'badi', name: 'Badi', kind: 'housing', build: (q) => google('badi.com', `habitación ${q.place}`) },
    marketplace,
    {
      id: 'infojobs',
      name: 'InfoJobs',
      kind: 'jobs',
      build: (q) => byName(`https://www.infojobs.net/jobsearch/search-results/list.xhtml?keyword=${enc(`${jobWords(q)} ${q.place}`.trim())}`),
    },
    indeed('es'),
    { id: 'sepe', name: 'SEPE', kind: 'jobs', build: (q) => google('sepe.es', `ofertas de empleo ${jobWords(q)} ${q.place}`) },
    fbGroups,
  ],
  de: [
    {
      id: 'immoscout',
      name: 'ImmoScout24',
      kind: 'housing',
      build: (q) => {
        if (q.lat === null || q.lon === null) return google('immobilienscout24.de', `Wohnung mieten ${q.place}`);
        const price = q.maxRent ? `&price=-${q.maxRent}.0` : '';
        return direct(
          `https://www.immobilienscout24.de/Suche/radius/wohnung-mieten?centerofsearchaddress=${enc(q.place)};;;;;&geocoordinates=${q.lat.toFixed(5)};${q.lon.toFixed(5)};${RADIUS_KM}.0${price}`,
        );
      },
    },
    { id: 'wg-gesucht', name: 'WG-Gesucht', kind: 'housing', build: (q) => google('wg-gesucht.de', `${q.place}`) },
    {
      id: 'kleinanzeigen',
      name: 'Kleinanzeigen',
      kind: 'housing',
      build: (q) =>
        direct(
          `https://www.kleinanzeigen.de/s-suchanfrage.html?keywords=&categoryId=203&locationStr=${enc(q.place)}&radius=${RADIUS_KM}${q.maxRent ? `&maxPrice=${q.maxRent}` : ''}`,
        ),
    },
    marketplace,
    indeed('de'),
    {
      id: 'stepstone',
      name: 'StepStone',
      kind: 'jobs',
      build: (q) => {
        const words = slug(jobWords(q));
        return direct(`https://www.stepstone.de/jobs/${words ? `${words}/` : ''}in-${slug(q.place)}?radius=${RADIUS_KM}`);
      },
    },
    {
      id: 'arbeitsagentur',
      name: 'Bundesagentur für Arbeit',
      kind: 'jobs',
      build: (q) => direct(`https://www.arbeitsagentur.de/jobsuche/suche?angebotsart=1&was=${enc(jobWords(q))}&wo=${enc(q.place)}&umkreis=${RADIUS_KM}`),
    },
    fbGroups,
  ],
  fr: [
    { id: 'seloger', name: 'SeLoger', kind: 'housing', build: (q) => google('seloger.com', `location ${q.place}`) },
    {
      id: 'leboncoin',
      name: 'Leboncoin',
      kind: 'housing',
      build: (q) => byName(`https://www.leboncoin.fr/recherche?category=10&text=${enc(q.place)}${q.maxRent ? `&price=min-${q.maxRent}` : ''}`),
    },
    { id: 'carte-colocs', name: 'La Carte des Colocs', kind: 'housing', build: (q) => google('lacartedescolocs.fr', `colocation ${q.place}`) },
    marketplace,
    indeed('fr'),
    {
      id: 'france-travail',
      name: 'France Travail',
      kind: 'jobs',
      build: (q) => byName(`https://candidat.francetravail.fr/offres/recherche?motsCles=${enc(`${jobWords(q)} ${q.place}`.trim())}`),
    },
    fbGroups,
  ],
  ie: [
    {
      id: 'daft',
      name: 'Daft.ie',
      kind: 'housing',
      build: (q) => {
        const county = irishCounty(q);
        const town = slug(q.place);
        const area = town === county ? `${town}-city` : `${town}-${county}`;
        return direct(`https://www.daft.ie/property-for-rent/${area}${q.maxRent ? `?rentalPrice_to=${q.maxRent}` : ''}`);
      },
    },
    { id: 'rent-ie', name: 'Rent.ie', kind: 'housing', build: (q) => direct(`https://www.rent.ie/houses-to-let/renting_${irishCounty(q)}/`) },
    {
      id: 'myhome',
      name: 'MyHome.ie',
      kind: 'housing',
      build: (q) => direct(`https://www.myhome.ie/rentals/${irishCounty(q)}/property-to-rent${q.maxRent ? `?maxprice=${q.maxRent}` : ''}`),
    },
    marketplace,
    {
      id: 'irishjobs',
      name: 'IrishJobs.ie',
      kind: 'jobs',
      build: (q) => {
        const words = slug(jobWords(q));
        return direct(`https://www.irishjobs.ie/jobs/${words ? `${words}/` : ''}in-${slug(q.place)}?radius=${RADIUS_KM}`);
      },
    },
    { id: 'jobs-ie', name: 'Jobs.ie', kind: 'jobs', build: (q) => google('jobs.ie', `${jobWords(q)} ${q.place}`) },
    indeed('ie'),
    {
      id: 'jobsireland',
      name: 'JobsIreland',
      kind: 'jobs',
      build: (q) => byName(`https://jobsireland.ie/en-US/job-search?keyword=${enc(jobWords(q))}&location=${enc(q.place)}`),
    },
    fbGroups,
  ],
  nl: [
    {
      id: 'pararius',
      name: 'Pararius',
      kind: 'housing',
      build: (q) => direct(`https://www.pararius.com/apartments/${slug(q.place)}${q.maxRent ? `/0-${q.maxRent}` : ''}`),
    },
    {
      id: 'funda',
      name: 'Funda',
      kind: 'housing',
      build: (q) =>
        direct(`https://www.funda.nl/zoeken/huur?selected_area=${enc(`["${slug(q.place)},${RADIUS_KM}km"]`)}${q.maxRent ? `&price=${enc(`"0-${q.maxRent}"`)}` : ''}`),
    },
    {
      id: 'kamernet',
      name: 'Kamernet',
      kind: 'housing',
      build: (q) => direct(`https://kamernet.nl/en/for-rent/properties-${slug(q.place)}?radius=${RADIUS_KM}${q.maxRent ? `&maxRent=${q.maxRent}` : ''}`),
    },
    marketplace,
    indeed('nl'),
    {
      id: 'werk-nl',
      name: 'Werk.nl',
      kind: 'jobs',
      build: (q) => byName(`https://www.werk.nl/werkzoekenden/vacatures/?zoekterm=${enc(jobWords(q))}&locatie=${enc(q.place)}&afstand=${RADIUS_KM}`),
    },
    fbGroups,
  ],
  eu: [
    marketplace,
    { id: 'indeed', name: 'Indeed', kind: 'jobs', build: (q) => google('indeed.com', `${jobWords(q)} ${q.place}`) },
    fbGroups,
  ],
};

export function searchQuery(p: Profile, uiLang: string): SearchQuery {
  const place = p.place || p.city;
  return {
    country: p.country,
    place: LOCAL_SPELLING[place] ?? place,
    region: p.region,
    lat: p.lat,
    lon: p.lon,
    maxRent: BUDGET_MAX[p.budget] ?? null,
    sector: p.sector,
    english: p.langLevel === 'none' || p.langLevel === 'basic',
    origin: p.origin,
    uiLang,
  };
}

export function platforms(kind: SearchKind, q: SearchQuery): Platform[] {
  return PLATFORMS[q.country]
    .filter((d) => d.kind === kind || d.kind === 'both')
    .map((d) => ({ id: d.id, name: d.name, kind: d.kind, ...d.build(q) }));
}

/* ---------- Offices near you: Google Maps searches in the person's town ---------- */

export type OfficeKind = 'registration' | 'immigration' | 'social' | 'employment' | 'gp' | 'doctorLang' | 'tax' | 'bank';

export const OFFICE_LIST: OfficeKind[] = ['registration', 'immigration', 'social', 'employment', 'gp', 'doctorLang'];

const OFFICE_TERMS: Record<CountryID, Record<Exclude<OfficeKind, 'doctorLang'>, string>> = {
  es: {
    registration: 'Ayuntamiento empadronamiento',
    immigration: 'Oficina de Extranjería',
    social: 'Seguridad Social CAISS',
    employment: 'Oficina de Empleo SEPE',
    gp: 'Centro de Salud',
    tax: 'Agencia Tributaria',
    bank: 'banco',
  },
  de: {
    registration: 'Bürgeramt',
    immigration: 'Ausländerbehörde',
    social: 'Deutsche Rentenversicherung',
    employment: 'Agentur für Arbeit',
    gp: 'Hausarzt',
    tax: 'Finanzamt',
    bank: 'Bank',
  },
  fr: {
    registration: 'Mairie',
    immigration: 'Préfecture',
    social: 'CPAM',
    employment: 'France Travail',
    gp: 'médecin généraliste',
    tax: 'Centre des Finances Publiques',
    bank: 'banque',
  },
  ie: {
    registration: 'Citizens Information Centre',
    immigration: 'Garda station immigration',
    social: 'Intreo Centre',
    employment: 'Intreo Centre',
    gp: 'GP surgery',
    tax: 'Revenue office',
    bank: 'bank',
  },
  nl: {
    registration: 'Gemeente',
    immigration: 'IND',
    social: 'SVB',
    employment: 'UWV WERKbedrijf',
    gp: 'huisarts',
    tax: 'Belastingdienst',
    bank: 'bank',
  },
  eu: {
    registration: 'town hall',
    immigration: 'immigration office',
    social: 'social security office',
    employment: 'employment office',
    gp: 'general practitioner',
    tax: 'tax office',
    bank: 'bank',
  },
};

/** The patient's own language, in English, for "Spanish-speaking doctor". */
export function officeMapsURL(kind: OfficeKind, p: Profile): string {
  const q = searchQuery(p, 'en');
  const term = kind === 'doctorLang' ? `${p.motherTongue}-speaking doctor` : OFFICE_TERMS[p.country][kind];
  return `https://www.google.com/maps/search/?api=1&query=${enc(`${term} ${q.place}`)}`;
}
