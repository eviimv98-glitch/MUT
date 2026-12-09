import { router, useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { useState } from 'react';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { NavRow } from '@/components/nav-row';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { countryName } from '@/features/journey/utils/countries';
import { openPaywall } from '@/features/premium/utils/gate';
import { useLocalTips } from '@/features/search/hooks/use-local-tips';
import type { LinkMode, SearchKind } from '@/features/search/types/search';
import { platforms, searchQuery } from '@/features/search/utils/search-config';
import { useLang } from '@/lib/i18n/lang-store';
import { useT } from '@/lib/i18n/strings';
import { isOnline, useOnline } from '@/lib/online';
import { track } from '@/lib/track';

export default function SearchScreen() {
  const { kind: raw } = useLocalSearchParams<{ kind: string }>();
  const kind: SearchKind = raw === 'jobs' ? 'jobs' : 'housing';
  const l = useT().local;
  const lang = useLang();
  const profile = useJourneyStore((s) => s.profile);
  const online = useOnline();
  const [offline, setOffline] = useState(false);
  const q = searchQuery(profile, lang);
  const list = platforms(kind, q);
  const tips = useLocalTips(kind, profile, lang);
  const modeLabel: Record<LinkMode, string> = { direct: l.modeDirect, name: l.modeName, google: l.modeGoogle };

  const chips = [
    l.within50(q.place),
    kind === 'housing' ? (q.maxRent ? l.upTo(q.maxRent) : l.anyBudget) : q.sector ? l.sector(q.sector) : l.anySector,
    kind === 'jobs' && q.english ? l.withEnglish : '',
  ].filter(Boolean);

  const open = async (id: string, url: string) => {
    if (!(await isOnline())) return setOffline(true);
    setOffline(false);
    track('search_opened', { kind, platform: id, country: profile.country });
    await WebBrowser.openBrowserAsync(url);
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={kind === 'housing' ? l.searchHome(q.place) : l.searchJob(q.place)} subtitle={l.searchSub} />

      <View className="flex-row flex-wrap gap-2">
        {chips.map((c) => (
          <View key={c} className="h-8 px-3 rounded-full bg-sage justify-center">
            <T weight="medium" className="text-[13px] text-accent">
              {c}
            </T>
          </View>
        ))}
        <PillButton label={l.editFilters} icon="create-outline" size="sm" tone="ghost" onPress={() => router.push('/about-me')} />
      </View>

      {offline || !online ? (
        <View className="flex-row items-center gap-2 rounded-3xl bg-rose-soft p-4">
          <IconCircle name="cloud-offline-outline" size="sm" tone="rose" />
          <T className="flex-1 text-[14px] leading-[19px] text-rose">{l.offlineSearch}</T>
        </View>
      ) : null}

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {l.sitesTitle}
        </T>
        <Card list>
          {list.map((p) => (
            <NavRow
              key={p.id}
              icon={kind === 'housing' ? 'home-outline' : 'briefcase-outline'}
              title={p.name}
              sub={modeLabel[p.mode]}
              onPress={() => void open(p.id, p.url)}
            />
          ))}
        </Card>
      </View>

      {kind === 'jobs' ? (
        <PillButton label={l.createCV(countryName(profile.country))} icon="document-text" tone="sage" full onPress={() => router.push('/cv')} />
      ) : null}

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {l.tipsTitle(q.place)}
        </T>
        {tips.isPro ? (
          <Card>
            {tips.tips.length ? (
              tips.tips.map((t) => (
                <View key={t} className="flex-row gap-3">
                  <IconCircle name="bulb-outline" size="sm" />
                  <T className="flex-1 text-[15px] leading-[21px]">{t}</T>
                </View>
              ))
            ) : tips.status === 'loading' ? (
              <View className="flex-row items-center gap-2">
                <ActivityIndicator color={Palette.teal} />
                <T className="text-[14px] text-muted">{l.tipsLoading}</T>
              </View>
            ) : (
              <T className="text-[14px] text-muted">{tips.status === 'error' && !online ? l.offlineAssistant : l.tipsError}</T>
            )}
          </Card>
        ) : (
          <Card>
            <View className="flex-row gap-3 items-center">
              <IconCircle name="lock-closed-outline" size="sm" tone="rose" />
              <T className="flex-1 text-[14px] leading-[19px] text-muted">{l.tipsLocked}</T>
            </View>
            <PillButton label={l.lockCTA} icon="sparkles" size="sm" onPress={() => openPaywall('tips', `search_${kind}`)} />
          </Card>
        )}
      </View>

      <Card>
        <View className="flex-row gap-3">
          <IconCircle name="shield-checkmark-outline" size="sm" tone="rose" />
          <View className="flex-1 gap-1">
            <T weight="semibold" className="text-[15px]">
              {l.scamTitle}
            </T>
            <T className="text-[13px] leading-[18px] text-muted">{kind === 'housing' ? l.scamHousing : l.scamJobs}</T>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
}
