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
import { GlassIconButton } from '@/components/glass-icon-button';
import { PhaseCelebration } from '@/features/journey/components/phase-celebration';
import { JourneyStepper } from '@/features/journey/components/journey-stepper';
import { useHomeScreen } from '@/features/journey/hooks/use-home-screen';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { daysBetween, todayISO } from '@/features/journey/utils/dates';
import { openPaywall } from '@/features/premium/utils/gate';
import { MoreAboutYou } from '@/features/profile/components/more-about-you';
import { getT, useT } from '@/lib/i18n/strings';

export default function HomeScreen() {
  const h = useHomeScreen();
  const l = useT().local;
  const { isPro } = useSubscription();
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5">
      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Logo />
          <GlassIconButton icon="settings-outline" accessibilityLabel={getT().me.settingsLabel} onPress={() => router.push('/settings')} />
        </View>
        <T weight="medium" className="text-[16px] text-accent">
          {h.greeting}
        </T>
        <ScreenHeader title={h.title} subtitle={h.subtitle} right={<DateChip />} />
        <View className="flex-row items-center gap-3">
          <ProgressBar value={h.progress} />
          <T className="text-[13px] text-muted">{h.progressLabel}</T>
        </View>
        {h.profile.country === 'eu' ? <T className="text-[13px] text-muted">{getT().world.generalGuideNote}</T> : null}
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
      {h.deadlines.length ? (
        <View className="gap-3">
          <T weight="semibold" className="text-[20px] text-accent" accessibilityRole="header">
            {l.deadlinesTitle}
          </T>
          <Card list>
            {h.deadlines.map((d) => (
              <NavRow
                key={d.id}
                icon="calendar-outline"
                iconTone="rose"
                title={d.title}
                sub={d.action}
                badge={l.daysLeft(daysBetween(todayISO(), d.date))}
                onPress={() => router.push(`/deadline/${d.id}`)}
              />
            ))}
          </Card>
        </View>
      ) : null}
      <MoreAboutYou />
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
          <NavRow icon="home-outline" iconTone="teal" title={l.searchHome(h.place)} sub={l.searchSub} onPress={() => router.push('/search/housing')} />
          <NavRow icon="briefcase-outline" iconTone="teal" title={l.searchJob(h.place)} sub={l.searchSub} onPress={() => router.push('/search/jobs')} />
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

      <Card>
        <View className="flex-row items-center gap-2">
          <Ionicons name="flag-outline" size={17} color={Palette.teal} />
          <T className="text-[14px] text-muted">{l.challengeTitle}</T>
        </View>
        {isPro ? (
          <T weight="semibold" className="text-[17px] leading-[23px]">
            {h.challenge}
          </T>
        ) : (
          <PillButton label={l.lockCTA} icon="lock-closed-outline" size="sm" tone="sage" onPress={() => openPaywall('challenge', 'home')} />
        )}
      </Card>

      {h.missing ? (
        <Card list>
          <NavRow icon="person-add-outline" iconTone="rose" title={l.tellMore} sub={getT().me.knowsSub} onPress={() => router.push('/about-me')} />
        </Card>
      ) : null}

      <Card list>
        <NavRow
          icon="heart-outline"
          iconTone="rose"
          title={l.checkinCard}
          sub={l.checkinSub}
          onPress={() => (isPro ? router.push('/checkin') : openPaywall('checkin', 'home'))}
        />
      </Card>

      <View className="gap-3">
        <T weight="semibold" className="text-[20px] text-accent" accessibilityRole="header">
          {l.whenYouNeed}
        </T>
        <Card list>
          <NavRow icon="location-outline" title={l.officesTitle} onPress={() => router.push('/offices')} />
          <NavRow icon="scale-outline" title={getT().me.needRights} onPress={() => router.push('/resources/rights')} />
          <NavRow icon="heart-outline" title={getT().me.needMental} onPress={() => router.push('/resources/mental')} />
          <NavRow icon="people-outline" title={getT().me.needResources} onPress={() => router.push('/resources')} />
        </Card>
      </View>
    </ScrollView>
  );
}
