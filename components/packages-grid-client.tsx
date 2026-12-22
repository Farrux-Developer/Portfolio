'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { PackageCard } from '@/components/package-card';
import {
  formatEstimateAmount,
  PRICING_CONFIG,
  type DisplayCurrency,
} from '@/config/pricing.config';
import { cn } from '@/lib/utils';

const CURRENCIES: DisplayCurrency[] = ['USD', 'UZS'];

export function PackagesGridClient() {
  const t = useTranslations('packages');
  const tServices = useTranslations('services');
  const [currency, setCurrency] = React.useState<DisplayCurrency>('USD');

  return (
    <>
      <div
        role="group"
        aria-label="Currency"
        className="mt-10 inline-flex rounded-xl border border-line bg-card p-1"
      >
        {CURRENCIES.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setCurrency(option)}
            aria-pressed={currency === option}
            className={cn(
              'min-h-9 rounded-lg px-3.5 font-mono text-xs font-semibold transition-colors',
              currency === option ? 'bg-ink text-paper' : 'text-soft hover:text-ink'
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {PRICING_CONFIG.packages.slice(0, 3).map((pkg) => (
          <PackageCard
            key={pkg.id}
            badge={`${t('startingFrom')} ${formatEstimateAmount(pkg.baseUsd, currency)}`}
            title={tServices(`items.${pkg.id}.title`)}
            tagline={tServices(`items.${pkg.id}.tagline`)}
            forWhom={tServices(`items.${pkg.id}.forWhom`)}
            href={`/order?type=${pkg.id}&from=${pkg.fromCase}`}
            action={t('openWizard')}
          />
        ))}
      </div>
    </>
  );
}
