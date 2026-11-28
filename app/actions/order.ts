'use server';

import { headers } from 'next/headers';
import { after } from 'next/server';
import { env } from '@/lib/env';
import {
  checkSlidingWindowRateLimit,
  escapeTelegramHtml,
  formatTelegramOrderHtml,
  generateOrderReference,
  orderSubmissionSchema,
  type OrderSubmissionInput,
} from '@/lib/order-helpers';

export type OrderActionResult =
  | {
      ok: true;
      referenceId: string;
      telegramDelivered: boolean;
    }
  | {
      ok: false;
      code:
        | 'VALIDATION_ERROR'
        | 'BOT_DETECTED'
        | 'RATE_LIMITED'
        | 'DELIVERY_ERROR';
      fieldErrors?: Record<string, string[] | undefined>;
      errorKey: string;
    };

async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) {
    return true;
  }
  if (!token) {
    return false;
  }
  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
        }),
        signal: AbortSignal.timeout(3500),
      }
    );
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

async function sendTelegramOrderNotification(
  refId: string,
  payload: OrderSubmissionInput
): Promise<boolean> {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return false;
  }
  try {
    const htmlMessage = formatTelegramOrderHtml(refId, payload);
    const res = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: htmlMessage,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(4000),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

async function sendResendEmails(
  refId: string,
  payload: OrderSubmissionInput
): Promise<void> {
  if (!env.RESEND_API_KEY || !env.ORDER_FROM_EMAIL) {
    return;
  }

  const ownerInbox =
    env.ORDER_TO_EMAIL || 'farruxwebsitedeveloper@gmail.com';

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.ORDER_FROM_EMAIL,
        to: [ownerInbox],
        subject: `New Website Order · ${refId} (${payload.projectType})`,
        html: formatTelegramOrderHtml(refId, payload).replace(/\n/g, '<br />'),
      }),
      signal: AbortSignal.timeout(4000),
    });

    if (payload.email) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.ORDER_FROM_EMAIL,
          to: [payload.email],
          subject: `Order Confirmation · ${refId} — Farrux Igamberdiev`,
          html: `<p>Hello ${escapeTelegramHtml(payload.name)},</p><p>Thank you for sending your website brief. Reference ID: <strong>${escapeTelegramHtml(refId)}</strong>.</p><p>I will review your requirements (${escapeTelegramHtml(payload.projectType)}) and follow up via ${escapeTelegramHtml(payload.contactChannel)}.</p>`,
        }),
        signal: AbortSignal.timeout(4000),
      });
    }
  } catch {
    // Graceful degradation; never crash user submission after reference ID exists
  }
}

export async function submitWebsiteOrder(
  rawInput: unknown
): Promise<OrderActionResult> {
  const parsed = orderSubmissionSchema.safeParse(rawInput);

  if (!parsed.success) {
    return {
      ok: false,
      code: 'VALIDATION_ERROR',
      fieldErrors: parsed.error.flatten().fieldErrors,
      errorKey: 'errors.validationFailed',
    };
  }

  const data = parsed.data;

  // Honeypot trap
  if (data.websiteUrl && data.websiteUrl.trim().length > 0) {
    return {
      ok: false,
      code: 'BOT_DETECTED',
      errorKey: 'errors.botDetected',
    };
  }

  // Turnstile verification when configured
  const humanVerified = await verifyTurnstile(data.turnstileToken);
  if (!humanVerified) {
    return {
      ok: false,
      code: 'BOT_DETECTED',
      errorKey: 'errors.botDetected',
    };
  }

  const headerStore = await headers();
  const forwarded = headerStore.get('x-forwarded-for');
  const clientIp =
    forwarded?.split(',')[0]?.trim() ||
    headerStore.get('x-real-ip') ||
    'unknown-client';

  const rateLimit = await checkSlidingWindowRateLimit(
    clientIp,
    5,
    15 * 60 * 1000,
    {
      url: env.UPSTASH_REDIS_REST_URL,
      token: env.UPSTASH_REDIS_REST_TOKEN,
    }
  );

  if (!rateLimit.allowed) {
    return {
      ok: false,
      code: 'RATE_LIMITED',
      errorKey: 'errors.rateLimited',
    };
  }

  const referenceId = generateOrderReference();
  const telegramDelivered = await sendTelegramOrderNotification(
    referenceId,
    data
  );

  after(async () => {
    await sendResendEmails(referenceId, data);
  });

  return {
    ok: true,
    referenceId,
    telegramDelivered,
  };
}
