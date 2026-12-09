// @newly-subscriptions
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, View } from "react-native";
import { Presets } from "react-native-pulsar";
import type { PurchasesIntroPrice, PurchasesPackage } from "react-native-purchases";

import { Card } from "@/components/card";
import { IconCircle } from "@/components/icon-circle";
import { Logo } from "@/components/logo";
import { PillButton } from "@/components/pill-button";
import { Pressable } from "@/components/pressable";
import { T } from "@/components/text";
import { Palette } from "@/constants/theme";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { useJourneyStore } from "@/features/journey/store/journey-store";
import { cityName } from "@/features/journey/utils/countries";
import { allTasks } from "@/features/journey/utils/schedule";
import { PlanOption } from "@/features/paywall/components/plan-option";
import { privacyURL, termsURL } from "@/features/paywall/utils/legal-links";
import { chargeDate } from "@/features/paywall/utils/plan-prices";
import { useLang } from "@/lib/i18n/lang-store";
import type { PremiumReason } from "@/features/premium/utils/gate";
import { useT } from "@/lib/i18n/strings";
import { track } from "@/lib/track";

const FALLBACK = { monthly: 9.99, annual: 94.99 };
const UNIT_DAYS: Record<string, number> = { DAY: 1, WEEK: 7, MONTH: 30, YEAR: 365 };

/** A free introductory period, if the store offers one. */
function freeTrial(intro: PurchasesIntroPrice | null | undefined) {
  if (!intro || intro.price > 0) return null;
  return { n: intro.periodNumberOfUnits, unit: intro.periodUnit, days: intro.periodNumberOfUnits * (UNIT_DAYS[intro.periodUnit] ?? 1) };
}

function money(value: number, currency: string, lang: string): string {
  return new Intl.NumberFormat(lang, { style: "currency", currency }).format(
    value,
  );
}

export default function PaywallScreen() {
  const t = useT();
  const p = t.paywall;
  const l = t.local;
  const profile = useJourneyStore((st) => st.profile);
  const done = useJourneyStore((st) => st.done);
  const privacy = privacyURL();
  const lang = useLang();
  const sub = useSubscription();
  const { from, reason } = useLocalSearchParams<{ from?: string; reason?: PremiumReason }>();
  const place = profile.place || cityName(profile.city);
  const left = allTasks(profile).filter((x) => x.phase !== "before" && !done[x.id]).length;
  const why = reason && l.reasons[reason] ? l.reasons[reason](place, left) : null;

  useEffect(() => {
    track("paywall_viewed", { from: from ?? "unknown", reason: reason ?? "none" });
  }, [from, reason]);
  const [plan, setPlan] = useState<"annual" | "monthly">("annual");
  const [busy, setBusy] = useState(false);

  const annualPkg = sub.offering?.annual ?? null;
  const monthlyPkg = sub.offering?.monthly ?? null;
  const currency =
    annualPkg?.product.currencyCode ??
    monthlyPkg?.product.currencyCode ??
    "EUR";
  const annualPrice = annualPkg?.product.price ?? FALLBACK.annual;
  const monthlyPrice = monthlyPkg?.product.price ?? FALLBACK.monthly;
  const annualLabel =
    annualPkg?.product.priceString ?? money(FALLBACK.annual, "EUR", lang);
  const monthlyLabel =
    monthlyPkg?.product.priceString ?? money(FALLBACK.monthly, "EUR", lang);
  const perMonth =
    annualPkg?.product.pricePerMonthString ??
    money(annualPrice / 12, currency, lang);
  const savePct = Math.round((1 - annualPrice / (monthlyPrice * 12)) * 100);
  const selectedPkg: PurchasesPackage | null =
    plan === "annual" ? annualPkg : monthlyPkg;
  const selectedLabel = plan === "annual" ? annualLabel : monthlyLabel;
  const annualTrial = freeTrial(annualPkg?.product.introPrice);
  const monthlyTrial = freeTrial(monthlyPkg?.product.introPrice);
  const trial = plan === "annual" ? annualTrial : monthlyTrial;
  const trialText = (x: ReturnType<typeof freeTrial>) =>
    x ? l.trial(x.n, l.trialUnit[x.unit] ?? x.unit) : null;
  const annualTrialText = trialText(annualTrial);
  const monthlyTrialText = trialText(monthlyTrial);
  const selectedTrialText = trialText(trial);

  function leave() {
    // After onboarding it goes home; from anywhere else it goes back where it was.
    if (from !== "onboarding" && router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/");
  }

  async function buy() {
    if (!selectedPkg) {
      Alert.alert(p.storeNotReady);
      return;
    }
    Presets.System.impactMedium();
    setBusy(true);
    const outcome = await sub.purchase(selectedPkg);
    setBusy(false);
    if (outcome === "success") {
      if (trial) track("trial_started", { plan, from: from ?? "unknown" });
      track("purchase", { plan, from: from ?? "unknown" });
      Presets.System.notificationSuccess();
      Alert.alert(p.welcome);
      leave();
      return;
    }
    if (outcome === "failed") Alert.alert(p.purchaseFailed);
  }

  async function restore() {
    setBusy(true);
    const ok = await sub.restore();
    setBusy(false);
    Alert.alert(ok ? p.restored : p.nothingToRestore);
    if (ok) leave();
  }

  return (
    <View className="flex-1 bg-background">
      <View className="px-5 pt-safe-offset-2 pb-2 flex-row items-center justify-between bg-background">
        <Logo />
        <Pressable
          onPress={leave}
          accessibilityRole="button"
          accessibilityLabel={p.close}
        >
          <View className="flex-row items-center gap-1 h-10 px-3 rounded-full bg-sage">
            <Ionicons name="close" size={18} color={Palette.teal} />
            <T weight="medium" className="text-[14px] text-accent">
              {p.close}
            </T>
          </View>
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-3 pb-6 gap-6"
      >
        <View className="gap-2">
          {why ? (
            <T weight="medium" className="text-[15px] leading-[20px] text-rose">
              {why}
            </T>
          ) : null}
          <T
            weight="bold"
            className="text-[30px] leading-[35px] text-accent"
            accessibilityRole="header"
          >
            {l.payTitle}
          </T>
          <T className="text-[16px] leading-[22px] text-muted">{p.sub}</T>
        </View>

        <View className="gap-3">
          <PlanOption
            selected={plan === "annual"}
            onPress={() => setPlan("annual")}
            title={p.annual}
            price={p.perYear(annualLabel)}
            note={p.equivalent(perMonth)}
            trial={annualTrialText ? l.thenPrice(annualTrialText, p.perYear(annualLabel)) : undefined}
            badge={l.annualBadge}
            save={savePct > 0 ? p.save(savePct) : undefined}
          />
          <PlanOption
            selected={plan === "monthly"}
            onPress={() => setPlan("monthly")}
            title={p.monthly}
            price={p.perMonth(monthlyLabel)}
            trial={monthlyTrialText ? l.thenPrice(monthlyTrialText, p.perMonth(monthlyLabel)) : undefined}
          />
        </View>

        <Card>
          <T weight="semibold" className="text-[17px]">
            MUT Premium
          </T>
          {l.includes.map((f) => (
            <View key={f.title} className="flex-row items-center gap-3">
              <IconCircle name={f.icon as keyof typeof Ionicons.glyphMap} size="sm" />
              <View className="flex-1">
                <T weight="semibold" className="text-[15px]">
                  {f.title}
                </T>
                <T className="text-[13px] leading-[17px] text-muted">{f.sub}</T>
              </View>
            </View>
          ))}
        </Card>

        <View className="flex-row items-center gap-3 rounded-2xl border border-border px-4 py-3">
          <IconCircle name="people" size="sm" tone="rose" />
          <T className="flex-1 text-[14px] leading-[19px]">{l.soonCommunity}</T>
          <View className="rounded-full bg-rose-soft px-3 py-1">
            <T weight="semibold" className="text-[12px] text-rose">
              {p.comingSoon}
            </T>
          </View>
        </View>

        <View className="flex-row items-center gap-2 rounded-2xl bg-rose-soft px-4 py-3">
          <Ionicons name="heart" size={16} color={Palette.rose} />
          <T className="flex-1 text-[14px] leading-[19px]">{p.sosFree}</T>
        </View>

        <View className="gap-2">
          <T className="text-[13px] leading-[18px] text-muted">
            {trial ? p.whenCharged(chargeDate(lang, trial.days), selectedLabel) : l.chargedToday(selectedLabel)}
          </T>
          <T className="text-[13px] leading-[18px] text-muted">{p.renews}</T>
        </View>

        <View className="flex-row flex-wrap items-center justify-center gap-4">
          <Pressable onPress={restore} accessibilityRole="button">
            <T weight="medium" className="text-[13px] text-accent underline">
              {p.restore}
            </T>
          </Pressable>
          <Pressable
            onPress={() => WebBrowser.openBrowserAsync(termsURL())}
            accessibilityRole="link"
          >
            <T weight="medium" className="text-[13px] text-accent underline">
              {p.terms}
            </T>
          </Pressable>
          {privacy ? (
            <Pressable
              onPress={() => WebBrowser.openBrowserAsync(privacy)}
              accessibilityRole="link"
            >
              <T weight="medium" className="text-[13px] text-accent underline">
                {p.privacyPolicy}
              </T>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>

      <View className="px-5 pt-3 pb-safe-offset-3 gap-2 border-t border-border bg-background">
        {busy ? (
          <View className="h-12 items-center justify-center">
            <ActivityIndicator color={Palette.teal} />
          </View>
        ) : (
          <PillButton
            label={selectedTrialText ? l.startTrial(selectedTrialText) : l.subscribe}
            size="lg"
            full
            onPress={buy}
            disabled={!sub.ready}
          />
        )}
        <T className="text-[12px] text-muted text-center">{p.reminder}</T>
      </View>
    </View>
  );
}
