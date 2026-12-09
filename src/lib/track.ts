import { Newly } from '@newly/sdk-react-native';

import { useJourneyStore } from '@/features/journey/store/journey-store';

let started = false;

export function markAnalyticsStarted() {
  started = true;
}

/** Sends one anonymous event, only when the person turned on usage data. Never personal details. */
export function track(event: string, props?: Record<string, string | number | boolean>) {
  if (!started || !useJourneyStore.getState().analytics) return;
  try {
    Newly.analytics.track(event, props);
  } catch {
    // analytics must never break the app
  }
}
