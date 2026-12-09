import type { CountryID } from '@/features/journey/types/journey';
import type { Budget, HousingType, LinkKind, OutLink } from '@/features/links/types/links';
import { getT, type Strings } from '@/lib/i18n/strings';

type LinkText = { [K in keyof Strings['links']]: Strings['links'][K] extends string ? K : never }[keyof Strings['links']];

// Text is read when shown, so a language change applies to links built earlier.
const l = (kind: LinkKind, title: LinkText, url: string, sub?: LinkText): OutLink => ({
  kind,
  get title() {
    return getT().links[title];
  },
  get sub() {
    return sub ? getT().links[sub] : undefined;
  },
  url,
});

type WorldText = { [K in keyof Strings['world']]: Strings['world'][K] extends string ? K : never }[keyof Strings['world']];

const w = (kind: LinkKind, title: WorldText, url: string, sub?: WorldText): OutLink => ({
  kind,
  get title() {
    return getT().world[title];
  },
  get sub() {
    return sub ? getT().world[sub] : undefined;
  },
  url,
});

/* ---------- City slugs per portal ---------- */

const SLUG: Record<string, { idealista?: string; fotocasa?: string; pisos?: string; spot?: string; wg?: string; immowelt?: string; is24?: string; leboncoin?: string; doctolib?: string; nl?: string; ha: string; meetup: string; doctoralia?: string }> = {
  Madrid: { idealista: 'madrid-madrid', fotocasa: 'madrid-capital', pisos: 'madrid_capital', spot: 'madrid', doctoralia: 'madrid', ha: 'Madrid--Spain', meetup: 'es--Madrid' },
  Barcelona: { idealista: 'barcelona-barcelona', fotocasa: 'barcelona-capital', pisos: 'barcelona_capital', spot: 'barcelona', doctoralia: 'barcelona', ha: 'Barcelona--Spain', meetup: 'es--Barcelona' },
  Valencia: { idealista: 'valencia-valencia', fotocasa: 'valencia-capital', pisos: 'valencia_capital', spot: 'valencia', doctoralia: 'valencia', ha: 'Valencia--Spain', meetup: 'es--Valencia' },
  Sevilla: { idealista: 'sevilla-sevilla', fotocasa: 'sevilla-capital', pisos: 'sevilla_capital', spot: 'sevilla', doctoralia: 'sevilla', ha: 'Seville--Spain', meetup: 'es--Sevilla' },
  Málaga: { idealista: 'malaga-malaga', fotocasa: 'malaga-capital', pisos: 'malaga_capital', spot: 'malaga', doctoralia: 'malaga', ha: 'Malaga--Spain', meetup: 'es--Malaga' },
  Berlin: { wg: 'Berlin.8', immowelt: 'berlin', is24: 'berlin/berlin', doctolib: 'berlin', ha: 'Berlin--Germany', meetup: 'de--Berlin' },
  Munich: { wg: 'Muenchen.90', immowelt: 'muenchen', is24: 'bayern/muenchen', doctolib: 'muenchen', ha: 'Munich--Germany', meetup: 'de--Munich' },
  Hamburg: { wg: 'Hamburg.55', immowelt: 'hamburg', is24: 'hamburg/hamburg', doctolib: 'hamburg', ha: 'Hamburg--Germany', meetup: 'de--Hamburg' },
  Frankfurt: { wg: 'Frankfurt-am-Main.41', immowelt: 'frankfurt-am-main', is24: 'hessen/frankfurt-am-main', doctolib: 'frankfurt-am-main', ha: 'Frankfurt--Germany', meetup: 'de--Frankfurt' },
  Cologne: { wg: 'Koeln.73', immowelt: 'koeln', is24: 'nordrhein-westfalen/koeln', doctolib: 'koeln', ha: 'Cologne--Germany', meetup: 'de--Cologne' },
  Paris: { leboncoin: 'Paris', doctolib: 'paris', ha: 'Paris--France', meetup: 'fr--Paris' },
  Lyon: { leboncoin: 'Lyon', doctolib: 'lyon', ha: 'Lyon--France', meetup: 'fr--Lyon' },
  Marseille: { leboncoin: 'Marseille', doctolib: 'marseille', ha: 'Marseille--France', meetup: 'fr--Marseille' },
  Toulouse: { leboncoin: 'Toulouse', doctolib: 'toulouse', ha: 'Toulouse--France', meetup: 'fr--Toulouse' },
  Lille: { leboncoin: 'Lille', doctolib: 'lille', ha: 'Lille--France', meetup: 'fr--Lille' },
  Dublin: { ha: 'Dublin--Ireland', meetup: 'ie--Dublin' },
  Cork: { ha: 'Cork--Ireland', meetup: 'ie--Cork' },
  Galway: { ha: 'Galway--Ireland', meetup: 'ie--Galway' },
  Limerick: { ha: 'Limerick--Ireland', meetup: 'ie--Limerick' },
  Amsterdam: { nl: 'amsterdam', ha: 'Amsterdam--Netherlands', meetup: 'nl--Amsterdam' },
  Rotterdam: { nl: 'rotterdam', ha: 'Rotterdam--Netherlands', meetup: 'nl--Rotterdam' },
  'The Hague': { nl: 'den-haag', ha: 'The-Hague--Netherlands', meetup: 'nl--The Hague' },
  Utrecht: { nl: 'utrecht', ha: 'Utrecht--Netherlands', meetup: 'nl--Utrecht' },
  Eindhoven: { nl: 'eindhoven', ha: 'Eindhoven--Netherlands', meetup: 'nl--Eindhoven' },
};

const slugFor = (city: string) => SLUG[city] ?? SLUG.Berlin;

/* ---------- Housing ---------- */

export interface Portal {
  name: string;
  sub: string;
  url: string;
}

export function housingPortals(country: CountryID, city: string, type: HousingType, budget: Budget): Portal[] {
  const s = slugFor(city);
  const max = budget > 0 ? budget : 0;
  const ha: Portal = {
    name: 'HousingAnywhere',
    sub: getT().links.furnishedFlatsAndRooms,
    url: `https://housinganywhere.com/s/${s.ha}${max ? `?priceMax=${max}` : ''}`,
  };

  if (country === 'es') {
    if (type === 'room')
      return [
        { name: 'Idealista', sub: getT().links.theBiggestPortalIn, url: `https://www.idealista.com/alquiler-habitacion/${s.idealista}/${max ? `con-precio-hasta_${max}/` : ''}` },
        { name: 'Badi', sub: getT().links.roomsInSharedFlats, url: 'https://badi.com/es' },
        { name: 'Spotahome', sub: getT().links.verifiedRoomsWithVideo, url: `https://www.spotahome.com/s/${s.spot}` },
        ha,
      ];
    if (type === 'short')
      return [
        { name: 'Spotahome', sub: getT().links.midTermFurnishedHomes, url: `https://www.spotahome.com/s/${s.spot}` },
        ha,
        { name: 'Idealista', sub: getT().links.filterByFurnishedOnce, url: `https://www.idealista.com/alquiler-viviendas/${s.idealista}/${max ? `con-precio-hasta_${max}/` : ''}` },
      ];
    return [
      { name: 'Idealista', sub: getT().links.theBiggestPortalIn2, url: `https://www.idealista.com/alquiler-viviendas/${s.idealista}/${max ? `con-precio-hasta_${max}/` : ''}` },
      { name: 'Fotocasa', sub: getT().links.lotsOfPrivateLandlords, url: `https://www.fotocasa.es/es/alquiler/viviendas/${s.fotocasa}/todas-las-zonas/l${max ? `?maxPrice=${max}` : ''}` },
      { name: 'pisos.com', sub: getT().links.flatsFromAgenciesAnd, url: `https://www.pisos.com/alquiler/pisos-${s.pisos}/` },
      { name: 'Spotahome', sub: getT().links.rentOnlineNoVisit, url: `https://www.spotahome.com/s/${s.spot}` },
    ];
  }

  if (country === 'de') {
    if (type === 'room')
      return [
        { name: 'WG-Gesucht', sub: getT().links.thePlaceForShared, url: `https://www.wg-gesucht.de/wg-zimmer-in-${s.wg}.0.1.0.html` },
        ha,
      ];
    if (type === 'short')
      return [
        ha,
        { name: 'WG-Gesucht', sub: getT().links.chooseBefristetForA, url: `https://www.wg-gesucht.de/wohnungen-in-${s.wg}.2.1.0.html` },
      ];
    return [
      { name: 'ImmoScout24', sub: getT().links.theBiggestPortalIn3, url: `https://www.immobilienscout24.de/Suche/de/${s.is24}/wohnung-mieten${max ? `?price=-${max}.0` : ''}` },
      { name: 'Immowelt', sub: getT().links.flatsFromAgenciesAnd, url: `https://www.immowelt.de/liste/${s.immowelt}/wohnungen/mieten${max ? `?pma=${max}` : ''}` },
      { name: 'WG-Gesucht', sub: getT().links.wholeFlatsTooOften, url: `https://www.wg-gesucht.de/wohnungen-in-${s.wg}.2.1.0.html` },
    ];
  }

  if (country === 'fr') {
    const lbc = `https://www.leboncoin.fr/recherche?category=10&locations=${s.leboncoin}${max ? `&price=min-${max}` : ''}`;
    if (type === 'room')
      return [
        { name: 'La Carte des Colocs', sub: getT().links.flatsharesColocationAllOver, url: 'https://www.lacartedescolocs.fr' },
        { name: 'Leboncoin', sub: getT().links.privateAdsRoomsIncluded, url: lbc },
        { name: 'Studapart', sub: getT().links.roomsAndStudiosBook, url: 'https://www.studapart.com' },
        ha,
      ];
    if (type === 'short')
      return [ha, { name: 'Studapart', sub: getT().links.furnishedByTheMonth, url: 'https://www.studapart.com' }, { name: 'Leboncoin', sub: getT().links.lookForMeuble, url: lbc }];
    return [
      { name: 'Leboncoin', sub: getT().links.theMostUsedSite, url: lbc },
      { name: 'SeLoger', sub: getT().links.agencyFlats, url: 'https://www.seloger.com' },
      { name: 'PAP', sub: getT().links.ownerToTenantNo, url: 'https://www.pap.fr' },
    ];
  }

  if (country === 'ie') {
    if (type === 'short') return [ha, { name: 'Daft', sub: getT().world.daft, url: 'https://www.daft.ie' }];
    return [
      { name: 'Daft', sub: getT().world.daft, url: type === 'room' ? 'https://www.daft.ie/sharing/ireland' : 'https://www.daft.ie/property-for-rent/ireland' },
      { name: 'Rent.ie', sub: getT().links.flatsFromAgenciesAnd, url: 'https://www.rent.ie' },
      ha,
    ];
  }

  if (country === 'eu') return [ha];

  if (type === 'room')
    return [
      { name: 'Kamernet', sub: getT().links.theMainSiteFor, url: `https://kamernet.nl/en/for-rent/rooms-${s.nl}` },
      ha,
    ];
  if (type === 'short') return [ha, { name: 'Pararius', sub: getT().links.manyFlatsComeFurnished, url: `https://www.pararius.com/apartments/${s.nl}${max ? `/0-${max}` : ''}` }];
  return [
    { name: 'Pararius', sub: getT().links.rentalsInEnglish, url: `https://www.pararius.com/apartments/${s.nl}${max ? `/0-${max}` : ''}` },
    { name: 'Funda', sub: getT().links.theBiggestPortalIn5, url: `https://www.funda.nl/zoeken/huur?selected_area=%5B%22${s.nl}%22%5D${max ? `&price=%220-${max}%22` : ''}` },
    { name: 'Kamernet', sub: getT().links.studiosAndRooms, url: `https://kamernet.nl/en/for-rent/rooms-${s.nl}` },
  ];
}

export function housingHelp(country: CountryID): OutLink[] {
  const map: Record<CountryID, OutLink[]> = {
    es: [l('info', 'tenantsUnionFreeAdvice', 'https://www.inquilinato.org')],
    de: [l('info', 'berlinTenantsAssociation', 'https://www.mieterverein-berlin.de')],
    fr: [l('info', 'anilFreeHousingAdvice', 'https://www.anil.org')],
    ie: [w('info', 'threshold', 'https://www.threshold.ie')],
    eu: [w('info', 'yourEurope', 'https://europa.eu/youreurope/citizens/index_en.htm')],
    nl: [l('info', 'huurcommissieCheckYourRent', 'https://www.huurcommissie.nl')],
  };
  return map[country];
}

/* ---------- Health ---------- */

export function nearbyCare(country: CountryID, city: string): OutLink[] {
  const s = slugFor(city);
  const nl = s.nl ?? 'amsterdam';
  const doc = s.doctoralia ?? 'madrid';
  const map: Record<CountryID, OutLink[]> = {
    es: [
      l('doctor', 'familyDoctorsNearYou', `https://www.doctoralia.es/medico-general/${doc}`, 'doctoraliaBookOnline'),
      l('psych', 'psychologistsNearYou', `https://www.doctoralia.es/psicologo/${doc}`, 'manyAlsoOfferVideo'),
    ],
    de: [
      l('doctor', 'familyDoctorsHausarzt', `https://www.doctolib.de/allgemeinmedizin/${s.doctolib ?? 'berlin'}`, 'doctolibBookOnline'),
      l('psych', 'psychotherapists', 'https://www.therapie.de/psychotherapie/', 'therapieDeDirectorySearch'),
      l('doctor', 'doctorsWithReviews', 'https://www.jameda.de', 'jameda'),
    ],
    fr: [
      l('doctor', 'gpsNearYouMe', `https://www.doctolib.fr/medecin-generaliste/${s.doctolib ?? 'paris'}`, 'doctolibBookOnline'),
      l('psych', 'psychologistsNearYou', `https://www.doctolib.fr/psychologue/${s.doctolib ?? 'paris'}`, 'doctolibSomeByVideo'),
    ],
    ie: [w('doctor', 'findGP', 'https://www2.hse.ie/services/find-a-gp/')],
    eu: [w('info', 'yourEuropeHealth', 'https://europa.eu/youreurope/citizens/health/index_en.htm')],
    nl: [
      l('doctor', 'gpsNearYouHuisarts', `https://www.zorgkaartnederland.nl/huisarts/${nl}`, 'registerWithOneSoon'),
      l('psych', 'psychologistsNearYou', `https://www.zorgkaartnederland.nl/psycholoog/${nl}`, 'zorgkaartWithReviews'),
    ],
  };
  return map[country];
}

export function onlineCare(country: CountryID): OutLink[] {
  const local: Record<CountryID, OutLink[]> = {
    es: [l('video', 'videoDoctorTopDoctors', 'https://www.topdoctors.es', 'paidPrivate')],
    de: [l('video', 'teleclinicDoctorByVideo', 'https://www.teleclinic.com', 'coveredByManyPublic')],
    fr: [
      l('video', 'qareDoctorByVideo', 'https://www.qare.fr', 'reimbursedLikeANormal'),
      l('psych', 'monSoutienPsy12', 'https://monsoutienpsy.ameli.fr', 'publicSchemeByAmeli'),
    ],
    ie: [w('info', 'citizensInfo', 'https://www.citizensinformation.ie/en/health/')],
    eu: [],
    nl: [
      l('info', 'thuisartsWhatToDo', 'https://www.thuisarts.nl', 'writtenByDutchGps'),
      l('psych', 'k113OnlineChatWith', 'https://www.113.nl', 'freeAnonymous24H'),
    ],
  };
  return [
    ...local[country],
    l('psych', 'openupPsychologistsByVideo', 'https://openup.com', 'inSpanishAndEnglish'),
    l('psych', 'betterhelpOnlineTherapy', 'https://www.betterhelp.com', 'mainlyInEnglishPaid'),
  ];
}

export interface CareLine {
  label: string;
  phone: string;
}

export function careLines(country: CountryID): CareLine[] {
  const extra: Record<CountryID, CareLine[]> = {
    es: [{ label: getT().links.feelingVeryLow24, phone: '024' }],
    de: [{ label: getT().links.doctorOnCallAt, phone: '116117' }],
    fr: [{ label: getT().links.sosMeDecinsHome, phone: '3624' }],
    ie: [{ label: getT().world.samaritans, phone: '116 123' }],
    eu: [],
    nl: [{ label: getT().links.k113FeelingVeryLow, phone: '0800 0113' }],
  };
  return [{ label: getT().links.emergencyAnywhereInThe, phone: '112' }, ...extra[country]];
}

/* ---------- Social ---------- */

export const meetupURL = (city: string) => `https://www.meetup.com/find/?location=${encodeURIComponent(slugFor(city).meetup)}`;

/* ---------- Plan steps: forms, appointments, official info ---------- */

type TaskLinks = Partial<Record<CountryID, OutLink[]>>;

const CITY_HALL: Record<string, string> = {
  Madrid: 'https://www.madrid.es',
  Barcelona: 'https://ajuntament.barcelona.cat',
  Valencia: 'https://www.valencia.es',
  Sevilla: 'https://www.sevilla.org',
  Málaga: 'https://www.malaga.eu',
  Berlin: 'https://service.berlin.de/dienstleistung/120686/',
  Munich: 'https://stadt.muenchen.de',
  Hamburg: 'https://www.hamburg.de',
  Frankfurt: 'https://frankfurt.de',
  Cologne: 'https://www.stadt-koeln.de',
};

const ES_CITA = l('appointment', 'bookAnAppointmentCita', 'https://icp.administracionelectronica.gob.es/icpplus/index.html', 'policeAndImmigrationOffices');
const ES_TASA = l('form', 'feeForm790012', 'https://sede.policia.gob.es/Tasa790_012/', 'fillInPrintAnd');
const APOSTILLE = l('info', 'apostilleWhatItIs', 'https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille', 'askInYourHome');
const EU_DOCS = l('info', 'yourEuropeDocumentsYou', 'https://europa.eu/youreurope/citizens/residence/documents-formalities/registering-residence/index_en.htm');
const PERMIT: TaskLinks = {
  es: [
    l('info', 'infoSheetsForEvery', 'https://www.inclusion.gob.es/web/migraciones/hojas-informativas', 'officialListOfDocuments'),
    l('form', 'applicationFormsEx', 'https://www.inclusion.gob.es/web/migraciones/modelos-de-solicitud', 'downloadAsPdf'),
    ES_CITA,
  ],
  de: [
    l('info', 'visaAndResidencePermits', 'https://www.make-it-in-germany.com/en/visa-residence'),
    l('appointment', 'berlinImmigrationOffice', 'https://www.berlin.de/einwanderung/', 'appointmentsAndForms'),
  ],
  fr: [
    l('appointment', 'anefApplyForYour', 'https://administration-etrangers-en-france.interieur.gouv.fr', 'officialOnlineApplication'),
    l('info', 'ofiiWelcomeAndIntegration', 'https://www.ofii.fr'),
  ],
  ie: [w('appointment', 'irp', 'https://www.irishimmigration.ie/registering-your-immigration-permission/', 'irpSub')],
  eu: [EU_DOCS],
  nl: [l('info', 'indResidencePermits', 'https://ind.nl/en', 'formsFeesAndAppointments')],
};

const TASKS: Record<string, TaskLinks> = {
  'docs-ready': { es: [APOSTILLE, EU_DOCS], de: [APOSTILLE, EU_DOCS], fr: [APOSTILLE, EU_DOCS], ie: [APOSTILLE, EU_DOCS], eu: [APOSTILLE, EU_DOCS], nl: [APOSTILLE, EU_DOCS] },
  translate: { es: [APOSTILLE], de: [APOSTILLE], fr: [APOSTILLE], ie: [APOSTILLE], eu: [APOSTILLE], nl: [APOSTILLE, l('info', 'legalisingDocuments', 'https://www.netherlandsworldwide.nl')] },
  address: {
    de: [l('info', 'howTheAnmeldungWorks', 'https://www.make-it-in-germany.com/en/living-in-germany/housing-mobility/registration')],
    fr: [l('info', 'proofOfAddressJustificatif', 'https://www.service-public.fr')],
    ie: [w('info', 'citizensInfo', 'https://www.citizensinformation.ie')],
    eu: [EU_DOCS],
    nl: [l('info', 'registerAtTheTown', 'https://www.government.nl/topics/personal-data/citizen-service-number-bsn')],
  },
  tax: {
    es: [
      l('form', 'nieFormEx15', 'https://www.inclusion.gob.es/documents/410169/2156469/15-Formulario_NIE_y_certificados.pdf', 'printItAndBring'),
      ES_TASA,
      ES_CITA,
    ],
    de: [l('info', 'taxIdSteuerId', 'https://www.bzst.de/EN/Private_individuals/Tax_identification_number/tax_identification_number_node.html', 'itArrivesByPost')],
    fr: [l('info', 'impotsGouvFr', 'https://www.impots.gouv.fr')],
    ie: [w('info', 'revenue', 'https://www.revenue.ie/en/online-services/services/manage-your-record/myaccount.aspx')],
    nl: [l('info', 'belastingdienst', 'https://www.belastingdienst.nl')],
  },
  permit: PERMIT,
  permanent: { ...PERMIT, es: [...(PERMIT.es ?? []), EU_DOCS] },
  localid: {
    es: [l('form', 'tieFormEx17', 'https://www.inclusion.gob.es/documents/410169/2156469/17-Formulario_TIE.pdf', 'forYourForeignerId'), ES_TASA, ES_CITA],
    de: PERMIT.de,
    fr: PERMIT.fr,
    ie: PERMIT.ie,
    eu: PERMIT.eu,
    nl: PERMIT.nl,
  },
  health: {
    es: [l('appointment', 'socialSecurityOnlineImportas', 'https://portal.seg-social.gob.es/wps/portal/importass/importass', 'checkIfYouAre')],
    de: [l('info', 'healthInsuranceInGermany', 'https://www.make-it-in-germany.com/en/living-in-germany/discover-germany/health-insurance')],
    fr: [l('info', 'pumaPublicHealthCover', 'https://www.ameli.fr/assure/droits-demarches/principes/protection-universelle-maladie'), l('appointment', 'ameliOpenYourAccount', 'https://www.ameli.fr')],
    ie: [w('doctor', 'findGP', 'https://www2.hse.ie/services/find-a-gp/')],
    eu: [w('info', 'yourEuropeHealth', 'https://europa.eu/youreurope/citizens/health/index_en.htm')],
    nl: [l('info', 'healthInsuranceIsCompulsory', 'https://www.government.nl/topics/health-insurance')],
  },
  social: {
    es: [l('appointment', 'getYourSocialSecurity', 'https://portal.seg-social.gob.es/wps/portal/importass/importass')],
    de: [l('info', 'deutscheRentenversicherung', 'https://www.deutsche-rentenversicherung.de', 'yourEmployerUsuallyRequests')],
    fr: [l('info', 'ameliSocialSecurityNumber', 'https://www.ameli.fr')],
    ie: [
      w('info', 'ppsNumber', 'https://www.citizensinformation.ie/en/social-welfare/irish-social-welfare-system/personal-public-service-number/'),
      w('appointment', 'myWelfare', 'https://www.mywelfare.ie'),
    ],
    nl: [l('info', 'yourBsnDoesBoth', 'https://www.government.nl/topics/personal-data/citizen-service-number-bsn')],
  },
  bank: {
    es: [l('info', 'bankOfSpainBasic', 'https://clientebancario.bde.es', 'youHaveTheRight')],
    de: [l('info', 'basicAccountBasiskontoAdvice', 'https://www.verbraucherzentrale.de')],
    fr: [l('info', 'rightToABank', 'https://www.service-public.fr')],
    ie: [w('info', 'bankIE', 'https://www.ccpc.ie/consumers/money/banking/')],
    eu: [w('info', 'yourEuropeBank', 'https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/bank-accounts-eu/index_en.htm')],
  },
  employment: {
    es: [l('appointment', 'sepeRegisterAsA', 'https://www.sepe.es')],
    de: [l('appointment', 'agenturFuRArbeit', 'https://www.arbeitsagentur.de')],
    fr: [l('appointment', 'franceTravail', 'https://www.francetravail.fr')],
    ie: [w('info', 'intreo', 'https://www.gov.ie/en/organisation-information/intreo/')],
    eu: [w('info', 'eures', 'https://eures.europa.eu')],
    nl: [l('appointment', 'werkNlUwv', 'https://www.werk.nl')],
  },
  language: {
    es: [l('info', 'spanishCoursesInstitutoCerva', 'https://ave.cervantes.es')],
    de: [l('info', 'integrationCourseBamf', 'https://www.bamf.de/EN')],
    fr: [l('info', 'freeFrenchWithOfii', 'https://www.ofii.fr')],
    ie: [w('info', 'etb', 'https://www.etbi.ie')],
    nl: [l('info', 'inburgerenCivicIntegration', 'https://www.inburgeren.nl')],
  },
  recognition: {
    es: [l('form', 'recogniseYourDegreeHomologac', 'https://www.universidades.gob.es/homologacion-y-equivalencia-de-titulos-extranjeros/', 'formsAndSteps')],
    de: [l('info', 'anerkennungInDeutschland', 'https://www.anerkennung-in-deutschland.de/html/en/index.php')],
    fr: [l('form', 'enicNaricFrance', 'https://www.france-education-international.fr/enic-naric-france')],
    ie: [w('info', 'qqi', 'https://www.qqi.ie')],
    eu: [w('info', 'yourEuropeRecognition', 'https://europa.eu/youreurope/citizens/education/university/recognition/index_en.htm')],
    nl: [l('info', 'idwDiplomaEvaluation', 'https://www.idw.nl/en')],
  },
  licence: {
    es: [l('appointment', 'dgtExchangeYourLicence', 'https://sede.dgt.gob.es/es/permisos-de-conducir/canje-de-permisos/')],
    fr: [l('appointment', 'antsExchangeYourLicence', 'https://ants.gouv.fr')],
    ie: [w('appointment', 'ndls', 'https://www.ndls.ie')],
    eu: [w('info', 'yourEuropeLicence', 'https://europa.eu/youreurope/citizens/vehicles/driving-licence/driving-licence-recognition-validity/index_en.htm')],
    nl: [l('info', 'rdwExchangeYourLicence', 'https://www.rdw.nl')],
  },
};

export function taskLinks(taskID: string, country: CountryID, city: string): OutLink[] {
  const base = TASKS[taskID]?.[country] ?? [];
  if (taskID === 'address' && CITY_HALL[city]) {
    return [{ kind: 'appointment', title: getT().links.cityHallOf(city), sub: getT().links.appointmentAndFormTo, url: CITY_HALL[city] }, ...base];
  }
  return base;
}
