import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { Presets } from 'react-native-pulsar';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { NavRow } from '@/components/nav-row';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { useAssistantStore } from '@/features/assistant/store/assistant-store';
import { DoneButton } from '@/features/journey/components/done-button';
import { PhaseCelebration } from '@/features/journey/components/phase-celebration';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { COUNTRIES, cityName, countryName } from '@/features/journey/utils/countries';
import { LinkList } from '@/features/links/components/link-list';
import { taskLinks } from '@/features/links/utils/links';
import { formatDate, relativeLabel } from '@/features/journey/utils/dates';
import { findTask, phaseTaskIDs } from '@/features/journey/utils/schedule';
import { openPaywall } from '@/features/premium/utils/gate';
import { officeMapsURL } from '@/features/search/utils/search-config';
import { getT, useT } from '@/lib/i18n/strings';
import { fadeIn } from '@/lib/motion';

const NONE: number[] = [];

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const profile = useJourneyStore((s) => s.profile);
  const doneOn = useJourneyStore((s) => s.done[id]);
  const checked = useJourneyStore((s) => s.checkedDocs[id]) ?? NONE;
  const toggleDone = useJourneyStore((s) => s.toggleDone);
  const toggleDoc = useJourneyStore((s) => s.toggleDoc);
  const reportIssue = useJourneyStore((s) => s.reportIssue);
  const t = useT();
  const l = t.local;
  const { isPro } = useSubscription();
  const [step, setStep] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const task = findTask(id, profile);

  useEffect(() => () => void Speech.stop(), []);

  if (!task) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-2 gap-4">
        <BackHeader />
        <T className="text-[15px]">{getT().task.thisStepCouldNot}</T>
      </View>
    );
  }

  const country = COUNTRIES[profile.country];
  const links = taskLinks(task.id, profile.country, profile.city);
  const isHousing = task.id === 'accommodation' || task.id === 'first-night';
  const isJobs = task.id === 'employment';
  const place = profile.place || cityName(profile.city);
  const locked = !isPro && task.phase !== 'before';
  const askMUT = () => {
    useAssistantStore.getState().setFocus({ title: task.title, text: `${task.title}. ${task.why} ${task.documents.join(', ')}` });
    router.push('/mut');
  };
  const openOffice = () => {
    if (!task.office) return;
    if (!isPro) return openPaywall('offices', 'task');
    void WebBrowser.openBrowserAsync(officeMapsURL(task.office, profile));
  };
  const readAloud = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`${task.title}. ${task.why}. ${task.steps.join('. ')}`, {
      language: getT().task.enGb,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
    });
  };

  const copySheet = async () => {
    const lines = [
      `${getT().task.name}: ${profile.name}`,
      profile.birthDate ? `${getT().task.dateOfBirth}: ${profile.birthDate}` : null,
      `${getT().task.nationality}: ${profile.origin}`,
      profile.address ? `${getT().task.address}: ${profile.address}` : `${getT().task.city}: ${profile.city}`,
      `${getT().task.arrivalDate}: ${formatDate(profile.arrival)}`,
      `${getT().task.reasonForStay}: ${t.common.reasons[profile.reason] ?? profile.reason}`,
    ].filter(Boolean);
    await Clipboard.setStringAsync(lines.join('\n'));
    Presets.System.notificationSuccess();
    Alert.alert(getT().task.copied, getT().task.yourDetailsAreReady);
  };

  const report = () =>
    Alert.alert(getT().task.somethingIsNotCorrect, getT().task.thankYouWeWill, [
      { text: t.common.cancel, style: 'cancel' },
      { text: getT().task.sendReport, onPress: reportIssue },
    ]);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-6 gap-5">
      <BackHeader
        right={
          <Pressable onPress={readAloud} accessibilityRole="button" accessibilityLabel={speaking ? getT().task.stopReading : getT().task.readAloud}>
            <View className="h-9 px-3 rounded-full bg-sage flex-row items-center gap-1.5">
              <Ionicons name={speaking ? 'stop' : 'volume-medium-outline'} size={15} color={Palette.teal} />
              <T weight="medium" className="text-[13px] text-accent">
                {speaking ? getT().task.stop : getT().task.readAloud}
              </T>
            </View>
          </Pressable>
        }
      />

      <View className="gap-3">
        <View className="flex-row items-center gap-2">
          <IconCircle name={task.icon.ion as keyof typeof Ionicons.glyphMap} size="sm" tone={doneOn ? 'teal' : 'sage'} />
          <View className="px-2.5 h-6 rounded-full bg-sage items-center justify-center">
            <T weight="medium" className="text-[12px]">
              {doneOn ? getT().task.done : relativeLabel(task.due)}
            </T>
          </View>
          {task.essential ? (
            <View className="px-2.5 h-6 rounded-full bg-warm items-center justify-center">
              <T weight="medium" className="text-[12px]">
                {getT().task.essential}
              </T>
            </View>
          ) : null}
        </View>
        <T weight="bold" className="text-[24px] leading-[30px] text-accent" accessibilityRole="header">
          {task.title}
        </T>
        {task.localName ? <T className="text-[14px] text-muted">{getT().task.locallyCalled} “{task.localName}”</T> : null}
        <T className="text-[14px] leading-[20px]">{task.why}</T>
        <View className="flex-row items-center gap-2">
          <Ionicons name="time-outline" size={15} color={Palette.muted} />
          <T className="text-[13px] text-muted">{l.time(task.time.n, task.time.unit)}</T>
        </View>
        {task.legalLimit?.includes(profile.country) ? (
          <View className="flex-row gap-2 rounded-2xl bg-rose-soft p-3">
            <Ionicons name="alert-circle-outline" size={16} color={Palette.rose} />
            <T className="flex-1 text-[13px] leading-[18px] text-rose">{l.legalLimit}</T>
          </View>
        ) : null}
      </View>

      {locked ? (
        <Card>
          <View className="flex-row items-center gap-3">
            <IconCircle name="lock-closed-outline" size="sm" tone="rose" />
            <T className="flex-1 text-[15px] leading-[21px]">{l.lockedTask}</T>
          </View>
          <PillButton label={l.lockCTA} icon="sparkles" full onPress={() => openPaywall('plan', 'task')} />
        </Card>
      ) : null}

      {locked ? null : (
      <>
      <DoneButton doneOn={doneOn} onToggle={() => toggleDone(task.id, task.phase, phaseTaskIDs(task.phase, profile))} />
      <PhaseCelebration />

      {task.documents.length > 0 ? (
        <View className="gap-2">
          <T weight="semibold" className="text-[17px] text-accent">
            {getT().task.whatToBring}
          </T>
          <Card list>
            {task.documents.map((d, i) => {
              const on = checked.includes(i);
              return (
                <Pressable key={d} onPress={() => toggleDoc(task.id, i)} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
                  <View className="flex-row items-center gap-3 py-3">
                    <View className={on ? 'w-6 h-6 rounded-md bg-accent items-center justify-center' : 'w-6 h-6 rounded-md border border-sage-strong'}>
                      {on ? <Ionicons name="checkmark" size={14} color={Palette.white} /> : null}
                    </View>
                    <T className={on ? 'flex-1 text-[14px] text-muted line-through' : 'flex-1 text-[14px]'}>{d}</T>
                    <T weight="medium" className={on ? 'text-[12px] text-accent' : 'text-[12px] text-muted'}>
                      {l.iHaveIt}
                    </T>
                  </View>
                </Pressable>
              );
            })}
          </Card>
        </View>
      ) : null}

      {task.steps.length > 0 ? (
        <View className="gap-2">
          <View className="flex-row items-center justify-between">
            <T weight="semibold" className="text-[17px] text-accent">
              {getT().task.oneStepAtA}
            </T>
            <T className="text-[13px] text-muted">
              {step + 1} {getT().task.of} {task.steps.length}
            </T>
          </View>
          <Card>
            <Animated.View key={step} entering={fadeIn} className="gap-2 min-h-16">
              <T weight="medium" className="text-[13px] text-muted">
                {getT().task.step} {step + 1}
              </T>
              <T className="text-[15px] leading-[21px]">{task.steps[step]}</T>
            </Animated.View>
            <View className="flex-row gap-2">
              <PillButton label={t.common.back} tone="ghost" size="sm" disabled={step === 0} onPress={() => setStep((s) => Math.max(0, s - 1))} />
              <PillButton
                label={step === task.steps.length - 1 ? getT().task.thatSAll : getT().task.nextStep}
                size="sm"
                disabled={step === task.steps.length - 1}
                onPress={() => setStep((s) => Math.min(task.steps.length - 1, s + 1))}
              />
            </View>
          </Card>
        </View>
      ) : null}

      <Card>
        <View className="flex-row items-center gap-3">
          <IconCircle name="cash-outline" size="sm" />
          <View className="flex-1">
            <T weight="medium" className="text-[14px]">
              {getT().task.cost}
            </T>
            <T className="text-[13px] text-muted">{task.cost}</T>
          </View>
        </View>
        {task.noAppointment ? (
          <View className="flex-row gap-3">
            <IconCircle name="time-outline" size="sm" tone="warm" />
            <View className="flex-1 gap-0.5">
              <T weight="medium" className="text-[14px]">
                {getT().task.noAppointmentAvailable}
              </T>
              <T className="text-[13px] leading-[17px] text-muted">{task.noAppointment}</T>
            </View>
          </View>
        ) : null}
      </Card>

      {links.length > 0 || isHousing || isJobs ? (
        <View className="gap-2">
          <T weight="semibold" className="text-[17px] text-accent">
            {getT().task.documentsAndOfficialLinks}
          </T>
          {isHousing ? (
            <Card list>
              <NavRow icon="search-outline" iconTone="teal" title={l.searchHome(place)} sub={l.searchSub} onPress={() => router.push('/search/housing')} />
            </Card>
          ) : null}
          {isJobs ? (
            <Card list>
              <NavRow icon="briefcase-outline" iconTone="teal" title={l.searchJob(place)} sub={l.searchSub} onPress={() => router.push('/search/jobs')} />
              <NavRow icon="document-text-outline" iconTone="teal" title={l.createCV(countryName(profile.country))} onPress={() => router.push('/cv')} />
            </Card>
          ) : null}
          {links.length > 0 ? <LinkList links={links} /> : null}
        </View>
      ) : null}

      <View className="gap-2">
        <PillButton label={l.askMUT} icon="chatbubbles" full onPress={askMUT} />
        {task.office ? <PillButton label={l.officeIn(place)} icon="location" tone="sage" full onPress={openOffice} /> : null}
        {task.copySheet ? <PillButton label={getT().task.copyMyDetailsFor} icon="copy-outline" tone="sage" full onPress={copySheet} /> : null}
        <PillButton
          label={getT().task.officialInformationFor(countryName(profile.country))}
          icon="open-outline"
          tone="ghost"
          full
          onPress={() => WebBrowser.openBrowserAsync(country.govURL)}
        />
      </View>

      </>
      )}

      <View className="gap-2 items-center">
        <Pressable onPress={report} accessibilityRole="button">
          <View className="flex-row items-center gap-1.5 h-9">
            <Ionicons name="flag-outline" size={14} color={Palette.muted} />
            <T className="text-[13px] text-muted underline">{getT().task.thisIsNotCorrect}</T>
          </View>
        </Pressable>
        <T className="text-[12px] text-muted text-center leading-[15px]">
          {getT().task.thisGuideIsOrientative}
        </T>
      </View>
    </ScrollView>
  );
}
