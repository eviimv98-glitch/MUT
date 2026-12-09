import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { CheckIn, WellbeingState } from '@/features/wellbeing/types/wellbeing';
import { zustandStorage } from '@/lib/storage';

export const useWellbeingStore = create<WellbeingState>()(
  persist(
    (set) => ({
      entries: [],
      reminderID: null,
      add: (entry) => set((s) => ({ entries: [...s.entries, { ...entry, id: `ci-${Date.now()}` }] })),
      setReminderID: (reminderID) => set({ reminderID }),
      clear: () => set({ entries: [], reminderID: null }),
    }),
    { name: 'wellbeing', storage: createJSONStorage(() => zustandStorage) },
  ),
);

const weekOf = (iso: string) => Math.floor(new Date(iso).getTime() / (7 * 86400000));

/** "Awful" in each of the last two different weeks the person answered, one right after the other. */
export function twoHardWeeks(entries: CheckIn[]): boolean {
  const byWeek = new Map<number, CheckIn>();
  for (const e of entries) byWeek.set(weekOf(e.date), e);
  const weeks = [...byWeek.keys()].sort((a, b) => b - a);
  if (weeks.length < 2 || weeks[0] - weeks[1] !== 1) return false;
  return byWeek.get(weeks[0])?.mood === 0 && byWeek.get(weeks[1])?.mood === 0;
}
