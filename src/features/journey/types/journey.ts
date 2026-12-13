export type CountryID = 'es' | 'de' | 'fr' | 'ie' | 'nl' | 'eu';

export type PhaseID = 'before' | 'week1' | 'month1' | 'months23' | 'year1';

export type TopicID = 'documents' | 'housing' | 'health' | 'money' | 'work' | 'language' | 'everyday';

export type LocalKey =
  | 'address'
  | 'tax'
  | 'permit'
  | 'health'
  | 'bank'
  | 'social'
  | 'employment'
  | 'language'
  | 'recognition'
  | 'licence'
  | 'localid';

export interface IconName {
  sf: string;
  ion: string;
}

export interface Country {
  id: CountryID;
  name: string;
  cities: string[];
  language: string;
  govURL: string;
  crisisName: string;
  crisisPhone: string;
  local: Record<LocalKey, string>;
}

export interface Phase {
  id: PhaseID;
  title: string;
  from: number;
  to: number;
}

/** About how long a step takes, shown as "about 2 hours". */
export interface TaskTime {
  n: number;
  unit: 'min' | 'h' | 'd' | 'w';
}

/** An office the person can look up on Google Maps in their own town. */
export type OfficeKind = 'registration' | 'immigration' | 'social' | 'employment' | 'gp' | 'doctorLang' | 'tax' | 'bank';

export interface TaskTemplate {
  id: string;
  topic: TopicID;
  offset: number;
  essential: boolean;
  icon: IconName;
  title: string;
  sub: string;
  /** Subtitle for people from outside the EU (and those who did not say), when it differs. */
  subNonEU?: string;
  localKey?: LocalKey;
  why: string;
  documents: string[];
  /** Extra documents only for people from outside the EU (and those who did not say). */
  documentsNonEU?: string[];
  steps: string[];
  /** Extra steps only for people from outside the EU (and those who did not say). */
  stepsNonEU?: string[];
  cost: string;
  noAppointment?: string;
  copySheet?: boolean;
  time: TaskTime;
  office?: OfficeKind;
  /** Countries where the law sets a time limit for this step (no figure is shown). */
  legalLimit?: CountryID[];
  /** Hidden when it does not fit the person (already has a home, a contract, an EU passport). */
  show?: (p: Profile) => boolean;
  /** Moved earlier or later for this person. */
  offsetFor?: (p: Profile) => number;
}

export interface Profile {
  name: string;
  origin: string;
  country: CountryID;
  city: string;
  arrival: string;
  reason: string;
  motherTongue: string;
  birthDate: string;
  address: string;
  /** The exact town, island or city from the place search. */
  place: string;
  region: string;
  lat: number | null;
  lon: number | null;
  /** The closest city of 50,000+ people, empty when the place is itself one. */
  nearest: string;
  budget: Answer<BudgetID>;
  housing: Answer<HousingID>;
  work: Answer<WorkID>;
  langLevel: Answer<LangLevelID>;
  sector: string;
  worry: Answer<WorryID>;
  /** Has a passport from an EU/EEA country or Switzerland. */
  eu: Answer<'yes' | 'no'>;
}

/** '' = not asked yet, 'skip' = prefers not to say. */
export type Answer<T extends string> = T | 'skip' | '';
export type BudgetID = 'lt500' | 'b500' | 'b800' | 'gt1200';
export type HousingID = 'yes' | 'temporary' | 'no';
export type WorkID = 'contract' | 'looking' | 'study' | 'other';
export type LangLevelID = 'none' | 'basic' | 'ok' | 'good';
export type WorryID = 'papers' | 'home' | 'work' | 'money' | 'lonely' | 'language';

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
}

export interface Achievement {
  id: string;
  taskID: string;
  title: string;
  date: string;
}
