import { ActivityIndicator, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { PillButton } from '@/components/pill-button';
import { ProgressBar } from '@/components/progress-bar';
import { Segmented } from '@/components/segmented';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useCVScreen } from '@/features/cv/hooks/use-cv-screen';
import { useT } from '@/lib/i18n/strings';

export default function CVScreen() {
  const t = useT();
  const l = t.local;
  const c = t.common;
  const s = useCVScreen();
  const last = s.step === s.steps.length - 1;
  const current = s.step >= 0 ? s.steps[s.step] : null;

  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-6 gap-5"
      keyboardShouldPersistTaps="handled"
      bottomOffset={24}>
      <BackHeader />
      <View className="gap-2">
        <T weight="bold" className="text-[26px] leading-[32px] text-accent" accessibilityRole="header">
          {l.cvTitle(s.country)}
        </T>
        <T className="text-[15px] text-muted leading-[21px]">{current ? l.cvIntro : l.reviewCV}</T>
      </View>

      {current ? (
        <>
          <View className="flex-row">
            <ProgressBar value={(s.step + 1) / s.steps.length} />
          </View>
          <Card>
            <Field
              key={s.step}
              label={current.q}
              placeholder={current.hint}
              value={s.cv.answers[s.step]}
              onChangeText={(v) => s.cv.setAnswer(s.step, v)}
              multiline={s.step > 0}
              autoCapitalize="sentences"
              autoFocus
            />
            {last && s.localLang ? (
              <View className="gap-2">
                <T weight="medium" className="text-[14px] text-muted">
                  {l.cvLangQ}
                </T>
                <Segmented
                  values={['local', 'en'] as const}
                  labels={[s.localLang, l.cvLangEnglish]}
                  value={s.cv.lang}
                  onChange={s.cv.setLang}
                />
              </View>
            ) : null}
          </Card>
          {s.notice ? <T className="text-[14px] text-rose leading-[19px]">{s.notice}</T> : null}
          {s.busy ? (
            <View className="flex-row items-center gap-2 justify-center">
              <ActivityIndicator color={Palette.teal} />
              <T className="text-[15px] text-muted">{l.makingCV}</T>
            </View>
          ) : (
            <View className="flex-row gap-2">
              {s.step > 0 ? <PillButton label={c.back} tone="ghost" onPress={() => s.setStep(s.step - 1)} /> : null}
              <View className="flex-1">
                <PillButton
                  label={last ? l.makeCV : l.next}
                  icon={last ? 'sparkles' : undefined}
                  full
                  onPress={() => (last ? void s.make() : s.setStep(s.step + 1))}
                />
              </View>
            </View>
          )}
        </>
      ) : (
        <>
          <Field value={s.cv.text} onChangeText={s.cv.setText} multiline accessibilityLabel={l.cvTitle(s.country)} />
          <View className="gap-2">
            <PillButton label={s.copied ? l.copied : l.copy} icon={s.copied ? 'checkmark' : 'copy-outline'} tone="sage" full onPress={() => void s.copy()} />
            <PillButton label={l.sharePDF} icon="share-outline" full onPress={() => void s.share()} />
            <PillButton label={l.startOver} icon="refresh" tone="ghost" full onPress={s.restart} />
          </View>
        </>
      )}
    </KeyboardAwareScrollView>
  );
}
