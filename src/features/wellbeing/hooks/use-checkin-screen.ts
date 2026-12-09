import { useEffect, useState } from 'react';
import { Presets } from 'react-native-pulsar';

import { useSubscription } from '@/contexts/SubscriptionContext';
import { askAssistant } from '@/features/assistant/utils/ask-assistant';
import { todayISO } from '@/features/journey/utils/dates';
import { openPaywall } from '@/features/premium/utils/gate';
import { checkLimit, useUsageStore } from '@/features/premium/store/usage-store';
import { twoHardWeeks, useWellbeingStore } from '@/features/wellbeing/store/wellbeing-store';
import type { Mood } from '@/features/wellbeing/types/wellbeing';
import { ensureWeeklyCheckin } from '@/features/wellbeing/utils/weekly-reminder';
import { getT } from '@/lib/i18n/strings';
import { isOnline } from '@/lib/online';
import { track } from '@/lib/track';

export function useCheckinScreen() {
  const entries = useWellbeingStore((s) => s.entries);
  const [mood, setMood] = useState<Mood | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [reply, setReply] = useState('');
  const { isPro } = useSubscription();
  const l = getT().local;

  useEffect(() => {
    if (isPro) void ensureWeeklyCheckin();
  }, [isPro]);

  const send = async () => {
    if (mood === null) return;
    if (!isPro) return openPaywall('checkin', 'checkin');
    setBusy(true);
    let text = l.thanks;
    const canAsk = (await isOnline()) && checkLimit('questions', true) === 'ok';
    if (canAsk) {
      try {
        const r = await askAssistant({ mode: 'checkin', extra: `Feeling: ${['awful', 'bad', 'so-so', 'good', 'great'][mood]}\nWhat weighs on them: ${note.trim() || '-'}` });
        useUsageStore.getState().count('questions');
        text = r.text.trim() || l.thanks;
      } catch {
        text = l.thanks;
      }
    }
    useWellbeingStore.getState().add({ date: todayISO(), mood, note: note.trim(), reply: text });
    setReply(text);
    setBusy(false);
    Presets.System.notificationSuccess();
    track('checkin_answered', { mood });
  };

  return { mood, setMood, note, setNote, busy, reply, send, hard: twoHardWeeks(entries) };
}
