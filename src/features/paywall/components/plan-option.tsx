import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

type PlanOptionProps = {
  selected: boolean;
  onPress: () => void;
  title: string;
  price: string;
  trial?: string;
  note?: string;
  badge?: string;
  save?: string;
};

export function PlanOption({ selected, onPress, title, price, trial, note, badge, save }: PlanOptionProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ selected }}>
      <View
        className={cn(
          'rounded-3xl p-4 gap-2 border-2',
          selected ? 'border-accent bg-surface' : 'border-border bg-surface',
        )}>
        {badge ? (
          <View className="flex-row items-center gap-2">
            <View className="rounded-full bg-rose px-3 py-1">
              <T weight="semibold" className="text-[12px] text-accent-foreground">
                {badge}
              </T>
            </View>
            {save ? (
              <View className="rounded-full bg-sage px-3 py-1">
                <T weight="semibold" className="text-[12px] text-accent">
                  {save}
                </T>
              </View>
            ) : null}
          </View>
        ) : null}
        <View className="flex-row items-center gap-3">
          <Ionicons
            name={selected ? 'checkmark-circle' : 'ellipse-outline'}
            size={24}
            color={selected ? Palette.teal : Palette.sageStrong}
          />
          <View className="flex-1 gap-0.5">
            <T weight="semibold" className="text-[15px] text-muted">
              {title}
            </T>
            <T weight="bold" className="text-[20px] text-foreground">
              {price}
            </T>
            {note ? <T className="text-[13px] text-accent">{note}</T> : null}
          </View>
        </View>
        {trial ? <T className="text-[13px] leading-[17px] text-muted">{trial}</T> : null}
      </View>
    </Pressable>
  );
}
