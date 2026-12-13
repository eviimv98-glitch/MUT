import type { CountryID } from '@/features/journey/types/journey';
import type { LinkKind, OutLink } from '@/features/links/types/links';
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
    eu: [EU_DOCS],
  },
  'address-nl': {
    nl: [l('info', 'registerAtTheTown', 'https://www.government.nl/topics/personal-data/citizen-service-number-bsn')],
  },
  'proof-address': {
    fr: [l('info', 'proofOfAddressJustificatif', 'https://www.service-public.fr')],
    ie: [w('info', 'citizensInfo', 'https://www.citizensinformation.ie')],
  },
  'eu-cert': {
    es: [
      w('info', 'euCertInfo', 'https://administracion.gob.es/pagFront/buscadoractuaciones/detalleActuacion.htm?codSia=994234'),
      w('form', 'euCertForm', 'https://inclusion.gob.es/documents/d/migraciones/ex18-formulario-inscripcion-en-el-rce-residencia-ciudadano-de-la-ue-1', 'euCertFormSub'),
      ES_TASA,
      ES_CITA,
    ],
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
    fr: [l('info', 'pumaPublicHealthCover', 'https://www.ameli.fr/assure/droits-demarches/principes/protection-universelle-maladie'), l('appointment', 'ameliOpenYourAccount', 'https://www.ameli.fr')],
    eu: [w('info', 'yourEuropeHealth', 'https://europa.eu/youreurope/citizens/health/index_en.htm')],
  },
  'health-de': {
    de: [l('info', 'healthInsuranceInGermany', 'https://www.make-it-in-germany.com/en/living-in-germany/discover-germany/health-insurance')],
  },
  'health-ie': {
    ie: [w('doctor', 'findGP', 'https://www2.hse.ie/services/find-a-gp/'), w('info', 'medicalCard', 'https://www2.hse.ie/services/medical-cards/')],
  },
  'health-nl': {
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
