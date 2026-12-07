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
import { useJourneyStore } from "@/features/journey/store/journey-store";
import { countryName } from "@/features/journey/utils/countries";
import { pick } from "@/lib/i18n/lang-store";

export default function HelpScreen() {
  const country = countryName(useJourneyStore((s) => s.profile.country));
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-5"
    >
      <ScreenHeader
        title={pick("Help", "Ayuda")}
        subtitle={pick(
          "Guides, resources and support",
          "Guías, recursos y apoyo",
        )}
        right={<DateChip />}
      />

      <HeroCard
        art="help"
        footer={
          <Pressable
            onPress={() => router.push("/sos")}
            accessibilityRole="button"
            accessibilityLabel={pick(
              "SOS support, get immediate confidential help",
              "Ayuda SOS, ayuda inmediata y confidencial",
            )}
          >
            <View className="h-14 rounded-full bg-accent flex-row items-center gap-4 px-5">
              <Ionicons name="call" size={20} color={Palette.white} />
              <View className="flex-1">
                <T
                  weight="semibold"
                  className="text-[15px] text-accent-foreground"
                >
                  {pick("SOS support", "Ayuda SOS")}
                </T>
                <T className="text-[12px] text-accent-foreground/80">
                  {pick(
                    "Get immediate, confidential help",
                    "Ayuda inmediata y confidencial",
                  )}
                </T>
              </View>
              <PressChevron color={Palette.white} />
            </View>
          </Pressable>
        }
      >
        <T className="text-[14px] text-muted">
          {pick("You’re not alone", "No estás sola ni solo")}
        </T>
        <T weight="bold" className="text-[22px] leading-[27px] text-accent">
          {pick("Support when you need it", "Apoyo cuando lo necesitas")}
        </T>
        <T className="text-[13px] leading-[17px] text-muted">
          {pick(
            "Reliable information, trusted organisations and confidential help, all in one place.",
            "Información fiable, organizaciones de confianza y ayuda confidencial, todo en un lugar.",
          )}
        </T>
      </HeroCard>

      <View className="gap-3">
        <SectionHeader
          title={pick("Helpful resources", "Recursos útiles")}
          action={pick("View all", "Ver todo")}
          pill
          onAction={() => router.push("/resources")}
        />
        <Card list>
          <NavRow
            icon="document-text-outline"
            title={pick("Immigration guides", "Guías de extranjería")}
            sub={pick(
              "Step-by-step guides for your situation",
              "Guías paso a paso para tu situación",
            )}
            onPress={() => router.push("/resources/rights")}
          />
          <NavRow
            icon="medkit-outline"
            title={pick("Doctors and psychologists", "Médicos y psicólogos")}
            sub={pick("Near you or online, today", "Cerca de ti u online, hoy")}
            onPress={() => router.push("/doctors")}
          />
          <NavRow
            icon="home-outline"
            title={pick("Find a home", "Buscar vivienda")}
            sub={pick("Real listings with your filters", "Anuncios reales con tus filtros")}
            onPress={() => router.push("/housing")}
          />
          <NavRow
            icon="people-outline"
            title={pick("Trusted organisations", "Organizaciones de confianza")}
            sub={pick(
              `Verified support services in ${country}`,
              `Servicios de apoyo verificados en ${country}`,
            )}
            onPress={() => router.push("/resources")}
          />
          <NavRow
            icon="chatbubbles-outline"
            title={pick("Community support", "Apoyo de la comunidad")}
            sub={pick(
              "Ask questions and share experiences",
              "Pregunta y comparte experiencias",
            )}
            onPress={() => router.push("/discussions")}
          />
        </Card>
      </View>

      <Pressable
        onPress={() => router.push("/resources/mental")}
        accessibilityRole="button"
        accessibilityLabel={pick(
          "You've got this. Emotional support",
          "Tú puedes. Apoyo emocional",
        )}
      >
        <Card>
          <View className="flex-row items-center gap-3">
            <View className="flex-1 gap-1.5">
              <T className="text-[14px] text-muted">
                {pick("Your situation", "Tu situación")}
              </T>
              <T weight="bold" className="text-[20px] text-accent">
                {pick("You’ve got this", "Tú puedes con esto")}
              </T>
              <T className="text-[13px] leading-[17px] text-muted">
                {pick(
                  "Keep going. We’re here to help every step of the way.",
                  "Sigue adelante. Estamos aquí para ayudarte en cada paso.",
                )}
              </T>
            </View>
            <Art kind="rest" size={88} />
          </View>
        </Card>
      </Pressable>

      <Card list>
        <NavRow
          icon="settings-outline"
          title={pick("Settings and privacy", "Ajustes y privacidad")}
          sub={pick(
            "Your details, language, export or delete your data",
            "Tus datos, idioma, exportar o borrar tus datos",
          )}
          onPress={() => router.push("/settings")}
        />
      </Card>
    </ScrollView>
  );
}
