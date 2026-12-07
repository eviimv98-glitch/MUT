import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { cn } from '@/lib/cn';

type PillSwitchProps<K extends string> = {
  options: { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
};

/** The sage track with a teal selected pill, as drawn on the Plan screen. */
export function PillSwitch<K extends string>({ options, value, onChange }: PillSwitchProps<K>) {
  return (
    <View className="flex-row rounded-full bg-sage/50 p-1" accessibilityRole="tablist">
      {options.map((o) => (
        <Pressable
          key={o.key}
          onPress={() => onChange(o.key)}
          className="flex-1"
          accessibilityRole="tab"
          accessibilityState={{ selected: o.key === value }}>
          <View className={cn('h-9 rounded-full items-center justify-center', o.key === value ? 'bg-accent' : '')}>
            <T weight="medium" className={cn('text-[14px]', o.key === value ? 'text-accent-foreground' : 'text-muted')}>
              {o.label}
            </T>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
