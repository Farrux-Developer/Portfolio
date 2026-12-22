import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import type { OrderDraft } from '@/components/order/order-draft';
import { siteConfig } from '@/config';
import {
  calculateOrderEstimate,
  CURRENCIES,
  formatEstimateAmount,
  type DisplayCurrency,
} from '@/config/pricing.config';
import { cn } from '@/lib/utils';

type OrderSummaryProps = {
  draft: OrderDraft;
  showPrices: boolean;
  onCurrencyChange: (currency: DisplayCurrency) => void;
};

/** The order so far, next to the form. */
export function OrderSummary({ draft, showPrices, onCurrencyChange }: OrderSummaryProps) {
  const t = useTranslations('order');
  const tServices = useTranslations('services');
  const tPackages = useTranslations('packages');
  const estimate = calculateOrderEstimate(draft);

  return (
    <aside className="rounded-3xl border border-line bg-paper p-6 text-ink sm:p-8 lg:sticky lg:top-24 lg:col-span-4">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <h2 className="font-semibold">{t('form.summaryTitle')}</h2>
        {showPrices && (
          <div className="inline-flex rounded-lg border border-line bg-card p-0.5">
            {CURRENCIES.map((currency) => (
              <button
                key={currency}
                type="button"
                aria-pressed={draft.currency === currency}
                onClick={() => onCurrencyChange(currency)}
                className={cn(
                  'rounded-md px-2 py-1 font-mono text-xs font-semibold',
                  draft.currency === currency ? 'bg-ink text-paper' : 'text-soft'
                )}
              >
                {currency}
              </button>
            ))}
          </div>
        )}
      </div>

      <dl className="mt-5 space-y-5 text-sm">
        <Row label={t('form.estimateLabel')}>
          <span className="block text-2xl font-bold tabular-nums">
            {showPrices
              ? formatEstimateAmount(estimate.totalUsd, draft.currency)
              : tPackages('quoteBadge')}
          </span>
          {!showPrices && (
            <span className="mt-1 block font-normal text-soft">
              {t('form.quoteOnlyNote')}
            </span>
          )}
        </Row>
        <Row label={t('form.timelineLabel')}>
          ~{estimate.estimatedWeeks} {tPackages('timelineUnitWeeks')} (
          {estimate.workingDays} {tPackages('timelineUnitDays')})
        </Row>
        <div className="border-t border-line" />
        <Row label={t('steps.1.title')}>
          {tServices(`items.${draft.projectType}.title`)}
        </Row>
        <Row label={t('steps.2.title')}>
          {t(`designTiers.${draft.designTier}.title`)}
        </Row>
        {draft.integrations.length > 0 && (
          <Row label={t('steps.3.title')}>
            {draft.integrations.map((id) => t(`integrations.${id}`)).join(', ')}
          </Row>
        )}
        {draft.referenceCase && (
          <Row label={t('form.inspiredBy')}>{draft.referenceCase}</Row>
        )}
      </dl>

      <a
        href={siteConfig.socials.telegramDm}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block text-sm font-semibold underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-current"
      >
        Telegram: {siteConfig.owner.telegramUsername}
      </a>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-soft">{label}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  );
}
