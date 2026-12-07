import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import type { ReactNode } from 'react';

import { IconCircle } from '@/components/icon-circle';
import { PressChevron } from '@/components/list-row';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';

type NavRowProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  iconTone?: 'sage' | 'teal' | 'rose' | 'warm';
  left?: ReactNode;
  title: string;
  sub?: string;
  badge?: string;
  done?: boolean;
  onPress: () => void;
};

/** A tappable row as drawn in the designs: sage icon circle, title, grey line, pill, chevron. */
export function NavRow({ icon, iconTone, left, title, sub, badge, done, onPress }: NavRowProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={title}>
      <View className="flex-row items-center gap-3 py-3.5">
        {left ?? (icon ? <IconCircle name={done ? 'checkmark' : icon} tone={done ? 'teal' : iconTone} /> : null)}
        <View className="flex-1 gap-0.5">
          <T weight="medium" className={done ? 'text-[15px] text-muted line-through' : 'text-[15px]'} numberOfLines={2}>
            {title}
          </T>
          {sub ? (
            <T className="text-[13px] text-muted leading-[16px]" numberOfLines={2}>
              {sub}
            </T>
          ) : null}
        </View>
        {badge ? (
          <View className="px-2.5 h-6 rounded-full bg-sage items-center justify-center">
            <T weight="medium" className="text-[12px]">
              {badge}
            </T>
          </View>
        ) : null}
        <PressChevron size={16} color={Palette.muted} />
      </View>
    </Pressable>
  );
}
