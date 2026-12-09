import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Card } from '@/components/card';
import { DateChip } from '@/components/date-chip';
import { HeroCard } from '@/components/hero-card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { PillSwitch } from '@/components/pill-switch';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { DeadlinesStrip } from '@/features/deadlines/components/deadlines-strip';
import { ByTopic } from '@/features/journey/components/by-topic';
import { MyTasks } from '@/features/journey/components/my-tasks';
import { Timeline } from '@/features/journey/components/timeline';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { cityName } from '@/features/journey/utils/countries';
import { allTasks } from '@/features/journey/utils/schedule';
import { openPaywall } from '@/features/premium/utils/gate';
import { AdaptationCard } from '@/features/wellbeing/components/adaptation-card';
import { getT, useT } from '@/lib/i18n/strings';

type View3 = 'timeline' | 'topic' | 'mine';

export default function PlanScreen() {
  const [mode, setMode] = useState<View3>('timeline');
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const l = useT().local;
  const { isPro } = useSubscription();
  const tasks = allTasks(profile);
  const milestone = tasks.find((t) => t.essential && !done[t.id]);
  const lockedLeft = tasks.filter((t) => t.phase !== 'before' && !done[t.id]).length;
  const place = profile.place || cityName(profile.city);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-4">
      <ScreenHeader title={getT().plan.yourPlan} subtitle={getT().plan.fromTodayTo12} right={<DateChip />} />
      <DeadlinesStrip />
      {isPro ? null : (
        <Card>
          <View className="flex-row items-center gap-3">
            <IconCircle name="lock-closed-outline" size="sm" tone="rose" />
            <T weight="bold" className="flex-1 text-[17px] leading-[22px]">
              {l.lockTitle(lockedLeft, place)}
            </T>
          </View>
          <T className="text-[14px] text-muted leading-[19px]">{l.lockSub}</T>
          <PillButton label={l.lockCTA} icon="sparkles" full onPress={() => openPaywall('plan', 'plan')} />
        </Card>
      )}
      <PillSwitch
        value={mode}
        onChange={setMode}
        options={[
          { key: 'timeline', label: getT().plan.timeline },
          { key: 'topic', label: getT().plan.byTopic },
          { key: 'mine', label: getT().plan.myTasks },
        ]}
      />
      {milestone ? (
        <HeroCard art="plan">
          <View className="flex-row items-center gap-2">
            <IconCircle name="calendar-outline" size="sm" />
            <T className="text-[14px] text-muted">{getT().plan.nextMilestone}</T>
          </View>
          <T weight="bold" className="text-[21px] leading-[26px]" numberOfLines={3}>
            {milestone.title}
          </T>
          <T className="text-[14px] text-muted leading-[18px]" numberOfLines={3}>
            {milestone.sub}
          </T>
          <PillButton label={getT().plan.seeChecklist} arrow onPress={() => router.push(`/task/${milestone.id}`)} />
        </HeroCard>
      ) : null}
      {mode === 'timeline' ? <Timeline /> : null}
      {mode === 'topic' ? <ByTopic /> : null}
      {mode === 'mine' ? <MyTasks /> : null}
      <AdaptationCard />
    </ScrollView>
  );
}
