import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { DeadlinesState } from '@/features/deadlines/types/deadline';
import { todayISO } from '@/features/journey/utils/dates';
import { zustandStorage } from '@/lib/storage';

export const useDeadlinesStore = create<DeadlinesState>()(
  persist(
    (set) => ({
      items: [],
      add: (d) => {
        const id = `dl-${Date.now()}`;
        set((s) => ({
          items: [...s.items, { ...d, id, createdAt: todayISO(), notifIDs: [], done: false }].sort((a, b) => a.date.localeCompare(b.date)),
        }));
        return id;
      },
      setNotifIDs: (id, notifIDs) => set((s) => ({ items: s.items.map((d) => (d.id === id ? { ...d, notifIDs } : d)) })),
      toggleDone: (id) => set((s) => ({ items: s.items.map((d) => (d.id === id ? { ...d, done: !d.done } : d)) })),
      remove: (id) => set((s) => ({ items: s.items.filter((d) => d.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'deadlines', storage: createJSONStorage(() => zustandStorage) },
  ),
);

/** Open deadlines, soonest first. */
export function openDeadlines(items: DeadlinesState['items']) {
  return items.filter((d) => !d.done).sort((a, b) => a.date.localeCompare(b.date));
}
