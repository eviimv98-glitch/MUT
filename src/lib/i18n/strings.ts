import { getLang, type Lang, useLangStore } from '@/lib/i18n/lang-store';
import { common } from '@/lib/i18n/sections/common';
import { community } from '@/lib/i18n/sections/community';
import { help } from '@/lib/i18n/sections/help';
import { home } from '@/lib/i18n/sections/home';
import { info } from '@/lib/i18n/sections/info';
import { journey } from '@/lib/i18n/sections/journey';
import { onboarding } from '@/lib/i18n/sections/onboarding';
import { plan } from '@/lib/i18n/sections/plan';
import { resources } from '@/lib/i18n/sections/resources';
import { settings } from '@/lib/i18n/sections/settings';
import { sos } from '@/lib/i18n/sections/sos';
import { task } from '@/lib/i18n/sections/task';

const SECTIONS = { common, onboarding, home, plan, task, journey, community, help, sos, resources, settings, info };

type Strings = { [K in keyof typeof SECTIONS]: (typeof SECTIONS)[K]['en'] };

function build(lang: Lang): Strings {
  const out = {} as Record<string, unknown>;
  for (const [k, v] of Object.entries(SECTIONS)) out[k] = v[lang];
  return out as Strings;
}

const DICTS: Record<Lang, Strings> = { en: build('en'), es: build('es') };

/** UI strings in the chosen language: `const t = useT(); t.home.title`. */
export function useT(): Strings {
  const lang = useLangStore((s) => s.lang) ?? 'es';
  return DICTS[lang];
}

/** The same strings outside React (utils). */
export function getT(): Strings {
  return DICTS[getLang()];
}

/** A language name ("German") in the chosen language. */
export function tongueLabel(name: string): string {
  return getT().common.tongues[name] ?? name;
}
