import * as Crypto from 'expo-crypto';

import { authClient, BEARER_TOKEN_KEY, tokenStorage } from '@/lib/auth';

const EMAIL_KEY = 'expobase_device_email';
const PASSWORD_KEY = 'expobase_device_password';

function randomID(): string {
  return Crypto.randomUUID().replace(/-/g, '');
}

let pending: Promise<void> | null = null;

/** A quiet account for this phone, so the assistant works without signing up. */
async function signInDevice(): Promise<void> {
  const savedEmail = tokenStorage.getItem(EMAIL_KEY);
  const savedPassword = tokenStorage.getItem(PASSWORD_KEY);
  if (savedEmail && savedPassword) {
    const res = await authClient.signIn.email({ email: savedEmail, password: savedPassword });
    if (!res.error) return;
  }
  const email = `device-${randomID()}@mut.app`;
  const password = randomID() + randomID();
  const res = await authClient.signUp.email({ email, password, name: 'MUT' });
  if (res.error) throw new Error(res.error.message ?? 'sign-up failed');
  tokenStorage.setItem(EMAIL_KEY, email);
  tokenStorage.setItem(PASSWORD_KEY, password);
}

/** Refreshes the short-lived API token, signing this phone in when needed. */
export async function ensureDeviceSession(): Promise<void> {
  if (pending) return pending;
  pending = (async () => {
    const session = await authClient.getSession().catch(() => null);
    if (!session?.data?.user) await signInDevice();
    await authClient.getSession();
    if (!tokenStorage.getItem(BEARER_TOKEN_KEY)) throw new Error('no token');
  })().finally(() => {
    pending = null;
  });
  return pending;
}
