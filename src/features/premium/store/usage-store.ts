import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { todayISO } from '@/features/journey/utils/dates';
import type { UsageKind, UsageState } from '@/features/premium/types/usage';
import { FAIR_USE_PER_DAY, FREE_LIMITS } from '@/features/premium/utils/limits';
import { zustandStorage } from '@/lib/storage';

const ZERO = { questions: 0, letters: 0 };

export const useUsageStore = create<UsageState>()(
  persist(
    (set) => ({
      total: ZERO,
      day: todayISO(),
      today: ZERO,
      count: (kind) =>
        set((s) => {
          const today = s.day === todayISO() ? s.today : ZERO;
          return {
            day: todayISO(),
            total: { ...s.total, [kind]: s.total[kind] + 1 },
            today: { ...today, [kind]: today[kind] + 1 },
          };
        }),
    }),
    { name: 'usage', storage: createJSONStorage(() => zustandStorage) },
  ),
);

export type LimitResult = 'ok' | 'free' | 'fair';

/** Whether one more question or letter is allowed right now. */
export function checkLimit(kind: UsageKind, isPro: boolean): LimitResult {
  const s = useUsageStore.getState();
  if (!isPro) return s.total[kind] >= FREE_LIMITS[kind] ? 'free' : 'ok';
  const today = s.day === todayISO() ? s.today : ZERO;
  const cap = kind === 'letters' ? FAIR_USE_PER_DAY.letters : FAIR_USE_PER_DAY.messages;
  return today[kind] >= cap ? 'fair' : 'ok';
}

export function freeLeft(kind: UsageKind): number {
  return Math.max(0, FREE_LIMITS[kind] - useUsageStore.getState().total[kind]);
}
