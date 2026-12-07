import { I18nManager, Platform } from 'react-native';

import { getLang, type Lang, RTL_LANGS } from '@/lib/i18n/lang-store';

export function isRTLLang(lang: Lang = getLang()): boolean {
  return RTL_LANGS.has(lang);
}

/**
 * The app lays itself out right-to-left from the root view's `direction`, so a language
 * change applies at once. This only keeps the native setting in step for the next launch
 * (system tab bar, keyboard), without restarting the app.
 */
export function applyDirection(lang: Lang = getLang()) {
  if (Platform.OS === 'web') return;
  const rtl = isRTLLang(lang);
  I18nManager.allowRTL(rtl);
  if (I18nManager.isRTL !== rtl) I18nManager.forceRTL(rtl);
}
