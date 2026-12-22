import { useSyncExternalStore } from 'react';
import { isXrayOn, subscribeToXray } from '@/lib/xray';

export function useXray(): boolean {
  return useSyncExternalStore(subscribeToXray, isXrayOn, () => false);
}
