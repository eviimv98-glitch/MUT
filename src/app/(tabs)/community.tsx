import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';

import { HeroCard } from '@/components/hero-card';
import { PillButton } from '@/components/pill-button';
import { SectionHeader } from '@/components/section-header';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { PersonCard } from '@/features/community/components/person-card';
import { PostCard } from '@/features/community/components/post-card';
import { useCommunityStore } from '@/features/community/store/community-store';
import { fillCity } from '@/features/community/utils/fill';
import { PEOPLE } from '@/features/community/utils/seed';
import { personBio, postBody, postTitle } from '@/features/community/utils/seed-text';
import { cityName } from '@/features/journey/utils/countries';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { getT } from '@/lib/i18n/strings';


export default function CommunityScreen() {
  const [query, setQuery] = useState('');
  const city = useJourneyStore((s) => s.profile.city);
  const posts = useCommunityStore((s) => s.posts);
  const hidden = useCommunityStore((s) => s.hidden);
  const q = query.trim().toLowerCase();
  const visible = posts.filter(
    (p) => !hidden.includes(p.id) && (!q || `${fillCity(postTitle(p.id, p.title), city)} ${postBody(p.id, p.body)} ${p.author.name}`.toLowerCase().includes(q)),
  );
  const people = PEOPLE.filter((p) => !q || `${p.author.name} ${personBio(p.id, p.bio)} ${p.languages.join(' ')}`.toLowerCase().includes(q));

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5"
      keyboardShouldPersistTaps="handled">
      <View className="flex-row items-start gap-3">
        <View className="flex-1 gap-0.5">
          <T weight="bold" className="text-[28px] leading-[34px] text-accent" accessibilityRole="header">
            {getT().community.community}
          </T>
          <T className="text-[14px] text-muted leading-[18px]">{getT().community.connectWithFellowTravelers}</T>
        </View>
        <View className="w-40 h-10 rounded-full bg-sage/70 flex-row items-center gap-2 px-3">
          <Ionicons name="search" size={16} color={Palette.teal} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={getT().community.search}
            placeholderTextColor={Palette.muted}
            className="flex-1 font-dm text-[13px] leading-none text-foreground"
            returnKeyType="search"
            accessibilityLabel={getT().community.searchCommunity}
          />
        </View>
      </View>

      <HeroCard art="community" footer={<PillButton label={getT().community.exploreCommunity} arrow size="lg" onPress={() => router.push('/discussions')} />}>
        <T weight="medium" className="text-[12px] tracking-widest text-muted">
          {getT().community.aKinderJourneyTogether}
        </T>
        <T weight="bold" className="text-[22px] leading-[27px] text-accent">
          {getT().community.samePlacesBrighterStories}
        </T>
        <T className="text-[14px] leading-[18px] text-muted">{getT().community.askQuestionsShareTips}</T>
      </HeroCard>

      <View className="gap-3">
        <SectionHeader title={getT().community.discussionsForYou} action={getT().community.seeAll} onAction={() => router.push('/discussions')} />
        {visible.length === 0 ? (
          <T className="text-[14px] text-muted">{getT().community.nothingMatchesYetTry(query)}</T>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5" contentContainerClassName="px-5 gap-3">
            {visible.slice(0, 6).map((p) => (
              <View key={p.id} className="w-64">
                <PostCard post={p} compact />
              </View>
            ))}
          </ScrollView>
        )}
      </View>

      <HeroCard art="meet" tone="sage" footer={<PillButton label={getT().community.findPeopleIn(cityName(city))} arrow onPress={() => router.push('/people')} />}>
        <View className="flex-row items-center gap-2">
          <Ionicons name="leaf-outline" size={15} color={Palette.teal} />
          <T weight="medium" className="text-[12px] tracking-widest text-muted">
            {getT().community.meetPeopleNearYou}
          </T>
        </View>
        <T weight="bold" className="text-[19px] leading-[24px] text-accent">
          {getT().community.travelingToSoon(cityName(city))}
        </T>
        <T className="text-[13px] leading-[17px] text-muted">{getT().community.findVerifiedMembersAnd}</T>
      </HeroCard>

      <View className="gap-3">
        <SectionHeader title={getT().community.peopleYouMightLike} action={getT().community.seeAll} onAction={() => router.push('/people')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5" contentContainerClassName="px-5 gap-3">
          {people.map((p) => (
            <View key={p.id} className="w-48">
              <PersonCard person={p} />
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}
