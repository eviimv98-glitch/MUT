import type { Comment } from '@/features/community/types/community';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { Avatar } from '@/components/avatar';
import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { PostCard } from '@/features/community/components/post-card';
import { useCommunityStore } from '@/features/community/store/community-store';
import { commentBody } from '@/features/community/utils/seed-es';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { timeAgo } from '@/features/journey/utils/dates';
import { fadeIn } from '@/lib/motion';
import { pick } from '@/lib/i18n/lang-store';

const NO_COMMENTS: Comment[] = [];

export default function DiscussionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const post = useCommunityStore((s) => s.posts.find((p) => p.id === id));
  const comments = useCommunityStore((s) => s.comments[id]) ?? NO_COMMENTS;
  const addComment = useCommunityStore((s) => s.addComment);
  const hidePost = useCommunityStore((s) => s.hidePost);
  const name = useJourneyStore((s) => s.profile.name);
  const [text, setText] = useState('');

  if (!post) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-2 gap-4">
        <BackHeader />
        <T className="text-[15px]">{pick('This discussion is no longer available.', 'Esta conversación ya no está disponible.')}</T>
      </View>
    );
  }

  const report = () =>
    Alert.alert(pick('Report this post?', '¿Reportar esta publicación?'), pick('It will be hidden for you and sent to our team for review.', 'Se ocultará para ti y la enviaremos a nuestro equipo para revisarla.'), [
      { text: pick('Cancel', 'Cancelar'), style: 'cancel' },
      {
        text: pick('Report', 'Reportar'),
        style: 'destructive',
        onPress: () => {
          hidePost(post.id);
          router.back();
        },
      },
    ]);

  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4" keyboardShouldPersistTaps="handled">
      <BackHeader
        right={
          <Pressable onPress={report} accessibilityLabel={pick('Report post', 'Reportar publicación')}>
            <View className="h-9 px-3 flex-row items-center gap-1.5">
              <Ionicons name="flag-outline" size={15} color={Palette.muted} />
              <T className="text-[13px] text-muted">{pick('Report', 'Reportar')}</T>
            </View>
          </Pressable>
        }
      />
      <PostCard post={post} />
      <T weight="semibold" className="text-[17px] text-accent">
        {pick('Replies', 'Respuestas')} · {comments.length}
      </T>
      {comments.length === 0 ? <T className="text-[14px] text-muted">{pick('No replies yet. Be the first to help.', 'Aún no hay respuestas. Sé la primera persona en ayudar.')}</T> : null}
      {comments.map((c) => (
        <Animated.View key={c.id} entering={fadeIn}>
          <Card>
            <View className="flex-row items-center gap-2.5">
              <Avatar avatar={c.author.avatar} name={c.author.name} size="sm" />
              <T weight="medium" className="flex-1 text-[14px]">
                {c.author.name}
              </T>
              <T className="text-[12px] text-muted">{timeAgo(c.createdAt)}</T>
            </View>
            <T className="text-[14px] leading-[20px]">{commentBody(c.id, c.body)}</T>
          </Card>
        </Animated.View>
      ))}
      <Field value={text} onChangeText={setText} placeholder={pick('Write a kind reply…', 'Escribe una respuesta amable…')} multiline />
      <PillButton
        label={pick('Reply', 'Responder')}
        icon="send"
        disabled={!text.trim()}
        onPress={() => {
          addComment(post.id, text.trim(), name);
          setText('');
        }}
      />
    </KeyboardAwareScrollView>
  );
}
