import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { openDeadlines, useDeadlinesStore } from '@/features/deadlines/store/deadlines-store';
import { daysBetween, formatShort, todayISO } from '@/features/journey/utils/dates';
import { useT } from '@/lib/i18n/strings';

/** "My deadlines": letters with a date, soonest first. Hidden when there are none. */
export function DeadlinesStrip() {
  const l = useT().local;
  const items = openDeadlines(useDeadlinesStore((s) => s.items));
  if (!items.length) return null;

  return (
    <View className="gap-2">
      <T weight="semibold" className="text-[17px] text-accent" accessibilityRole="header">
        {l.deadlinesTitle}
      </T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
        {items.map((d) => {
          const left = daysBetween(todayISO(), d.date);
          return (
            <Pressable key={d.id} onPress={() => router.push(`/deadline/${d.id}`)} accessibilityRole="button" accessibilityLabel={d.title}>
              <View className={left <= 3 ? 'w-48 gap-1 rounded-2xl p-3 bg-rose-soft' : 'w-48 gap-1 rounded-2xl p-3 bg-sage'}>
                <View className="flex-row items-center gap-1.5">
                  <Ionicons name="calendar" size={14} color={left <= 3 ? Palette.rose : Palette.teal} />
                  <T weight="medium" className={left <= 3 ? 'text-[12px] text-rose' : 'text-[12px] text-accent'}>
                    {formatShort(d.date)} · {l.daysLeft(left)}
                  </T>
                </View>
                <T weight="semibold" numberOfLines={2} className="text-[14px] leading-[19px]">
                  {d.title}
                </T>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
