import nodemailer from 'nodemailer';
import { siteConfig } from '@/config';
import { env } from '@/lib/env';
import {
  checkSlidingWindowRateLimit,
  formatOrderEmailText,
  formatTelegramOrderHtml,
  generateOrderReference,
} from '@/lib/order-helpers';
import {
  orderSubmissionSchema,
  type OrderSubmissionInput,
} from '@/lib/order-schema';

export type OrderActionResult =
  | {
      ok: true;
      referenceId: string;
      telegramDelivered: boolean;
      emailDelivered: boolean;
      recipientEmail: string;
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
  if (!env.TURNSTILE_SECRET_KEY || !env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
    return true;
  }
  if (!token) {
    return env.NODE_ENV !== 'production';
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

async function sendSmtpOrderEmail(
  refId: string,
  payload: OrderSubmissionInput
): Promise<boolean> {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    return false;
  }

  const port = env.SMTP_PORT || 587;
  const secure = env.SMTP_SECURE === 'true' || port === 465;
  const recipient =
    env.ORDER_TO_EMAIL ||
    siteConfig.contact.email ||
    'farruxwebsitedeveloper@gmail.com';
  const fromAddress = env.SMTP_FROM || env.SMTP_USER;

  try {
    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
      connectionTimeout: 4500,
      greetingTimeout: 4000,
      socketTimeout: 5000,
    });

    const textContent = formatOrderEmailText(refId, payload);
    const htmlContent = formatTelegramOrderHtml(refId, payload).replace(
      /\n/g,
      '<br />'
    );

    await transporter.sendMail({
      from: fromAddress,
      to: recipient,
      replyTo: payload.email || undefined,
      subject: `New Website Order · ${refId} (${payload.projectType})`,
      text: textContent,
      html: htmlContent,
    });

    return true;
  } catch {
    return false;
  }
}

export async function processWebsiteOrder(
  rawInput: unknown,
  clientIp: string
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
  const [telegramResult, emailResult] = await Promise.allSettled([
    sendTelegramOrderNotification(referenceId, data),
    sendSmtpOrderEmail(referenceId, data),
  ]);

  const telegramDelivered =
    telegramResult.status === 'fulfilled' && telegramResult.value;
  const emailDelivered =
    emailResult.status === 'fulfilled' && emailResult.value;
  const recipientEmail =
    env.ORDER_TO_EMAIL ||
    siteConfig.contact.email ||
    'farruxwebsitedeveloper@gmail.com';

  return {
    ok: true,
    referenceId,
    telegramDelivered,
    emailDelivered,
    recipientEmail,
  };
}
