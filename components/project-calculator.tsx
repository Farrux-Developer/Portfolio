'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import {
  calculateEstimate,
  formatUsd,
  type AddonId,
  type ComplexityId,
  type PageScaleId,
  type SolutionTypeId,
} from '@/lib/calculator';
import { useLanguage } from '@/components/language-provider';
import { Reveal } from '@/components/motion-primitives';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const SOLUTION_OPTIONS: SolutionTypeId[] = ['promo', 'ecommerce', 'saas', 'design-system'];
const COMPLEXITY_OPTIONS: ComplexityId[] = ['minimalist', 'interactive', 'immersive'];
const SCALE_OPTIONS: PageScaleId[] = ['landing', 'small', 'medium', 'portal'];
const ADDON_OPTIONS: AddonId[] = ['i18n', 'cms', 'payments', 'seo'];

export function ProjectCalculator() {
  const router = useRouter();
  const { t } = useLanguage();

  const [solutionType, setSolutionType] = React.useState<SolutionTypeId>('promo');
  const [complexity, setComplexity] = React.useState<ComplexityId>('interactive');
  const [pageScale, setPageScale] = React.useState<PageScaleId>('landing');
  const [addons, setAddons] = React.useState<AddonId[]>([]);

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = React.useMemo(
    () =>
      calculateEstimate({
        solutionType,
        complexity,
        pageScale,
        addons,
      }),
    [solutionType, complexity, pageScale, addons]
  );

  const handleLockSpecification = () => {
    const addonLabels =
      addons.length > 0
        ? addons.map((a) => t.calculator.addons[a]).join(', ')
        : t.calculator.noAddons;

    const summary = [
      `${t.calculator.step1Title}: ${t.calculator.solutions[solutionType]}`,
      `${t.calculator.selectedComplexity}: ${t.calculator.complexities[complexity].title}`,
      `${t.calculator.selectedScale}: ${t.calculator.scales[pageScale]}`,
      `${t.calculator.selectedAddons}: ${addonLabels}`,
      `${t.calculator.budgetLabel}: ${formatUsd(estimate.totalUsd)} (~${estimate.estimatedWeeks} ${t.calculator.weeksUnit})`,
    ].join('\n');

    router.push(`/contact?spec=${encodeURIComponent(summary)}`);
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="border-t border-slate-200/80 bg-white py-24 lg:py-32 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
              {t.calculator.kicker}
            </p>
            <h2
              id="calculator-heading"
              className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-[#F8FAFC]"
            >
              {t.calculator.headingBefore}
              <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                {t.calculator.headingGradient}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.calculator.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: 4 Interactive Configuration Steps */}
          <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/60">
            {/* Step 1: Solution Type */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.calculator.step1Title}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {SOLUTION_OPTIONS.map((id) => {
                  const selected = solutionType === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSolutionType(id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex min-h-[52px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                        selected
                          ? 'border-indigo-500 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-indigo-500/60'
                      )}
                    >
                      <span>{t.calculator.solutions[id]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Complexity */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.calculator.step2Title}
              </h3>
              <div className="mt-3 space-y-3">
                {COMPLEXITY_OPTIONS.map((id) => {
                  const selected = complexity === id;
                  const item = t.calculator.complexities[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setComplexity(id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                        selected
                          ? 'border-indigo-500 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-indigo-500/60'
                      )}
                    >
                      <div>
                        <span className="block text-sm font-semibold">{item.title}</span>
                        <span
                          className={cn(
                            'mt-0.5 block text-xs',
                            selected
                              ? 'text-indigo-100'
                              : 'text-slate-500 dark:text-slate-400'
                          )}
                        >
                          ({item.desc})
                        </span>
                      </div>
                      {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Scale */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.calculator.step3Title}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {SCALE_OPTIONS.map((id) => {
                  const selected = pageScale === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPageScale(id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex min-h-[52px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                        selected
                          ? 'border-indigo-500 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-indigo-500/60'
                      )}
                    >
                      <span>{t.calculator.scales[id]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Add-ons */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.calculator.step4Title}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {ADDON_OPTIONS.map((id) => {
                  const selected = addons.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleAddon(id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex min-h-[52px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                        selected
                          ? 'border-indigo-500 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-indigo-500/60'
                      )}
                    >
                      <span>{t.calculator.addons[id]}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                          selected
                            ? 'border-white bg-white text-indigo-600'
                            : 'border-slate-300 dark:border-slate-700'
                        )}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Specification Summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-7 text-[#F8FAFC] shadow-xl sm:p-8 dark:bg-slate-900/80">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-indigo-400">
                {t.calculator.specTitle}
              </p>

              <div className="mt-6 border-b border-slate-800 pb-6">
                <p className="text-xs text-slate-400">{t.calculator.budgetLabel}</p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span
                    data-testid="calculator-budget"
                    className="font-display text-4xl font-bold tracking-tight tabular-nums sm:text-5xl"
                  >
                    {formatUsd(estimate.totalUsd)}
                  </span>
                  <span className="font-mono text-xs text-slate-400">USD *</span>
                </div>
              </div>

              <div className="mt-6 border-b border-slate-800 pb-6">
                <p className="text-xs text-slate-400">{t.calculator.timelineLabel}</p>
                <p className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold tabular-nums">
                    ~ {estimate.estimatedWeeks} {t.calculator.weeksUnit}
                  </span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    ({estimate.workingDays} {t.calculator.daysUnit})
                  </span>
                </p>
              </div>

              <dl className="mt-6 space-y-3 text-xs">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">{t.calculator.selectedComplexity}:</dt>
                  <dd className="text-right font-medium text-[#F8FAFC]">
                    {t.calculator.complexities[complexity].title}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">{t.calculator.selectedScale}:</dt>
                  <dd className="text-right font-medium text-[#F8FAFC]">
                    {t.calculator.scales[pageScale]}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">{t.calculator.selectedAddons}:</dt>
                  <dd className="text-right font-medium text-[#F8FAFC]">
                    {addons.length > 0
                      ? addons.map((a) => t.calculator.addons[a]).join(', ')
                      : t.calculator.noAddons}
                  </dd>
                </div>
              </dl>

              <Button
                type="button"
                size="lg"
                onClick={handleLockSpecification}
                className="mt-8 w-full"
              >
                <span>{t.calculator.lockSpecCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400">
                {t.calculator.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
