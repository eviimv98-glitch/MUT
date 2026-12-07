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
import { PhaseCelebration } from '@/features/journey/components/phase-celebration';
import { JourneyStepper } from '@/features/journey/components/journey-stepper';
import { useHomeScreen } from '@/features/journey/hooks/use-home-screen';
import { cityName } from '@/features/journey/utils/countries';
import { pick } from '@/lib/i18n/lang-store';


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
            <PillButton label={pick('View details', 'Ver detalles')} arrow full size="lg" onPress={() => router.push(`/task/${h.next.id}`)} />
          ) : (
            <PillButton label={pick('See your plan', 'Ver tu plan')} arrow full size="lg" onPress={() => router.push('/plan')} />
          )
        }>
        <View className="flex-row items-center gap-2">
          <IconCircle name="calendar-outline" size="sm" />
          <T className="text-[14px] text-muted">{pick('Today’s steps', 'Los pasos de hoy')}</T>
        </View>
        <T weight="bold" className="text-[21px] leading-[26px]" numberOfLines={4}>
          {h.next ? h.next.title : pick('You have done every step', 'Has hecho todos los pasos')}
        </T>
        <T className="text-[14px] text-muted leading-[18px]" numberOfLines={3}>
          {h.next ? h.next.sub : pick('Take a breath. Your plan is complete for now.', 'Respira. Tu plan está completo por ahora.')}
        </T>
      </HeroCard>
      <PhaseCelebration />

      <View className="gap-3">
        <T weight="semibold" className="text-[20px] text-accent" accessibilityRole="header">
          {pick('Today', 'Hoy')}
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
            title={pick(`Find a home in ${cityName(h.profile.city)}`, `Buscar vivienda en ${cityName(h.profile.city)}`)}
            sub={pick('Real listings, filtered by price', 'Anuncios reales, filtrados por precio')}
            onPress={() => router.push('/housing')}
          />
          <NavRow
            icon="medkit-outline"
            title={pick('Doctors and psychologists', 'Médicos y psicólogos')}
            sub={pick('Near you or online', 'Cerca de ti u online')}
            onPress={() => router.push('/doctors')}
          />
        </Card>
      </View>

      <Card>
        <View className="gap-1">
          <View className="flex-row items-center gap-2">
            <Ionicons name="leaf-outline" size={17} color={Palette.teal} />
            <T className="text-[14px] text-muted">{pick('Your journey', 'Tu camino')}</T>
          </View>
          <T weight="bold" className="text-[19px]">
            {h.headline}
          </T>
          {h.milestone ? (
            <T className="text-[13px] text-muted" numberOfLines={1}>
              {pick('Next milestone', 'Próximo hito')}: {h.milestone.title}
            </T>
          ) : null}
        </View>
        <JourneyStepper stage={h.stage} />
      </Card>
    </ScrollView>
  );
}
