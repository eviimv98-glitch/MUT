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
import { pick } from '@/lib/i18n/lang-store';


type View3 = 'timeline' | 'topic' | 'mine';

export default function PlanScreen() {
  const [mode, setMode] = useState<View3>('timeline');
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const milestone = allTasks(profile).find((t) => t.essential && !done[t.id]);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-4">
      <ScreenHeader title={pick('Your plan', 'Tu plan')} subtitle={pick('From today to 12 months after arrival', 'Desde hoy hasta 12 meses después de llegar')} right={<DateChip />} />
      <PillSwitch
        value={mode}
        onChange={setMode}
        options={[
          { key: 'timeline', label: pick('Timeline', 'Etapas') },
          { key: 'topic', label: pick('By topic', 'Por tema') },
          { key: 'mine', label: pick('My tasks', 'Mis tareas') },
        ]}
      />
      {milestone ? (
        <HeroCard art="plan">
          <View className="flex-row items-center gap-2">
            <IconCircle name="calendar-outline" size="sm" />
            <T className="text-[14px] text-muted">{pick('Next milestone', 'Próximo hito')}</T>
          </View>
          <T weight="bold" className="text-[21px] leading-[26px]" numberOfLines={3}>
            {milestone.title}
          </T>
          <T className="text-[14px] text-muted leading-[18px]" numberOfLines={3}>
            {milestone.sub}
          </T>
          <PillButton label={pick('See checklist', 'Ver lista')} arrow onPress={() => router.push(`/task/${milestone.id}`)} />
        </HeroCard>
      ) : null}
      {mode === 'timeline' ? <Timeline /> : null}
      {mode === 'topic' ? <ByTopic /> : null}
      {mode === 'mine' ? <MyTasks /> : null}
    </ScrollView>
  );
}
