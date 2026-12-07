import { isRTLLang } from '@/lib/i18n/direction';

/** Mirrors a direction icon (arrow, chevron) when the app is laid out right-to-left. */
export function flip() {
  return isRTLLang() ? { transform: [{ scaleX: -1 }] } : undefined;
}
