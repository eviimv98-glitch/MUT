import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { Field } from '@/components/field';
import { Art } from '@/components/art';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { DateStepper } from '@/features/journey/components/date-stepper';
import { EMPTY_PROFILE, useJourneyStore } from '@/features/journey/store/journey-store';
import type { CountryID, Profile } from '@/features/journey/types/journey';
import { cityName, COUNTRIES, COUNTRY_LIST, countryLanguage, countryName } from '@/features/journey/utils/countries';
import { formatDate } from '@/features/journey/utils/dates';
import { allTasks } from '@/features/journey/utils/schedule';
import { cn } from '@/lib/cn';
import { LANGS, useLangStore } from '@/lib/i18n/lang-store';
import { useT } from '@/lib/i18n/strings';
import { fadeIn } from '@/lib/motion';

const REASONS = ['Work', 'Study', 'Family', 'Seeking protection', 'Other'];
const TONGUES = ['Spanish', 'English', 'Portuguese', 'French', 'Arabic', 'Other'];
const STEPS = ['language', 'welcome', 'name', 'origin', 'country', 'city', 'arrival', 'reason', 'tongue', 'age', 'ready'] as const;

export default function OnboardingScreen() {
  const complete = useJourneyStore((s) => s.completeOnboarding);
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);
  const t = useT();
  const o = t.onboarding;
  const [i, setI] = useState(lang ? 1 : 0);
  const [p, setP] = useState<Profile>(EMPTY_PROFILE);
  const [adult, setAdult] = useState(false);
  const step = STEPS[i];
  const set = (patch: Partial<Profile>) => setP((x) => ({ ...x, ...patch }));
  const next = () => setI((n) => Math.min(STEPS.length - 1, n + 1));

  const canContinue =
    (step === 'name' && p.name.trim().length > 0) ||
    (step === 'origin' && p.origin.trim().length > 0) ||
    (step === 'age' && adult) ||
    ['country', 'city', 'arrival', 'reason', 'tongue'].includes(step);

  if (step === 'language') {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-6 pb-safe-offset-4 gap-6">
        <View className="gap-4">
          <T weight="bold" className="text-[44px] text-accent tracking-widest">
            MUT
          </T>
          <T weight="bold" className="text-[26px] leading-[32px] text-accent" accessibilityRole="header">
            Elige tu idioma{'\n'}Choose your language
          </T>
          <T className="text-[15px] leading-[21px] text-muted">
            Todo lo demás, y tu plan, aparecerá en este idioma.{'\n'}Everything else, and your plan, will be in this language.
          </T>
        </View>
        <Art kind="welcome" size={150} />
        <View className="gap-2">
          {LANGS.map((l) => (
            <OptionRow
              key={l.id}
              label={l.label}
              sub={l.sub}
              selected={lang === l.id}
              onPress={() => {
                setLang(l.id);
                setI(1);
              }}
            />
          ))}
        </View>
      </View>
    );
  }

  if (step === 'welcome') {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-6 pb-safe-offset-4 gap-6 justify-between">
        <View className="gap-4">
          <T weight="bold" className="text-[44px] text-accent tracking-widest">
            MUT
          </T>
          <T weight="bold" className="text-[26px] leading-[32px] text-accent">
            {o.welcomeTitle}
          </T>
          <T className="text-[15px] leading-[21px] text-muted">
            {o.welcomeBody}
          </T>
        </View>
        <View className="items-center">
          <Art kind="welcome" size={200} />
        </View>
        <PillButton label={o.start} arrow size="lg" full onPress={next} />
      </View>
    );
  }

  if (step === 'ready') {
    const first = allTasks(p).slice(0, 3);
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-6 pb-safe-offset-4 gap-5">
        <Animated.View entering={fadeIn} className="flex-1 gap-4">
          <View className="items-center">
            <Art kind="ready" size={160} />
          </View>
          <T weight="bold" className="text-[26px] leading-[32px] text-accent">
            {o.readyTitle(p.name.split(' ')[0])}
          </T>
          <T className="text-[15px] leading-[21px] text-muted">
            {o.readyBody(formatDate(p.arrival), cityName(p.city))}
          </T>
          <View className="gap-2">
            {first.map((t, n) => (
              <View key={t.id} className="flex-row items-center gap-3">
                <View className="w-7 h-7 rounded-full bg-sage items-center justify-center">
                  <T weight="semibold" className="text-[12px] text-accent">
                    {n + 1}
                  </T>
                </View>
                <T className="flex-1 text-[14px]">{t.title}</T>
              </View>
            ))}
          </View>
        </Animated.View>
        <PillButton
          label={o.open}
          arrow
          size="lg"
          full
          onPress={() => {
            complete({ ...p, name: p.name.trim(), origin: p.origin.trim() });
            router.replace('/');
          }}
        />
      </View>
    );
  }

  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6 grow"
      keyboardShouldPersistTaps="handled">
      <View className="flex-row items-center gap-3 h-10">
        <Pressable onPress={() => setI((n) => n - 1)} accessibilityLabel={t.common.back}>
          <View className="h-10 pr-3 justify-center">
            <T weight="medium" className="text-[15px] text-accent">
              {t.common.back}
            </T>
          </View>
        </Pressable>
        <View className="flex-1 flex-row gap-1.5 justify-end">
          {STEPS.slice(2, -1).map((s, n) => (
            <View key={s} className={cn('h-1.5 rounded-full', n + 2 <= i ? 'w-5 bg-accent' : 'w-1.5 bg-sage-strong')} />
          ))}
        </View>
      </View>

      <Animated.View key={step} entering={fadeIn} className={cn('gap-4', step === 'name' || step === 'origin' ? null : 'flex-1')}>
        {step === 'name' ? (
          <>
            <Title text={o.nameTitle} sub={o.nameSub} />
            <Field value={p.name} onChangeText={(name) => set({ name })} placeholder={o.namePlaceholder} autoCapitalize="words" autoFocus returnKeyType="next" onSubmitEditing={() => (p.name.trim() ? next() : null)} />
          </>
        ) : null}
        {step === 'origin' ? (
          <>
            <Title text={o.originTitle} sub={o.originSub} />
            <Field value={p.origin} onChangeText={(origin) => set({ origin })} placeholder={o.originPlaceholder} autoCapitalize="words" autoFocus />
          </>
        ) : null}
        {step === 'country' ? (
          <>
            <Title text={o.countryTitle} />
            <View className="gap-2">
              {COUNTRY_LIST.map((c) => (
                <OptionRow
                  key={c.id}
                  label={countryName(c.id)}
                  sub={o.languageLabel(countryLanguage(c.id))}
                  selected={p.country === c.id}
                  onPress={() => set({ country: c.id as CountryID, city: c.cities[0] })}
                />
              ))}
            </View>
          </>
        ) : null}
        {step === 'city' ? (
          <>
            <Title text={o.cityTitle(countryName(p.country))} />
            <View className="gap-2">
              {COUNTRIES[p.country].cities.map((c) => (
                <OptionRow key={c} label={cityName(c)} selected={p.city === c} onPress={() => set({ city: c })} />
              ))}
            </View>
          </>
        ) : null}
        {step === 'arrival' ? (
          <>
            <Title text={o.arrivalTitle} sub={o.arrivalSub} />
            <DateStepper value={p.arrival} onChange={(arrival) => set({ arrival })} />
          </>
        ) : null}
        {step === 'reason' ? (
          <>
            <Title text={o.reasonTitle} />
            <View className="gap-2">
              {REASONS.map((r) => (
                <OptionRow key={r} label={t.common.reasons[r] ?? r} selected={p.reason === r} onPress={() => set({ reason: r })} />
              ))}
            </View>
          </>
        ) : null}
        {step === 'tongue' ? (
          <>
            <Title text={o.tongueTitle} sub={o.tongueSub} />
            <View className="gap-2">
              {TONGUES.map((r) => (
                <OptionRow key={r} label={t.common.tongues[r] ?? r} selected={p.motherTongue === r} onPress={() => set({ motherTongue: r })} />
              ))}
            </View>
          </>
        ) : null}
        {step === 'age' ? (
          <>
            <Title text={o.ageTitle} sub={o.ageSub} />
            <OptionRow label={o.adult} check selected={adult} onPress={() => setAdult((a) => !a)} />
            <T className="text-[12px] leading-[17px] text-muted">
              {o.privacy}
            </T>
          </>
        ) : null}
      </Animated.View>

      <PillButton label={step === 'age' ? o.build : t.common.continue} arrow size="lg" full disabled={!canContinue} onPress={next} />
    </KeyboardAwareScrollView>
  );
}

function Title({ text, sub }: { text: string; sub?: string }) {
  return (
    <View className="gap-1.5">
      <T weight="bold" className="text-[24px] leading-[30px] text-accent" accessibilityRole="header">
        {text}
      </T>
      {sub ? <T className="text-[14px] text-muted">{sub}</T> : null}
    </View>
  );
}
