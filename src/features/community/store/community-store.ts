import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { CommunityState } from '@/features/community/types/community';
import { storage, zustandStorage } from '@/lib/storage';

// The old sample posts and people were saved under this key; drop them on upgrade.
storage.remove('community');

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set) => ({
      notify: false,
      setNotify: (notify) => set({ notify }),
      resetCommunity: () => set({ notify: false }),
    }),
    {
      name: 'community-soon',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
