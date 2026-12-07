import { View } from 'react-native';

import { Card } from '@/components/card';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { addDays, daysBetween, formatDate, todayISO } from '@/features/journey/utils/dates';
import { pick } from '@/lib/i18n/lang-store';

type DateStepperProps = { value: string; onChange: (iso: string) => void };

function label(iso: string) {
  const d = daysBetween(todayISO(), iso);
  if (d === 0) return pick('Today', 'Hoy');
  if (d > 0) return pick(`In ${d} day${d === 1 ? '' : 's'}`, `En ${d} día${d === 1 ? '' : 's'}`);
  return pick(`${-d} day${d === -1 ? '' : 's'} ago`, `Hace ${-d} día${d === -1 ? '' : 's'}`);
}

/** Arrival date picker in the app's own look: big date, day and week steps. */
export function DateStepper({ value, onChange }: DateStepperProps) {
  return (
    <Card>
      <View className="items-center gap-1 py-2">
        <T weight="bold" className="text-[26px] text-accent">
          {formatDate(value)}
        </T>
        <T className="text-[13px] text-muted">{label(value)}</T>
      </View>
      <View className="flex-row justify-center gap-2">
        <PillButton label={pick('−1 week', '−1 semana')} tone="sage" size="sm" onPress={() => onChange(addDays(value, -7))} />
        <PillButton label={pick('−1 day', '−1 día')} tone="sage" size="sm" onPress={() => onChange(addDays(value, -1))} />
        <PillButton label={pick('+1 day', '+1 día')} tone="sage" size="sm" onPress={() => onChange(addDays(value, 1))} />
        <PillButton label={pick('+1 week', '+1 semana')} tone="sage" size="sm" onPress={() => onChange(addDays(value, 7))} />
      </View>
      <View className="flex-row justify-center gap-2">
        <PillButton label={pick('−1 month', '−1 mes')} tone="ghost" size="sm" onPress={() => onChange(addDays(value, -30))} />
        <PillButton label={pick('Today', 'Hoy')} tone="ghost" size="sm" onPress={() => onChange(todayISO())} />
        <PillButton label={pick('+1 month', '+1 mes')} tone="ghost" size="sm" onPress={() => onChange(addDays(value, 30))} />
      </View>
    </Card>
  );
}
