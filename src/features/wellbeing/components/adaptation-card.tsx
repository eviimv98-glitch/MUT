import { View } from 'react-native';

import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { formatShort } from '@/features/journey/utils/dates';
import { openPaywall } from '@/features/premium/utils/gate';
import { useWellbeingStore } from '@/features/wellbeing/store/wellbeing-store';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/strings';

const BAR = ['h-3', 'h-5', 'h-7', 'h-9', 'h-11'];

/** "Your adaptation": how the last weeks felt, and what is already done. */
export function AdaptationCard() {
  const l = useT().local;
  const { isPro } = useSubscription();
  const entries = useWellbeingStore((s) => s.entries);
  const steps = Object.keys(useJourneyStore((s) => s.done)).length;
  const recent = entries.slice(-8);

  return (
    <Card>
      <View className="flex-row items-center gap-3">
        <IconCircle name="leaf-outline" size="sm" tone="rose" />
        <T weight="bold" className="flex-1 text-[17px]">
          {l.adaptationTitle}
        </T>
      </View>
      {isPro ? (
        <>
          {recent.length ? (
            <View className="flex-row items-end gap-2 h-14">
              {recent.map((e) => (
                <View key={e.id} className="flex-1 items-center gap-1" accessibilityLabel={`${formatShort(e.date)}: ${l.moods[e.mood]}`}>
                  <View className={cn('w-full rounded-md', BAR[e.mood], e.mood <= 1 ? 'bg-rose' : 'bg-accent')} />
                </View>
              ))}
            </View>
          ) : (
            <T className="text-[14px] text-muted leading-[19px]">{l.adaptationEmpty}</T>
          )}
          <View className="flex-row gap-4">
            <T weight="medium" className="text-[14px] text-accent">
              {l.stepsDone(steps)}
            </T>
            <T weight="medium" className="text-[14px] text-accent">
              {l.checkinsDone(entries.length)}
            </T>
          </View>
        </>
      ) : (
        <PillButton label={l.lockCTA} icon="lock-closed-outline" size="sm" tone="sage" onPress={() => openPaywall('adaptation', 'plan')} />
      )}
    </Card>
  );
}
