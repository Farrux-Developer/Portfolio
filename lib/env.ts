import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';
import { resolveSiteUrl } from './site-url';

export const env = createEnv({
  server: {
    APP_URL: z.string().url().optional(),
    TELEGRAM_BOT_TOKEN: z.string().min(1).optional(),
    TELEGRAM_CHAT_ID: z.string().min(1).optional(),
    ORDER_TO_EMAIL: z
      .string()
      .email()
      .optional()
      .default('farruxwebsitedeveloper@gmail.com'),
    SMTP_HOST: z.string().min(1).optional(),
    SMTP_PORT: z.string().regex(/^\d+$/).transform(Number).optional(),
    SMTP_USER: z.string().min(1).optional(),
    SMTP_PASS: z.string().min(1).optional(),
    SMTP_SECURE: z.enum(['true', 'false']).optional(),
    SMTP_FROM: z.string().optional(),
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
    ORDER_TO_EMAIL:
      process.env.ORDER_TO_EMAIL || 'farruxwebsitedeveloper@gmail.com',
    SMTP_HOST: process.env.SMTP_HOST || undefined,
    SMTP_PORT: process.env.SMTP_PORT || undefined,
    SMTP_USER: process.env.SMTP_USER || undefined,
    SMTP_PASS: process.env.SMTP_PASS || undefined,
    SMTP_SECURE: process.env.SMTP_SECURE || undefined,
    SMTP_FROM: process.env.SMTP_FROM || undefined,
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
  return resolveSiteUrl({
    APP_URL: env.APP_URL,
    NEXT_PUBLIC_APP_URL: env.NEXT_PUBLIC_APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  });
}
