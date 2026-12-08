import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { JobsState } from '@/features/links/types/links';
import { zustandStorage } from '@/lib/storage';

export const useJobsStore = create<JobsState>()(
  persist(
    (set) => ({
      kind: 'all',
      setKind: (kind) => set({ kind }),
    }),
    { name: 'jobs-search', storage: createJSONStorage(() => zustandStorage) },
  ),
);
