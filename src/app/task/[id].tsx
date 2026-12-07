import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { Presets } from 'react-native-pulsar';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { DoneButton } from '@/features/journey/components/done-button';
import { PhaseCelebration } from '@/features/journey/components/phase-celebration';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { COUNTRIES } from '@/features/journey/utils/countries';
import { formatDate, relativeLabel } from '@/features/journey/utils/dates';
import { findTask, phaseTaskIDs } from '@/features/journey/utils/schedule';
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
  const [step, setStep] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const task = findTask(id, profile);

  useEffect(() => () => void Speech.stop(), []);

  if (!task) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-2 gap-4">
        <BackHeader />
        <T className="text-[15px]">This step could not be found.</T>
      </View>
    );
  }

  const country = COUNTRIES[profile.country];
  const readAloud = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`${task.title}. ${task.why}. ${task.steps.join('. ')}`, {
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
    });
  };

  const copySheet = async () => {
    const lines = [
      `Name: ${profile.name}`,
      profile.birthDate ? `Date of birth: ${profile.birthDate}` : null,
      `Nationality: ${profile.origin}`,
      profile.address ? `Address: ${profile.address}` : `City: ${profile.city}`,
      `Arrival date: ${formatDate(profile.arrival)}`,
      `Reason for stay: ${profile.reason}`,
    ].filter(Boolean);
    await Clipboard.setStringAsync(lines.join('\n'));
    Presets.System.notificationSuccess();
    Alert.alert('Copied', 'Your details are ready to paste into the form.');
  };

  const report = () =>
    Alert.alert('Something is not correct?', 'Thank you. We will review this step and update it.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Send report', onPress: reportIssue },
    ]);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-6 gap-5">
      <BackHeader
        right={
          <Pressable onPress={readAloud} accessibilityRole="button" accessibilityLabel={speaking ? 'Stop reading' : 'Read aloud'}>
            <View className="h-9 px-3 rounded-full bg-sage flex-row items-center gap-1.5">
              <Ionicons name={speaking ? 'stop' : 'volume-medium-outline'} size={15} color={Palette.teal} />
              <T weight="medium" className="text-[12px] text-accent">
                {speaking ? 'Stop' : 'Read aloud'}
              </T>
            </View>
          </Pressable>
        }
      />

      <View className="gap-3">
        <View className="flex-row items-center gap-2">
          <IconCircle name={task.icon.ion as keyof typeof Ionicons.glyphMap} size="sm" tone={doneOn ? 'teal' : 'sage'} />
          <View className="px-2.5 h-6 rounded-full bg-sage items-center justify-center">
            <T weight="medium" className="text-[11px]">
              {doneOn ? 'Done' : relativeLabel(task.due)}
            </T>
          </View>
          {task.essential ? (
            <View className="px-2.5 h-6 rounded-full bg-warm items-center justify-center">
              <T weight="medium" className="text-[11px]">
                Essential
              </T>
            </View>
          ) : null}
        </View>
        <T weight="bold" className="text-[24px] leading-[30px] text-accent" accessibilityRole="header">
          {task.title}
        </T>
        {task.localName ? <T className="text-[13px] text-muted">Locally called “{task.localName}”</T> : null}
        <T className="text-[14px] leading-[20px]">{task.why}</T>
      </View>

      <DoneButton doneOn={doneOn} onToggle={() => toggleDone(task.id, task.phase, phaseTaskIDs(task.phase))} />
      <PhaseCelebration />

      {task.documents.length > 0 ? (
        <View className="gap-2">
          <T weight="semibold" className="text-[17px] text-accent">
            What to bring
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
              One step at a time
            </T>
            <T className="text-[12px] text-muted">
              {step + 1} of {task.steps.length}
            </T>
          </View>
          <Card>
            <Animated.View key={step} entering={fadeIn} className="gap-2 min-h-16">
              <T weight="medium" className="text-[12px] text-muted">
                Step {step + 1}
              </T>
              <T className="text-[15px] leading-[21px]">{task.steps[step]}</T>
            </Animated.View>
            <View className="flex-row gap-2">
              <PillButton label="Back" tone="ghost" size="sm" disabled={step === 0} onPress={() => setStep((s) => Math.max(0, s - 1))} />
              <PillButton
                label={step === task.steps.length - 1 ? 'That’s all' : 'Next step'}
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
            <T weight="medium" className="text-[13px]">
              Cost
            </T>
            <T className="text-[12px] text-muted">{task.cost}</T>
          </View>
        </View>
        {task.noAppointment ? (
          <View className="flex-row gap-3">
            <IconCircle name="time-outline" size="sm" tone="warm" />
            <View className="flex-1 gap-0.5">
              <T weight="medium" className="text-[13px]">
                No appointment available?
              </T>
              <T className="text-[12px] leading-[17px] text-muted">{task.noAppointment}</T>
            </View>
          </View>
        ) : null}
      </Card>

      <View className="gap-2">
        {task.copySheet ? <PillButton label="Copy my details for the form" icon="copy-outline" tone="sage" full onPress={copySheet} /> : null}
        <PillButton
          label={`Official information for ${country.name}`}
          icon="open-outline"
          tone="ghost"
          full
          onPress={() => WebBrowser.openBrowserAsync(country.govURL)}
        />
      </View>

      <View className="gap-2 items-center">
        <Pressable onPress={report} accessibilityRole="button">
          <View className="flex-row items-center gap-1.5 h-9">
            <Ionicons name="flag-outline" size={14} color={Palette.muted} />
            <T className="text-[12px] text-muted underline">This is not correct</T>
          </View>
        </Pressable>
        <T className="text-[11px] text-muted text-center leading-[15px]">
          This guide is orientative. Rules change, so always confirm with the official office.
        </T>
      </View>
    </ScrollView>
  );
}
