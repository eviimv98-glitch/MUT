import { Ionicons } from '@expo/vector-icons';
import { ScrollView, View } from 'react-native';
import { Presets } from 'react-native-pulsar';

import { Card } from '@/components/card';
import { HeroCard } from '@/components/hero-card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useCommunityStore } from '@/features/community/store/community-store';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { placeName } from '@/features/journey/utils/countries';
import { useT } from '@/lib/i18n/strings';

export default function CommunityScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const notify = useCommunityStore((s) => s.notify);
  const setNotify = useCommunityStore((s) => s.setNotify);
  const t = useT().community;

  const askToNotify = () => {
    if (!notify) Presets.System.notificationSuccess();
    setNotify(!notify);
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5">
      <T weight="bold" className="text-[28px] leading-[34px] text-accent" accessibilityRole="header">
        {t.community}
      </T>

      <HeroCard art="community">
        <View className="self-start rounded-full bg-rose-soft px-3 py-1">
          <T weight="semibold" className="text-[11px] tracking-widest text-rose">
            {t.soonKicker}
          </T>
        </View>
        <T weight="bold" className="text-[22px] leading-[27px] text-accent">
          {t.soonTitle}
        </T>
        <T className="text-[14px] leading-[18px] text-muted">{t.soonBody}</T>
      </HeroCard>

      <Card>
        <View className="flex-row items-start gap-3">
          <IconCircle name="chatbubbles-outline" />
          <View className="flex-1 gap-1">
            <T weight="semibold" className="text-[15px] text-foreground">
              {t.forumsTitle}
            </T>
            <T className="text-[13px] leading-[17px] text-muted">{t.forumsSub}</T>
          </View>
        </View>
      </Card>

      <Card>
        <View className="flex-row items-start gap-3">
          <IconCircle name="people-outline" />
          <View className="flex-1 gap-1">
            <T weight="semibold" className="text-[15px] text-foreground">
              {t.friendsTitle}
            </T>
            <T className="text-[13px] leading-[17px] text-muted">{t.friendsSub(placeName(profile))}</T>
          </View>
        </View>
      </Card>

      <View className="gap-2 items-center">
        <PillButton
          label={notify ? t.notifyDone : t.notifyMe}
          icon={notify ? 'checkmark-circle' : 'notifications-outline'}
          tone={notify ? 'sage' : 'teal'}
          size="lg"
          full
          onPress={askToNotify}
        />
        {notify ? (
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="heart" size={13} color={Palette.rose} />
            <T className="text-[13px] text-muted">{t.notifyHint}</T>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}
