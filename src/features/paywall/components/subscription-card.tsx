// @newly-subscriptions
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Linking, Platform, View } from 'react-native';

import { Card } from '@/components/card';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { shortDate } from '@/features/paywall/utils/plan-prices';
import { useLang } from '@/lib/i18n/lang-store';
import { useT } from '@/lib/i18n/strings';

const STORE_MANAGE =
  Platform.OS === 'ios' ? 'https://apps.apple.com/account/subscriptions' : 'https://play.google.com/store/account/subscriptions';

export function SubscriptionCard() {
  const p = useT().paywall;
  const lang = useLang();
  const sub = useSubscription();
  const dateLine = sub.expiresAt ? (sub.inTrial ? p.trialEnds : p.renewsOn)(shortDate(sub.expiresAt, lang)) : null;

  return (
    <View className="gap-3">
      <T weight="semibold" className="text-[17px] text-accent">
        {p.mySubscription}
      </T>
      <Card>
        <View className="flex-row items-center gap-3">
          <Ionicons name={sub.isPro ? 'sparkles' : 'heart-outline'} size={22} color={sub.isPro ? Palette.teal : Palette.rose} />
          <View className="flex-1">
            <T weight="semibold" className="text-[16px]">
              {sub.isPro ? p.statusActive : p.statusFree}
            </T>
            <T className="text-[13px] leading-[17px] text-muted">{sub.isPro ? p.statusActiveSub : p.statusFreeSub}</T>
            {sub.isPro && dateLine ? <T className="text-[13px] text-accent">{dateLine}</T> : null}
          </View>
        </View>
        {sub.isPro ? (
          <PillButton
            label={p.manage}
            icon="open-outline"
            tone="sage"
            full
            onPress={() => Linking.openURL(sub.managementURL ?? STORE_MANAGE)}
          />
        ) : (
          <PillButton label={p.seePlans} icon="sparkles" full onPress={() => router.push({ pathname: '/paywall', params: { from: 'settings' } })} />
        )}
      </Card>
    </View>
  );
}
