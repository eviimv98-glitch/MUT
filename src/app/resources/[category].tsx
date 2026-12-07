import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { CATEGORIES, RESOURCES, type CategoryID } from '@/features/resources/utils/resources';
import { cn } from '@/lib/cn';
import { fadeIn, fadeOut, reflow } from '@/lib/motion';

type Filter = 'online' | 'low' | 'lang';

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: CategoryID }>();
  const profile = useJourneyStore((s) => s.profile);
  const saved = useJourneyStore((s) => s.saved);
  const toggleSaved = useJourneyStore((s) => s.toggleSaved);
  const [filters, setFilters] = useState<Filter[]>([]);
  const cat = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];
  const toggle = (f: Filter) => setFilters((x) => (x.includes(f) ? x.filter((y) => y !== f) : [...x, f]));

  const items = RESOURCES.filter((r) => r.category === cat.id && (r.country === 'eu' || r.country === profile.country))
    .filter((r) => !filters.includes('online') || r.online)
    .filter((r) => !filters.includes('low') || r.price !== 'Paid')
    .filter((r) => !filters.includes('lang') || r.languages.includes(profile.motherTongue));

  const chips: { key: Filter; label: string }[] = [
    { key: 'online', label: 'Online' },
    { key: 'low', label: 'Free or low cost' },
    { key: 'lang', label: `Speaks ${profile.motherTongue}` },
  ];

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4">
      <BackHeader />
      <ScreenHeader title={cat.label} subtitle={cat.sub} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5" contentContainerClassName="px-5 gap-2">
        {chips.map((c) => {
          const on = filters.includes(c.key);
          return (
            <Pressable key={c.key} onPress={() => toggle(c.key)} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
              <View className={cn('h-8 px-3.5 rounded-full items-center justify-center border', on ? 'bg-accent border-accent' : 'bg-surface border-border')}>
                <T weight="medium" className={cn('text-[12px]', on ? 'text-accent-foreground' : 'text-accent')}>
                  {c.label}
                </T>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
      {items.length === 0 ? (
        <Card>
          <T className="text-[14px]">Nothing matches these filters yet.</T>
          <T className="text-[12px] text-muted">Try removing one. We add new places every month.</T>
        </Card>
      ) : null}
      {items.map((r) => {
        const isSaved = saved.includes(r.id);
        return (
          <Animated.View key={r.id} entering={fadeIn} exiting={fadeOut} layout={reflow}>
            <Card>
              <View className="flex-row items-start gap-2">
                <View className="flex-1 gap-1">
                  <View className="flex-row items-center gap-1.5">
                    <T weight="semibold" className="text-[15px] text-accent shrink">
                      {r.name}
                    </T>
                    {r.verified ? <Ionicons name="checkmark-circle" size={14} color={Palette.teal} /> : null}
                  </View>
                  <T className="text-[12px] leading-[17px] text-muted">{r.description}</T>
                </View>
                <Pressable onPress={() => toggleSaved(r.id)} accessibilityLabel={isSaved ? 'Unsave' : 'Save'} accessibilityState={{ selected: isSaved }}>
                  <View className="w-9 h-9 items-center justify-center">
                    <Ionicons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={18} color={Palette.teal} />
                  </View>
                </Pressable>
              </View>
              <View className="flex-row flex-wrap gap-1.5">
                <Tag label={r.price} />
                {r.online ? <Tag label="Online" /> : null}
                <Tag label={r.country === 'eu' ? 'All EU' : 'Local'} />
                <Tag label={r.languages.slice(0, 3).join(' · ')} />
              </View>
              <View className="flex-row gap-2">
                {r.url ? <PillButton label="Open" icon="open-outline" size="sm" onPress={() => WebBrowser.openBrowserAsync(r.url!)} /> : null}
                {r.phone ? (
                  <PillButton label={`Call ${r.phone}`} icon="call-outline" size="sm" tone="sage" onPress={() => Linking.openURL(`tel:${r.phone!.replace(/\s/g, '')}`)} />
                ) : null}
              </View>
            </Card>
          </Animated.View>
        );
      })}
    </ScrollView>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <View className="h-6 px-2.5 rounded-full bg-sage/70 justify-center">
      <T className="text-[11px]">{label}</T>
    </View>
  );
}
