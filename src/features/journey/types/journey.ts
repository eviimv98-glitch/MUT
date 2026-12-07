export type CountryID = 'de' | 'es' | 'fr' | 'pt' | 'nl';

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
}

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
