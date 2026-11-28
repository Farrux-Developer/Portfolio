import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    APP_URL: z.string().url().optional(),
    TELEGRAM_BOT_TOKEN: z.string().min(1).optional(),
    TELEGRAM_CHAT_ID: z.string().min(1).optional(),
    RESEND_API_KEY: z.string().min(1).optional(),
    ORDER_FROM_EMAIL: z.string().optional(),
    ORDER_TO_EMAIL: z.string().email().optional(),
    TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
    UPSTASH_REDIS_REST_URL: z.string().url().optional(),
    UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
    DATABASE_URL: z.string().min(1).optional(),
    NODE_ENV: z.enum(['development', 'test', 'production']).optional(),
  },
  client: {
    NEXT_PUBLIC_APP_URL: z.string().url().optional(),
    NEXT_PUBLIC_PRICING_PUBLIC: z
      .enum(['true', 'false'])
      .optional()
      .default('false'),
    NEXT_PUBLIC_USD_TO_UZS_RATE: z.string().optional(),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  },
  runtimeEnv: {
    APP_URL: process.env.APP_URL || undefined,
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || undefined,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || undefined,
    RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
    ORDER_FROM_EMAIL: process.env.ORDER_FROM_EMAIL || undefined,
    ORDER_TO_EMAIL: process.env.ORDER_TO_EMAIL || undefined,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY || undefined,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL || undefined,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN || undefined,
    DATABASE_URL: process.env.DATABASE_URL || undefined,
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || undefined,
    NEXT_PUBLIC_PRICING_PUBLIC:
      process.env.NEXT_PUBLIC_PRICING_PUBLIC === 'true' ? 'true' : 'false',
    NEXT_PUBLIC_USD_TO_UZS_RATE:
      process.env.NEXT_PUBLIC_USD_TO_UZS_RATE || undefined,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY:
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});

export const isPricingPublic = env.NEXT_PUBLIC_PRICING_PUBLIC === 'true';

export function getCanonicalSiteUrl(): string {
  return (
    env.APP_URL ||
    env.NEXT_PUBLIC_APP_URL ||
    'https://portfolio-farrux2.vercel.app'
  ).replace(/\/$/, '');
}
