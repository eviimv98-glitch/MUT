export type CountryID = 'es' | 'de' | 'fr' | 'ie' | 'nl' | 'eu';

export type PhaseID = 'before30' | 'before7' | 'arrive' | 'settle' | 'build' | 'beyond';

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

export interface TaskTemplate {
  id: string;
  phase: PhaseID;
  topic: TopicID;
  offset: number;
  essential: boolean;
  icon: IconName;
  title: string;
  sub: string;
  localKey?: LocalKey;
  why: string;
  documents: string[];
  steps: string[];
  cost: string;
  noAppointment?: string;
  copySheet?: boolean;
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
