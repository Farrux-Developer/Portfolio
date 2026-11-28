'use client';

import * as React from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type AppLocale } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const LABELS: Record<AppLocale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  ru: { short: 'RU', name: 'Русский' },
  uz: { short: 'UZ', name: 'O‘zbek' },
};

export function LanguageSwitcher() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  const switchTo = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;
    trackEvent('locale_switch', { from: locale, to: nextLocale });
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex h-9 shrink-0 items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            disabled={isPending}
            onClick={() => switchTo(code)}
            aria-pressed={active}
            aria-label={`${LABELS[code].short} — ${LABELS[code].name}`}
            className={cn(
              'inline-flex h-7.5 min-w-[32px] items-center justify-center rounded-md px-2 font-mono text-[11px] font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
              active
                ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            )}
          >
            {LABELS[code].short}
          </button>
        );
      })}
    </div>
  );
}
