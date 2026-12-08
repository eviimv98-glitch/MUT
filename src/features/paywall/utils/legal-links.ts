import Constants from 'expo-constants';

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

function extraURL(key: 'privacyUrl' | 'termsUrl'): string {
  const value = Constants.expoConfig?.extra?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

/** Terms of use: the app's own page once set in app.json, Apple's standard EULA until then. */
export function termsURL(): string {
  return extraURL('termsUrl') || APPLE_EULA;
}

/** Privacy policy page from app.json, or '' while it is not set (the link is then hidden). */
export function privacyURL(): string {
  return extraURL('privacyUrl');
}
