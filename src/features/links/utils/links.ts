import type { CountryID } from '@/features/journey/types/journey';
import type { Budget, HousingType, LinkKind, OutLink } from '@/features/links/types/links';
import { pick } from '@/lib/i18n/lang-store';

const l = (kind: LinkKind, en: string, es: string, url: string, subEn?: string, subEs?: string): OutLink => ({
  kind,
  title: pick(en, es),
  sub: subEn ? pick(subEn, subEs ?? subEn) : undefined,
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
    sub: pick('Furnished flats and rooms, book from abroad', 'Pisos y habitaciones amueblados, reserva desde fuera'),
    url: `https://housinganywhere.com/s/${s.ha}${max ? `?priceMax=${max}` : ''}`,
  };

  if (country === 'es') {
    if (type === 'room')
      return [
        { name: 'Idealista', sub: pick('The biggest portal in Spain, rooms', 'El portal más grande de España, habitaciones'), url: `https://www.idealista.com/alquiler-habitacion/${s.idealista}/${max ? `con-precio-hasta_${max}/` : ''}` },
        { name: 'Badi', sub: pick('Rooms in shared flats, chat with flatmates', 'Habitaciones en pisos compartidos, habla con quien vive allí'), url: 'https://badi.com/es' },
        { name: 'Spotahome', sub: pick('Verified rooms with video tours', 'Habitaciones verificadas con vídeo'), url: `https://www.spotahome.com/s/${s.spot}` },
        ha,
      ];
    if (type === 'short')
      return [
        { name: 'Spotahome', sub: pick('Mid-term furnished homes, checked in person', 'Viviendas amuebladas por meses, revisadas en persona'), url: `https://www.spotahome.com/s/${s.spot}` },
        ha,
        { name: 'Idealista', sub: pick('Filter by “furnished” once inside', 'Dentro, filtra por “amueblado”'), url: `https://www.idealista.com/alquiler-viviendas/${s.idealista}/${max ? `con-precio-hasta_${max}/` : ''}` },
      ];
    return [
      { name: 'Idealista', sub: pick('The biggest portal in Spain', 'El portal más grande de España'), url: `https://www.idealista.com/alquiler-viviendas/${s.idealista}/${max ? `con-precio-hasta_${max}/` : ''}` },
      { name: 'Fotocasa', sub: pick('Lots of private landlords', 'Muchos particulares'), url: `https://www.fotocasa.es/es/alquiler/viviendas/${s.fotocasa}/todas-las-zonas/l${max ? `?maxPrice=${max}` : ''}` },
      { name: 'pisos.com', sub: pick('Flats from agencies and owners', 'Pisos de agencias y particulares'), url: `https://www.pisos.com/alquiler/pisos-${s.pisos}/` },
      { name: 'Spotahome', sub: pick('Rent online, no visit needed', 'Alquila online, sin visita'), url: `https://www.spotahome.com/s/${s.spot}` },
    ];
  }

  if (country === 'de') {
    if (type === 'room')
      return [
        { name: 'WG-Gesucht', sub: pick('The place for shared flats (WG) in Germany', 'El sitio de pisos compartidos (WG) en Alemania'), url: `https://www.wg-gesucht.de/wg-zimmer-in-${s.wg}.0.1.0.html` },
        ha,
      ];
    if (type === 'short')
      return [
        ha,
        { name: 'WG-Gesucht', sub: pick('Choose “befristet” for a set period', 'Elige “befristet” para un tiempo limitado'), url: `https://www.wg-gesucht.de/wohnungen-in-${s.wg}.2.1.0.html` },
      ];
    return [
      { name: 'ImmoScout24', sub: pick('The biggest portal in Germany', 'El portal más grande de Alemania'), url: `https://www.immobilienscout24.de/Suche/de/${s.is24}/wohnung-mieten${max ? `?price=-${max}.0` : ''}` },
      { name: 'Immowelt', sub: pick('Flats from agencies and owners', 'Pisos de agencias y particulares'), url: `https://www.immowelt.de/liste/${s.immowelt}/wohnungen/mieten${max ? `?pma=${max}` : ''}` },
      { name: 'WG-Gesucht', sub: pick('Whole flats too, often cheaper', 'También pisos enteros, a menudo más baratos'), url: `https://www.wg-gesucht.de/wohnungen-in-${s.wg}.2.1.0.html` },
    ];
  }

  if (country === 'fr') {
    const lbc = `https://www.leboncoin.fr/recherche?category=10&locations=${s.leboncoin}${max ? `&price=min-${max}` : ''}`;
    if (type === 'room')
      return [
        { name: 'La Carte des Colocs', sub: pick('Flatshares (colocation) all over France', 'Pisos compartidos (colocation) en toda Francia'), url: 'https://www.lacartedescolocs.fr' },
        { name: 'Leboncoin', sub: pick('Private ads, rooms included', 'Anuncios de particulares, también habitaciones'), url: lbc },
        { name: 'Studapart', sub: pick('Rooms and studios, book online', 'Habitaciones y estudios, reserva online'), url: 'https://www.studapart.com' },
        ha,
      ];
    if (type === 'short')
      return [ha, { name: 'Studapart', sub: pick('Furnished, by the month', 'Amueblado, por meses'), url: 'https://www.studapart.com' }, { name: 'Leboncoin', sub: pick('Look for “meublé”', 'Busca “meublé”'), url: lbc }];
    return [
      { name: 'Leboncoin', sub: pick('The most used site in France', 'La web más usada en Francia'), url: lbc },
      { name: 'SeLoger', sub: pick('Agency flats', 'Pisos de agencia'), url: 'https://www.seloger.com' },
      { name: 'PAP', sub: pick('Owner to tenant, no agency fees', 'De particular a particular, sin agencia'), url: 'https://www.pap.fr' },
    ];
  }

  if (country === 'pt') {
    const ide = (path: string) => `https://www.idealista.pt/${path}/${s.ptCity}/${max ? `com-preco-max_${max}/` : ''}`;
    if (type === 'room')
      return [
        { name: 'Idealista', sub: pick('Rooms in shared flats', 'Habitaciones en pisos compartidos'), url: ide('arrendar-quartos') },
        { name: 'Uniplaces', sub: pick('Verified rooms, book online', 'Habitaciones verificadas, reserva online'), url: `https://www.uniplaces.com/accommodation/${s.uniplaces}` },
        ha,
      ];
    if (type === 'short') return [{ name: 'Uniplaces', sub: pick('Furnished, by the month', 'Amueblado, por meses'), url: `https://www.uniplaces.com/accommodation/${s.uniplaces}` }, ha];
    return [
      { name: 'Idealista', sub: pick('The biggest portal in Portugal', 'El portal más grande de Portugal'), url: ide('arrendar-casas') },
      { name: 'Imovirtual', sub: pick('Flats from agencies and owners', 'Pisos de agencias y particulares'), url: 'https://www.imovirtual.com' },
      ha,
    ];
  }

  if (type === 'room')
    return [
      { name: 'Kamernet', sub: pick('The main site for rooms', 'La web principal de habitaciones'), url: `https://kamernet.nl/en/for-rent/rooms-${s.nl}` },
      ha,
    ];
  if (type === 'short') return [ha, { name: 'Pararius', sub: pick('Many flats come furnished', 'Muchos pisos vienen amueblados'), url: `https://www.pararius.com/apartments/${s.nl}${max ? `/0-${max}` : ''}` }];
  return [
    { name: 'Pararius', sub: pick('Rentals in English', 'Alquileres en inglés'), url: `https://www.pararius.com/apartments/${s.nl}${max ? `/0-${max}` : ''}` },
    { name: 'Funda', sub: pick('The biggest portal in the Netherlands', 'El portal más grande de Países Bajos'), url: `https://www.funda.nl/zoeken/huur?selected_area=%5B%22${s.nl}%22%5D${max ? `&price=%220-${max}%22` : ''}` },
    { name: 'Kamernet', sub: pick('Studios and rooms', 'Estudios y habitaciones'), url: `https://kamernet.nl/en/for-rent/rooms-${s.nl}` },
  ];
}

export function housingHelp(country: CountryID): OutLink[] {
  const map: Record<CountryID, OutLink[]> = {
    es: [l('info', 'Tenants’ union (free advice)', 'Sindicato de Inquilinas (ayuda gratis)', 'https://www.inquilinato.org')],
    de: [l('info', 'Berlin Tenants’ Association', 'Asociación de inquilinos (Mieterverein)', 'https://www.mieterverein-berlin.de')],
    fr: [l('info', 'ANIL: free housing advice', 'ANIL: asesoría de vivienda gratuita', 'https://www.anil.org')],
    pt: [l('info', 'Portal da Habitação', 'Portal da Habitação (ayudas al alquiler)', 'https://www.portaldahabitacao.pt')],
    nl: [l('info', 'Huurcommissie: check your rent', 'Huurcommissie: comprueba tu alquiler', 'https://www.huurcommissie.nl')],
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
      l('doctor', 'Family doctors near you', 'Médicos de cabecera cerca', `https://www.doctoralia.es/medico-general/${doc}`, 'Doctoralia, book online', 'Doctoralia, pide cita online'),
      l('psych', 'Psychologists near you', 'Psicólogos cerca', `https://www.doctoralia.es/psicologo/${doc}`, 'Many also offer video sessions', 'Muchos también atienden por vídeo'),
    ],
    de: [
      l('doctor', 'Family doctors (Hausarzt)', 'Médicos de cabecera (Hausarzt)', `https://www.doctolib.de/allgemeinmedizin/${s.doctolib ?? 'berlin'}`, 'Doctolib, book online', 'Doctolib, pide cita online'),
      l('psych', 'Psychotherapists', 'Psicoterapeutas', 'https://www.therapie.de/psychotherapie/', 'therapie.de directory, search by city', 'Directorio therapie.de, busca por ciudad'),
      l('doctor', 'Doctors with reviews', 'Médicos con opiniones', 'https://www.jameda.de', 'Jameda'),
    ],
    fr: [
      l('doctor', 'GPs near you (médecin généraliste)', 'Médicos de cabecera cerca', `https://www.doctolib.fr/medecin-generaliste/${s.doctolib ?? 'paris'}`, 'Doctolib, book online', 'Doctolib, pide cita online'),
      l('psych', 'Psychologists near you', 'Psicólogos cerca', `https://www.doctolib.fr/psychologue/${s.doctolib ?? 'paris'}`, 'Doctolib, some by video', 'Doctolib, algunos por vídeo'),
    ],
    pt: [
      l('doctor', 'Family doctors near you', 'Médicos de familia cerca', `https://www.doctoralia.pt/medico-de-familia/${pt}`, 'Doctoralia, book online', 'Doctoralia, pide cita online'),
      l('psych', 'Psychologists near you', 'Psicólogos cerca', `https://www.doctoralia.pt/psicologo/${pt}`, 'Doctoralia'),
    ],
    nl: [
      l('doctor', 'GPs near you (huisarts)', 'Médicos de cabecera (huisarts)', `https://www.zorgkaartnederland.nl/huisarts/${nl}`, 'Register with one soon after you arrive', 'Inscríbete en uno nada más llegar'),
      l('psych', 'Psychologists near you', 'Psicólogos cerca', `https://www.zorgkaartnederland.nl/psycholoog/${nl}`, 'Zorgkaart, with reviews', 'Zorgkaart, con opiniones'),
    ],
  };
  return map[country];
}

export function onlineCare(country: CountryID): OutLink[] {
  const local: Record<CountryID, OutLink[]> = {
    es: [l('video', 'Video doctor (Top Doctors)', 'Médico por videollamada (Top Doctors)', 'https://www.topdoctors.es', 'Paid, private', 'De pago, privado')],
    de: [l('video', 'TeleClinic: doctor by video', 'TeleClinic: médico por vídeo', 'https://www.teleclinic.com', 'Covered by many public insurers', 'Lo cubren muchos seguros públicos')],
    fr: [
      l('video', 'Qare: doctor by video', 'Qare: médico por vídeo', 'https://www.qare.fr', 'Reimbursed like a normal visit', 'Se reembolsa como una visita normal'),
      l('psych', 'Mon soutien psy: 12 sessions covered', 'Mon soutien psy: 12 sesiones cubiertas', 'https://monsoutienpsy.ameli.fr', 'Public scheme by Ameli', 'Programa público de Ameli'),
    ],
    pt: [l('video', 'SNS 24: health advice online', 'SNS 24: consulta sanitaria online', 'https://www.sns24.gov.pt', 'Public and free', 'Público y gratuito')],
    nl: [
      l('info', 'Thuisarts: what to do about a symptom', 'Thuisarts: qué hacer ante un síntoma', 'https://www.thuisarts.nl', 'Written by Dutch GPs', 'Escrito por médicos de cabecera'),
      l('psych', '113 Online: chat with a counsellor', '113 Online: chatea con una persona', 'https://www.113.nl', 'Free, anonymous, 24 h', 'Gratis, anónimo, 24 h'),
    ],
  };
  return [
    ...local[country],
    l('psych', 'OpenUp: psychologists by video', 'OpenUp: psicólogos por videollamada', 'https://openup.com', 'In Spanish and English, paid', 'En español e inglés, de pago'),
    l('psych', 'BetterHelp: online therapy', 'BetterHelp: terapia online', 'https://www.betterhelp.com', 'Mainly in English, paid', 'Sobre todo en inglés, de pago'),
  ];
}

export interface CareLine {
  label: string;
  phone: string;
}

export function careLines(country: CountryID): CareLine[] {
  const extra: Record<CountryID, CareLine[]> = {
    es: [{ label: pick('Feeling very low (24 h)', 'Si te sientes muy mal (24 h)'), phone: '024' }],
    de: [{ label: pick('Doctor on call at night', 'Médico de guardia por la noche'), phone: '116117' }],
    fr: [{ label: pick('SOS Médecins, home visits', 'SOS Médecins, visita a domicilio'), phone: '3624' }],
    pt: [{ label: pick('SNS 24, nurse line', 'SNS 24, línea de enfermería'), phone: '808 24 24 24' }],
    nl: [{ label: pick('113, feeling very low', '113, si te sientes muy mal'), phone: '0800 0113' }],
  };
  return [{ label: pick('Emergency, anywhere in the EU', 'Emergencias, en toda la UE'), phone: '112' }, ...extra[country]];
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

const ES_CITA = l('appointment', 'Book an appointment (cita previa)', 'Pedir cita previa', 'https://icp.administracionelectronica.gob.es/icpplus/index.html', 'Police and immigration offices', 'Policía y extranjería');
const ES_TASA = l('form', 'Fee form 790-012', 'Tasa 790-012 (impreso de pago)', 'https://sede.policia.gob.es/Tasa790_012/', 'Fill in, print and pay at a bank', 'Rellénalo, imprímelo y paga en el banco');
const APOSTILLE = l('info', 'Apostille: what it is and who gives it', 'Apostilla: qué es y quién la pone', 'https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille', 'Ask in your home country before you leave', 'Pídela en tu país antes de salir');
const EU_DOCS = l('info', 'Your Europe: documents you need', 'Tu Europa: documentos que necesitas', 'https://europa.eu/youreurope/citizens/residence/documents-formalities/registering-residence/index_en.htm');
const PERMIT: TaskLinks = {
  es: [
    l('info', 'Info sheets for every permit', 'Hojas informativas de cada permiso', 'https://www.inclusion.gob.es/web/migraciones/hojas-informativas', 'Official list of documents', 'Lista oficial de documentos'),
    l('form', 'Application forms (EX)', 'Formularios de solicitud (EX)', 'https://www.inclusion.gob.es/web/migraciones/modelos-de-solicitud', 'Download as PDF', 'Descárgalos en PDF'),
    ES_CITA,
  ],
  de: [
    l('info', 'Visa and residence permits', 'Visados y permisos de residencia', 'https://www.make-it-in-germany.com/en/visa-residence'),
    l('appointment', 'Berlin immigration office', 'Oficina de extranjería de Berlín', 'https://www.berlin.de/einwanderung/', 'Appointments and forms', 'Citas y formularios'),
  ],
  fr: [
    l('appointment', 'ANEF: apply for your titre de séjour', 'ANEF: solicita tu titre de séjour', 'https://administration-etrangers-en-france.interieur.gouv.fr', 'Official online application', 'Solicitud oficial online'),
    l('info', 'OFII: welcome and integration', 'OFII: acogida e integración', 'https://www.ofii.fr'),
  ],
  pt: [l('appointment', 'AIMA: residence permits', 'AIMA: autorizaciones de residencia', 'https://aima.gov.pt', 'Forms and appointments', 'Formularios y citas')],
  nl: [l('info', 'IND: residence permits', 'IND: permisos de residencia', 'https://ind.nl/en', 'Forms, fees and appointments', 'Formularios, tasas y citas')],
};

const TASKS: Record<string, TaskLinks> = {
  'docs-ready': { es: [APOSTILLE, EU_DOCS], de: [APOSTILLE, EU_DOCS], fr: [APOSTILLE, EU_DOCS], pt: [APOSTILLE, EU_DOCS], nl: [APOSTILLE, EU_DOCS] },
  translate: { es: [APOSTILLE], de: [APOSTILLE], fr: [APOSTILLE], pt: [APOSTILLE], nl: [APOSTILLE, l('info', 'Legalising documents', 'Legalizar documentos', 'https://www.netherlandsworldwide.nl')] },
  address: {
    de: [l('info', 'How the Anmeldung works', 'Cómo funciona la Anmeldung', 'https://www.make-it-in-germany.com/en/living-in-germany/housing-mobility/registration')],
    fr: [l('info', 'Proof of address (justificatif)', 'Justificante de domicilio', 'https://www.service-public.fr')],
    pt: [l('info', 'Atestado de residência', 'Atestado de residência', 'https://eportugal.gov.pt', 'Ask at your Junta de Freguesia', 'Se pide en tu Junta de Freguesia')],
    nl: [l('info', 'Register at the town hall (BSN)', 'Inscríbete en el ayuntamiento (BSN)', 'https://www.government.nl/topics/personal-data/citizen-service-number-bsn')],
  },
  tax: {
    es: [
      l('form', 'NIE form EX-15 (PDF)', 'Formulario NIE EX-15 (PDF)', 'https://www.inclusion.gob.es/documents/410169/2156469/15-Formulario_NIE_y_certificados.pdf', 'Print it and bring it filled in', 'Imprímelo y llévalo relleno'),
      ES_TASA,
      ES_CITA,
    ],
    de: [l('info', 'Tax ID (Steuer-ID)', 'Número fiscal (Steuer-ID)', 'https://www.bzst.de/EN/Private_individuals/Tax_identification_number/tax_identification_number_node.html', 'It arrives by post after the Anmeldung', 'Llega por correo tras la Anmeldung')],
    fr: [l('info', 'impots.gouv.fr', 'impots.gouv.fr (Hacienda)', 'https://www.impots.gouv.fr')],
    pt: [l('info', 'Portal das Finanças (NIF)', 'Portal das Finanças (NIF)', 'https://www.portaldasfinancas.gov.pt')],
    nl: [l('info', 'Belastingdienst', 'Belastingdienst (Hacienda)', 'https://www.belastingdienst.nl')],
  },
  permit: PERMIT,
  permanent: { ...PERMIT, es: [...(PERMIT.es ?? []), EU_DOCS] },
  localid: {
    es: [l('form', 'TIE form EX-17 (PDF)', 'Formulario TIE EX-17 (PDF)', 'https://www.inclusion.gob.es/documents/410169/2156469/17-Formulario_TIE.pdf', 'For your foreigner ID card', 'Para tu tarjeta de extranjero'), ES_TASA, ES_CITA],
    de: PERMIT.de,
    fr: PERMIT.fr,
    pt: PERMIT.pt,
    nl: PERMIT.nl,
  },
  health: {
    es: [l('appointment', 'Social Security online (Importass)', 'Seguridad Social online (Importass)', 'https://portal.seg-social.gob.es/wps/portal/importass/importass', 'Check if you are covered', 'Comprueba si tienes cobertura')],
    de: [l('info', 'Health insurance in Germany', 'El seguro médico en Alemania', 'https://www.make-it-in-germany.com/en/living-in-germany/discover-germany/health-insurance')],
    fr: [l('info', 'PUMa: public health cover', 'PUMa: cobertura sanitaria pública', 'https://www.ameli.fr/assure/droits-demarches/principes/protection-universelle-maladie'), l('appointment', 'Ameli: open your account', 'Ameli: abre tu cuenta', 'https://www.ameli.fr')],
    pt: [l('info', 'SNS 24: get your número de utente', 'SNS 24: tu número de utente', 'https://www.sns24.gov.pt')],
    nl: [l('info', 'Health insurance is compulsory', 'El seguro médico es obligatorio', 'https://www.government.nl/topics/health-insurance')],
  },
  social: {
    es: [l('appointment', 'Get your Social Security number', 'Pide tu número de la Seguridad Social', 'https://portal.seg-social.gob.es/wps/portal/importass/importass')],
    de: [l('info', 'Deutsche Rentenversicherung', 'Deutsche Rentenversicherung', 'https://www.deutsche-rentenversicherung.de', 'Your employer usually requests it', 'Normalmente lo pide tu empresa')],
    fr: [l('info', 'Ameli: social security number', 'Ameli: número de la seguridad social', 'https://www.ameli.fr')],
    pt: [l('info', 'Segurança Social (NISS)', 'Segurança Social (NISS)', 'https://www.seg-social.pt')],
    nl: [l('info', 'Your BSN does both jobs', 'Tu BSN sirve para las dos cosas', 'https://www.government.nl/topics/personal-data/citizen-service-number-bsn')],
  },
  bank: {
    es: [l('info', 'Bank of Spain: basic account', 'Banco de España: cuenta de pago básica', 'https://clientebancario.bde.es', 'You have the right to one', 'Tienes derecho a una')],
    de: [l('info', 'Basic account (Basiskonto) advice', 'Asesoría sobre la cuenta básica (Basiskonto)', 'https://www.verbraucherzentrale.de')],
    fr: [l('info', 'Right to a bank account', 'Derecho a una cuenta bancaria', 'https://www.service-public.fr')],
    pt: [l('info', 'Banco de Portugal: basic account', 'Banco de Portugal: cuenta básica', 'https://clientebancario.bportugal.pt')],
  },
  employment: {
    es: [l('appointment', 'SEPE: register as a job seeker', 'SEPE: apúntate como demandante', 'https://www.sepe.es')],
    de: [l('appointment', 'Agentur für Arbeit', 'Agentur für Arbeit', 'https://www.arbeitsagentur.de')],
    fr: [l('appointment', 'France Travail', 'France Travail', 'https://www.francetravail.fr')],
    pt: [l('appointment', 'IEFP', 'IEFP', 'https://www.iefp.pt')],
    nl: [l('appointment', 'Werk.nl (UWV)', 'Werk.nl (UWV)', 'https://www.werk.nl')],
  },
  language: {
    es: [l('info', 'Spanish courses (Instituto Cervantes)', 'Cursos de español (Instituto Cervantes)', 'https://ave.cervantes.es')],
    de: [l('info', 'Integration course (BAMF)', 'Curso de integración (BAMF)', 'https://www.bamf.de/EN')],
    fr: [l('info', 'Free French with OFII', 'Francés gratis con la OFII', 'https://www.ofii.fr')],
    pt: [l('info', 'IEFP language courses', 'Cursos de idioma del IEFP', 'https://www.iefp.pt')],
    nl: [l('info', 'Inburgeren (civic integration)', 'Inburgeren (integración)', 'https://www.inburgeren.nl')],
  },
  recognition: {
    es: [l('form', 'Recognise your degree (homologación)', 'Homologar tu título', 'https://www.universidades.gob.es/homologacion-y-equivalencia-de-titulos-extranjeros/', 'Forms and steps', 'Formularios y pasos')],
    de: [l('info', 'Anerkennung in Deutschland', 'Anerkennung in Deutschland', 'https://www.anerkennung-in-deutschland.de/html/en/index.php')],
    fr: [l('form', 'ENIC-NARIC France', 'ENIC-NARIC Francia', 'https://www.france-education-international.fr/enic-naric-france')],
    pt: [l('info', 'DGES: recognition', 'DGES: reconocimiento', 'https://www.dges.gov.pt')],
    nl: [l('info', 'IDW: diploma evaluation', 'IDW: valoración de títulos', 'https://www.idw.nl/en')],
  },
  licence: {
    es: [l('appointment', 'DGT: exchange your licence', 'DGT: canje del permiso', 'https://sede.dgt.gob.es/es/permisos-de-conducir/canje-de-permisos/')],
    fr: [l('appointment', 'ANTS: exchange your licence', 'ANTS: canje del permiso', 'https://ants.gouv.fr')],
    pt: [l('info', 'IMT: exchange your licence', 'IMT: canje del permiso', 'https://www.imt-ip.pt')],
    nl: [l('info', 'RDW: exchange your licence', 'RDW: canje del permiso', 'https://www.rdw.nl')],
  },
};

export function taskLinks(taskID: string, country: CountryID, city: string): OutLink[] {
  const base = TASKS[taskID]?.[country] ?? [];
  if (taskID === 'address' && CITY_HALL[city]) {
    return [l('appointment', `City hall: ${city}`, `Ayuntamiento de ${city}`, CITY_HALL[city], 'Appointment and form to register', 'Cita y formulario para empadronarte'), ...base];
  }
  return base;
}
