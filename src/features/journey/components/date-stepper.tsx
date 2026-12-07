import { View } from 'react-native';

import { Card } from '@/components/card';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { addDays, daysBetween, formatDate, todayISO } from '@/features/journey/utils/dates';
import { getT } from '@/lib/i18n/strings';

type DateStepperProps = { value: string; onChange: (iso: string) => void };

function label(iso: string) {
  const d = daysBetween(todayISO(), iso);
  if (d === 0) return getT().journey.today;
  if (d > 0) return getT().journey.inDaysCount(d);
  return getT().journey.daysAgoCount(-d);
}

/** Arrival date picker in the app's own look: big date, day and week steps. */
export function DateStepper({ value, onChange }: DateStepperProps) {
  return (
    <Card>
      <View className="items-center gap-1 py-2">
        <T weight="bold" className="text-[26px] text-accent">
          {formatDate(value)}
        </T>
        <T className="text-[14px] text-muted">{label(value)}</T>
      </View>
      <View className="flex-row justify-center gap-2">
        <PillButton label={getT().journey.k1Week} tone="sage" size="sm" onPress={() => onChange(addDays(value, -7))} />
        <PillButton label={getT().journey.k1Day} tone="sage" size="sm" onPress={() => onChange(addDays(value, -1))} />
        <PillButton label={getT().journey.k1Day2} tone="sage" size="sm" onPress={() => onChange(addDays(value, 1))} />
        <PillButton label={getT().journey.k1Week2} tone="sage" size="sm" onPress={() => onChange(addDays(value, 7))} />
      </View>
      <View className="flex-row justify-center gap-2">
        <PillButton label={getT().journey.k1Month} tone="ghost" size="sm" onPress={() => onChange(addDays(value, -30))} />
        <PillButton label={getT().journey.today} tone="ghost" size="sm" onPress={() => onChange(todayISO())} />
        <PillButton label={getT().journey.k1Month2} tone="ghost" size="sm" onPress={() => onChange(addDays(value, 30))} />
      </View>
    </Card>
  );
}
