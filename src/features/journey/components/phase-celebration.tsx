import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Image } from '@/components/image';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { PHASES } from '@/features/journey/utils/plan-data';
import { fadeIn, fadeOut } from '@/lib/motion';

const ART = require('@/assets/art/bird-rest.png');

/** Shown once when the last step of a phase is done. */
export function PhaseCelebration() {
  const pending = useJourneyStore((s) => s.pendingCelebration);
  const dismiss = useJourneyStore((s) => s.dismissCelebration);
  const phase = PHASES.find((p) => p.id === pending);
  if (!phase) return null;
  return (
    <Animated.View entering={fadeIn} exiting={fadeOut} className="rounded-3xl bg-sage overflow-hidden">
      <Image source={ART} contentFit="cover" style={{ position: 'absolute', right: 0, bottom: 0, width: '42%', aspectRatio: 429 / 283 }} />
      <View className="p-5 gap-2 w-3/5">
        <T weight="medium" className="text-[11px] tracking-widest text-muted">
          A WHOLE STAGE, DONE
        </T>
        <T weight="bold" className="text-[20px] leading-[25px] text-accent">
          {phase.title}: complete
        </T>
        <T className="text-[12px] leading-[17px] text-muted">Rest a little. You have earned it.</T>
        <PillButton label="Thank you" size="sm" onPress={dismiss} />
      </View>
    </Animated.View>
  );
}
