import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Card } from '@/components/card';
import { DateChip } from '@/components/date-chip';
import { HeroCard } from '@/components/hero-card';
import { Image } from '@/components/image';
import { PressChevron } from '@/components/list-row';
import { NavRow } from '@/components/nav-row';
import { Pressable } from '@/components/pressable';
import { ScreenHeader } from '@/components/screen-header';
import { SectionHeader } from '@/components/section-header';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { COUNTRIES } from '@/features/journey/utils/countries';

const HERO = require('@/assets/art/bird-help.png');
const REST = require('@/assets/art/bird-rest.png');

export default function HelpScreen() {
  const country = useJourneyStore((s) => COUNTRIES[s.profile.country].name);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5">
      <ScreenHeader title="Help" subtitle="Guides, resources and support" right={<DateChip />} />

      <HeroCard
        art={HERO}
        artAspect={544 / 480}
        artShare={0.55}
        footer={
          <Pressable onPress={() => router.push('/sos')} accessibilityRole="button" accessibilityLabel="SOS support, get immediate confidential help">
            <View className="h-14 rounded-full bg-accent flex-row items-center gap-4 px-5">
              <Ionicons name="call" size={20} color={Palette.white} />
              <View className="flex-1">
                <T weight="semibold" className="text-[15px] text-accent-foreground">
                  SOS support
                </T>
                <T className="text-[11px] text-accent-foreground/80">Get immediate, confidential help</T>
              </View>
              <PressChevron color={Palette.white} />
            </View>
          </Pressable>
        }>
        <T className="text-[13px] text-muted">You’re not alone</T>
        <T weight="bold" className="text-[22px] leading-[27px] text-accent">
          Support when you need it
        </T>
        <T className="text-[12px] leading-[17px] text-muted">
          Reliable information, trusted organisations and confidential help, all in one place.
        </T>
      </HeroCard>

      <View className="gap-3">
        <SectionHeader title="Helpful resources" action="View all" pill onAction={() => router.push('/resources')} />
        <Card list>
          <NavRow
            icon="document-text-outline"
            title="Immigration guides"
            sub="Step-by-step guides for your situation"
            onPress={() => router.push('/resources/rights')}
          />
          <NavRow icon="people-outline" title="Trusted organisations" sub={`Verified support services in ${country}`} onPress={() => router.push('/resources')} />
          <NavRow icon="chatbubbles-outline" title="Community support" sub="Ask questions and share experiences" onPress={() => router.push('/discussions')} />
        </Card>
      </View>

      <Pressable onPress={() => router.push('/resources/mental')} accessibilityRole="button" accessibilityLabel="You've got this. Emotional support">
        <View className="rounded-3xl bg-surface overflow-hidden">
          <Image source={REST} contentFit="cover" style={{ position: 'absolute', right: 0, bottom: 0, width: '44%', aspectRatio: 429 / 283 }} />
          <View className="p-5 gap-1.5 w-3/5">
            <T className="text-[13px] text-muted">Your situation</T>
            <T weight="bold" className="text-[20px] text-accent">
              You’ve got this
            </T>
            <T className="text-[12px] leading-[17px] text-muted">Keep going. We’re here to help every step of the way.</T>
          </View>
        </View>
      </Pressable>

      <Card list>
        <NavRow icon="settings-outline" title="Settings and privacy" sub="Your details, export or delete your data" onPress={() => router.push('/settings')} />
      </Card>
    </ScrollView>
  );
}
