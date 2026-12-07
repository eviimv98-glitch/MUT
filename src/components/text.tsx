import { Text, type TextProps } from 'react-native';

import { cn } from '@/lib/cn';
import { isRTLLang } from '@/lib/i18n/direction';

const WEIGHTS = {
  regular: 'font-dm',
  medium: 'font-dm-medium',
  semibold: 'font-dm-semibold',
  bold: 'font-dm-bold',
} as const;

type TProps = TextProps & {
  weight?: keyof typeof WEIGHTS;
  className?: string;
};

const RTL_TEXT = { writingDirection: 'rtl' } as const;

/** The app's text: DM Sans in the chosen weight, ink green by default. */
export function T({ weight = 'regular', className, style, ...rest }: TProps) {
  // iOS aligns "natural" text by writing direction, not by the layout direction.
  return <Text {...rest} style={isRTLLang() ? [RTL_TEXT, style] : style} className={cn('text-foreground text-[14px]', className, WEIGHTS[weight])} />;
}
