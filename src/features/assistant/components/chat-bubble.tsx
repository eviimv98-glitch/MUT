import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { View } from 'react-native';

import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import type { ChatMessage } from '@/features/assistant/types/assistant';
import { formatDate } from '@/features/journey/utils/dates';
import { cn } from '@/lib/cn';
import { durations, easings } from '@/lib/motion';
import { useT } from '@/lib/i18n/strings';

const RTL_SCRIPT = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;

// Each message reads in its own script's direction, so Latin replies stay intact in Arabic.
const textDirection = (text: string) => ({ writingDirection: RTL_SCRIPT.test(text) ? ('rtl' as const) : ('ltr' as const) });

type ChatBubbleProps = {
  message: ChatMessage;
  speaking: boolean;
  onRead: () => void;
  onShare: () => void;
  onRetry?: () => void;
  onAdd?: () => void;
};

export function ChatBubble({ message, speaking, onRead, onShare, onRetry, onAdd }: ChatBubbleProps) {
  const a = useT().assistant;
  const l = useT().local;
  const mine = message.role === 'user';
  return (
    <Animated.View
      entering={FadeInDown.duration(durations.base).easing(easings.enter)}
      className={cn('gap-2 max-w-[88%]', mine ? 'self-end items-end' : 'self-start items-start')}>
      <View className={cn('rounded-[24px] px-4 py-3 gap-2', mine ? 'bg-accent' : message.error ? 'bg-rose-soft' : 'bg-surface border border-border')}>
        {message.photo ? (
          <View className="flex-row items-center gap-2">
            <Ionicons name="document-text" size={16} color={Palette.white} />
            <T weight="semibold" className="text-[14px] text-accent-foreground">
              {a.photoSent}
            </T>
          </View>
        ) : null}
        <T className={cn('text-[16px] leading-[23px]', mine ? 'text-accent-foreground' : 'text-foreground')} style={textDirection(message.text)} selectable>
          {message.text}
        </T>
      </View>
      {message.sos ? (
        <View className="gap-2 self-stretch rounded-3xl bg-rose-soft p-4">
          <T weight="semibold" className="text-[15px] text-rose">
            {a.sosTitle}
          </T>
          <PillButton label={a.sosOpen} icon="call" tone="rose" onPress={() => router.push('/sos')} />
        </View>
      ) : null}
      {message.noted ? (
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="bookmark" size={14} color={Palette.teal} />
          <T className="text-[13px] text-accent">{l.noted}</T>
        </View>
      ) : null}
      {message.deadline ? (
        <View className="gap-2 self-stretch rounded-3xl bg-sage p-4">
          <View className="flex-row items-center gap-2">
            <Ionicons name="calendar" size={16} color={Palette.teal} />
            <T weight="semibold" className="flex-1 text-[15px] text-accent">
              {message.deadline.title}
            </T>
          </View>
          <T className="text-[14px] text-muted">{l.dueOn(formatDate(message.deadline.date))}</T>
          {message.added ? (
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="checkmark-circle" size={16} color={Palette.teal} />
              <T weight="medium" className="text-[14px] text-accent">
                {l.addedToPlan}
              </T>
            </View>
          ) : onAdd ? (
            <PillButton label={l.addToPlan} icon="add" size="sm" onPress={onAdd} />
          ) : null}
        </View>
      ) : null}
      {!mine && !message.error ? (
        <View className="flex-row gap-2">
          <Pressable onPress={onRead} accessibilityRole="button" accessibilityLabel={speaking ? a.stopReading : a.readAloud}>
            <View className="flex-row items-center gap-1.5 h-9 px-3 rounded-full bg-sage">
              <Ionicons name={speaking ? 'stop' : 'volume-high'} size={15} color={Palette.teal} />
              <T weight="medium" className="text-[13px] text-accent">
                {speaking ? a.stopReading : a.readAloud}
              </T>
            </View>
          </Pressable>
          <Pressable onPress={onShare} accessibilityRole="button" accessibilityLabel={a.shareWhatsApp}>
            <View className="flex-row items-center gap-1.5 h-9 px-3 rounded-full border border-border">
              <Ionicons name="logo-whatsapp" size={15} color={Palette.teal} />
              <T weight="medium" className="text-[13px] text-accent">
                {a.whatsApp}
              </T>
            </View>
          </Pressable>
        </View>
      ) : null}
      {message.error && onRetry ? <PillButton label={a.tryAgain} icon="refresh" size="sm" tone="ghost" onPress={onRetry} /> : null}
    </Animated.View>
  );
}
