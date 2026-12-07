import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { pick } from '@/lib/i18n/lang-store';

/** The discreet SOS pill floating above the tab bar on every tab. */
export function SosFab() {
  const insets = useSafeAreaInsets();
  const bottom = insets.bottom + (Platform.OS === 'ios' ? 66 : 92);
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', right: 18, bottom }}>
      <Pressable onPress={() => router.push('/sos')} accessibilityLabel={pick('SOS, get help now', 'SOS, pide ayuda ahora')}>
        <View className="h-9 px-3.5 rounded-full bg-rose flex-row items-center gap-1.5 shadow-md">
          <Ionicons name="call" size={13} color={Palette.white} />
          <T weight="bold" className="text-[14px] text-accent-foreground tracking-wide">
            SOS
          </T>
        </View>
      </Pressable>
    </View>
  );
}
