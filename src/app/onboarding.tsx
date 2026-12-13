import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { Art } from '@/components/art';
import { Field } from '@/components/field';
import { Logo, LogoTile } from '@/components/logo';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { ProgressBar } from '@/components/progress-bar';
import { T } from '@/components/text';
import { Choices } from '@/features/journey/components/choices';
import { DateStepper } from '@/features/journey/components/date-stepper';
import { EMPTY_PROFILE, useJourneyStore } from '@/features/journey/store/journey-store';
import type { CountryID, Profile } from '@/features/journey/types/journey';
import { COUNTRY_LIST, countryLanguage, countryName, placeName } from '@/features/journey/utils/countries';
import { formatDate } from '@/features/journey/utils/dates';
import { allTasks } from '@/features/journey/utils/schedule';
import { platforms, searchQuery } from '@/features/search/utils/search-config';
import { IconCircle } from '@/components/icon-circle';
import { track } from '@/lib/track';
import { AnalyticsToggle } from '@/features/profile/components/analytics-toggle';
import { type PickedPlace, PlaceSearch } from '@/features/place/components/place-search';
import { applyDirection } from '@/lib/i18n/direction';
import { LANGS, type Lang, useLang, useLangStore } from '@/lib/i18n/lang-store';
import { useT } from '@/lib/i18n/strings';
import { fadeIn } from '@/lib/motion';

const STEPS = ['language', 'welcome', 'about', 'country', 'place', 'arrival', 'situation', 'last', 'ready'] as const;
const FIRST_FORM = 2;
const LAST_FORM = STEPS.length - 2;

const TONGUE: Record<Lang, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  pt: 'Portuguese',
  ar: 'Arabic',
  uk: 'Ukrainian',
  ro: 'Romanian',
  ru: 'Russian',
};

const reasonFor = (work: Profile['work']): string => {
  if (work === 'study') return 'Study';
  if (work === 'contract' || work === 'looking') return 'Work';
  return 'Other';
};

export default function OnboardingScreen() {
  const complete = useJourneyStore((s) => s.completeOnboarding);
  const setAnalytics = useJourneyStore((s) => s.setAnalytics);
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);
  const current = useLang();
  const t = useT();
  const o = t.onboarding;
  const m = t.me;
  const w = t.world;
  const l = t.local;
  const [i, setI] = useState(lang ? 1 : 0);
  const [p, setP] = useState<Profile>(EMPTY_PROFILE);
  const [place, setPlace] = useState<PickedPlace | null>(null);
  const [adult, setAdult] = useState(false);
  const [share, setShare] = useState(false);
  const step = STEPS[i];
  const set = (patch: Partial<Profile>) => setP((x) => ({ ...x, ...patch }));
  const next = () => setI((n) => Math.min(STEPS.length - 1, n + 1));

  const canContinue =
    (step === 'about' && p.name.trim().length > 0 && p.origin.trim().length > 0 && adult) ||
    (step === 'place' && place !== null) ||
    ['country', 'arrival', 'situation', 'last'].includes(step);

  const finish = () => {
    setAnalytics(share);
    complete({
      ...p,
      name: p.name.trim(),
      origin: p.origin.trim(),
      reason: reasonFor(p.work),
      motherTongue: TONGUE[current] ?? 'Other',
    });
    track('onboarding_completed', { country: p.country, townSize: p.nearest ? 'town' : 'city' });
    router.replace({ pathname: '/paywall', params: { from: 'onboarding' } });
  };

  if (step === 'language') {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-6 pb-safe-offset-4 gap-6">
        <View className="gap-4">
          <Logo />
          <T weight="bold" className="text-[26px] leading-[32px] text-accent" accessibilityRole="header">
            {o.chooseLanguage}
          </T>
          <T className="text-[15px] leading-[21px] text-muted">{o.chooseLanguageSub}</T>
        </View>
        <View className="items-center">
          <LogoTile size={140} />
        </View>
        <View className="gap-2">
          {LANGS.map((l) => (
            <OptionRow
              key={l.id}
              label={l.label}
              selected={current === l.id}
              onPress={() => {
                setLang(l.id);
                setI(1);
                applyDirection(l.id);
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
          <Logo />
          <T weight="bold" className="text-[26px] leading-[32px] text-accent">
            {o.welcomeTitle}
          </T>
          <T className="text-[15px] leading-[21px] text-muted">{o.welcomeBody}</T>
        </View>
        <View className="items-center">
          <LogoTile size={180} />
        </View>
        <PillButton label={o.start} arrow size="lg" full onPress={next} />
      </View>
    );
  }

  if (step === 'ready') {
    const tasks = allTasks(p);
    const month1 = tasks.filter((x) => x.phase === 'week1' || x.phase === 'month1');
    const limited = month1.filter((x) => x.legalLimit?.includes(p.country)).length;
    const first = tasks.slice(0, 3);
    const q = searchQuery(p, current);
    const names = (kind: 'housing' | 'jobs') =>
      platforms(kind, q)
        .slice(0, 3)
        .map((x) => x.name)
        .join(' · ');
    return (
      <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-6 pb-safe-offset-4 gap-5">
        <Animated.View entering={fadeIn} className="gap-4">
          <View className="items-center">
            <Art kind="ready" size={130} />
          </View>
          <T weight="bold" className="text-[26px] leading-[32px] text-accent" accessibilityRole="header">
            {l.pathReady}
          </T>
          <T className="text-[15px] leading-[21px]">{l.pathFacts(placeName(p), month1.length, limited)}</T>
          {first[0] ? (
            <T weight="semibold" className="text-[15px] leading-[21px] text-accent">
              {l.firstStep(first[0].title)}
            </T>
          ) : null}
          <View className="gap-2">
            {first.map((task, n) => (
              <View key={task.id} className="flex-row items-center gap-3">
                <View className="w-7 h-7 rounded-full bg-sage items-center justify-center">
                  <T weight="semibold" className="text-[13px] text-accent">
                    {n + 1}
                  </T>
                </View>
                <T className="flex-1 text-[14px]">{task.title}</T>
              </View>
            ))}
          </View>
          <View className="gap-2 rounded-3xl bg-sage p-4">
            <T weight="semibold" className="text-[15px] text-accent">
              {l.searchesNear(placeName(p))}
            </T>
            <View className="flex-row items-center gap-3">
              <IconCircle name="home-outline" size="sm" tone="teal" />
              <T className="flex-1 text-[13px] text-muted">{names('housing')}</T>
            </View>
            <View className="flex-row items-center gap-3">
              <IconCircle name="briefcase-outline" size="sm" tone="teal" />
              <T className="flex-1 text-[13px] text-muted">{names('jobs')}</T>
            </View>
          </View>
        </Animated.View>
        <PillButton label={o.open} arrow size="lg" full onPress={finish} />
      </ScrollView>
    );
  }

  const progress = (i - FIRST_FORM + 1) / (LAST_FORM - FIRST_FORM + 1);

  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6 grow"
      keyboardShouldPersistTaps="handled"
      bottomOffset={240}>
      <View className="flex-row items-center gap-3 h-10">
        <Pressable onPress={() => setI((n) => n - 1)} accessibilityLabel={t.common.back}>
          <View className="h-10 pr-3 justify-center">
            <T weight="medium" className="text-[15px] text-accent">
              {t.common.back}
            </T>
          </View>
        </Pressable>
        <View className="flex-1">
          <ProgressBar value={progress} />
        </View>
      </View>

      <Animated.View key={step} entering={fadeIn} className="flex-1 gap-5">
        {step === 'about' ? (
          <>
            <Title text={m.aboutTitle} />
            <Field label={m.nameLabel} value={p.name} onChangeText={(name) => set({ name })} placeholder={o.namePlaceholder} autoCapitalize="words" returnKeyType="next" />
            <Field label={m.originLabel} value={p.origin} onChangeText={(origin) => set({ origin })} placeholder={o.originPlaceholder} autoCapitalize="words" />
            <OptionRow label={o.adult} check selected={adult} onPress={() => setAdult((a) => !a)} />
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
                  sub={c.id === 'eu' ? w.generalGuide : o.languageLabel(countryLanguage(c.id))}
                  selected={p.country === c.id}
                  onPress={() => {
                    if (c.id !== p.country) setPlace(null);
                    set({ country: c.id as CountryID });
                  }}
                />
              ))}
            </View>
          </>
        ) : null}
        {step === 'place' ? (
          <>
            <Title text={w.placeTitle(countryName(p.country))} sub={w.placeSub} />
            <PlaceSearch
              key={p.country}
              country={p.country}
              value={place}
              onChange={(picked) => {
                setPlace(picked);
                if (picked) set(picked);
              }}
            />
          </>
        ) : null}
        {step === 'arrival' ? (
          <>
            <Title text={o.arrivalTitle} sub={o.arrivalSub} />
            <DateStepper value={p.arrival} onChange={(arrival) => set({ arrival })} />
          </>
        ) : null}
        {step === 'situation' ? (
          <>
            <Title text={m.situationTitle} />
            <Choices label={m.housingQ} options={m.housing} value={p.housing} skip={m.skip} onChange={(housing) => set({ housing })} />
            <Choices label={m.workQ} options={m.work} value={p.work} skip={m.skip} onChange={(work) => set({ work })} />
            <Choices label={m.euQ} options={m.eu} value={p.eu} skip={m.skip} onChange={(eu) => set({ eu })} />
          </>
        ) : null}
        {step === 'last' ? (
          <>
            <Title text={m.lastTitle} />
            <Choices label={m.budgetQ} options={m.budget} value={p.budget} skip={m.skip} onChange={(budget) => set({ budget })} />
            <Choices label={m.langQ(countryLanguage(p.country))} options={m.langLevel} value={p.langLevel} skip={m.skip} onChange={(langLevel) => set({ langLevel })} />
            <AnalyticsToggle value={share} onChange={setShare} />
            <T className="text-[13px] text-muted">{m.privacyLine}</T>
          </>
        ) : null}
      </Animated.View>

      <PillButton label={t.common.continue} arrow size="lg" full disabled={!canContinue} onPress={next} />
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
