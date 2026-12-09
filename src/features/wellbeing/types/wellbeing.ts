/** 0 = Awful … 4 = Great. */
export type Mood = 0 | 1 | 2 | 3 | 4;

export interface CheckIn {
  id: string;
  date: string;
  mood: Mood;
  note: string;
  reply: string;
}

export interface WellbeingState {
  entries: CheckIn[];
  reminderID: string | null;
  add: (entry: Omit<CheckIn, 'id'>) => void;
  setReminderID: (id: string | null) => void;
  clear: () => void;
}
