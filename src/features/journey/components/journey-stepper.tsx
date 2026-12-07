import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { JOURNEY_STAGES } from '@/features/journey/utils/plan-data';
import { stageLabel } from '@/features/journey/utils/schedule';
import { cn } from '@/lib/cn';

/** Five nodes on a line: checks for stages passed and the one you are in now. */
export function JourneyStepper({ stage }: { stage: number }) {
  return (
    <View className="gap-2">
      <View className="flex-row items-center px-3">
        {JOURNEY_STAGES.map((s, i) => (
          <View key={s.label} className={cn('flex-row items-center', i === 0 ? '' : 'flex-1')}>
            {i > 0 ? <View className={cn('flex-1 h-0.5', i <= stage ? 'bg-sage-strong' : 'bg-border')} /> : null}
            <View
              className={cn(
                'w-6 h-6 rounded-full items-center justify-center',
                i <= stage ? 'bg-accent' : 'bg-surface border-2 border-border',
              )}>
              {i <= stage ? <Ionicons name="checkmark" size={13} color={Palette.white} /> : null}
            </View>
          </View>
        ))}
      </View>
      <View className="flex-row justify-between">
        {JOURNEY_STAGES.map((s, i) => (
          <T
            key={s.label}
            weight={i === stage ? 'semibold' : 'regular'}
            className={cn('text-[12px] leading-[14px] text-center w-16', i <= stage ? 'text-foreground' : 'text-muted')}>
            {stageLabel(i)}
          </T>
        ))}
      </View>
    </View>
  );
}
