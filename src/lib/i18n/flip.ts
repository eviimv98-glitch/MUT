import { I18nManager } from 'react-native';

/** Mirrors a direction icon (arrow, chevron) when the app is laid out right-to-left. */
export const FLIP = I18nManager.isRTL ? { transform: [{ scaleX: -1 }] } : undefined;
