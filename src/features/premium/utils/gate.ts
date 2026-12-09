import { router } from 'expo-router';

import { track } from '@/lib/track';

export type PremiumReason = 'plan' | 'offices' | 'assistant' | 'letters' | 'tips' | 'cv' | 'checkin' | 'challenge' | 'adaptation' | 'deadlines';

/** Opens the paywall, saying what this spot unlocks. */
export function openPaywall(reason: PremiumReason, from: string) {
  track('premium_feature_tapped', { feature: reason, from });
  router.push({ pathname: '/paywall', params: { reason, from } });
}
