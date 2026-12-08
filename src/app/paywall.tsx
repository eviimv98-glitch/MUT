// @newly-subscriptions
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, View } from "react-native";
import { Presets } from "react-native-pulsar";
import type { PurchasesPackage } from "react-native-purchases";

import { Card } from "@/components/card";
import { IconCircle } from "@/components/icon-circle";
import { Logo } from "@/components/logo";
import { PillButton } from "@/components/pill-button";
import { Pressable } from "@/components/pressable";
import { T } from "@/components/text";
import { Palette } from "@/constants/theme";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { PlanOption } from "@/features/paywall/components/plan-option";
import { privacyURL, termsURL } from "@/features/paywall/utils/legal-links";
import { chargeDate } from "@/features/paywall/utils/plan-prices";
import { useLang } from "@/lib/i18n/lang-store";
import { useT } from "@/lib/i18n/strings";

const FALLBACK = { monthly: 9.99, annual: 95.88 };

function money(value: number, currency: string, lang: string): string {
  return new Intl.NumberFormat(lang, { style: "currency", currency }).format(
    value,
  );
}

export default function PaywallScreen() {
  const p = useT().paywall;
  const privacy = privacyURL();
  const lang = useLang();
  const sub = useSubscription();
  const { from } = useLocalSearchParams<{ from?: string }>();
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

  function leave() {
    // Opened from Settings, closing goes back there; after onboarding it goes home.
    if (from === "settings") {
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
          <T weight="medium" className="text-[14px] text-rose">
            {p.kicker}
          </T>
          <T
            weight="bold"
            className="text-[30px] leading-[35px] text-accent"
            accessibilityRole="header"
          >
            {p.title}
          </T>
          <T className="text-[16px] leading-[22px] text-muted">{p.sub}</T>
        </View>

        <Card>
          <T weight="semibold" className="text-[17px]">
            {p.includesTitle}
          </T>
          {p.features.map((f) => (
            <View key={f.title} className="flex-row items-center gap-3">
              <IconCircle
                name={f.icon as keyof typeof Ionicons.glyphMap}
                size="sm"
              />
              <View className="flex-1">
                <T weight="semibold" className="text-[15px]">
                  {f.title}
                </T>
                <T className="text-[13px] leading-[17px] text-muted">{f.sub}</T>
              </View>
            </View>
          ))}
        </Card>

        <Card>
          <View className="flex-row items-center justify-between gap-3">
            <T weight="semibold" className="flex-1 text-[17px]">
              {p.soonTitle}
            </T>
            <View className="rounded-full bg-rose-soft px-3 py-1">
              <T weight="semibold" className="text-[12px] text-rose">
                {p.comingSoon}
              </T>
            </View>
          </View>
          {p.soonFeatures.map((f) => (
            <View key={f.title} className="flex-row items-center gap-3 opacity-80">
              <IconCircle
                name={f.icon as keyof typeof Ionicons.glyphMap}
                size="sm"
                tone="rose"
              />
              <View className="flex-1">
                <T weight="semibold" className="text-[15px]">
                  {f.title}
                </T>
                <T className="text-[13px] leading-[17px] text-muted">{f.sub}</T>
              </View>
            </View>
          ))}
        </Card>

        <View className="gap-3">
          <PlanOption
            selected={plan === "annual"}
            onPress={() => setPlan("annual")}
            title={p.annual}
            price={p.perYear(annualLabel)}
            note={p.equivalent(perMonth)}
            trial={p.trialLine(annualLabel, p.periodYear)}
            badge={p.popular}
            save={savePct > 0 ? p.save(savePct) : undefined}
          />
          <PlanOption
            selected={plan === "monthly"}
            onPress={() => setPlan("monthly")}
            title={p.monthly}
            price={p.perMonth(monthlyLabel)}
            trial={p.trialLine(monthlyLabel, p.periodMonth)}
          />
        </View>

        <View className="flex-row items-center gap-2 rounded-2xl bg-rose-soft px-4 py-3">
          <Ionicons name="heart" size={16} color={Palette.rose} />
          <T className="flex-1 text-[14px] leading-[19px]">{p.sosFree}</T>
        </View>

        <View className="gap-2">
          <T className="text-[13px] leading-[18px] text-muted">
            {p.whenCharged(chargeDate(lang), selectedLabel)}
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
            label={p.start}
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
