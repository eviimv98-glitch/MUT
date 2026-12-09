import { useEffect, useState } from 'react';

import { useSubscription } from '@/contexts/SubscriptionContext';
import { askAssistant } from '@/features/assistant/utils/ask-assistant';
import type { Profile } from '@/features/journey/types/journey';
import { useTipsStore } from '@/features/search/store/tips-store';
import type { SearchKind } from '@/features/search/types/search';
import { isOnline } from '@/lib/online';

/** Three local tips for this search, asked once to MUT and kept on the phone. Premium only. */
export function useLocalTips(kind: SearchKind, profile: Profile, lang: string) {
  const { isPro } = useSubscription();
  const key = `${kind}-${profile.country}-${profile.place || profile.city}-${lang}`;
  const saved = useTipsStore((s) => s.byKey[key]);
  const save = useTipsStore((s) => s.save);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  useEffect(() => {
    if (!isPro || saved) return;
    let alive = true;
    setStatus('loading');
    void (async () => {
      if (!(await isOnline())) {
        if (alive) setStatus('error');
        return;
      }
      try {
        const reply = await askAssistant({ mode: 'tips', extra: kind });
        const tips = reply.text
          .split('\n')
          .map((t) => t.replace(/^\s*[-•*\d.]+\s*/, '').trim())
          .filter(Boolean)
          .slice(0, 3);
        if (!alive) return;
        if (!tips.length) return setStatus('error');
        save(key, tips);
        setStatus('idle');
      } catch {
        if (alive) setStatus('error');
      }
    })();
    return () => {
      alive = false;
    };
  }, [isPro, saved, key, kind, save]);

  return { isPro, tips: saved?.tips ?? [], status };
}
