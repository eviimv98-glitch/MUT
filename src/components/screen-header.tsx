import type { ReactNode } from 'react';
import { View } from 'react-native';

import { T } from '@/components/text';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
};

export function ScreenHeader({ title, subtitle, right }: ScreenHeaderProps) {
  return (
    <View className="flex-row items-start justify-between gap-3">
      <View className="flex-1 gap-0.5">
        <T weight="bold" className="text-[28px] leading-[34px] text-accent" accessibilityRole="header">
          {title}
        </T>
        {subtitle ? <T className="text-[14px] text-muted leading-[19px]">{subtitle}</T> : null}
      </View>
      {right ? <View className="pt-1">{right}</View> : null}
    </View>
  );
}
