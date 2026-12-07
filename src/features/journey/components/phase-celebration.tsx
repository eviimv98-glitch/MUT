import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Art } from '@/components/art';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { PHASES } from '@/features/journey/utils/plan-data';
import { phaseTitle } from '@/features/journey/utils/schedule';
import { fadeIn, fadeOut } from '@/lib/motion';
import { pick } from '@/lib/i18n/lang-store';

/** Shown once when the last step of a phase is done. */
export function PhaseCelebration() {
  const pending = useJourneyStore((s) => s.pendingCelebration);
  const dismiss = useJourneyStore((s) => s.dismissCelebration);
  const phase = PHASES.find((p) => p.id === pending);
  if (!phase) return null;
  return (
    <Animated.View entering={fadeIn} exiting={fadeOut} className="rounded-3xl bg-sage overflow-hidden">
      <View className="p-5 flex-row items-center gap-3">
      <View className="flex-1 gap-2">
        <T weight="medium" className="text-[12px] tracking-widest text-muted">
          {pick('A WHOLE STAGE, DONE', 'UNA ETAPA ENTERA, HECHA')}
        </T>
        <T weight="bold" className="text-[20px] leading-[25px] text-accent">
          {phaseTitle(phase.id)}: {pick('complete', 'completada')}
        </T>
        <T className="text-[13px] leading-[17px] text-muted">{pick('Rest a little. You have earned it.', 'Descansa un poco. Te lo ganaste.')}</T>
        <PillButton label={pick('Thank you', 'Gracias')} size="sm" onPress={dismiss} />
      </View>
      <Art kind="rest" size={88} />
      </View>
    </Animated.View>
  );
}
