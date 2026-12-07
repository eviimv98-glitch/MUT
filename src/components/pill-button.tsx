import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';
import { flip } from '@/lib/i18n/flip';

type PillButtonProps = {
  label: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  arrow?: boolean;
  tone?: 'teal' | 'sage' | 'rose' | 'ghost';
  full?: boolean;
  size?: 'lg' | 'md' | 'sm';
  disabled?: boolean;
};

const TONES = {
  teal: { bg: 'bg-accent', text: 'text-accent-foreground', color: Palette.white },
  sage: { bg: 'bg-sage', text: 'text-accent', color: Palette.teal },
  rose: { bg: 'bg-rose', text: 'text-accent-foreground', color: Palette.white },
  ghost: { bg: 'bg-transparent border border-border', text: 'text-accent', color: Palette.teal },
};

const SIZES = {
  lg: { box: 'h-12 px-6', text: 'text-[15px]', icon: 17 },
  md: { box: 'h-10 px-5', text: 'text-[14px]', icon: 15 },
  sm: { box: 'h-8 px-3.5', text: 'text-[13px]', icon: 13 },
};

/** The rounded teal "View details →" pill from the designs. */
export function PillButton({ label, onPress, icon, arrow, tone = 'teal', full, size = 'md', disabled }: PillButtonProps) {
  const t = TONES[tone];
  const s = SIZES[size];
  return (
    <Pressable onPress={onPress} isDisabled={disabled} className={full ? 'self-stretch' : 'self-start'}>
      <View
        className={cn('rounded-full flex-row items-center justify-center gap-2', s.box, t.bg, disabled ? 'opacity-40' : '')}>
        {icon ? <Ionicons name={icon} size={s.icon} color={t.color} /> : null}
        <T weight="semibold" className={cn(s.text, t.text)}>
          {label}
        </T>
        {arrow ? <Ionicons name="arrow-forward" size={s.icon} color={t.color} style={flip()} /> : null}
      </View>
    </Pressable>
  );
}
