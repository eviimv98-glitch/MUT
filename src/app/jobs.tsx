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
import { useJobsStore } from '@/features/links/store/jobs-store';
import type { JobKind } from '@/features/links/types/links';
import { europeJobs, jobPortals, workHelp } from '@/features/links/utils/jobs';
import { fadeIn } from '@/lib/motion';
import { getT } from '@/lib/i18n/strings';

const KINDS: JobKind[] = ['all', 'part', 'english'];

export default function JobsScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const kind = useJobsStore((s) => s.kind);
  const setKind = useJobsStore((s) => s.setKind);
  const city = cityName(profile.city);
  const t = getT().jobs;
  const portals = jobPortals(profile.country, profile.city, kind);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={t.jobsIn(city)} subtitle={t.subtitle} />

      <View className="gap-3">
        <T weight="semibold" className="text-[15px] text-accent">
          {t.whatKind}
        </T>
        <Segmented values={KINDS} labels={[t.all, t.partTime, t.english]} value={kind} onChange={setKind} />
        <T className="text-[12px] text-muted">{t.englishHint}</T>
      </View>

      <Animated.View key={kind} entering={fadeIn} className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {t.searchIn(city)}
        </T>
        <Card list>
          {portals.map((p) => (
            <NavRow key={p.name} icon="briefcase-outline" title={p.name} sub={p.sub} onPress={() => WebBrowser.openBrowserAsync(p.url)} />
          ))}
        </Card>
      </Animated.View>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {t.wholeEurope}
        </T>
        <Card list>
          {europeJobs().map((p) => (
            <NavRow key={p.name} icon="globe-outline" title={p.name} sub={p.sub} onPress={() => WebBrowser.openBrowserAsync(p.url)} />
          ))}
        </Card>
      </View>

      <Card>
        <View className="flex-row gap-3">
          <IconCircle name="shield-checkmark-outline" size="sm" tone="rose" />
          <View className="flex-1 gap-1">
            <T weight="semibold" className="text-[15px]">
              {t.avoidScams}
            </T>
            <T className="text-[13px] leading-[18px] text-muted">{t.scamText}</T>
          </View>
        </View>
      </Card>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {t.rightsTitle}
        </T>
        <LinkList links={workHelp(profile.country)} />
      </View>
    </ScrollView>
  );
}
