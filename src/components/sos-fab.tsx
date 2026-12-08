import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { isRTLLang } from '@/lib/i18n/direction';
import { getT } from '@/lib/i18n/strings';

/** The discreet SOS pill floating above the tab bar on every tab. */
export function SosFab() {
  const insets = useSafeAreaInsets();
  const bottom = insets.bottom + (Platform.OS === 'ios' ? 66 : 92);
  // In Arabic, row text sits on the right, so the pill moves to the left edge over the chevrons.
  const side = isRTLLang() ? { left: 18 } : { right: 18 };
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', bottom, ...side }}>
      <Pressable onPress={() => router.push('/sos')} accessibilityLabel={getT().sos.sosGetHelpNow}>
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
