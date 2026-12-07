import { getLocales } from 'expo-localization';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '@/lib/storage';

export type Lang = 'en' | 'es' | 'fr' | 'pt' | 'ar' | 'uk' | 'ro' | 'ru';

/** Each language written in its own tongue, so anyone can find theirs. */
export const LANGS: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'fr', label: 'Français' },
  { id: 'pt', label: 'Português' },
  { id: 'ar', label: 'العربية' },
  { id: 'uk', label: 'Українська' },
  { id: 'ro', label: 'Română' },
  { id: 'ru', label: 'Русский' },
];

const SUPPORTED = new Set<string>(LANGS.map((l) => l.id));

export const RTL_LANGS = new Set<Lang>(['ar']);

/** The phone's own language when MUT speaks it, otherwise English. */
export function deviceLang(): Lang {
  for (const locale of getLocales()) {
    const code = (locale.languageCode ?? '').toLowerCase();
    if (SUPPORTED.has(code)) return code as Lang;
  }
  return 'en';
}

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

/** The language in use: the one picked in the app, else the phone's. */
export function useLang(): Lang {
  return useLangStore((s) => s.lang) ?? deviceLang();
}

/** The current language outside React (utils, data). The root remounts on change, so reads stay fresh. */
export function getLang(): Lang {
  return useLangStore.getState().lang ?? deviceLang();
}
