import { View } from 'react-native';

import { PressChevron } from '@/components/list-row';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';

type SectionHeaderProps = {
  title: string;
  action?: string;
  onAction?: () => void;
  pill?: boolean;
};

export function SectionHeader({ title, action, onAction, pill }: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <T weight="semibold" className="text-[20px] text-accent" accessibilityRole="header">
        {title}
      </T>
      {action && onAction ? (
        <Pressable onPress={onAction}>
          <View className={pill ? 'h-8 px-3 rounded-full bg-sage flex-row items-center gap-1' : 'flex-row items-center gap-1 h-8'}>
            <T weight="medium" className="text-[13px]">
              {action}
            </T>
            <PressChevron size={13} color={Palette.teal} />
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}
