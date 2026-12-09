import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Presets } from 'react-native-pulsar';

import { useSubscription } from '@/contexts/SubscriptionContext';
import { askAssistant } from '@/features/assistant/utils/ask-assistant';
import { useCVStore } from '@/features/cv/store/cv-store';
import { shareCVPDF } from '@/features/cv/utils/cv-pdf';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { CountryID } from '@/features/journey/types/journey';
import { countryName } from '@/features/journey/utils/countries';
import { openPaywall } from '@/features/premium/utils/gate';
import { checkLimit, useUsageStore } from '@/features/premium/store/usage-store';
import { getT } from '@/lib/i18n/strings';
import { isOnline } from '@/lib/online';
import { track } from '@/lib/track';

// Each language in its own name. Ireland already writes in English; for "another country" MUT cannot know the language.
const CV_LANG: Partial<Record<CountryID, { name: string; prompt: string }>> = {
  de: { name: 'Deutsch', prompt: 'German' },
  es: { name: 'Español', prompt: 'Spanish' },
  fr: { name: 'Français', prompt: 'French' },
  nl: { name: 'Nederlands', prompt: 'Dutch' },
};

export function useCVScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const cv = useCVStore();
  const { isPro } = useSubscription();
  const [step, setStep] = useState(cv.text ? -1 : 0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);
  const l = getT().local;
  const steps = l.cvSteps;
  const country = countryName(profile.country);
  const local = CV_LANG[profile.country];

  const make = async () => {
    if (!isPro) return openPaywall('cv', 'cv');
    if (!(await isOnline())) return setNotice(l.offlineAssistant);
    if (checkLimit('questions', true) === 'fair') return setNotice(l.fairUse);
    setBusy(true);
    setNotice('');
    const extra = [
      ...steps.map((s, i) => `${s.q}: ${cv.answers[i]?.trim() || '-'}`),
      `CV language: ${cv.lang === 'en' || !local ? 'English' : local.prompt}`,
    ].join('\n');
    try {
      const reply = await askAssistant({ mode: 'cv', extra });
      useUsageStore.getState().count('questions');
      cv.setText(reply.text.trim());
      setStep(-1);
      Presets.System.notificationSuccess();
      track('cv_created', { country: profile.country, lang: cv.lang });
    } catch {
      setNotice(l.cvError);
    }
    setBusy(false);
  };

  const copy = async () => {
    await Clipboard.setStringAsync(cv.text);
    setCopied(true);
    Presets.System.notificationSuccess();
  };

  const restart = () => {
    cv.setText('');
    setCopied(false);
    setStep(0);
  };

  return {
    cv,
    step,
    setStep,
    steps,
    busy,
    notice,
    copied,
    country,
    localLang: local?.name ?? null,
    isPro,
    make,
    copy,
    restart,
    share: () => shareCVPDF(cv.text, l.cvTitle(country)),
  };
}
