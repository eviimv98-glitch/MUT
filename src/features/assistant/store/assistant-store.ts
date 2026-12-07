import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AssistantState } from '@/features/assistant/types/assistant';
import { zustandStorage } from '@/lib/storage';

/** The chat keeps only text; letter photos are never stored. */
export const useAssistantStore = create<AssistantState>()(
  persist(
    (set) => ({
      messages: [],
      add: (message) =>
        set((s) => ({ messages: [...s.messages, { ...message, id: `${Date.now()}-${s.messages.length}` }].slice(-60) })),
      dropErrors: () => set((s) => ({ messages: s.messages.filter((m) => !m.error) })),
      clear: () => set({ messages: [] }),
    }),
    { name: 'assistant-chat', storage: createJSONStorage(() => zustandStorage) },
  ),
);
