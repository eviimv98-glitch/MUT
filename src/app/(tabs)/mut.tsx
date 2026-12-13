import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useRef } from 'react';
import { ActivityIndicator, Keyboard, ScrollView, TextInput, View } from 'react-native';
import { KeyboardAvoidingView, useKeyboardState } from 'react-native-keyboard-controller';

import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { ChatBubble } from '@/features/assistant/components/chat-bubble';
import { useAssistantScreen } from '@/features/assistant/hooks/use-assistant-screen';
import { cn } from '@/lib/cn';
import { confirmDelete } from '@/lib/confirm';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { countryName } from '@/features/journey/utils/countries';
import { useT } from '@/lib/i18n/strings';

export default function AssistantScreen() {
  const a = useT().assistant;
  const l = useT().local;
  const country = useJourneyStore((st) => st.profile.country);
  const s = useAssistantScreen();
  const scroll = useRef<ScrollView>(null);
  const last = s.messages.at(-1);
  const canSend = s.draft.trim().length > 0 && !s.busy;
  const keyboardOpen = useKeyboardState((k) => k.isVisible);
  const dismiss = () => {
    Keyboard.dismiss();
    return false;
  };

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
      <View className="px-5 pt-safe-offset-2 gap-2" onStartShouldSetResponder={dismiss}>
        <View className="flex-row items-center gap-3">
          <IconCircle name="chatbubbles" tone="teal" />
          <T weight="bold" className="flex-1 text-[24px] text-accent" accessibilityRole="header">
            {a.title}
          </T>
          {s.messages.length ? (
            <PillButton
              label={a.newChat}
              icon="add"
              size="sm"
              tone="ghost"
              onPress={() => confirmDelete({ title: a.newChat, confirmLabel: a.newChat, onConfirm: s.clear })}
            />
          ) : null}
        </View>
        <T className="text-[13px] text-muted leading-[17px]">{a.disclaimer}</T>
      </View>

      <ScrollView
        ref={scroll}
        className="flex-1"
        contentContainerClassName="px-5 py-4 gap-4"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
        <View className="self-start max-w-[88%] rounded-3xl px-4 py-3 bg-sage">
          <T className="text-[16px] leading-[23px]">{a.hello(s.name)}</T>
        </View>
        {s.messages.length === 0 ? (
          <PillButton label={l.createCV(countryName(country))} icon="briefcase" tone="sage" onPress={() => router.push('/cv')} />
        ) : null}
        {s.messages.map((m) => (
          <ChatBubble
            key={m.id}
            message={m}
            speaking={s.speakingID === m.id}
            onRead={() => s.toggleRead(m)}
            onShare={() => s.shareWhatsApp(m.text)}
            onRetry={m.id === last?.id ? s.retry : undefined}
            onAdd={() => s.addToPlan(m)}
          />
        ))}
        {s.busy ? (
          <View className="self-start flex-row items-center gap-2 rounded-[24px] px-4 py-3 bg-surface border border-border">
            <ActivityIndicator color={Palette.teal} />
            <T className="text-[15px] text-muted">{s.busy === 'photo' ? a.reading : a.thinking}</T>
          </View>
        ) : null}
      </ScrollView>

      <View className={cn('px-5 pt-2 gap-2 border-t border-border bg-background', keyboardOpen ? 'pb-3' : 'pb-safe-offset-28')}>
        {s.notice ? <T className="text-[13px] text-rose leading-[17px]">{s.notice}</T> : null}
        {s.photoSheet ? (
          <Card>
            <T weight="semibold" className="text-[16px]">
              {a.photoTitle}
            </T>
            <T className="text-[14px] text-muted leading-[19px]">{a.photoSub}</T>
            <View className="flex-row items-center gap-2">
              <Ionicons name="shield-checkmark" size={15} color={Palette.teal} />
              <T className="flex-1 text-[13px] text-accent">{a.photoNotSaved}</T>
            </View>
            <PillButton label={a.photoTake} icon="camera" full size="lg" onPress={() => s.pickPhoto('camera')} />
            <PillButton label={a.photoChoose} icon="images" full tone="sage" onPress={() => s.pickPhoto('library')} />
            <PillButton label={a.cancel} full tone="ghost" size="sm" onPress={() => s.setPhotoSheet(false)} />
          </Card>
        ) : keyboardOpen ? null : (
          <PillButton
            label={a.photoLetter}
            icon="camera"
            tone="rose"
            full
            disabled={!!s.busy}
            onPress={s.openPhotoSheet}
          />
        )}
        {s.focus ? (
          <View className="flex-row items-center gap-2 self-start rounded-full bg-sage ps-3 pe-1 h-9">
            <T weight="medium" numberOfLines={1} className="shrink text-[13px] text-accent">
              {l.focusOn(s.focus.title)}
            </T>
            <Pressable onPress={s.clearFocus} accessibilityRole="button" accessibilityLabel={a.cancel}>
              <View className="w-7 h-7 rounded-full items-center justify-center">
                <Ionicons name="close" size={16} color={Palette.teal} />
              </View>
            </Pressable>
          </View>
        ) : null}
        {s.listening ? <T className="text-[13px] text-accent">{a.listening}</T> : null}
        <View className="flex-row items-end gap-2">
          <TextInput
            value={s.draft}
            onChangeText={s.setDraft}
            placeholder={a.placeholder}
            placeholderTextColor={Palette.muted}
            selectionColor={Palette.teal}
            multiline
            className="flex-1 font-dm text-[16px] text-foreground bg-surface border border-border rounded-[24px] px-4 pt-3 pb-3 max-h-32 min-h-12"
            accessibilityLabel={a.placeholder}
          />
          <Pressable onPress={s.toggleMic} accessibilityRole="button" accessibilityLabel={s.listening ? a.stopSpeaking : a.speak}>
            <View className={cn('w-12 h-12 rounded-full items-center justify-center', s.listening ? 'bg-rose' : 'bg-sage')}>
              <Ionicons name={s.listening ? 'stop' : 'mic'} size={22} color={s.listening ? Palette.white : Palette.teal} />
            </View>
          </Pressable>
          <Pressable onPress={() => void s.sendText()} isDisabled={!canSend} accessibilityRole="button" accessibilityLabel={a.send}>
            <View className={cn('w-12 h-12 rounded-full items-center justify-center bg-accent', canSend ? '' : 'opacity-40')}>
              <Ionicons name="arrow-up" size={22} color={Palette.white} />
            </View>
          </Pressable>
        </View>
        {s.busy ? null : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2" keyboardShouldPersistTaps="handled">
            {s.suggestions.map((q) => (
              <Pressable key={q} onPress={() => void s.sendText(q)} accessibilityRole="button" accessibilityLabel={q}>
                <View className="h-9 px-3 rounded-full border border-border bg-surface justify-center">
                  <T className="text-[13px] text-accent">{q}</T>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
