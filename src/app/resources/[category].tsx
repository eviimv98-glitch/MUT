import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Pressable } from '@/components/pressable';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { NavRow } from '@/components/nav-row';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { cityName } from '@/features/journey/utils/countries';
import { ResourceCard } from '@/features/resources/components/resource-card';
import { CATEGORIES, RESOURCES, type CategoryID } from '@/features/resources/utils/resources';
import { categoryLabel, categorySub } from '@/features/resources/utils/resource-text';
import { cn } from '@/lib/cn';
import { getT, tongueLabel } from '@/lib/i18n/strings';

type Filter = 'online' | 'low' | 'lang';

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: CategoryID }>();
  const profile = useJourneyStore((s) => s.profile);
  const [filters, setFilters] = useState<Filter[]>([]);
  const cat = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];
  const toggle = (f: Filter) => setFilters((x) => (x.includes(f) ? x.filter((y) => y !== f) : [...x, f]));

  const items = RESOURCES.filter((r) => r.category === cat.id && (r.country === 'eu' || r.country === profile.country))
    .filter((r) => !filters.includes('online') || r.online)
    .filter((r) => !filters.includes('low') || r.price !== 'Paid')
    .filter((r) => !filters.includes('lang') || r.languages.includes(profile.motherTongue));

  const chips: { key: Filter; label: string }[] = [
    { key: 'online', label: getT().resources.online },
    { key: 'low', label: getT().resources.freeOrLowCost },
    { key: 'lang', label: getT().resources.speaks(tongueLabel(profile.motherTongue)) },
  ];

  return (
    <FlatList
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4"
      data={items}
      keyExtractor={(r) => r.id}
      renderItem={({ item }) => <ResourceCard r={item} />}
      initialNumToRender={6}
      windowSize={7}
      removeClippedSubviews
      ListHeaderComponentClassName="gap-4"
      ListHeaderComponent={
        <>
          <BackHeader />
          <ScreenHeader title={categoryLabel(cat.id, cat.label)} subtitle={categorySub(cat.id, cat.sub)} />
          {cat.id === 'housing' ? (
            <Card list>
              <NavRow icon="search-outline" iconTone="teal" title={getT().local.searchHome(profile.place || cityName(profile.city))} sub={getT().local.searchSub} onPress={() => router.push('/search/housing')} />
            </Card>
          ) : null}
          {cat.id === 'health' || cat.id === 'mental' ? (
            <Card list>
              <NavRow icon="medkit-outline" iconTone="teal" title={getT().local.officesTitle} sub={getT().local.officesSub(profile.place || cityName(profile.city))} onPress={() => router.push('/offices')} />
            </Card>
          ) : null}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5" contentContainerClassName="px-5 gap-2">
            {chips.map((c) => {
              const on = filters.includes(c.key);
              return (
                <Pressable key={c.key} onPress={() => toggle(c.key)} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
                  <View className={cn('h-8 px-3.5 rounded-full items-center justify-center border', on ? 'bg-accent border-accent' : 'bg-surface border-border')}>
                    <T weight="medium" className={cn('text-[13px]', on ? 'text-accent-foreground' : 'text-accent')}>
                      {c.label}
                    </T>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
          {items.length === 0 ? (
            <Card>
              <T className="text-[14px]">{getT().resources.nothingMatchesTheseFilters}</T>
              <T className="text-[13px] text-muted">{getT().resources.tryRemovingOneWe}</T>
            </Card>
          ) : null}
        </>
      }
    />
  );
}
