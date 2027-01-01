import { Platform } from 'react-native';
import Purchases, { PurchasesPackage } from 'react-native-purchases';
import Constants from 'expo-constants';
import type { UserPlan } from '../types';

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, string>;
let configured = false;

// Entitlements RevenueCat -> forfaits (a creer dans le dashboard RevenueCat)
const ENTITLEMENT_TO_PLAN: [string, UserPlan][] = [['indall', 'individual_all'], ['ind2', 'individual_2'], ['ind1', 'individual_1']];

export function initPurchases(userId?: string) {
  const apiKey = Platform.OS === 'ios' ? (process.env.EXPO_PUBLIC_REVENUECAT_IOS ?? extra.revenuecatIos) : (process.env.EXPO_PUBLIC_REVENUECAT_ANDROID ?? extra.revenuecatAndroid);
  if (!apiKey || apiKey.startsWith('REMPLACER')) return false;
  Purchases.configure({ apiKey, appUserID: userId });
  configured = true;
  return true;
}
export async function getPackages(): Promise<PurchasesPackage[]> {
  if (!configured) return [];
  const o = await Purchases.getOfferings();
  return o.current?.availablePackages ?? [];
}
function planFrom(info: Awaited<ReturnType<typeof Purchases.getCustomerInfo>>): UserPlan | null {
  for (const [ent, plan] of ENTITLEMENT_TO_PLAN) if (info.entitlements.active[ent]) return plan;
  return null;
}
export async function buy(pkg: PurchasesPackage) {
  try { const { customerInfo } = await Purchases.purchasePackage(pkg); return { plan: planFrom(customerInfo) }; }
  catch (e: any) { return { error: e?.userCancelled ? 'cancelled' : (e?.message ?? 'Achat impossible') }; }
}
/** "Restaurer mon achat / abonnement" (obligatoire sur l'App Store). */
export async function restore() {
  if (!configured) return { error: 'Achats non configures.' };
  try { return { plan: planFrom(await Purchases.restorePurchases()) }; } catch (e: any) { return { error: e?.message ?? 'Restauration impossible' }; }
}
