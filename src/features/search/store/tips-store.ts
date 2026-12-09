import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Tips } from '@/features/search/types/search';
import { todayISO } from '@/features/journey/utils/dates';
import { zustandStorage } from '@/lib/storage';

interface TipsState {
  byKey: Record<string, Tips>;
  save: (key: string, tips: string[]) => void;
  clear: () => void;
}

/** Local tips from MUT, saved per search, town and language so the question is asked once. */
export const useTipsStore = create<TipsState>()(
  persist(
    (set) => ({
      byKey: {},
      save: (key, tips) => set((s) => ({ byKey: { ...s.byKey, [key]: { key, tips, savedAt: todayISO() } } })),
      clear: () => set({ byKey: {} }),
    }),
    { name: 'search-tips', storage: createJSONStorage(() => zustandStorage) },
  ),
);
