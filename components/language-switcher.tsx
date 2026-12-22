'use client';

import * as React from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type AppLocale } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';
import { runPageTransition } from '@/lib/page-transition';
import { cn } from '@/lib/utils';

const LABELS: Record<AppLocale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  ru: { short: 'RU', name: 'Русский' },
  uz: { short: 'UZ', name: 'O‘zbek' },
};

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  const switchTo = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;
    trackEvent('locale_switch', { from: locale, to: nextLocale });
    runPageTransition(() =>
      startTransition(() => router.replace(pathname, { locale: nextLocale }))
    );
  };

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex h-9 shrink-0 items-center rounded-lg border border-line bg-sheet p-0.5"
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
              'inline-flex h-full min-w-8 shrink-0 items-center justify-center rounded-md px-2 font-mono text-[11px] font-semibold tracking-wider transition-colors duration-150',
              active ? 'bg-ink text-paper' : 'text-soft hover:text-ink'
            )}
          >
            {LABELS[code].short}
          </button>
        );
      })}
    </div>
  );
}
