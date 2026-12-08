import { Switch } from 'heroui-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Card } from '@/components/card';
import { T } from '@/components/text';
import { TaskCard } from '@/features/journey/components/task-card';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { formatShort, relativeLabel } from '@/features/journey/utils/dates';
import { allTasks } from '@/features/journey/utils/schedule';
import { itemIn, itemOut, itemReflow } from '@/lib/motion';
import { getT } from '@/lib/i18n/strings';

export function MyTasks() {
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const essentialsOnly = useJourneyStore((s) => s.essentialsOnly);
  const setEssentialsOnly = useJourneyStore((s) => s.setEssentialsOnly);
  const tasks = allTasks(profile).filter((t) => !essentialsOnly || t.essential);
  const open = tasks.filter((t) => !done[t.id]);
  const finished = tasks.filter((t) => done[t.id]);

  return (
    <View className="gap-4">
      <Card>
        <View className="flex-row items-center gap-3">
          <View className="flex-1 gap-0.5">
            <T weight="medium" className="text-[15px]">
              {getT().plan.onlyTheEssentials}
            </T>
            <T className="text-[13px] text-muted">{getT().plan.hideTheOptionalSteps}</T>
          </View>
          <Switch isSelected={essentialsOnly} onSelectedChange={setEssentialsOnly} accessibilityLabel={getT().plan.onlyTheEssentials} />
        </View>
      </Card>

      <View className="gap-2">
        <T weight="semibold" className="text-[15px]">
          {getT().plan.toDo} · {open.length}
        </T>
        {open.map((t) => (
          <Animated.View key={t.id} entering={itemIn} exiting={itemOut} layout={itemReflow}>
            <TaskCard task={t} done={false} badge={relativeLabel(t.due)} />
          </Animated.View>
        ))}
      </View>

      {finished.length > 0 ? (
        <View className="gap-2">
          <T weight="semibold" className="text-[15px]">
            {getT().plan.done} · {finished.length}
          </T>
          {finished.map((t) => (
            <Animated.View key={t.id} entering={itemIn} exiting={itemOut} layout={itemReflow}>
              <TaskCard task={t} done badge={formatShort(done[t.id])} />
            </Animated.View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
