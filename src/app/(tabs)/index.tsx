import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Card } from '@/components/card';
import { DateChip } from '@/components/date-chip';
import { HeroCard } from '@/components/hero-card';
import { IconCircle } from '@/components/icon-circle';
import { Logo } from '@/components/logo';
import { NavRow } from '@/components/nav-row';
import { PillButton } from '@/components/pill-button';
import { ProgressBar } from '@/components/progress-bar';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { AssistantEntry } from '@/features/assistant/components/assistant-entry';
import { PhaseCelebration } from '@/features/journey/components/phase-celebration';
import { JourneyStepper } from '@/features/journey/components/journey-stepper';
import { useHomeScreen } from '@/features/journey/hooks/use-home-screen';
import { cityName } from '@/features/journey/utils/countries';
import { getT } from '@/lib/i18n/strings';


export default function HomeScreen() {
  const h = useHomeScreen();
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5">
      <View className="gap-3">
        <Logo />
        <ScreenHeader title={h.title} subtitle={h.subtitle} right={<DateChip />} />
        <View className="flex-row items-center gap-3">
          <ProgressBar value={h.progress} />
          <T className="text-[13px] text-muted">{h.progressLabel}</T>
        </View>
      </View>

      <HeroCard
        art="home"
        footer={
          h.next ? (
            <PillButton label={getT().home.viewDetails} arrow full size="lg" onPress={() => router.push(`/task/${h.next.id}`)} />
          ) : (
            <PillButton label={getT().home.seeYourPlan} arrow full size="lg" onPress={() => router.push('/plan')} />
          )
        }>
        <View className="flex-row items-center gap-2">
          <IconCircle name="calendar-outline" size="sm" />
          <T className="text-[14px] text-muted">{getT().home.todaySSteps}</T>
        </View>
        <T weight="bold" className="text-[21px] leading-[26px]" numberOfLines={4}>
          {h.next ? h.next.title : getT().home.youHaveDoneEvery}
        </T>
        <T className="text-[14px] text-muted leading-[18px]" numberOfLines={3}>
          {h.next ? h.next.sub : getT().home.takeABreathYour}
        </T>
      </HeroCard>
      <AssistantEntry />
      <PhaseCelebration />

      <View className="gap-3">
        <T weight="semibold" className="text-[20px] text-accent" accessibilityRole="header">
          {getT().home.today}
        </T>
        <Card list>
          {h.upcoming.map((t) => (
            <NavRow
              key={t.id}
              icon={t.icon.ion as keyof typeof Ionicons.glyphMap}
              title={t.title}
              sub={t.sub}
              badge={t.when}
              onPress={() => router.push(`/task/${t.id}`)}
            />
          ))}
          <NavRow
            icon="search-outline"
            title={getT().home.findAHomeIn(cityName(h.profile.city))}
            sub={getT().home.realListingsFilteredBy}
            onPress={() => router.push('/housing')}
          />
          <NavRow
            icon="briefcase-outline"
            title={getT().jobs.jobsIn(cityName(h.profile.city))}
            sub={getT().jobs.entrySub}
            onPress={() => router.push('/jobs')}
          />
          <NavRow
            icon="medkit-outline"
            title={getT().home.doctorsAndPsychologists}
            sub={getT().home.nearYouOrOnline}
            onPress={() => router.push('/doctors')}
          />
        </Card>
      </View>

      <Card>
        <View className="gap-1">
          <View className="flex-row items-center gap-2">
            <Ionicons name="leaf-outline" size={17} color={Palette.teal} />
            <T className="text-[14px] text-muted">{getT().home.yourJourney}</T>
          </View>
          <T weight="bold" className="text-[19px]">
            {h.headline}
          </T>
          {h.milestone ? (
            <T className="text-[13px] text-muted" numberOfLines={1}>
              {getT().home.nextMilestone}: {h.milestone.title}
            </T>
          ) : null}
        </View>
        <JourneyStepper stage={h.stage} />
      </Card>
    </ScrollView>
  );
}
