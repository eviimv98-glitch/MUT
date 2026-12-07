import { router } from 'expo-router';
import { FlatList, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { PostCard } from '@/features/community/components/post-card';
import { useCommunityStore } from '@/features/community/store/community-store';
import { COMMUNITY_RULES } from '@/features/community/utils/seed';
import { RULES_ES } from '@/features/community/utils/seed-es';
import { pick } from '@/lib/i18n/lang-store';

export default function DiscussionsScreen() {
  const posts = useCommunityStore((s) => s.posts);
  const hidden = useCommunityStore((s) => s.hidden);
  const rulesAccepted = useCommunityStore((s) => s.rulesAccepted);
  const acceptRules = useCommunityStore((s) => s.acceptRules);

  if (!rulesAccepted) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
        <BackHeader />
        <T weight="bold" className="text-[26px] text-accent" accessibilityRole="header">
          {pick('Before you join', 'Antes de entrar')}
        </T>
        <T className="text-[14px] text-muted">{pick('This is a kind place. A few simple rules keep it that way.', 'Este es un lugar amable. Unas pocas reglas lo mantienen así.')}</T>
        <Card>
          {pick(COMMUNITY_RULES, RULES_ES).map((r, i) => (
            <View key={r} className="flex-row gap-3">
              <T weight="semibold" className="text-[14px] text-accent">
                {i + 1}.
              </T>
              <T className="flex-1 text-[14px] leading-[20px]">{r}</T>
            </View>
          ))}
        </Card>
        <View className="flex-1" />
        <PillButton label={pick('I agree, let me in', 'Acepto, quiero entrar')} size="lg" full onPress={acceptRules} />
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-3"
      data={posts.filter((p) => !hidden.includes(p.id))}
      keyExtractor={(p) => p.id}
      ListHeaderComponent={
        <View className="gap-3 pb-2">
          <BackHeader right={<PillButton label={pick('New post', 'Nueva publicación')} icon="add" size="sm" onPress={() => router.push('/new-post')} />} />
          <T weight="bold" className="text-[26px] text-accent" accessibilityRole="header">
            {pick('Discussions', 'Conversaciones')}
          </T>
        </View>
      }
      renderItem={({ item }) => <PostCard post={item} />}
    />
  );
}
