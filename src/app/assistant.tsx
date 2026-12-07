import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';
import { ActivityIndicator, ScrollView, TextInput, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { BackHeader } from '@/components/back-header';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { ChatBubble } from '@/features/assistant/components/chat-bubble';
import { useAssistantScreen } from '@/features/assistant/hooks/use-assistant-screen';
import { cn } from '@/lib/cn';
import { confirmDelete } from '@/lib/confirm';
import { useT } from '@/lib/i18n/strings';

export default function AssistantScreen() {
  const a = useT().assistant;
  const s = useAssistantScreen();
  const scroll = useRef<ScrollView>(null);
  const last = s.messages.at(-1);
  const canSend = s.draft.trim().length > 0 && !s.busy;

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
      <View className="px-5 pt-safe-offset-2 gap-3">
        <BackHeader
          right={
            s.messages.length ? (
              <PillButton
                label={a.newChat}
                icon="add"
                size="sm"
                tone="ghost"
                onPress={() => confirmDelete({ title: a.newChat, confirmLabel: a.newChat, onConfirm: s.clear })}
              />
            ) : null
          }
        />
        <View className="flex-row items-center gap-3">
          <IconCircle name="chatbubbles" tone="teal" />
          <View className="flex-1">
            <T weight="bold" className="text-[22px] text-accent" accessibilityRole="header">
              {a.title}
            </T>
            <T className="text-[13px] text-muted leading-[17px]">{a.disclaimer}</T>
          </View>
        </View>
      </View>

      <ScrollView
        ref={scroll}
        className="flex-1"
        contentContainerClassName="px-5 py-4 gap-4"
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
        <View className="self-start max-w-[88%] rounded-3xl px-4 py-3 bg-sage">
          <T className="text-[16px] leading-[23px]">{a.hello(s.name)}</T>
        </View>
        {s.messages.map((m) => (
          <ChatBubble
            key={m.id}
            message={m}
            speaking={s.speakingID === m.id}
            onRead={() => s.toggleRead(m)}
            onShare={() => s.shareWhatsApp(m.text)}
            onRetry={m.id === last?.id ? s.retry : undefined}
          />
        ))}
        {s.busy ? (
          <View className="self-start flex-row items-center gap-2 rounded-3xl px-4 py-3 bg-surface border border-border">
            <ActivityIndicator color={Palette.teal} />
            <T className="text-[15px] text-muted">{s.busy === 'photo' ? a.reading : a.thinking}</T>
          </View>
        ) : null}
      </ScrollView>

      <View className="px-5 pt-2 pb-safe-offset-2 gap-2 border-t border-border bg-background">
        {s.notice ? <T className="text-[13px] text-rose leading-[17px]">{s.notice}</T> : null}
        {s.photoSheet ? (
          <View className="gap-3 rounded-3xl bg-surface border border-border p-4">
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
          </View>
        ) : (
          <PillButton
            label={a.photoLetter}
            icon="camera"
            tone="rose"
            full
            disabled={!!s.busy}
            onPress={() => s.setPhotoSheet(true)}
          />
        )}
        {s.listening ? <T className="text-[13px] text-accent">{a.listening}</T> : null}
        <View className="flex-row items-end gap-2">
          <TextInput
            value={s.draft}
            onChangeText={s.setDraft}
            placeholder={a.placeholder}
            placeholderTextColor={Palette.muted}
            selectionColor={Palette.teal}
            multiline
            className="flex-1 font-dm text-[16px] text-foreground bg-surface border border-border rounded-3xl px-4 pt-3 pb-3 max-h-32 min-h-12"
            accessibilityLabel={a.placeholder}
          />
          <Pressable onPress={s.toggleMic} accessibilityRole="button" accessibilityLabel={s.listening ? a.stopSpeaking : a.speak}>
            <View className={cn('w-12 h-12 rounded-full items-center justify-center', s.listening ? 'bg-rose' : 'bg-sage')}>
              <Ionicons name={s.listening ? 'stop' : 'mic'} size={22} color={s.listening ? Palette.white : Palette.teal} />
            </View>
          </Pressable>
          <Pressable onPress={s.sendText} isDisabled={!canSend} accessibilityRole="button" accessibilityLabel={a.send}>
            <View className={cn('w-12 h-12 rounded-full items-center justify-center bg-accent', canSend ? '' : 'opacity-40')}>
              <Ionicons name="arrow-up" size={22} color={Palette.white} />
            </View>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
