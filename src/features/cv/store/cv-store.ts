import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { CVState } from '@/features/cv/types/cv';
import { zustandStorage } from '@/lib/storage';

export const useCVStore = create<CVState>()(
  persist(
    (set) => ({
      answers: ['', '', '', '', ''],
      lang: 'local',
      text: '',
      setAnswer: (i, value) => set((s) => ({ answers: s.answers.map((a, j) => (j === i ? value : a)) })),
      setLang: (lang) => set({ lang }),
      setText: (text) => set({ text }),
      clear: () => set({ answers: ['', '', '', '', ''], lang: 'local', text: '' }),
    }),
    { name: 'cv', storage: createJSONStorage(() => zustandStorage) },
  ),
);
