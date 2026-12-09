import type { CountryID } from '@/features/journey/types/journey';
import type { JobKind, OutLink } from '@/features/links/types/links';
import type { Portal } from '@/features/links/utils/links';
import { getT } from '@/lib/i18n/strings';

// Job sites search best with the city's local name.
const LOCAL: Record<string, string> = {
  Munich: 'München',
  Cologne: 'Köln',
  Frankfurt: 'Frankfurt am Main',
  'The Hague': 'Den Haag',
};

const COUNTRY_EN: Record<CountryID, string> = { es: 'Spain', de: 'Germany', fr: 'France', ie: 'Ireland', eu: 'Europe', nl: 'Netherlands' };

const slug = (city: string) =>
  city
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');

const enc = encodeURIComponent;

export function jobPortals(country: CountryID, cityID: string, kind: JobKind): Portal[] {
  const t = getT().jobs;
  const city = LOCAL[cityID] ?? cityID;
  const q = kind === 'english' ? 'english' : '';
  const indeed: Portal = {
    name: 'Indeed',
    sub: t.indeed,
    url: `https://${country === 'eu' ? 'www' : country}.indeed.com/jobs?q=${q}&l=${enc(city)}${kind === 'part' ? '&jt=parttime' : ''}`,
  };
  const linkedin: Portal = {
    name: 'LinkedIn',
    sub: t.linkedin,
    url: `https://www.linkedin.com/jobs/search/?keywords=${q}&location=${enc(`${city}, ${COUNTRY_EN[country]}`)}${kind === 'part' ? '&f_JT=P' : ''}`,
  };

  if (country === 'es')
    return [
      { name: 'InfoJobs', sub: t.infojobs, url: `https://www.infojobs.net/ofertas-trabajo/${slug(city)}${kind === 'english' ? '?keyword=ingles' : ''}` },
      indeed,
      linkedin,
      { name: 'SEPE', sub: t.sepe, url: 'https://www.sepe.es/HomeSepe' },
    ];

  if (country === 'de') {
    const de = { München: 'muenchen', Köln: 'koeln' }[city] ?? slug(city);
    return [
      { name: 'Jobbörse (Arbeitsagentur)', sub: t.arbeitsagentur, url: `https://www.arbeitsagentur.de/jobsuche/suche?wo=${enc(city)}${q ? `&was=${q}` : ''}${kind === 'part' ? '&arbeitszeit=tz' : ''}` },
      indeed,
      { name: 'StepStone', sub: t.stepstone, url: `https://www.stepstone.de/jobs/${kind === 'english' ? 'english/' : kind === 'part' ? 'teilzeit/' : ''}in-${de}` },
      linkedin,
      { name: 'Make it in Germany', sub: t.makeIt, url: 'https://www.make-it-in-germany.com/en/working-in-germany/job-listings' },
    ];
  }

  if (country === 'fr')
    return [
      { name: 'France Travail', sub: t.franceTravail, url: `https://candidat.francetravail.fr/offres/recherche?motsCles=${enc(kind === 'english' ? 'anglais' : kind === 'part' ? 'temps partiel' : city)}&offresPartenaires=true` },
      indeed,
      { name: 'Welcome to the Jungle', sub: t.wttj, url: `https://www.welcometothejungle.com/fr/jobs?query=${q}&aroundQuery=${enc(city)}` },
      linkedin,
    ];

  if (country === 'ie')
    return [
      { name: 'JobsIreland', sub: getT().world.jobsIreland, url: 'https://jobsireland.ie' },
      indeed,
      linkedin,
    ];

  if (country === 'eu') return [{ name: 'EURES', sub: t.eures, url: 'https://eures.europa.eu/jobs-and-recruitment/search-jobs_en' }, indeed, linkedin];

  return [
    indeed,
    linkedin,
    { name: 'Nationale Vacaturebank', sub: t.nvb, url: `https://www.nationalevacaturebank.nl/vacatures/${slug(city)}` },
    { name: 'werk.nl', sub: t.werk, url: 'https://www.werk.nl/werkzoekenden/vacatures/' },
  ];
}

export function europeJobs(): Portal[] {
  return [{ name: 'EURES', sub: getT().jobs.eures, url: 'https://eures.europa.eu/jobs-and-recruitment/search-jobs_en' }];
}

const out = (title: string, url: string, sub?: string): OutLink => ({ kind: 'info', title, sub, url });

export function workHelp(country: CountryID): OutLink[] {
  const t = getT().jobs;
  const map: Record<CountryID, OutLink> = {
    es: out(t.rightsES, 'https://www.mites.gob.es/itss/web/'),
    de: out(t.rightsDE, 'https://www.faire-integration.de'),
    fr: out(t.rightsFR, 'https://code.travail.gouv.fr'),
    ie: out(getT().world.wrc, 'https://www.workplacerelations.ie'),
    eu: out(getT().world.yourEuropeWork, 'https://europa.eu/youreurope/citizens/work/index_en.htm'),
    nl: out(t.rightsNL, 'https://www.fairwork.nu'),
  };
  return [map[country], out(t.europass, 'https://europass.europa.eu/en', t.europassSub)];
}
