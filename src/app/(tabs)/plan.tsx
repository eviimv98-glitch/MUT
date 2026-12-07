import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { DateChip } from '@/components/date-chip';
import { HeroCard } from '@/components/hero-card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { PillSwitch } from '@/components/pill-switch';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { ByTopic } from '@/features/journey/components/by-topic';
import { MyTasks } from '@/features/journey/components/my-tasks';
import { Timeline } from '@/features/journey/components/timeline';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { allTasks } from '@/features/journey/utils/schedule';

const ART = require('@/assets/art/bird-plan.png');

type View3 = 'timeline' | 'topic' | 'mine';

export default function PlanScreen() {
  const [mode, setMode] = useState<View3>('timeline');
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const milestone = allTasks(profile).find((t) => t.essential && !done[t.id]);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-4">
      <ScreenHeader title="Your plan" subtitle="From today to 12 months after arrival" right={<DateChip />} />
      <PillSwitch
        value={mode}
        onChange={setMode}
        options={[
          { key: 'timeline', label: 'Timeline' },
          { key: 'topic', label: 'By topic' },
          { key: 'mine', label: 'My tasks' },
        ]}
      />
      {milestone ? (
        <HeroCard art={ART} artAspect={518 / 425} artShare={0.5}>
          <View className="flex-row items-center gap-2">
            <IconCircle name="calendar-outline" size="sm" />
            <T className="text-[13px] text-muted">Next milestone</T>
          </View>
          <T weight="bold" className="text-[21px] leading-[26px]" numberOfLines={3}>
            {milestone.title}
          </T>
          <T className="text-[13px] text-muted leading-[18px]" numberOfLines={3}>
            {milestone.sub}
          </T>
          <PillButton label="See checklist" arrow onPress={() => router.push(`/task/${milestone.id}`)} />
        </HeroCard>
      ) : null}
      {mode === 'timeline' ? <Timeline /> : null}
      {mode === 'topic' ? <ByTopic /> : null}
      {mode === 'mine' ? <MyTasks /> : null}
    </ScrollView>
  );
}
