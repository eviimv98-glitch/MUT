// @newly-subscriptions
import Constants from 'expo-constants';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import Purchases, { type CustomerInfo, type PurchasesOffering, type PurchasesPackage } from 'react-native-purchases';

interface RevenueCatExtra {
  revenueCatApiKeyIos?: string;
  revenueCatApiKeyAndroid?: string;
  revenueCatTestApiKey?: string;
  revenueCatEntitlementId?: string;
}

const extra = (Constants.expoConfig?.extra ?? {}) as RevenueCatExtra;
const ENTITLEMENT = extra.revenueCatEntitlementId || 'pro';

function apiKey(): string {
  if (__DEV__ && extra.revenueCatTestApiKey) return extra.revenueCatTestApiKey;
  return (Platform.OS === 'ios' ? extra.revenueCatApiKeyIos : extra.revenueCatApiKeyAndroid) ?? '';
}

export type PurchaseOutcome = 'success' | 'cancelled' | 'failed';

interface SubscriptionValue {
  ready: boolean;
  isPro: boolean;
  offering: PurchasesOffering | null;
  expiresAt: string | null;
  inTrial: boolean;
  managementURL: string | null;
  purchase: (pkg: PurchasesPackage) => Promise<PurchaseOutcome>;
  restore: () => Promise<boolean>;
}

const SubscriptionContext = createContext<SubscriptionValue | null>(null);

let configured = false;

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [info, setInfo] = useState<CustomerInfo | null>(null);
  const [offering, setOffering] = useState<PurchasesOffering | null>(null);

  useEffect(() => {
    const key = apiKey();
    if (!key || Platform.OS === 'web') {
      setReady(true);
      return;
    }
    if (!configured) {
      Purchases.configure({ apiKey: key });
      configured = true;
    }
    const listener = (next: CustomerInfo) => setInfo(next);
    Purchases.addCustomerInfoUpdateListener(listener);
    Promise.all([Purchases.getCustomerInfo(), Purchases.getOfferings()])
      .then(([customer, offerings]) => {
        setInfo(customer);
        setOffering(offerings.current);
      })
      .catch(() => {})
      .finally(() => setReady(true));
    return () => {
      Purchases.removeCustomerInfoUpdateListener(listener);
    };
  }, []);

  const active = info?.entitlements.active[ENTITLEMENT];

  async function purchase(pkg: PurchasesPackage): Promise<PurchaseOutcome> {
    try {
      const result = await Purchases.purchasePackage(pkg);
      setInfo(result.customerInfo);
      return result.customerInfo.entitlements.active[ENTITLEMENT] ? 'success' : 'failed';
    } catch (err) {
      if ((err as { userCancelled?: boolean }).userCancelled) return 'cancelled';
      return 'failed';
    }
  }

  async function restore(): Promise<boolean> {
    if (!configured) return false;
    try {
      const customer = await Purchases.restorePurchases();
      setInfo(customer);
      return !!customer.entitlements.active[ENTITLEMENT];
    } catch {
      return false;
    }
  }

  return (
    <SubscriptionContext.Provider
      value={{
        ready,
        isPro: !!active,
        offering,
        expiresAt: active?.expirationDate ?? null,
        inTrial: active?.periodType === 'TRIAL',
        managementURL: info?.managementURL ?? null,
        purchase,
        restore,
      }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription(): SubscriptionValue {
  const value = useContext(SubscriptionContext);
  if (!value) throw new Error('useSubscription must be used inside SubscriptionProvider');
  return value;
}
