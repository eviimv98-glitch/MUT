import { Art } from "@/components/art";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, View } from "react-native";

import { Card } from "@/components/card";
import { DateChip } from "@/components/date-chip";
import { HeroCard } from "@/components/hero-card";
import { PressChevron } from "@/components/list-row";
import { NavRow } from "@/components/nav-row";
import { Pressable } from "@/components/pressable";
import { ScreenHeader } from "@/components/screen-header";
import { SectionHeader } from "@/components/section-header";
import { T } from "@/components/text";
import { Palette } from "@/constants/theme";
import { AssistantEntry } from '@/features/assistant/components/assistant-entry';
import { useJourneyStore } from "@/features/journey/store/journey-store";
import { countryName } from "@/features/journey/utils/countries";
import { getT } from '@/lib/i18n/strings';

export default function HelpScreen() {
  const country = countryName(useJourneyStore((s) => s.profile.country));
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5"
    >
      <ScreenHeader
        title={getT().help.help}
        subtitle={getT().help.guidesResourcesAndSupport}
        right={<DateChip />}
      />

      <HeroCard
        art="help"
        footer={
          <Pressable
            onPress={() => router.push("/sos")}
            accessibilityRole="button"
            accessibilityLabel={getT().help.sosSupportGetImmediate}
          >
            <View className="h-14 rounded-full bg-accent flex-row items-center gap-4 px-5">
              <Ionicons name="call" size={20} color={Palette.white} />
              <View className="flex-1">
                <T
                  weight="semibold"
                  className="text-[15px] text-accent-foreground"
                >
                  {getT().help.sosSupport}
                </T>
                <T className="text-[12px] text-accent-foreground/80">
                  {getT().help.getImmediateConfidentialHelp}
                </T>
              </View>
              <PressChevron color={Palette.white} />
            </View>
          </Pressable>
        }
      >
        <T className="text-[14px] text-muted">
          {getT().help.youReNotAlone}
        </T>
        <T weight="bold" className="text-[22px] leading-[27px] text-accent">
          {getT().help.supportWhenYouNeed}
        </T>
        <T className="text-[13px] leading-[17px] text-muted">
          {getT().help.reliableInformationTrustedOr}
        </T>
      </HeroCard>

      <AssistantEntry />

      <View className="gap-3">
        <SectionHeader
          title={getT().help.helpfulResources}
          action={getT().help.viewAll}
          pill
          onAction={() => router.push("/resources")}
        />
        <Card list>
          <NavRow
            icon="document-text-outline"
            title={getT().help.immigrationGuides}
            sub={getT().help.stepByStepGuides}
            onPress={() => router.push("/resources/rights")}
          />
          <NavRow
            icon="medkit-outline"
            title={getT().help.doctorsAndPsychologists}
            sub={getT().help.nearYouOrOnline}
            onPress={() => router.push("/doctors")}
          />
          <NavRow
            icon="home-outline"
            title={getT().help.findAHome}
            sub={getT().help.realListingsWithYour}
            onPress={() => router.push("/housing")}
          />
          <NavRow
            icon="briefcase-outline"
            title={getT().jobs.findWork}
            sub={getT().jobs.entrySub}
            onPress={() => router.push("/jobs")}
          />
          <NavRow
            icon="people-outline"
            title={getT().help.trustedOrganisations}
            sub={getT().help.verifiedSupportServicesIn(country)}
            onPress={() => router.push("/resources")}
          />
          <NavRow
            icon="chatbubbles-outline"
            title={getT().help.communitySupport}
            sub={getT().help.askQuestionsAndShare}
            onPress={() => router.push("/discussions")}
          />
        </Card>
      </View>

      <Pressable
        onPress={() => router.push("/resources/mental")}
        accessibilityRole="button"
        accessibilityLabel={getT().help.youVeGotThis}
      >
        <Card>
          <View className="flex-row items-center gap-3">
            <View className="flex-1 gap-1.5">
              <T className="text-[14px] text-muted">
                {getT().help.yourSituation}
              </T>
              <T weight="bold" className="text-[20px] text-accent">
                {getT().help.youVeGotThis2}
              </T>
              <T className="text-[13px] leading-[17px] text-muted">
                {getT().help.keepGoingWeRe}
              </T>
            </View>
            <Art kind="rest" size={88} />
          </View>
        </Card>
      </Pressable>

      <Card list>
        <NavRow
          icon="settings-outline"
          title={getT().help.settingsAndPrivacy}
          sub={getT().help.yourDetailsLanguageExport}
          onPress={() => router.push("/settings")}
        />
      </Card>
    </ScrollView>
  );
}
