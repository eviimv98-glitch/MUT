import { reloadAppAsync } from 'expo';
import { I18nManager, Platform } from 'react-native';

import { getLang, type Lang, RTL_LANGS } from '@/lib/i18n/lang-store';
import { storage } from '@/lib/storage';

const ATTEMPT_KEY = 'rtl-reload-for';

/**
 * Lays the app out right-to-left for Arabic and left-to-right for the rest.
 * The native layout direction only changes on a fresh start, so this reloads the app once.
 * Returns true when a reload is on its way.
 */
export function applyDirection(lang: Lang = getLang()): boolean {
  if (Platform.OS === 'web') return false;
  const rtl = RTL_LANGS.has(lang);
  I18nManager.allowRTL(rtl);
  if (I18nManager.isRTL === rtl) {
    storage.remove(ATTEMPT_KEY);
    return false;
  }
  I18nManager.forceRTL(rtl);
  // Never loop: one reload per target direction.
  if (storage.getString(ATTEMPT_KEY) === String(rtl)) return false;
  storage.set(ATTEMPT_KEY, String(rtl));
  reloadAppAsync('language direction changed').catch(() => storage.remove(ATTEMPT_KEY));
  return true;
}
