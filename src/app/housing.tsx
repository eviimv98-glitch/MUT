import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { NavRow } from '@/components/nav-row';
import { ScreenHeader } from '@/components/screen-header';
import { Segmented } from '@/components/segmented';
import { T } from '@/components/text';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { cityName } from '@/features/journey/utils/countries';
import { LinkList } from '@/features/links/components/link-list';
import { useHousingStore } from '@/features/links/store/housing-store';
import type { Budget, HousingType } from '@/features/links/types/links';
import { housingHelp, housingPortals } from '@/features/links/utils/links';
import { fadeIn } from '@/lib/motion';
import { getT } from '@/lib/i18n/strings';

const TYPES: HousingType[] = ['room', 'flat', 'short'];
const BUDGETS = ['500', '800', '1200', '0'] as const;

export default function HousingScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const type = useHousingStore((s) => s.type);
  const budget = useHousingStore((s) => s.budget);
  const setType = useHousingStore((s) => s.setType);
  const setBudget = useHousingStore((s) => s.setBudget);
  const city = cityName(profile.city);
  const portals = housingPortals(profile.country, profile.city, type, budget);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={getT().housing.findAHomeIn(city)} subtitle={getT().housing.realListingsOnTrusted} />

      <View className="gap-3">
        <T weight="semibold" className="text-[15px] text-accent">
          {getT().housing.whatAreYouLooking}
        </T>
        <Segmented values={TYPES} labels={[getT().housing.room, getT().housing.flat, getT().housing.byMonths]} value={type} onChange={setType} />
        <T weight="semibold" className="text-[15px] text-accent">
          {getT().housing.maximumPerMonth}
        </T>
        <Segmented values={BUDGETS} labels={['500 €', '800 €', '1.200 €', getT().housing.any]} value={String(budget) as (typeof BUDGETS)[number]} onChange={(v) => setBudget(Number(v) as Budget)} />
        <T className="text-[12px] text-muted">{getT().housing.weRememberYourChoice}</T>
      </View>

      <Animated.View key={type + budget} entering={fadeIn} className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {getT().housing.searchIn(city)}
        </T>
        <Card list>
          {portals.map((p) => (
            <NavRow key={p.name} icon="home-outline" title={p.name} sub={p.sub} onPress={() => WebBrowser.openBrowserAsync(p.url)} />
          ))}
        </Card>
      </Animated.View>

      <Card>
        <View className="flex-row gap-3">
          <IconCircle name="shield-checkmark-outline" size="sm" tone="rose" />
          <View className="flex-1 gap-1">
            <T weight="semibold" className="text-[15px]">
              {getT().housing.avoidScams}
            </T>
            <T className="text-[13px] leading-[18px] text-muted">
              {getT().housing.neverPayADeposit}
            </T>
          </View>
        </View>
      </Card>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {getT().housing.problemsWithYourRent}
        </T>
        <LinkList links={housingHelp(profile.country)} />
        <Card list>
          <NavRow icon="book-outline" title={getT().housing.tenantRightsAndMore} onPress={() => router.push('/resources/housing')} />
        </Card>
      </View>
    </ScrollView>
  );
}
