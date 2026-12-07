import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { HousingState } from '@/features/links/types/links';
import { zustandStorage } from '@/lib/storage';

export const useHousingStore = create<HousingState>()(
  persist(
    (set) => ({
      type: 'room',
      budget: 800,
      setType: (type) => set({ type }),
      setBudget: (budget) => set({ budget }),
    }),
    { name: 'housing-search', storage: createJSONStorage(() => zustandStorage) },
  ),
);
