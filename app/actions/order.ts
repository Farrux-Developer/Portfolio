'use server';

import { headers } from 'next/headers';
import {
  processWebsiteOrder,
  type OrderActionResult,
} from '@/lib/order-service';

export type { OrderActionResult };

export async function submitWebsiteOrder(
  rawInput: unknown
): Promise<OrderActionResult> {
  const headerStore = await headers();
  const forwarded = headerStore.get('x-forwarded-for');
  const clientIp =
    forwarded?.split(',')[0]?.trim() ||
    headerStore.get('x-real-ip') ||
    'unknown-client';

  return processWebsiteOrder(rawInput, clientIp);
}
