import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Card } from '@/components/card';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useCommunityStore } from '@/features/community/store/community-store';
import type { Post } from '@/features/community/types/community';
import { fillCity } from '@/features/community/utils/fill';
import { postBody, postTitle } from '@/features/community/utils/seed-es';
import { cityName } from '@/features/journey/utils/countries';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { timeAgo } from '@/features/journey/utils/dates';
import { pick } from '@/lib/i18n/lang-store';

type PostCardProps = { post: Post; compact?: boolean };

export function PostCard({ post, compact }: PostCardProps) {
  const city = cityName(useJourneyStore((s) => s.profile.city));
  const liked = useCommunityStore((s) => s.liked.includes(post.id));
  const comments = useCommunityStore((s) => s.comments[post.id]?.length ?? 0);
  const toggleLike = useCommunityStore((s) => s.toggleLike);
  return (
    <Pressable onPress={() => router.push(`/discussion/${post.id}`)} accessibilityRole="button" accessibilityLabel={fillCity(postTitle(post.id, post.title), city)}>
      <Card>
        <View className="flex-row items-center gap-2.5">
          <Avatar avatar={post.author.avatar} name={post.author.name} size="sm" />
          <View className="flex-1">
            <View className="flex-row items-center gap-1">
              <T weight="medium" className="text-[13px]" numberOfLines={1}>
                {post.author.name}
              </T>
              {post.author.verified ? <Ionicons name="checkmark-circle" size={12} color={Palette.teal} /> : null}
            </View>
            <T className="text-[11px] text-muted">{timeAgo(post.createdAt)}</T>
          </View>
        </View>
        <View className="gap-1">
          <T weight="semibold" className="text-[15px] leading-[20px] text-accent" numberOfLines={compact ? 2 : undefined}>
            {fillCity(postTitle(post.id, post.title), city)}
          </T>
          <T className="text-[12px] leading-[17px] text-muted" numberOfLines={compact ? 3 : undefined}>
            {fillCity(postBody(post.id, post.body), city)}
          </T>
        </View>
        <View className="flex-row items-center gap-5">
          <Pressable
            onPress={() => toggleLike(post.id)}
            accessibilityRole="button"
            accessibilityLabel={liked ? pick('Unlike', 'Quitar me gusta') : pick('Like', 'Me gusta')}
            accessibilityState={{ selected: liked }}>
            <View className="flex-row items-center gap-1.5 h-8">
              <Ionicons name={liked ? 'heart' : 'heart-outline'} size={17} color={liked ? Palette.rose : Palette.teal} />
              <T className="text-[12px]">{post.likes + (liked ? 1 : 0)}</T>
            </View>
          </Pressable>
          <View className="flex-row items-center gap-1.5 h-8">
            <Ionicons name="chatbubble-outline" size={16} color={Palette.teal} />
            <T className="text-[12px]">{comments}</T>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}
