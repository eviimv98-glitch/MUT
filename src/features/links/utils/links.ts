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

/* ---------- City slugs per portal ---------- */

const SLUG: Record<string, { idealista?: string; fotocasa?: string; pisos?: string; spot?: string; wg?: string; immowelt?: string; is24?: string; leboncoin?: string; doctolib?: string; ptCity?: string; uniplaces?: string; nl?: string; ha: string; meetup: string; doctoralia?: string }> = {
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
  Lisbon: { ptCity: 'lisboa', uniplaces: 'lisbon', ha: 'Lisbon--Portugal', meetup: 'pt--Lisbon' },
  Porto: { ptCity: 'porto', uniplaces: 'porto', ha: 'Porto--Portugal', meetup: 'pt--Porto' },
  Braga: { ptCity: 'braga', uniplaces: 'braga', ha: 'Braga--Portugal', meetup: 'pt--Braga' },
  Coimbra: { ptCity: 'coimbra', uniplaces: 'coimbra', ha: 'Coimbra--Portugal', meetup: 'pt--Coimbra' },
  Faro: { ptCity: 'faro', uniplaces: 'faro', ha: 'Faro--Portugal', meetup: 'pt--Faro' },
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

  if (country === 'pt') {
    const ide = (path: string) => `https://www.idealista.pt/${path}/${s.ptCity}/${max ? `com-preco-max_${max}/` : ''}`;
    if (type === 'room')
      return [
        { name: 'Idealista', sub: getT().links.roomsInSharedFlats2, url: ide('arrendar-quartos') },
        { name: 'Uniplaces', sub: getT().links.verifiedRoomsBookOnline, url: `https://www.uniplaces.com/accommodation/${s.uniplaces}` },
        ha,
      ];
    if (type === 'short') return [{ name: 'Uniplaces', sub: getT().links.furnishedByTheMonth, url: `https://www.uniplaces.com/accommodation/${s.uniplaces}` }, ha];
    return [
      { name: 'Idealista', sub: getT().links.theBiggestPortalIn4, url: ide('arrendar-casas') },
      { name: 'Imovirtual', sub: getT().links.flatsFromAgenciesAnd, url: 'https://www.imovirtual.com' },
      ha,
    ];
  }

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
    pt: [l('info', 'portalDaHabitacA', 'https://www.portaldahabitacao.pt')],
    nl: [l('info', 'huurcommissieCheckYourRent', 'https://www.huurcommissie.nl')],
  };
  return map[country];
}

/* ---------- Health ---------- */

export function nearbyCare(country: CountryID, city: string): OutLink[] {
  const s = slugFor(city);
  const nl = s.nl ?? 'amsterdam';
  const pt = s.ptCity ?? 'lisboa';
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
    pt: [
      l('doctor', 'familyDoctorsNearYou2', `https://www.doctoralia.pt/medico-de-familia/${pt}`, 'doctoraliaBookOnline'),
      l('psych', 'psychologistsNearYou', `https://www.doctoralia.pt/psicologo/${pt}`, 'doctoralia'),
    ],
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
    pt: [l('video', 'sns24HealthAdvice', 'https://www.sns24.gov.pt', 'publicAndFree')],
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
    pt: [{ label: getT().links.sns24NurseLine, phone: '808 24 24 24' }],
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
  pt: [l('appointment', 'aimaResidencePermits', 'https://aima.gov.pt', 'formsAndAppointments')],
  nl: [l('info', 'indResidencePermits', 'https://ind.nl/en', 'formsFeesAndAppointments')],
};

const TASKS: Record<string, TaskLinks> = {
  'docs-ready': { es: [APOSTILLE, EU_DOCS], de: [APOSTILLE, EU_DOCS], fr: [APOSTILLE, EU_DOCS], pt: [APOSTILLE, EU_DOCS], nl: [APOSTILLE, EU_DOCS] },
  translate: { es: [APOSTILLE], de: [APOSTILLE], fr: [APOSTILLE], pt: [APOSTILLE], nl: [APOSTILLE, l('info', 'legalisingDocuments', 'https://www.netherlandsworldwide.nl')] },
  address: {
    de: [l('info', 'howTheAnmeldungWorks', 'https://www.make-it-in-germany.com/en/living-in-germany/housing-mobility/registration')],
    fr: [l('info', 'proofOfAddressJustificatif', 'https://www.service-public.fr')],
    pt: [l('info', 'atestadoDeResideNcia', 'https://eportugal.gov.pt', 'askAtYourJunta')],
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
    pt: [l('info', 'portalDasFinancAs', 'https://www.portaldasfinancas.gov.pt')],
    nl: [l('info', 'belastingdienst', 'https://www.belastingdienst.nl')],
  },
  permit: PERMIT,
  permanent: { ...PERMIT, es: [...(PERMIT.es ?? []), EU_DOCS] },
  localid: {
    es: [l('form', 'tieFormEx17', 'https://www.inclusion.gob.es/documents/410169/2156469/17-Formulario_TIE.pdf', 'forYourForeignerId'), ES_TASA, ES_CITA],
    de: PERMIT.de,
    fr: PERMIT.fr,
    pt: PERMIT.pt,
    nl: PERMIT.nl,
  },
  health: {
    es: [l('appointment', 'socialSecurityOnlineImportas', 'https://portal.seg-social.gob.es/wps/portal/importass/importass', 'checkIfYouAre')],
    de: [l('info', 'healthInsuranceInGermany', 'https://www.make-it-in-germany.com/en/living-in-germany/discover-germany/health-insurance')],
    fr: [l('info', 'pumaPublicHealthCover', 'https://www.ameli.fr/assure/droits-demarches/principes/protection-universelle-maladie'), l('appointment', 'ameliOpenYourAccount', 'https://www.ameli.fr')],
    pt: [l('info', 'sns24GetYour', 'https://www.sns24.gov.pt')],
    nl: [l('info', 'healthInsuranceIsCompulsory', 'https://www.government.nl/topics/health-insurance')],
  },
  social: {
    es: [l('appointment', 'getYourSocialSecurity', 'https://portal.seg-social.gob.es/wps/portal/importass/importass')],
    de: [l('info', 'deutscheRentenversicherung', 'https://www.deutsche-rentenversicherung.de', 'yourEmployerUsuallyRequests')],
    fr: [l('info', 'ameliSocialSecurityNumber', 'https://www.ameli.fr')],
    pt: [l('info', 'segurancASocialNiss', 'https://www.seg-social.pt')],
    nl: [l('info', 'yourBsnDoesBoth', 'https://www.government.nl/topics/personal-data/citizen-service-number-bsn')],
  },
  bank: {
    es: [l('info', 'bankOfSpainBasic', 'https://clientebancario.bde.es', 'youHaveTheRight')],
    de: [l('info', 'basicAccountBasiskontoAdvice', 'https://www.verbraucherzentrale.de')],
    fr: [l('info', 'rightToABank', 'https://www.service-public.fr')],
    pt: [l('info', 'bancoDePortugalBasic', 'https://clientebancario.bportugal.pt')],
  },
  employment: {
    es: [l('appointment', 'sepeRegisterAsA', 'https://www.sepe.es')],
    de: [l('appointment', 'agenturFuRArbeit', 'https://www.arbeitsagentur.de')],
    fr: [l('appointment', 'franceTravail', 'https://www.francetravail.fr')],
    pt: [l('appointment', 'iefp', 'https://www.iefp.pt')],
    nl: [l('appointment', 'werkNlUwv', 'https://www.werk.nl')],
  },
  language: {
    es: [l('info', 'spanishCoursesInstitutoCerva', 'https://ave.cervantes.es')],
    de: [l('info', 'integrationCourseBamf', 'https://www.bamf.de/EN')],
    fr: [l('info', 'freeFrenchWithOfii', 'https://www.ofii.fr')],
    pt: [l('info', 'iefpLanguageCourses', 'https://www.iefp.pt')],
    nl: [l('info', 'inburgerenCivicIntegration', 'https://www.inburgeren.nl')],
  },
  recognition: {
    es: [l('form', 'recogniseYourDegreeHomologac', 'https://www.universidades.gob.es/homologacion-y-equivalencia-de-titulos-extranjeros/', 'formsAndSteps')],
    de: [l('info', 'anerkennungInDeutschland', 'https://www.anerkennung-in-deutschland.de/html/en/index.php')],
    fr: [l('form', 'enicNaricFrance', 'https://www.france-education-international.fr/enic-naric-france')],
    pt: [l('info', 'dgesRecognition', 'https://www.dges.gov.pt')],
    nl: [l('info', 'idwDiplomaEvaluation', 'https://www.idw.nl/en')],
  },
  licence: {
    es: [l('appointment', 'dgtExchangeYourLicence', 'https://sede.dgt.gob.es/es/permisos-de-conducir/canje-de-permisos/')],
    fr: [l('appointment', 'antsExchangeYourLicence', 'https://ants.gouv.fr')],
    pt: [l('info', 'imtExchangeYourLicence', 'https://www.imt-ip.pt')],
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
