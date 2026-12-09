import { View } from 'react-native';

import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import type { Answer } from '@/features/journey/types/journey';

interface ChoicesProps<K extends string> {
  label: string;
  options: Record<K, string>;
  value: Answer<K>;
  skip: string;
  onChange: (v: Answer<K>) => void;
}

/** One question with tap-to-pick answers plus a skip answer. */
export function Choices<K extends string>({ label, options, value, skip, onChange }: ChoicesProps<K>) {
  const keys = Object.keys(options) as K[];
  return (
    <View className="gap-2">
      <T weight="semibold" className="text-[16px] text-foreground">
        {label}
      </T>
      <View className="flex-row flex-wrap gap-2">
        {keys.map((k) => (
          <PillButton key={k} label={options[k]} size="sm" tone={value === k ? 'teal' : 'ghost'} onPress={() => onChange(k)} />
        ))}
        <PillButton label={skip} size="sm" tone={value === 'skip' ? 'teal' : 'ghost'} onPress={() => onChange('skip')} />
      </View>
    </View>
  );
}
