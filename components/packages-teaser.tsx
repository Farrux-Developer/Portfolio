'use client';

import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import {
  PRICING_CONFIG,
  formatEstimateAmount,
  type DisplayCurrency,
} from '@/config/pricing.config';
import { isPricingPublic } from '@/lib/env';
import { cn } from '@/lib/utils';

export function PackagesTeaser() {
  const tPkg = useTranslations('packages');
  const tSvc = useTranslations('services');
  const [currency, setCurrency] = React.useState<DisplayCurrency>('USD');

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="perf-section border-b border-zinc-200/80 bg-[#FCFBF9] py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              {tPkg('kicker')}
            </p>
            <h2
              id="packages-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl dark:text-white"
            >
              {tPkg('headingBefore')}
              <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
                {tPkg('headingItalic')}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {tPkg('subheading')}
            </p>
          </div>

          {isPricingPublic && (
            <div
              role="group"
              aria-label="Currency"
              className="inline-flex h-10 shrink-0 items-center self-start rounded-xl border border-zinc-200 bg-white p-1 md:self-auto dark:border-zinc-800 dark:bg-zinc-900"
            >
              {(['USD', 'UZS'] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  aria-pressed={currency === cur}
                  className={cn(
                    'rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors',
                    currency === cur
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  )}
                >
                  {cur}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_CONFIG.packages.slice(0, 3).map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#141418]"
            >
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {isPricingPublic
                    ? `${tPkg('startingFrom')} ${formatEstimateAmount(pkg.baseUsd, currency)}`
                    : tPkg('quoteBadge')}
                </p>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {tSvc(`items.${pkg.id}.title`)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {tSvc(`items.${pkg.id}.tagline`)}
                </p>

                <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                  {tSvc(`items.${pkg.id}.forWhom`)}
                </p>
              </div>

              <div className="mt-8 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
                <Link
                  href={`/order?type=${pkg.id}&from=${pkg.fromCase}`}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <span>{tPkg('openWizard')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
