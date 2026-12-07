import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { PressChevron } from '@/components/list-row';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useT } from '@/lib/i18n/strings';

/** The big, easy-to-find door to the assistant on Home and Help. */
export function AssistantEntry() {
  const a = useT().assistant;
  return (
    <Pressable onPress={() => router.push('/assistant')} accessibilityRole="button" accessibilityLabel={a.openLabel}>
      <View className="flex-row items-center gap-4 rounded-3xl bg-rose-soft border border-rose/20 px-4 py-4">
        <View className="w-12 h-12 rounded-full bg-rose items-center justify-center">
          <Ionicons name="chatbubble-ellipses" size={22} color={Palette.white} />
        </View>
        <View className="flex-1 gap-0.5">
          <T weight="bold" className="text-[17px] text-foreground">
            {a.openLabel}
          </T>
          <T className="text-[13px] leading-[17px] text-muted">{a.openSub}</T>
          <View className="flex-row items-center gap-3 pt-1">
            <Ionicons name="mic" size={15} color={Palette.rose} />
            <Ionicons name="camera" size={15} color={Palette.rose} />
            <Ionicons name="volume-high" size={15} color={Palette.rose} />
          </View>
        </View>
        <PressChevron color={Palette.rose} />
      </View>
    </Pressable>
  );
}
