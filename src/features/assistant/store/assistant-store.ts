import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AssistantState } from '@/features/assistant/types/assistant';
import { zustandStorage } from '@/lib/storage';

/** The chat keeps only text; letter photos are never stored. */
export const useAssistantStore = create<AssistantState>()(
  persist(
    (set) => ({
      messages: [],
      focus: null,
      add: (message) =>
        set((s) => ({ messages: [...s.messages, { ...message, id: `${Date.now()}-${s.messages.length}` }].slice(-60) })),
      markAdded: (id) => set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, added: true } : m)) })),
      setFocus: (focus) => set({ focus }),
      dropErrors: () => set((s) => ({ messages: s.messages.filter((m) => !m.error) })),
      clear: () => set({ messages: [], focus: null }),
    }),
    { name: 'assistant-chat', storage: createJSONStorage(() => zustandStorage), partialize: (s) => ({ messages: s.messages }) },
  ),
);
