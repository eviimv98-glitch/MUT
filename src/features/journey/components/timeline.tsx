import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { TaskCard } from '@/features/journey/components/task-card';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { PHASES } from '@/features/journey/utils/plan-data';
import { allTasks, currentPhase, phaseStatus, phaseTitle, type PhaseStatus } from '@/features/journey/utils/schedule';
import { fadeIn, reflow } from '@/lib/motion';
import { pick } from '@/lib/i18n/lang-store';

function Node({ status }: { status: PhaseStatus }) {
  if (status === 'done') {
    return (
      <View className="w-6 h-6 rounded-full bg-accent items-center justify-center">
        <Ionicons name="checkmark" size={14} color={Palette.white} />
      </View>
    );
  }
  if (status === 'current') {
    return (
      <View className="w-6 h-6 rounded-full border-2 border-accent bg-background items-center justify-center">
        <View className="w-3 h-3 rounded-full bg-accent" />
      </View>
    );
  }
  return <View className="w-6 h-6 rounded-full border-2 border-sage-strong bg-background" />;
}

/** The six phases on one vertical line; each opens to show its steps. */
export function Timeline() {
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const tasks = allTasks(profile);
  const [open, setOpen] = useState<string[]>([currentPhase(profile).id]);

  return (
    <View>
      <View className="absolute left-3 top-3 bottom-8 w-0.5 bg-sage-strong/60" />
      {PHASES.map((phase) => {
        const status = phaseStatus(phase, profile, done);
        const phaseTasks = tasks.filter((t) => t.phase === phase.id);
        const expanded = open.includes(phase.id);
        const preview = phaseTasks.find((t) => !done[t.id]) ?? phaseTasks[0];
        const shown = expanded ? phaseTasks : preview ? [preview] : [];
        const doneCount = phaseTasks.filter((t) => done[t.id]).length;
        return (
          <Animated.View key={phase.id} layout={reflow} className="gap-2 pb-3">
            <Pressable
              onPress={() => setOpen((o) => (o.includes(phase.id) ? o.filter((p) => p !== phase.id) : [...o, phase.id]))}
              accessibilityRole="button"
              accessibilityState={{ expanded }}
              accessibilityLabel={pick(`${phaseTitle(phase.id)}, ${doneCount} of ${phaseTasks.length} done`, `${phaseTitle(phase.id)}, ${doneCount} de ${phaseTasks.length} hechos`)}>
              <View className="flex-row items-center gap-3 h-9">
                <Node status={status} />
                <T weight="semibold" className="flex-1 text-[15px]">
                  {phaseTitle(phase.id)}
                </T>
                <T className="text-[11px] text-muted">
                  {doneCount}/{phaseTasks.length}
                </T>
                <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={16} color={Palette.muted} />
              </View>
            </Pressable>
            <View className="pl-9 gap-2">
              {shown.map((t) => (
                <Animated.View key={t.id} entering={fadeIn} layout={reflow}>
                  <TaskCard task={t} done={!!done[t.id]} />
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        );
      })}
    </View>
  );
}
