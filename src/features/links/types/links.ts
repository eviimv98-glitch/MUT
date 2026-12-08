export type LinkKind = 'info' | 'form' | 'appointment' | 'doctor' | 'psych' | 'video';

export interface OutLink {
  kind: LinkKind;
  title: string;
  sub?: string;
  url: string;
}

export type HousingType = 'flat' | 'room' | 'short';

export type Budget = 0 | 500 | 800 | 1200;

export interface HousingState {
  type: HousingType;
  budget: Budget;
  setType: (type: HousingType) => void;
  setBudget: (budget: Budget) => void;
}

export type JobKind = 'all' | 'part' | 'english';

export interface JobsState {
  kind: JobKind;
  setKind: (kind: JobKind) => void;
}
