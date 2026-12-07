import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { PressChevron } from '@/components/list-row';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { formatDate } from '@/features/journey/utils/dates';
import { pick } from '@/lib/i18n/lang-store';

/** Sage chip with the arrival date; opens the arrival-date sheet. */
export function DateChip() {
  const arrival = useJourneyStore((s) => s.profile.arrival);
  return (
    <Pressable onPress={() => router.push('/arrival-date')} accessibilityLabel={pick(`Arrival date ${formatDate(arrival)}`, `Fecha de llegada ${formatDate(arrival)}`)}>
      <View className="h-9 px-3 rounded-full bg-sage flex-row items-center gap-1.5">
        <Ionicons name="airplane" size={14} color={Palette.teal} />
        <T weight="medium" className="text-[13px]">
          {formatDate(arrival)}
        </T>
        <PressChevron size={13} color={Palette.teal} />
      </View>
    </Pressable>
  );
}
