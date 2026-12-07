import { View } from 'react-native';

import { Image } from '@/components/image';
import { T } from '@/components/text';

const MARK = require('../../assets/art/mut-logo.png');
const ICON = require('../../assets/art/mut-icon.png');

/** MUT's own mark (the green "m" route with the pink dot and paper plane) beside the wordmark. */
export function Logo() {
  return (
    <View className="flex-row items-center gap-2.5" accessibilityRole="image" accessibilityLabel="MUT">
      <Image source={MARK} className="w-[57px] h-6" contentFit="contain" />
      <T weight="bold" className="text-[18px] text-accent tracking-widest">
        MUT
      </T>
    </View>
  );
}

/** The app icon as a rounded tile, for the welcome screens. */
export function LogoTile({ size }: { size: number }) {
  return (
    <View className="rounded-3xl overflow-hidden border border-border shadow-sm" style={{ width: size, height: size }}>
      <Image source={ICON} className="w-full h-full" contentFit="cover" accessibilityLabel="MUT" />
    </View>
  );
}
