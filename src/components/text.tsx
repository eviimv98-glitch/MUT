import { Text, type TextProps } from 'react-native';

import { cn } from '@/lib/cn';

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

/** The app's text: DM Sans in the chosen weight, ink green by default. */
export function T({ weight = 'regular', className, ...rest }: TProps) {
  return <Text {...rest} className={cn('text-foreground text-[14px]', className, WEIGHTS[weight])} />;
}
