import * as Network from 'expo-network';

/** False only when the phone is clearly offline; unknown counts as online. */
export async function isOnline(): Promise<boolean> {
  const s = await Network.getNetworkStateAsync().catch(() => null);
  if (!s) return true;
  return s.isConnected !== false && s.isInternetReachable !== false;
}

export function useOnline(): boolean {
  const s = Network.useNetworkState();
  return s.isConnected !== false && s.isInternetReachable !== false;
}
