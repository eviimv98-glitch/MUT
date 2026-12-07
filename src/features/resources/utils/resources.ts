import type { CountryID } from '@/features/journey/types/journey';

export type CategoryID =
  | 'health'
  | 'mental'
  | 'housing'
  | 'jobs'
  | 'benefits'
  | 'language'
  | 'money'
  | 'scams'
  | 'rights'
  | 'home';

export interface Category {
  id: CategoryID;
  label: string;
  sub: string;
  icon: string;
}

export interface Resource {
  id: string;
  category: CategoryID;
  country: CountryID | 'eu';
  name: string;
  description: string;
  price: 'Free' | 'Low cost' | 'Paid';
  online: boolean;
  languages: string[];
  url?: string;
  phone?: string;
  verified: boolean;
}

export const CATEGORIES: Category[] = [
  { id: 'health', label: 'Health', sub: 'Doctors and care, even without insurance', icon: 'medkit-outline' },
  { id: 'mental', label: 'Mental health', sub: 'Someone to talk to, day or night', icon: 'heart-outline' },
  { id: 'housing', label: 'Housing', sub: 'Renting safely and your tenant rights', icon: 'home-outline' },
  { id: 'jobs', label: 'Jobs', sub: 'Official job portals and advice', icon: 'briefcase-outline' },
  { id: 'benefits', label: 'Benefits and grants', sub: 'Support you may be entitled to', icon: 'gift-outline' },
  { id: 'language', label: 'Language', sub: 'Courses and exchange partners', icon: 'chatbubbles-outline' },
  { id: 'money', label: 'Money', sub: 'Banking, consumer advice and debt help', icon: 'cash-outline' },
  { id: 'scams', label: 'Beware of scams', sub: 'Rental, job and appointment scams', icon: 'shield-checkmark-outline' },
  { id: 'rights', label: 'My rights', sub: 'Free legal and migration advice', icon: 'scale-outline' },
  { id: 'home', label: 'Things from home', sub: 'Groups, food and familiar faces', icon: 'cafe-outline' },
];

export const RESOURCES: Resource[] = [
  { id: 'r1', category: 'health', country: 'eu', name: 'Your Europe: health care abroad', description: 'Official EU guide to using health care in another EU country.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://europa.eu/youreurope/citizens/health/index_en.htm', verified: true },
  { id: 'r2', category: 'health', country: 'de', name: 'Medibüro', description: 'Anonymous, free medical help for people without insurance.', price: 'Free', online: false, languages: ['German', 'English', 'Spanish', 'Arabic'], url: 'https://medibuero.de', verified: false },
  { id: 'r3', category: 'health', country: 'es', name: 'Médicos del Mundo', description: 'Health care and guidance for migrants with no access to the public system.', price: 'Free', online: false, languages: ['Spanish', 'English', 'French', 'Arabic'], url: 'https://www.medicosdelmundo.org', verified: false },
  { id: 'r4', category: 'mental', country: 'de', name: 'TelefonSeelsorge', description: 'Anonymous listening by phone and chat, 24 hours a day.', price: 'Free', online: true, languages: ['German', 'English'], phone: '0800 111 0 111', url: 'https://www.telefonseelsorge.de', verified: true },
  { id: 'r5', category: 'mental', country: 'es', name: 'Línea 024', description: 'Suicide prevention and emotional support line, 24 hours.', price: 'Free', online: false, languages: ['Spanish', 'English'], phone: '024', verified: true },
  { id: 'r6', category: 'mental', country: 'eu', name: 'Befrienders Worldwide', description: 'Find an emotional support helpline wherever you are.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German'], url: 'https://befrienders.org', verified: false },
  { id: 'r7', category: 'housing', country: 'de', name: 'Mieterverein (tenant association)', description: 'Low-cost advice on rental contracts and deposits.', price: 'Low cost', online: true, languages: ['German', 'English'], url: 'https://www.mieterbund.de', verified: false },
  { id: 'r8', category: 'housing', country: 'es', name: 'Sindicato de Inquilinas', description: 'Tenant union with free help on abuses and contracts.', price: 'Free', online: true, languages: ['Spanish'], url: 'https://www.sindicatodeinquilinas.org', verified: false },
  { id: 'r9', category: 'housing', country: 'eu', name: 'Your Europe: housing', description: 'Your rights when renting in another EU country.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://europa.eu/youreurope', verified: true },
  { id: 'r10', category: 'jobs', country: 'eu', name: 'EURES', description: 'The European job mobility portal, with real offers.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://eures.europa.eu', verified: true },
  { id: 'r11', category: 'jobs', country: 'de', name: 'Make it in Germany', description: 'Official portal for working and living in Germany.', price: 'Free', online: true, languages: ['English', 'German', 'Spanish', 'Arabic'], url: 'https://www.make-it-in-germany.com/en', verified: true },
  { id: 'r12', category: 'jobs', country: 'es', name: 'SEPE', description: 'Public employment service: offers, training and benefits.', price: 'Free', online: true, languages: ['Spanish'], url: 'https://www.sepe.es', verified: true },
  { id: 'r13', category: 'benefits', country: 'de', name: 'Jobcenter: Bürgergeld', description: 'Basic income support. Check if you qualify.', price: 'Free', online: true, languages: ['German', 'English'], url: 'https://www.arbeitsagentur.de', verified: false },
  { id: 'r14', category: 'benefits', country: 'es', name: 'Ingreso Mínimo Vital', description: 'Minimum income from Social Security.', price: 'Free', online: true, languages: ['Spanish'], url: 'https://www.seg-social.es', verified: false },
  { id: 'r15', category: 'language', country: 'de', name: 'BAMF Integrationskurs', description: 'Subsidised German and orientation course.', price: 'Low cost', online: false, languages: ['German', 'English'], url: 'https://www.bamf.de', verified: true },
  { id: 'r16', category: 'language', country: 'es', name: 'Escuela Oficial de Idiomas', description: 'Official public language schools at a low price.', price: 'Low cost', online: false, languages: ['Spanish'], verified: false },
  { id: 'r17', category: 'language', country: 'eu', name: 'Tandem language exchange', description: 'Practise with a local who wants to learn your language.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese', 'Arabic', 'Chinese'], url: 'https://www.tandem.net', verified: false },
  { id: 'r18', category: 'money', country: 'de', name: 'Verbraucherzentrale', description: 'Consumer advice on bank accounts, contracts and debt.', price: 'Low cost', online: true, languages: ['German', 'English'], url: 'https://www.verbraucherzentrale.de', verified: false },
  { id: 'r19', category: 'money', country: 'es', name: 'Portal del Cliente Bancario', description: 'Bank of Spain guide to accounts, fees and complaints.', price: 'Free', online: true, languages: ['Spanish'], url: 'https://clientebancario.bde.es', verified: true },
  { id: 'r20', category: 'scams', country: 'eu', name: 'Europol: common scams', description: 'How to spot fake flats, fake jobs and payment scams.', price: 'Free', online: true, languages: ['English'], url: 'https://www.europol.europa.eu', verified: true },
  { id: 'r21', category: 'scams', country: 'eu', name: 'Never pay for an appointment', description: 'Official appointments are free. Anyone selling a slot is a scam.', price: 'Free', online: true, languages: ['English', 'Spanish', 'German', 'French', 'Portuguese'], verified: true },
  { id: 'r22', category: 'rights', country: 'de', name: 'Migrationsberatung (MBE)', description: 'Free advice for adult migrants on papers, work and family.', price: 'Free', online: false, languages: ['German', 'English', 'Arabic', 'Turkish'], url: 'https://www.bamf.de', verified: true },
  { id: 'r23', category: 'rights', country: 'es', name: 'CEAR', description: 'Free legal help for migrants and refugees.', price: 'Free', online: false, languages: ['Spanish', 'English', 'French', 'Arabic'], url: 'https://www.cear.es', verified: false },
  { id: 'r24', category: 'rights', country: 'eu', name: 'Your Europe: residence rights', description: 'Official EU rules on living and working in another country.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://europa.eu/youreurope/citizens/residence/index_en.htm', verified: true },
  { id: 'r25', category: 'home', country: 'eu', name: 'InterNations', description: 'Meetups for people from abroad in your new city.', price: 'Low cost', online: true, languages: ['English'], url: 'https://www.internations.org', verified: false },
  { id: 'r26', category: 'home', country: 'eu', name: 'Meetup: home-country groups', description: 'Find groups from your country or language nearby.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://www.meetup.com', verified: false },
  { id: 'r27', category: 'mental', country: 'fr', name: 'SOS Amitié', description: 'Someone to talk to, day and night, by phone or chat.', price: 'Free', online: true, languages: ['French'], url: 'https://www.sosamitie.org', phone: '09 72 39 40 50', verified: true },
  { id: 'r28', category: 'mental', country: 'pt', name: 'SOS Voz Amiga', description: 'A listening line for loneliness and hard moments.', price: 'Free', online: false, languages: ['Portuguese'], url: 'https://www.sosvozamiga.org', phone: '213 544 545', verified: true },
  { id: 'r29', category: 'mental', country: 'nl', name: '113 Zelfmoordpreventie', description: 'Free, anonymous chat and phone, 24 hours.', price: 'Free', online: true, languages: ['Dutch', 'English'], url: 'https://www.113.nl', phone: '0800 0113', verified: true },
  { id: 'r30', category: 'mental', country: 'es', name: 'Teléfono de la Esperanza', description: 'Emotional support line, also for migrants.', price: 'Free', online: false, languages: ['Spanish'], url: 'https://telefonodelaesperanza.org', phone: '717 003 717', verified: true },
  { id: 'r31', category: 'housing', country: 'fr', name: 'ANIL', description: 'Free advice on renting, deposits and your rights.', price: 'Free', online: true, languages: ['French'], url: 'https://www.anil.org', verified: true },
  { id: 'r32', category: 'housing', country: 'nl', name: 'Huurcommissie', description: 'Check if your rent is fair and settle disputes.', price: 'Low cost', online: true, languages: ['Dutch', 'English'], url: 'https://www.huurcommissie.nl', verified: true },
  { id: 'r33', category: 'housing', country: 'pt', name: 'Portal da Habitação', description: 'Official rent support and housing programmes.', price: 'Free', online: true, languages: ['Portuguese'], url: 'https://www.portaldahabitacao.pt', verified: true },
  { id: 'r34', category: 'rights', country: 'fr', name: 'La Cimade', description: 'Free legal help for foreigners with papers and appeals.', price: 'Free', online: false, languages: ['French', 'English', 'Spanish'], url: 'https://www.lacimade.org', verified: true },
  { id: 'r35', category: 'rights', country: 'es', name: 'CEAR', description: 'Legal and social help for migrants and refugees.', price: 'Free', online: false, languages: ['Spanish', 'English', 'French'], url: 'https://www.cear.es', verified: true },
  { id: 'r36', category: 'jobs', country: 'fr', name: 'France Travail', description: 'The public job service: offers, advice and training.', price: 'Free', online: true, languages: ['French'], url: 'https://www.francetravail.fr', verified: true },
  { id: 'r37', category: 'jobs', country: 'pt', name: 'IEFP', description: 'Public job and training service in Portugal.', price: 'Free', online: true, languages: ['Portuguese'], url: 'https://www.iefp.pt', verified: true },
  { id: 'r38', category: 'jobs', country: 'nl', name: 'Werk.nl', description: 'Public job portal by UWV.', price: 'Free', online: true, languages: ['Dutch', 'English'], url: 'https://www.werk.nl', verified: true },
  { id: 'r39', category: 'health', country: 'fr', name: 'Ameli', description: 'Public health insurance: open your account and get your Carte Vitale.', price: 'Free', online: true, languages: ['French', 'English'], url: 'https://www.ameli.fr', verified: true },
  { id: 'r40', category: 'health', country: 'pt', name: 'SNS 24', description: 'Public health line and online services.', price: 'Free', online: true, languages: ['Portuguese', 'English'], url: 'https://www.sns24.gov.pt', phone: '808 24 24 24', verified: true },
  { id: 'r41', category: 'health', country: 'nl', name: 'Thuisarts', description: 'What to do about a symptom, written by Dutch GPs.', price: 'Free', online: true, languages: ['Dutch'], url: 'https://www.thuisarts.nl', verified: true },
  { id: 'r42', category: 'language', country: 'nl', name: 'Inburgeren', description: 'Official info on Dutch courses and the civic exam.', price: 'Free', online: true, languages: ['Dutch', 'English'], url: 'https://www.inburgeren.nl', verified: true },
  { id: 'r43', category: 'home', country: 'eu', name: 'Couchsurfing hangouts', description: 'Meet locals and travellers for a coffee today.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://www.couchsurfing.com', verified: false },
];
