import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Presets } from 'react-native-pulsar';
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { formatDate } from '@/features/journey/utils/dates';
import { durations, fadeIn, timing } from '@/lib/motion';
import { pick } from '@/lib/i18n/lang-store';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const SIZE = 56;
const STROKE = 4;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

type DoneButtonProps = { doneOn?: string; onToggle: () => void };

/** "The step settles": the ring draws itself closed, the check lands, a quiet line appears. */
export function DoneButton({ doneOn, onToggle }: DoneButtonProps) {
  const [justDone, setJustDone] = useState(false);
  const progress = useSharedValue(doneOn ? 1 : 0);
  const check = useSharedValue(doneOn ? 1 : 0);

  useEffect(() => {
    if (!doneOn) {
      progress.set(0);
      check.set(0);
      return;
    }
    if (!justDone) return;
    progress.set(0);
    check.set(0);
    progress.set(withTiming(1, timing.draw));
    check.set(withDelay(durations.draw - 100, withTiming(1, timing.enter)));
  }, [doneOn, justDone, progress, check]);

  const ringProps = useAnimatedProps(() => ({ strokeDashoffset: C * (1 - progress.get()) }));
  const checkStyle = useAnimatedStyle(() => ({ opacity: check.get(), transform: [{ scale: 0.6 + 0.4 * check.get() }] }));

  if (!doneOn) {
    return (
      <PillButton
        label={pick('Mark as done', 'Marcar como hecho')}
        icon="checkmark-circle-outline"
        size="lg"
        full
        onPress={() => {
          Presets.System.notificationSuccess();
          setJustDone(true);
          onToggle();
        }}
      />
    );
  }

  return (
    <View className="rounded-3xl bg-sage/70 p-5 flex-row items-center gap-4">
      <View style={{ width: SIZE, height: SIZE }}>
        <Svg width={SIZE} height={SIZE}>
          <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke={Palette.sageStrong} strokeWidth={STROKE} fill="none" />
          <AnimatedCircle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            stroke={Palette.teal}
            strokeWidth={STROKE}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${C} ${C}`}
            animatedProps={ringProps}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </Svg>
        <Animated.View className="absolute inset-0 items-center justify-center" style={checkStyle}>
          <Ionicons name="checkmark" size={26} color={Palette.teal} />
        </Animated.View>
      </View>
      <Animated.View entering={justDone ? fadeIn.delay(durations.draw - 100) : undefined} className="flex-1 gap-0.5">
        <T weight="semibold" className="text-[15px] text-accent">
          {justDone ? pick('You did something important today.', 'Hoy hiciste algo importante.') : pick('Done', 'Hecho')}
        </T>
        <T className="text-[12px] text-muted">{pick('Completed on', 'Completado el')} {formatDate(doneOn)}</T>
      </Animated.View>
      <Pressable
        onPress={() => {
          setJustDone(false);
          onToggle();
        }}
        accessibilityRole="button"
        accessibilityLabel={pick('Undo, mark as not done', 'Deshacer, marcar como pendiente')}>
        <View className="h-9 px-3 rounded-full items-center justify-center">
          <T weight="medium" className="text-[13px] text-accent underline">
            {pick('Undo', 'Deshacer')}
          </T>
        </View>
      </Pressable>
    </View>
  );
}
