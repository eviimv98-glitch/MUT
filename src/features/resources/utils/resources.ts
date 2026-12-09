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
  country: CountryID;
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
  { id: 'r4', category: 'mental', country: 'de', name: 'TelefonSeelsorge', description: 'Anonymous listening by phone and chat, 24 hours a day.', price: 'Free', online: true, languages: ['German', 'English'], phone: '0800 111 0 111', url: 'https://www.telefonseelsorge.de', verified: true },
  { id: 'r5', category: 'mental', country: 'es', name: 'Línea 024', description: 'Suicide prevention and emotional support line, 24 hours.', price: 'Free', online: false, languages: ['Spanish', 'English'], phone: '024', verified: true },
  { id: 'r9', category: 'housing', country: 'eu', name: 'Your Europe: housing', description: 'Your rights when renting in another EU country.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://europa.eu/youreurope', verified: true },
  { id: 'r10', category: 'jobs', country: 'eu', name: 'EURES', description: 'The European job mobility portal, with real offers.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://eures.europa.eu', verified: true },
  { id: 'r11', category: 'jobs', country: 'de', name: 'Make it in Germany', description: 'Official portal for working and living in Germany.', price: 'Free', online: true, languages: ['English', 'German', 'Spanish', 'Arabic'], url: 'https://www.make-it-in-germany.com/en', verified: true },
  { id: 'r12', category: 'jobs', country: 'es', name: 'SEPE', description: 'Public employment service: offers, training and benefits.', price: 'Free', online: true, languages: ['Spanish'], url: 'https://www.sepe.es', verified: true },
  { id: 'r15', category: 'language', country: 'de', name: 'BAMF Integrationskurs', description: 'Subsidised German and orientation course.', price: 'Low cost', online: false, languages: ['German', 'English'], url: 'https://www.bamf.de', verified: true },
  { id: 'r19', category: 'money', country: 'es', name: 'Portal del Cliente Bancario', description: 'Bank of Spain guide to accounts, fees and complaints.', price: 'Free', online: true, languages: ['Spanish'], url: 'https://clientebancario.bde.es', verified: true },
  { id: 'r20', category: 'scams', country: 'eu', name: 'Europol: common scams', description: 'How to spot fake flats, fake jobs and payment scams.', price: 'Free', online: true, languages: ['English'], url: 'https://www.europol.europa.eu', verified: true },
  { id: 'r21', category: 'scams', country: 'eu', name: 'Never pay for an appointment', description: 'Official appointments are free. Anyone selling a slot is a scam.', price: 'Free', online: true, languages: ['English', 'Spanish', 'German', 'French', 'Portuguese'], verified: true },
  { id: 'r22', category: 'rights', country: 'de', name: 'Migrationsberatung (MBE)', description: 'Free advice for adult migrants on papers, work and family.', price: 'Free', online: false, languages: ['German', 'English', 'Arabic', 'Turkish'], url: 'https://www.bamf.de', verified: true },
  { id: 'r24', category: 'rights', country: 'eu', name: 'Your Europe: residence rights', description: 'Official EU rules on living and working in another country.', price: 'Free', online: true, languages: ['English', 'Spanish', 'French', 'German', 'Portuguese'], url: 'https://europa.eu/youreurope/citizens/residence/index_en.htm', verified: true },
  { id: 'r27', category: 'mental', country: 'fr', name: 'SOS Amitié', description: 'Someone to talk to, day and night, by phone or chat.', price: 'Free', online: true, languages: ['French'], url: 'https://www.sosamitie.org', phone: '09 72 39 40 50', verified: true },
  { id: 'r29', category: 'mental', country: 'nl', name: '113 Zelfmoordpreventie', description: 'Free, anonymous chat and phone, 24 hours.', price: 'Free', online: true, languages: ['Dutch', 'English'], url: 'https://www.113.nl', phone: '0800 0113', verified: true },
  { id: 'r30', category: 'mental', country: 'es', name: 'Teléfono de la Esperanza', description: 'Emotional support line, also for migrants.', price: 'Free', online: false, languages: ['Spanish'], url: 'https://telefonodelaesperanza.org', phone: '717 003 717', verified: true },
  { id: 'r31', category: 'housing', country: 'fr', name: 'ANIL', description: 'Free advice on renting, deposits and your rights.', price: 'Free', online: true, languages: ['French'], url: 'https://www.anil.org', verified: true },
  { id: 'r32', category: 'housing', country: 'nl', name: 'Huurcommissie', description: 'Check if your rent is fair and settle disputes.', price: 'Low cost', online: true, languages: ['Dutch', 'English'], url: 'https://www.huurcommissie.nl', verified: true },
  { id: 'r34', category: 'rights', country: 'fr', name: 'La Cimade', description: 'Free legal help for foreigners with papers and appeals.', price: 'Free', online: false, languages: ['French', 'English', 'Spanish'], url: 'https://www.lacimade.org', verified: true },
  { id: 'r35', category: 'rights', country: 'es', name: 'CEAR', description: 'Legal and social help for migrants and refugees.', price: 'Free', online: false, languages: ['Spanish', 'English', 'French'], url: 'https://www.cear.es', verified: true },
  { id: 'r36', category: 'jobs', country: 'fr', name: 'France Travail', description: 'The public job service: offers, advice and training.', price: 'Free', online: true, languages: ['French'], url: 'https://www.francetravail.fr', verified: true },
  { id: 'r38', category: 'jobs', country: 'nl', name: 'Werk.nl', description: 'Public job portal by UWV.', price: 'Free', online: true, languages: ['Dutch', 'English'], url: 'https://www.werk.nl', verified: true },
  { id: 'r39', category: 'health', country: 'fr', name: 'Ameli', description: 'Public health insurance: open your account and get your Carte Vitale.', price: 'Free', online: true, languages: ['French', 'English'], url: 'https://www.ameli.fr', verified: true },
  { id: 'r41', category: 'health', country: 'nl', name: 'Thuisarts', description: 'What to do about a symptom, written by Dutch GPs.', price: 'Free', online: true, languages: ['Dutch'], url: 'https://www.thuisarts.nl', verified: true },
  { id: 'r42', category: 'language', country: 'nl', name: 'Inburgeren', description: 'Official info on Dutch courses and the civic exam.', price: 'Free', online: true, languages: ['Dutch', 'English'], url: 'https://www.inburgeren.nl', verified: true },
  { id: 'r44', category: 'health', country: 'ie', name: 'HSE', description: 'The public health service: find a GP, medical card and local services.', price: 'Free', online: true, languages: ['English', 'Irish'], url: 'https://www2.hse.ie/services/find-a-gp/', verified: true },
  { id: 'r45', category: 'mental', country: 'ie', name: 'Samaritans Ireland', description: 'Someone to talk to, day and night, free and confidential.', price: 'Free', online: true, languages: ['English'], url: 'https://www.samaritans.org/ireland/', phone: '116 123', verified: true },
  { id: 'r46', category: 'housing', country: 'ie', name: 'Threshold', description: 'Free advice for tenants on rent, deposits and evictions.', price: 'Free', online: true, languages: ['English'], url: 'https://threshold.ie', verified: true },
  { id: 'r47', category: 'rights', country: 'ie', name: 'Citizens Information', description: 'Official, plain guides to papers, work, tax and benefits.', price: 'Free', online: true, languages: ['English'], url: 'https://www.citizensinformation.ie', verified: true },
  { id: 'r48', category: 'rights', country: 'ie', name: 'Immigrant Council of Ireland', description: 'Free information and legal advice on immigration.', price: 'Free', online: false, languages: ['English'], url: 'https://www.immigrantcouncil.ie', verified: true },
  { id: 'r49', category: 'jobs', country: 'ie', name: 'JobsIreland', description: 'The public job portal, with offers from all over Ireland.', price: 'Free', online: true, languages: ['English'], url: 'https://jobsireland.ie', verified: true },
];
