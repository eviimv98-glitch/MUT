import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

type OptionRowProps = { label: string; sub?: string; selected: boolean; onPress: () => void; check?: boolean };

/** A selectable choice: off-white pill row that turns sage with a teal check. */
export function OptionRow({ label, sub, selected, onPress, check }: OptionRowProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole={check ? 'checkbox' : 'radio'} accessibilityState={{ checked: selected }}>
      <View
        className={cn(
          'flex-row items-center gap-3 px-4 py-3.5 rounded-2xl border',
          selected ? 'bg-sage border-sage-strong' : 'bg-surface border-border',
        )}>
        <View className="flex-1 gap-0.5">
          <T weight="medium" className="text-[15px]">
            {label}
          </T>
          {sub ? <T className="text-[12px] text-muted">{sub}</T> : null}
        </View>
        <View
          className={cn(
            'w-6 h-6 items-center justify-center border',
            check ? 'rounded-md' : 'rounded-full',
            selected ? 'bg-accent border-accent' : 'border-sage-strong',
          )}>
          {selected ? <Ionicons name="checkmark" size={14} color={Palette.white} /> : null}
        </View>
      </View>
    </Pressable>
  );
}
