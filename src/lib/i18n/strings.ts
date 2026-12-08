import { getLang, type Lang, useLang } from '@/lib/i18n/lang-store';
import { ar } from '@/lib/i18n/locales/ar';
import { fr } from '@/lib/i18n/locales/fr';
import { pt } from '@/lib/i18n/locales/pt';
import { ro } from '@/lib/i18n/locales/ro';
import { ru } from '@/lib/i18n/locales/ru';
import { uk } from '@/lib/i18n/locales/uk';
import { assistant } from '@/lib/i18n/sections/assistant';
import { common } from '@/lib/i18n/sections/common';
import { community } from '@/lib/i18n/sections/community';
import { communityContent } from '@/lib/i18n/sections/community-content';
import { doctors } from '@/lib/i18n/sections/doctors';
import { help } from '@/lib/i18n/sections/help';
import { home } from '@/lib/i18n/sections/home';
import { housing } from '@/lib/i18n/sections/housing';
import { info } from '@/lib/i18n/sections/info';
import { jobs } from '@/lib/i18n/sections/jobs';
import { journey } from '@/lib/i18n/sections/journey';
import { links } from '@/lib/i18n/sections/links';
import { onboarding } from '@/lib/i18n/sections/onboarding';
import { paywall } from '@/lib/i18n/sections/paywall';
import { places } from '@/lib/i18n/sections/places';
import { plan } from '@/lib/i18n/sections/plan';
import { planContent } from '@/lib/i18n/sections/plan-content';
import { resources } from '@/lib/i18n/sections/resources';
import { resourcesContent } from '@/lib/i18n/sections/resources-content';
import { settings } from '@/lib/i18n/sections/settings';
import { sos } from '@/lib/i18n/sections/sos';
import { task } from '@/lib/i18n/sections/task';

const SECTIONS = {
  common,
  onboarding,
  home,
  plan,
  task,
  journey,
  community,
  help,
  sos,
  resources,
  settings,
  info,
  housing,
  jobs,
  doctors,
  links,
  places,
  planContent,
  resourcesContent,
  communityContent,
  assistant,
  paywall,
};

export type Strings = { [K in keyof typeof SECTIONS]: (typeof SECTIONS)[K]['en'] };

function build(lang: 'en' | 'es'): Strings {
  const out = {} as Record<string, unknown>;
  for (const [k, v] of Object.entries(SECTIONS)) out[k] = v[lang];
  return out as Strings;
}

/** A translation: any key it leaves out (brand names, links) falls back to English. */
export type Locale = { [K in keyof Strings]: Partial<Strings[K]> };

const EN = build('en');

function withFallback(locale: Locale): Strings {
  const out = {} as Record<string, unknown>;
  for (const k of Object.keys(EN) as (keyof Strings)[]) out[k] = { ...EN[k], ...locale[k] };
  return out as Strings;
}

const DICTS: Record<Lang, Strings> = {
  en: EN,
  es: build('es'),
  fr: withFallback(fr),
  pt: withFallback(pt),
  ar: withFallback(ar),
  uk: withFallback(uk),
  ro: withFallback(ro),
  ru: withFallback(ru),
};

/** UI strings in the chosen language: `const t = useT(); t.home.title`. */
export function useT(): Strings {
  return DICTS[useLang()];
}

/** The same strings outside React (utils). */
export function getT(): Strings {
  return DICTS[getLang()];
}

/** A language name ("German") in the chosen language. */
export function tongueLabel(name: string): string {
  return getT().common.tongues[name] ?? name;
}
