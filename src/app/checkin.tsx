import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useCheckinScreen } from '@/features/wellbeing/hooks/use-checkin-screen';
import type { Mood } from '@/features/wellbeing/types/wellbeing';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/strings';
import { fadeIn } from '@/lib/motion';

const FACES = ['sad-outline', 'cloudy-outline', 'remove-circle-outline', 'happy-outline', 'sunny-outline'] as const;

export default function CheckinScreen() {
  const t = useT();
  const l = t.local;
  const s = useCheckinScreen();

  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-6 gap-5"
      keyboardShouldPersistTaps="handled"
      bottomOffset={24}>
      <BackHeader />
      <View className="gap-2">
        <T weight="bold" className="text-[26px] leading-[32px] text-accent" accessibilityRole="header">
          {l.checkinTitle}
        </T>
        <T className="text-[15px] text-muted leading-[21px]">{l.checkinIntro}</T>
      </View>

      {s.reply ? (
        <Animated.View entering={fadeIn} className="gap-4">
          <Card>
            <View className="flex-row items-center gap-2">
              <Ionicons name="heart" size={18} color={Palette.rose} />
              <T weight="semibold" className="text-[16px] text-accent">
                MUT
              </T>
            </View>
            <T className="text-[16px] leading-[23px]" selectable>
              {s.reply}
            </T>
          </Card>
          {s.hard ? (
            <View className="gap-3 rounded-3xl bg-rose-soft p-4">
              <T weight="semibold" className="text-[16px] text-rose">
                {l.hardWeeksTitle}
              </T>
              <T className="text-[14px] leading-[20px]">{l.hardWeeksBody}</T>
              <PillButton label={l.mentalHealth} icon="heart-outline" tone="sage" full onPress={() => router.push('/resources/mental')} />
              <PillButton label={l.openSOS} icon="call" tone="rose" full onPress={() => router.push('/sos')} />
            </View>
          ) : null}
          <T className="text-[12px] text-muted text-center leading-[16px]">{l.notMedical}</T>
          <PillButton label={t.common.close} tone="ghost" full onPress={() => router.back()} />
        </Animated.View>
      ) : (
        <>
          <View className="flex-row gap-2">
            {l.moods.map((label, i) => {
              const on = s.mood === i;
              return (
                <Pressable
                  key={label}
                  onPress={() => s.setMood(i as Mood)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  accessibilityLabel={label}
                  className="flex-1">
                  <View className={cn('items-center gap-1.5 rounded-2xl py-3 border', on ? 'bg-accent border-accent' : 'bg-sage border-sage')}>
                    <Ionicons name={FACES[i]} size={26} color={on ? Palette.white : Palette.teal} />
                    <T weight="medium" numberOfLines={1} className={cn('text-[12px]', on ? 'text-accent-foreground' : 'text-foreground')}>
                      {label}
                    </T>
                  </View>
                </Pressable>
              );
            })}
          </View>
          <Field label={l.weighQ} placeholder={l.weighHint} value={s.note} onChangeText={s.setNote} multiline autoCapitalize="sentences" />
          {s.busy ? (
            <View className="flex-row items-center gap-2 justify-center">
              <ActivityIndicator color={Palette.teal} />
              <T className="text-[15px] text-muted">{l.replying}</T>
            </View>
          ) : (
            <PillButton label={l.send} icon="send" full size="lg" disabled={s.mood === null} onPress={() => void s.send()} />
          )}
          <T className="text-[12px] text-muted text-center leading-[16px]">{l.notMedical}</T>
        </>
      )}
    </KeyboardAwareScrollView>
  );
}
