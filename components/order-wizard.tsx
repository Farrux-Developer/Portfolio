'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations, type Messages } from 'next-intl';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { siteConfig } from '@/config';
import {
  PRICING_CONFIG,
  calculateOrderEstimate,
  formatEstimateAmount,
  type BudgetBracketId,
  type DesignTierId,
  type DisplayCurrency,
  type OrderIntegrationId,
  type ProjectTypeId,
  type TimelineTierId,
} from '@/config/pricing.config';
import { env, isPricingPublic } from '@/lib/env';
import {
  buildMailtoOrderHref,
  formatOrderEmailText,
} from '@/lib/order-helpers';
import { submitWebsiteOrder } from '@/app/actions/order';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const DRAFT_KEY = 'farrux-order-draft-v1';

const STEPS = [1, 2, 3, 4, 5] as const;
type OrderStep = (typeof STEPS)[number];

/** Validation answers with message keys, on the client and on the server. */
type OrderErrorKey =
  | `errors.${keyof Messages['order']['errors']}`
  | `validation.${keyof Messages['order']['validation']}`;

interface OrderDraftState {
  step: OrderStep;
  projectType: ProjectTypeId;
  designTier: DesignTierId;
  integrations: OrderIntegrationId[];
  timeline: TimelineTierId;
  budgetBracket: BudgetBracketId;
  currency: DisplayCurrency;
  name: string;
  company: string;
  contactChannel: 'telegram' | 'email' | 'phone';
  contactValue: string;
  email: string;
  notes: string;
  referenceCase: string;
}

const VALID_TYPES: ProjectTypeId[] = [
  'landing-page',
  'business-website',
  'web-app-dashboard',
  'payments-integration',
  'data-automation',
];

const ALL_INTEGRATIONS: OrderIntegrationId[] = [
  'multilang',
  'payme-click',
  'cms-admin',
  'excel-sync',
  'seo-analytics',
  'telegram-bot',
];

const BUDGET_BRACKETS: BudgetBracketId[] = [
  'under-1k',
  '1k-3k',
  '3k-7k',
  '7k-plus',
  'unsure',
];

export function OrderWizard() {
  const t = useTranslations('order');
  const tSvc = useTranslations('services');
  const tPkg = useTranslations('packages');
  const tFooter = useTranslations('footer');
  const tError = (key: string) => t(key as OrderErrorKey);
  const locale = useLocale();
  const searchParams = useSearchParams();

  const paramType = searchParams.get('type') as ProjectTypeId | null;
  const paramFrom = searchParams.get('from') ?? '';

  const [state, setState] = React.useState<OrderDraftState>(() => ({
    step: 1,
    projectType:
      paramType && VALID_TYPES.includes(paramType) ? paramType : 'landing-page',
    designTier: 'interactive',
    integrations: ['seo-analytics'],
    timeline: 'standard',
    budgetBracket: 'unsure',
    currency: 'USD',
    name: '',
    company: '',
    contactChannel: 'telegram',
    contactValue: '',
    email: '',
    notes: '',
    referenceCase: paramFrom,
  }));

  const hydratedRef = React.useRef(false);
  const [honeypot, setHoneypot] = React.useState('');
  const [turnstileToken, setTurnstileToken] = React.useState('');
  const [fieldErrors, setFieldErrors] = React.useState<
    Record<string, string[] | undefined>
  >({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [receipt, setReceipt] = React.useState<{
    referenceId: string;
    telegramDelivered: boolean;
    emailDelivered: boolean;
    recipientEmail: string;
    mailtoHref: string;
    orderBriefText: string;
  } | null>(null);
  const [copiedBrief, setCopiedBrief] = React.useState(false);

  React.useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const saved = window.sessionStorage.getItem(DRAFT_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<OrderDraftState>;
          setState((prev) => ({
            ...prev,
            ...parsed,
            projectType:
              paramType && VALID_TYPES.includes(paramType)
                ? paramType
                : parsed.projectType ?? prev.projectType,
            referenceCase: paramFrom || parsed.referenceCase || '',
          }));
        }
      } catch {
        // Ignore invalid sessionStorage
      } finally {
        hydratedRef.current = true;
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [paramType, paramFrom]);

  React.useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota
    }
  }, [state]);

  const turnstileEnabled =
    process.env.NODE_ENV === 'production' &&
    Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  React.useEffect(() => {
    const siteKey = env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!turnstileEnabled || !siteKey || state.step !== 5) return;

    const w = window as Window & {
      onOrderTurnstileSuccess?: (token: string) => void;
    };
    w.onOrderTurnstileSuccess = (token: string) => {
      setTurnstileToken(token);
    };

    const existing = document.getElementById('cf-turnstile-script');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'cf-turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    return () => {
      delete w.onOrderTurnstileSuccess;
    };
  }, [state.step, turnstileEnabled]);

  const estimate = React.useMemo(
    () =>
      calculateOrderEstimate({
        projectType: state.projectType,
        designTier: state.designTier,
        timeline: state.timeline,
        integrations: state.integrations,
      }),
    [state.projectType, state.designTier, state.timeline, state.integrations]
  );

  const toggleIntegration = (id: OrderIntegrationId) => {
    setState((prev) => {
      const exists = prev.integrations.includes(id);
      return {
        ...prev,
        integrations: exists
          ? prev.integrations.filter((item) => item !== id)
          : [...prev.integrations, id],
      };
    });
  };

  const nextStep = () => {
    const next = Math.min(5, state.step + 1) as OrderStep;
    trackEvent('order_step_advance', { step: next });
    setState((prev) => ({ ...prev, step: next }));
    setFormError(null);
  };

  const prevStep = () => {
    setState((prev) => ({ ...prev, step: Math.max(1, prev.step - 1) as OrderStep }));
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    try {
      const submissionData = {
        projectType: state.projectType,
        designTier: state.designTier,
        timeline: state.timeline,
        integrations: state.integrations,
        budgetBracket: state.budgetBracket,
        currency: state.currency,
        name: state.name,
        company: state.company,
        contactChannel: state.contactChannel,
        contactValue: state.contactValue,
        email: state.email,
        referenceCase: state.referenceCase,
        notes: state.notes,
        locale,
        websiteUrl: honeypot,
        turnstileToken,
      };

      const result = await submitWebsiteOrder(submissionData);

      if (!result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        const msg = tError(result.errorKey);
        setFormError(msg);
        toast.error(msg);
        trackEvent('order_submit_error', { code: result.code });
        return;
      }

      const orderBriefText = formatOrderEmailText(
        result.referenceId,
        submissionData
      );
      const recipientEmail =
        result.recipientEmail ||
        siteConfig.contact.email ||
        'farruxwebsitedeveloper@gmail.com';
      const mailtoHref = buildMailtoOrderHref(
        result.referenceId,
        submissionData,
        recipientEmail
      );

      setReceipt({
        referenceId: result.referenceId,
        telegramDelivered: result.telegramDelivered,
        emailDelivered: result.emailDelivered,
        recipientEmail,
        mailtoHref,
        orderBriefText,
      });
      setCopiedBrief(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast.success(`${t('success.title')} (${result.referenceId})`);
      trackEvent('order_submit_success', { projectType: state.projectType });
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore
      }
    } catch {
      const fallback = t('errors.serverError');
      setFormError(fallback);
      toast.error(fallback);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.orderBriefText);
      setCopiedBrief(true);
      toast.success(t('success.copiedToast'));
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      toast.error(t('success.copyFailed'));
    }
  };

  const resetWizard = () => {
    setReceipt(null);
    setCopiedBrief(false);
    setFieldErrors({});
    setFormError(null);
    setState((prev) => ({
      ...prev,
      step: 1,
      notes: '',
    }));
  };

  if (receipt) {
    return (
      <div
        data-testid="order-receipt"
        className="mx-auto max-w-2xl rounded-3xl border border-zinc-200 bg-white p-8 sm:p-12 dark:border-zinc-800 dark:bg-[#141418]"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {t('success.kicker')}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
          {t('success.title')}
        </h2>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {t('success.referenceLabel')}
          </p>
          <p
            data-testid="order-reference-id"
            className="mt-1 font-mono text-xl font-bold tracking-wider tabular-nums text-zinc-950 dark:text-white"
          >
            {receipt.referenceId}
          </p>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {t('success.body')}
        </p>
        <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {receipt.emailDelivered
            ? t('success.emailNote')
            : receipt.telegramDelivered
              ? t('success.telegramNote')
              : t('success.fallbackNote')}
        </p>

        {/* Structured Order Brief Summary */}
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-4 text-left dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-2 dark:border-zinc-800">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              {t('success.orderSummary')}
            </span>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {receipt.recipientEmail}
            </span>
          </div>
          <pre className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
            {receipt.orderBriefText}
          </pre>
        </div>

        {/* Action Controls */}
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={receipt.mailtoHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{t('success.sendEmailBtn')}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-400"
          >
            {copiedBrief ? (
              <>
                <Check
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{t('success.copiedBtn')}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{t('success.copyBriefBtn')}</span>
              </>
            )}
          </button>

          <a
            href={siteConfig.socials.telegramDm}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-400"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t('success.messageTelegramBtn')}</span>
          </a>

          <button
            type="button"
            onClick={resetWizard}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-400"
          >
            {t('success.newOrder')}
          </button>

          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-400"
          >
            {t('success.backHome')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Main 5-Step Interactive Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-zinc-800 dark:bg-[#141418]"
      >
        {/* Step Progress Indicator */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t('stepLabel')} {state.step} {t('ofLabel')} 5
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white">
              {t(`steps.${state.step}.title`)}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {t(`steps.${state.step}.hint`)}
            </p>
          </div>
          <div
            aria-label="Progress"
            className="hidden shrink-0 items-center gap-1.5 sm:flex"
          >
            {STEPS.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setState((prev) => ({ ...prev, step: num }))}
                aria-label={`${t('stepLabel')} ${num}`}
                aria-current={state.step === num ? 'step' : undefined}
                className={cn(
                  'h-2.5 rounded-full transition-[width,background-color]',
                  state.step === num
                    ? 'w-7 bg-zinc-950 dark:bg-white'
                    : num < state.step
                      ? 'w-2.5 bg-zinc-500 dark:bg-zinc-400'
                      : 'w-2.5 bg-zinc-200 dark:bg-zinc-800'
                )}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Project Type */}
        {state.step === 1 && (
          <fieldset className="space-y-3">
            <legend className="sr-only">{t('steps.1.title')}</legend>
            {VALID_TYPES.map((typeId) => {
              const selected = state.projectType === typeId;
              return (
                <button
                  key={typeId}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() =>
                    setState((prev) => ({ ...prev, projectType: typeId }))
                  }
                  className={cn(
                    'flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                    selected
                      ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                      : 'border-zinc-200 bg-[#FCFBF9] text-zinc-900 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
                  )}
                >
                  <div>
                    <p className="font-display text-base font-bold">
                      {tSvc(`items.${typeId}.title`)}
                    </p>
                    <p
                      className={cn(
                        'mt-1 text-xs leading-relaxed',
                        selected
                          ? 'text-zinc-300 dark:text-zinc-700'
                          : 'text-zinc-600 dark:text-zinc-400'
                      )}
                    >
                      {tSvc(`items.${typeId}.tagline`)}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                      selected
                        ? 'border-current bg-current/10'
                        : 'border-zinc-300 dark:border-zinc-700'
                    )}
                  >
                    {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </fieldset>
        )}

        {/* STEP 2: Design & Motion Tier */}
        {state.step === 2 && (
          <fieldset className="space-y-3">
            <legend className="sr-only">{t('steps.2.title')}</legend>
            {(['essential', 'interactive', 'flagship-3d'] as const).map(
              (tier) => {
                const selected = state.designTier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() =>
                      setState((prev) => ({ ...prev, designTier: tier }))
                    }
                    className={cn(
                      'flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      selected
                        ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                        : 'border-zinc-200 bg-[#FCFBF9] text-zinc-900 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
                    )}
                  >
                    <div>
                      <p className="font-display text-base font-bold">
                        {t(`designTiers.${tier}.title`)}
                      </p>
                      <p
                        className={cn(
                          'mt-1 text-xs leading-relaxed',
                          selected
                            ? 'text-zinc-300 dark:text-zinc-700'
                            : 'text-zinc-600 dark:text-zinc-400'
                        )}
                      >
                        {t(`designTiers.${tier}.desc`)}
                      </p>
                    </div>
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current/40">
                      {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                  </button>
                );
              }
            )}
          </fieldset>
        )}

        {/* STEP 3: Integrations */}
        {state.step === 3 && (
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">{t('steps.3.title')}</legend>
            {ALL_INTEGRATIONS.map((id) => {
              const checked = state.integrations.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleIntegration(id)}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                    checked
                      ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                      : 'border-zinc-200 bg-[#FCFBF9] text-zinc-900 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
                  )}
                >
                  <span>{t(`integrations.${id}`)}</span>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/40">
                    {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </fieldset>
        )}

        {/* STEP 4: Timeline & Budget */}
        {state.step === 4 && (
          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {(['flexible', 'standard', 'priority'] as const).map((tl) => {
                const selected = state.timeline === tl;
                return (
                  <button
                    key={tl}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() =>
                      setState((prev) => ({ ...prev, timeline: tl }))
                    }
                    className={cn(
                      'rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      selected
                        ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                        : 'border-zinc-200 bg-[#FCFBF9] text-zinc-900 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
                    )}
                  >
                    <p className="font-display text-sm font-bold">
                      {t(`timelines.${tl}.title`)}
                    </p>
                    <p
                      className={cn(
                        'mt-1 text-xs',
                        selected
                          ? 'text-zinc-300 dark:text-zinc-700'
                          : 'text-zinc-600 dark:text-zinc-400'
                      )}
                    >
                      {t(`timelines.${tl}.desc`)}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {BUDGET_BRACKETS.map((bracket) => {
                const selected = state.budgetBracket === bracket;
                return (
                  <button
                    key={bracket}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() =>
                      setState((prev) => ({ ...prev, budgetBracket: bracket }))
                    }
                    className={cn(
                      'rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      selected
                        ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                        : 'border-zinc-200 bg-[#FCFBF9] text-zinc-900 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
                    )}
                  >
                    {t(`budgets.${bracket}`)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Contact Details & Brief */}
        {state.step === 5 && (
          <div className="space-y-4">
            {/* Hidden Honeypot for automated bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="websiteUrl">Website URL</label>
              <input
                id="websiteUrl"
                name="websiteUrl"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  {t('form.name')} *
                </label>
                <input
                  id="order-name"
                  name="name"
                  type="text"
                  required
                  value={state.name}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={t('form.namePlaceholder')}
                  className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
                />
                {fieldErrors.name?.[0] && (
                  <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {tError(fieldErrors.name[0])}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-company"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  {t('form.company')}
                </label>
                <input
                  id="order-company"
                  name="company"
                  type="text"
                  value={state.company}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder={t('form.companyPlaceholder')}
                  className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-channel"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  {t('form.channel')}
                </label>
                <select
                  id="order-channel"
                  name="contactChannel"
                  value={state.contactChannel}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      contactChannel: e.target.value as
                        | 'telegram'
                        | 'email'
                        | 'phone',
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
                >
                  <option value="telegram">{t('form.channels.telegram')}</option>
                  <option value="email">{t('form.channels.email')}</option>
                  <option value="phone">{t('form.channels.phone')}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-contact"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  {t('form.contactValue')} *
                </label>
                <input
                  id="order-contact"
                  name="contactValue"
                  type="text"
                  required
                  value={state.contactValue}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      contactValue: e.target.value,
                    }))
                  }
                  placeholder={t('form.contactPlaceholder')}
                  className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
                />
                {fieldErrors.contactValue?.[0] && (
                  <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {tError(fieldErrors.contactValue[0])}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="order-email"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
              >
                {t('form.email')}
              </label>
              <input
                id="order-email"
                name="email"
                type="email"
                value={state.email}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder={t('form.emailPlaceholder')}
                className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
              />
              {fieldErrors.email?.[0] && (
                <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {tError(fieldErrors.email[0])}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="order-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
              >
                {t('form.notes')} *
              </label>
              <textarea
                id="order-notes"
                name="notes"
                rows={4}
                required
                value={state.notes}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder={t('form.notesPlaceholder')}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white p-3.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
              />
              {fieldErrors.notes?.[0] && (
                <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {tError(fieldErrors.notes[0])}
                </p>
              )}
            </div>

            {turnstileEnabled && env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
              <div className="rounded-xl border border-zinc-200 bg-[#FCFBF9] p-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                  <span>{t('form.securityCheck')}</span>
                </div>
                <div
                  className="cf-turnstile mt-2"
                  data-sitekey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                  data-callback="onOrderTurnstileSuccess"
                />
                <input
                  type="hidden"
                  name="turnstileToken"
                  value={turnstileToken}
                  readOnly
                />
              </div>
            )}

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('form.privacyNote')}{' '}
              <Link
                href="/privacy"
                className="underline hover:text-zinc-950 dark:hover:text-white"
              >
                {tFooter('privacy')}
              </Link>
            </p>
          </div>
        )}

        {formError && (
          <div
            role="alert"
            data-testid="order-form-error"
            className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
          >
            {formError}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          {state.step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:text-zinc-200"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('back')}</span>
            </button>
          ) : (
            <div />
          )}

          {state.step < 5 ? (
            <button
              type="button"
              onClick={nextStep}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>{t('next')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? t('submitting') : t('submit')}</span>
            </button>
          )}
        </div>
      </form>

      {/* Live Specification & Estimate Sidebar */}
      <aside className="rounded-3xl border border-zinc-200 bg-[#FCFBF9] p-6 sm:p-8 lg:col-span-4 lg:sticky lg:top-24 dark:border-zinc-800 dark:bg-[#111111]">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {t('form.summaryTitle')}
          </h3>

          {isPricingPublic && (
            <div className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              {(['USD', 'UZS'] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() =>
                    setState((prev) => ({ ...prev, currency: cur }))
                  }
                  className={cn(
                    'rounded-md px-2 py-1 font-mono text-[11px] font-semibold',
                    state.currency === cur
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400'
                  )}
                >
                  {cur}
                </button>
              ))}
            </div>
          )}
        </div>

        <dl className="mt-5 space-y-4 text-sm">
          <div>
            <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t('form.estimateLabel')}
            </dt>
            <dd className="mt-1">
              <span className="block font-display text-2xl font-bold tabular-nums text-zinc-950 dark:text-white">
                {isPricingPublic
                  ? formatEstimateAmount(estimate.totalUsd, state.currency)
                  : tPkg('quoteBadge')}
              </span>
              {!isPricingPublic && (
                <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                  {t('form.quoteOnlyNote')}
                </span>
              )}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t('form.timelineLabel')}
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
              ~{estimate.estimatedWeeks} {tPkg('timelineUnitWeeks')} ({estimate.workingDays}{' '}
              {tPkg('timelineUnitDays')})
            </dd>
          </div>

          <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t('steps.1.title')}
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
              {tSvc(`items.${state.projectType}.title`)}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t('steps.2.title')}
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
              {t(`designTiers.${state.designTier}.title`)}
            </dd>
          </div>

          {state.integrations.length > 0 && (
            <div>
              <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {t('steps.3.title')}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {state.integrations
                  .map((id) => t(`integrations.${id}`))
                  .join(' · ')}
              </dd>
            </div>
          )}

          {state.referenceCase && (
            <div>
              <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {t('form.inspiredBy')}
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold uppercase text-zinc-900 dark:text-zinc-100">
                {state.referenceCase}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <a
            href={siteConfig.socials.telegramDm}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-zinc-950 underline underline-offset-4 dark:text-white"
          >
            Telegram: @farrux_igamberdiev
          </a>
        </div>
      </aside>
    </div>
  );
}
