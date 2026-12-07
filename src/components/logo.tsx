import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

type LogoProps = { size?: 'sm' | 'lg' };

/** MUT's mark: a green circle with a white route rising to a small pink destination dot, beside the wordmark. */
export function Logo({ size = 'sm' }: LogoProps) {
  const mark = size === 'lg' ? 48 : 28;
  return (
    <View className={cn('flex-row items-center', size === 'lg' ? 'gap-3' : 'gap-2')} accessibilityRole="image" accessibilityLabel="MUT">
      <Svg width={mark} height={mark} viewBox="0 0 48 48">
        <Circle cx="24" cy="24" r="24" fill={Palette.teal} />
        <Path d="M12 34 C 18 34, 20 24, 26 22 S 32 15, 34 14" stroke={Palette.white} strokeWidth={3.2} strokeLinecap="round" fill="none" />
        <Circle cx="12" cy="34" r="3" fill={Palette.sage} />
        <Circle cx="35" cy="13.5" r="4.2" fill={Palette.warm} />
      </Svg>
      <T weight="bold" className={cn('text-accent tracking-widest', size === 'lg' ? 'text-[36px]' : 'text-[17px]')}>
        MUT
      </T>
    </View>
  );
}
