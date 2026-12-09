import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { ScrollView, Share, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { useCommunityStore } from '@/features/community/store/community-store';
import { AnalyticsToggle } from '@/features/profile/components/analytics-toggle';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { SubscriptionCard } from '@/features/paywall/components/subscription-card';
import { privacyURL, termsURL } from '@/features/paywall/utils/legal-links';
import { useAssistantStore } from '@/features/assistant/store/assistant-store';
import { useCVStore } from '@/features/cv/store/cv-store';
import { useDeadlinesStore } from '@/features/deadlines/store/deadlines-store';
import { useTipsStore } from '@/features/search/store/tips-store';
import { useWellbeingStore } from '@/features/wellbeing/store/wellbeing-store';
import { confirmDelete } from '@/lib/confirm';
import { cancelNotifications } from '@/lib/notifications';
import { applyDirection } from '@/lib/i18n/direction';
import { type Lang, LANGS, useLang, useLangStore } from '@/lib/i18n/lang-store';
import { getT } from '@/lib/i18n/strings';

export default function SettingsScreen() {
  const analytics = useJourneyStore((s) => s.analytics);
  const setAnalytics = useJourneyStore((s) => s.setAnalytics);
  const resetCommunity = useCommunityStore((s) => s.resetCommunity);
  const privacy = privacyURL();
  const lang = useLang();
  const s = getT().settings;
  const m = getT().me;
  const chooseLang = (id: Lang) => {
    useLangStore.getState().setLang(id);
    applyDirection(id);
  };

  const exportData = () => {
    const { profile: p, done, contacts, saved, checkedDocs } = useJourneyStore.getState();
    Share.share({ title: s.myMutData, message: JSON.stringify({ profile: p, done, checkedDocs, contacts, saved }, null, 2) });
  };

  const deleteAll = () =>
    confirmDelete({
      title: s.deleteAllMyData,
      message: s.yourPlanProgressContacts,
      confirmLabel: s.deleteEverything,
      onConfirm: () => {
        const { items } = useDeadlinesStore.getState();
        const { reminderID } = useWellbeingStore.getState();
        void cancelNotifications([...items.flatMap((d) => d.notifIDs), ...(reminderID ? [reminderID] : [])]);
        useDeadlinesStore.getState().clear();
        useWellbeingStore.getState().clear();
        useCVStore.getState().clear();
        useTipsStore.getState().clear();
        useAssistantStore.getState().clear();
        useJourneyStore.getState().resetAll();
        resetCommunity();
        router.replace('/onboarding');
        useLangStore.setState({ lang: null });
      },
    });

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={s.settingsAndPrivacy} subtitle={s.everythingStaysOnThis} />

      <Card list>
        <NavRow icon="person-outline" title={m.knowsTitle} sub={m.knowsSub} onPress={() => router.push('/about-me')} />
      </Card>

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          {s.language}
        </T>
        {LANGS.map((l) => (
          <OptionRow key={l.id} label={l.label} selected={lang === l.id} onPress={() => chooseLang(l.id)} />
        ))}
      </View>

      <SubscriptionCard />

      <AnalyticsToggle value={analytics} onChange={setAnalytics} />

      <Card list>
        {privacy ? <NavRow icon="shield-checkmark-outline" title={m.privacy} onPress={() => WebBrowser.openBrowserAsync(privacy)} /> : null}
        <NavRow icon="document-text-outline" title={m.terms} onPress={() => WebBrowser.openBrowserAsync(termsURL())} />
        <NavRow icon="download-outline" title={s.exportMyData} sub={s.shareACopyOf} onPress={exportData} />
      </Card>

      <PillButton label={s.deleteMyData} icon="trash-outline" tone="rose" full onPress={deleteAll} />
    </ScrollView>
  );
}
