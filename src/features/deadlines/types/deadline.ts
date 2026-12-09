export interface Deadline {
  id: string;
  /** YYYY-MM-DD, printed on the letter. */
  date: string;
  title: string;
  action: string;
  createdAt: string;
  notifIDs: string[];
  done: boolean;
}

export interface DeadlinesState {
  items: Deadline[];
  add: (d: Omit<Deadline, 'id' | 'createdAt' | 'notifIDs' | 'done'>) => string;
  setNotifIDs: (id: string, ids: string[]) => void;
  toggleDone: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}
