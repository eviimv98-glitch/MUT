import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

type IconCircleProps = {
  name: keyof typeof Ionicons.glyphMap;
  size?: 'sm' | 'md';
  tone?: 'sage' | 'teal' | 'rose' | 'warm';
};

const TONES = {
  sage: { bg: 'bg-sage', color: Palette.teal },
  teal: { bg: 'bg-accent', color: Palette.white },
  rose: { bg: 'bg-rose-soft', color: Palette.rose },
  warm: { bg: 'bg-sand', color: Palette.warm },
};

export function IconCircle({ name, size = 'md', tone = 'sage' }: IconCircleProps) {
  const t = TONES[tone];
  const dim = size === 'md' ? 'w-10 h-10' : 'w-8 h-8';
  return (
    <View className={cn('rounded-full items-center justify-center', dim, t.bg)}>
      <Ionicons name={name} size={size === 'md' ? 19 : 16} color={t.color} />
    </View>
  );
}
