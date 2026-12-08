import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Card } from '@/components/card';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { Resource } from '@/features/resources/utils/resources';
import { priceLabel, resourceDescription, resourceName } from '@/features/resources/utils/resource-text';
import { getT, tongueLabel } from '@/lib/i18n/strings';
import { itemIn, itemOut, itemReflow } from '@/lib/motion';

/** One organisation in a resources category; reads only its own saved flag from the store. */
export function ResourceCard({ r }: { r: Resource }) {
  const isSaved = useJourneyStore((s) => s.saved.includes(r.id));
  const toggleSaved = useJourneyStore((s) => s.toggleSaved);
  return (
    <Animated.View key={r.id} entering={itemIn} exiting={itemOut} layout={itemReflow}>
      <Card>
        <View className="flex-row items-start gap-2">
          <View className="flex-1 gap-1">
      <View className="flex-row items-center gap-1.5">
        <T weight="semibold" className="text-[15px] text-accent shrink">
          {resourceName(r)}
        </T>
        {r.verified ? <Ionicons name="checkmark-circle" size={14} color={Palette.teal} /> : null}
      </View>
      <T className="text-[13px] leading-[17px] text-muted">{resourceDescription(r)}</T>
          </View>
          <Pressable onPress={() => toggleSaved(r.id)} accessibilityLabel={isSaved ? getT().resources.unsave : getT().resources.save} accessibilityState={{ selected: isSaved }}>
      <View className="w-9 h-9 items-center justify-center">
        <Ionicons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={18} color={Palette.teal} />
      </View>
          </Pressable>
        </View>
        <View className="flex-row flex-wrap gap-1.5">
          <Tag label={priceLabel(r.price)} />
          {r.online ? <Tag label={getT().resources.online} /> : null}
          <Tag label={r.country === 'eu' ? getT().resources.allEu : getT().resources.local} />
          <Tag label={r.languages.slice(0, 3).map(tongueLabel).join(' · ')} />
        </View>
        <View className="flex-row gap-2">
          {r.url ? <PillButton label={getT().resources.open} icon="open-outline" size="sm" onPress={() => WebBrowser.openBrowserAsync(r.url!)} /> : null}
          {r.phone ? (
      <PillButton label={getT().resources.call(r.phone)} icon="call-outline" size="sm" tone="sage" onPress={() => Linking.openURL(`tel:${r.phone!.replace(/\s/g, '')}`)} />
          ) : null}
        </View>
      </Card>
    </Animated.View>);
}

function Tag({ label }: { label: string }) {
  return (
    <View className="h-6 px-2.5 rounded-full bg-sage/70 justify-center">
      <T className="text-[12px]">{label}</T>
    </View>
  );
}
