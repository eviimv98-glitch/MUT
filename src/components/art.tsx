import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Palette } from '@/constants/theme';

export type ArtKind = 'home' | 'plan' | 'community' | 'meet' | 'help' | 'rest' | 'welcome' | 'ready';

const ICONS: Record<ArtKind, keyof typeof Ionicons.glyphMap> = {
  home: 'airplane',
  plan: 'map',
  community: 'chatbubbles',
  meet: 'people',
  help: 'heart',
  rest: 'leaf',
  welcome: 'compass',
  ready: 'checkmark-done',
};

type ArtProps = { kind: ArtKind; size: number };

/** Soft overlapping green shapes with one small pink dot with one symbol in the middle: the app's illustration. */
export function Art({ kind, size }: ArtProps) {
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Circle cx="58" cy="44" r="36" fill={Palette.sage} opacity={0.6} />
        <Circle cx="38" cy="62" r="28" fill={Palette.sage} />
        <Path d="M20 70 C 34 46, 56 38, 84 30 C 72 54, 50 70, 20 70 Z" fill={Palette.sageStrong} opacity={0.55} />
        <Circle cx="80" cy="74" r="6" fill={Palette.warm} opacity={0.8} />
        <Circle cx="22" cy="28" r="3.5" fill={Palette.sageStrong} opacity={0.7} />
      </Svg>
      <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
        <View
          style={{
            width: size * 0.42,
            height: size * 0.42,
            borderRadius: size,
            backgroundColor: Palette.teal,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Ionicons name={ICONS[kind]} size={size * 0.2} color={Palette.white} />
        </View>
      </View>
    </View>
  );
}
