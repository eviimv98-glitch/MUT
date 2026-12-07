import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '@/lib/storage';

export type Lang = 'es' | 'en';

export const LANGS: { id: Lang; label: string; sub: string }[] = [
  { id: 'es', label: 'Español', sub: 'Toda la app en español' },
  { id: 'en', label: 'English', sub: 'The whole app in English' },
];

interface LangState {
  lang: Lang | null;
  setLang: (lang: Lang) => void;
}

export const useLangStore = create<LangState>()(
  persist((set) => ({ lang: null, setLang: (lang) => set({ lang }) }), {
    name: 'lang',
    storage: createJSONStorage(() => zustandStorage),
  }),
);

/** The current language outside React (utils, data). The root remounts on change, so reads stay fresh. */
export function getLang(): Lang {
  return useLangStore.getState().lang ?? 'es';
}

/** Pick the Spanish value when the app is in Spanish, else the English one. */
export function pick<V>(en: V, es: V | undefined): V {
  return getLang() === 'es' && es !== undefined ? es : en;
}
