'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations, type Messages } from 'next-intl';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Send, ShieldCheck } from 'lucide-react';
import { submitWebsiteOrder } from '@/app/actions/order';
import { Link } from '@/i18n/navigation';
import {
  clearDraft,
  EMPTY_DRAFT,
  LAST_STEP,
  loadDraft,
  saveDraft,
  STEPS,
  type OrderDraft,
  type OrderStep,
} from '@/components/order/order-draft';
import { OrderReceipt, type Receipt } from '@/components/order/order-receipt';
import { OrderSummary } from '@/components/order/order-summary';
import { buttonStyles } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { MovingIcon } from '@/components/ui/moving-icon';
import { Option } from '@/components/ui/option';
import { siteConfig } from '@/config';
import {
  BUDGET_BRACKETS,
  DESIGN_TIERS,
  INTEGRATIONS,
  PROJECT_TYPES,
  TIMELINES,
  type OrderIntegrationId,
} from '@/config/pricing.config';
import { trackEvent } from '@/lib/analytics';
import { buildMailtoOrderHref, formatOrderEmailText } from '@/lib/order-helpers';
import { cn } from '@/lib/utils';

/** Validation answers with message keys, on the client and on the server. */
type OrderErrorKey =
  | `errors.${keyof Messages['order']['errors']}`
  | `validation.${keyof Messages['order']['validation']}`;

type OrderWizardProps = {
  showPrices: boolean;
  turnstileSiteKey?: string;
};

export function OrderWizard({ showPrices, turnstileSiteKey }: OrderWizardProps) {
  const t = useTranslations('order');
  const tServices = useTranslations('services');
  const tFooter = useTranslations('footer');
  const tError = (key: string) => t(key as OrderErrorKey);
  const locale = useLocale();
  const searchParams = useSearchParams();

  /* Links such as /order?type=landing-page&from=umomax fill in the first step. */
  const typeFromUrl = PROJECT_TYPES.find((type) => type === searchParams.get('type'));
  const caseFromUrl = searchParams.get('from') ?? '';

  const [draft, setDraft] = React.useState<OrderDraft>(() => ({
    ...EMPTY_DRAFT,
    projectType: typeFromUrl ?? EMPTY_DRAFT.projectType,
    referenceCase: caseFromUrl,
  }));
  const [honeypot, setHoneypot] = React.useState('');
  const [turnstileToken, setTurnstileToken] = React.useState('');
  const [fieldErrors, setFieldErrors] = React.useState<
    Record<string, string[] | undefined>
  >({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [receipt, setReceipt] = React.useState<Receipt | null>(null);
  const draftLoaded = React.useRef(false);

  const update = (patch: Partial<OrderDraft>) =>
    setDraft((previous) => ({ ...previous, ...patch }));

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = loadDraft();
      setDraft((previous) => ({
        ...previous,
        ...saved,
        projectType: typeFromUrl ?? saved.projectType ?? previous.projectType,
        referenceCase: caseFromUrl || saved.referenceCase || '',
      }));
      draftLoaded.current = true;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [typeFromUrl, caseFromUrl]);

  React.useEffect(() => {
    if (draftLoaded.current) saveDraft(draft);
  }, [draft]);

  const turnstileActive =
    process.env.NODE_ENV === 'production' &&
    Boolean(turnstileSiteKey) &&
    draft.step === LAST_STEP;
  useTurnstile(turnstileActive, setTurnstileToken);

  const goToStep = (step: OrderStep) => {
    update({ step });
    setFormError(null);
  };

  const toggleIntegration = (id: OrderIntegrationId) =>
    update({
      integrations: draft.integrations.includes(id)
        ? draft.integrations.filter((item) => item !== id)
        : [...draft.integrations, id],
    });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    /* The same button, and the Enter key, move through the first four steps. */
    if (draft.step < LAST_STEP) {
      const next = (draft.step + 1) as OrderStep;
      trackEvent('order_step_advance', { step: next });
      goToStep(next);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    try {
      const { step: _step, ...answers } = draft;
      const order = {
        ...answers,
        locale,
        websiteUrl: honeypot,
        turnstileToken,
      };
      const result = await submitWebsiteOrder(order);

      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        const message = tError(result.errorKey);
        setFormError(message);
        toast.error(message);
        trackEvent('order_submit_error', { code: result.code });
        return;
      }

      const recipientEmail = result.recipientEmail || siteConfig.contact.email;
      setReceipt({
        referenceId: result.referenceId,
        telegramDelivered: result.telegramDelivered,
        emailDelivered: result.emailDelivered,
        recipientEmail,
        mailtoHref: buildMailtoOrderHref(result.referenceId, order, recipientEmail),
        orderBriefText: formatOrderEmailText(result.referenceId, order),
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const delivered = result.telegramDelivered || result.emailDelivered;
      trackEvent('order_submit_success', {
        projectType: draft.projectType,
        delivered,
      });
      if (delivered) {
        toast.success(`${t('success.title')} (${result.referenceId})`);
        clearDraft();
      }
    } catch {
      const message = t('errors.serverError');
      setFormError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <OrderReceipt
        receipt={receipt}
        onReset={() => {
          setReceipt(null);
          setFieldErrors({});
          setFormError(null);
          update({ step: 1, notes: '' });
        }}
      />
    );
  }

  const errorFor = (field: string) => {
    const key = fieldErrors[field]?.[0];
    return key && tError(key);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl border border-line bg-card p-5 text-ink shadow-card sm:p-8 lg:col-span-8"
      >
        <div className="mb-8 flex items-center justify-between gap-6 border-b border-line pb-6">
          <div aria-live="polite">
            <p className="text-sm text-soft">
              {t('stepLabel')} {draft.step} {t('ofLabel')} {LAST_STEP}
            </p>
            <h2 className="mt-1 text-heading font-bold">
              {t(`steps.${draft.step}.title`)}
            </h2>
            <p className="mt-1.5 text-sm text-soft">{t(`steps.${draft.step}.hint`)}</p>
          </div>
          <div
            role="group"
            aria-label={t('stepLabel')}
            className="hidden shrink-0 items-center sm:flex"
          >
            {STEPS.map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => goToStep(step)}
                aria-label={`${t('stepLabel')} ${step}`}
                aria-current={draft.step === step ? 'step' : undefined}
                className="grid h-6 min-w-6 place-items-center"
              >
                <span
                  className={cn(
                    'h-2 rounded-full transition-[width,background-color] duration-300 ease-settle',
                    draft.step === step ? 'w-7 bg-ink' : 'w-2',
                    step < draft.step && 'bg-soft',
                    step > draft.step && 'bg-line-strong'
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        {draft.step === 1 && (
          <fieldset data-reveal="group" data-shown className="space-y-3">
            <legend className="sr-only">{t('steps.1.title')}</legend>
            {PROJECT_TYPES.map((type) => (
              <Option
                key={type}
                type="radio"
                name="projectType"
                checked={draft.projectType === type}
                onChange={() => update({ projectType: type })}
                title={tServices(`items.${type}.title`)}
                description={tServices(`items.${type}.tagline`)}
              />
            ))}
          </fieldset>
        )}

        {draft.step === 2 && (
          <fieldset data-reveal="group" data-shown className="space-y-3">
            <legend className="sr-only">{t('steps.2.title')}</legend>
            {DESIGN_TIERS.map((tier) => (
              <Option
                key={tier}
                type="radio"
                name="designTier"
                checked={draft.designTier === tier}
                onChange={() => update({ designTier: tier })}
                title={t(`designTiers.${tier}.title`)}
                description={t(`designTiers.${tier}.desc`)}
              />
            ))}
          </fieldset>
        )}

        {draft.step === 3 && (
          <fieldset data-reveal="group" data-shown className="grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">{t('steps.3.title')}</legend>
            {INTEGRATIONS.map((id) => (
              <Option
                key={id}
                type="checkbox"
                name="integrations"
                checked={draft.integrations.includes(id)}
                onChange={() => toggleIntegration(id)}
                title={t(`integrations.${id}`)}
              />
            ))}
          </fieldset>
        )}

        {draft.step === 4 && (
          <div data-reveal="group" data-shown className="space-y-8">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">{t('form.timeline')}</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {TIMELINES.map((timeline) => (
                  <Option
                    key={timeline}
                    type="radio"
                    name="timeline"
                    checked={draft.timeline === timeline}
                    onChange={() => update({ timeline })}
                    title={t(`timelines.${timeline}.title`)}
                    description={t(`timelines.${timeline}.desc`)}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">{t('form.budget')}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {BUDGET_BRACKETS.map((bracket) => (
                  <Option
                    key={bracket}
                    type="radio"
                    name="budgetBracket"
                    checked={draft.budgetBracket === bracket}
                    onChange={() => update({ budgetBracket: bracket })}
                    title={t(`budgets.${bracket}`)}
                  />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {draft.step === LAST_STEP && (
          <div data-reveal="group" data-shown className="space-y-5">
            {/* People never see this field. Bots fill it in, and their orders are refused. */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="websiteUrl">Website URL</label>
              <input
                id="websiteUrl"
                name="websiteUrl"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="order-name"
                name="name"
                autoComplete="name"
                required
                label={t('form.name')}
                placeholder={t('form.namePlaceholder')}
                value={draft.name}
                onChange={(event) => update({ name: event.target.value })}
                error={errorFor('name')}
              />
              <Field
                id="order-company"
                name="company"
                autoComplete="organization"
                label={t('form.company')}
                placeholder={t('form.companyPlaceholder')}
                value={draft.company}
                onChange={(event) => update({ company: event.target.value })}
              />
              <Field
                as="select"
                id="order-channel"
                name="contactChannel"
                label={t('form.channel')}
                value={draft.contactChannel}
                onChange={(event) =>
                  update({
                    contactChannel: event.target.value as OrderDraft['contactChannel'],
                  })
                }
              >
                <option value="telegram">{t('form.channels.telegram')}</option>
                <option value="email">{t('form.channels.email')}</option>
                <option value="phone">{t('form.channels.phone')}</option>
              </Field>
              <Field
                id="order-contact"
                name="contactValue"
                required
                label={t('form.contactValue')}
                placeholder={t('form.contactPlaceholder')}
                value={draft.contactValue}
                onChange={(event) => update({ contactValue: event.target.value })}
                error={errorFor('contactValue')}
              />
            </div>
            <Field
              id="order-email"
              name="email"
              type="email"
              autoComplete="email"
              label={t('form.email')}
              placeholder={t('form.emailPlaceholder')}
              value={draft.email}
              onChange={(event) => update({ email: event.target.value })}
              error={errorFor('email')}
            />
            <Field
              as="textarea"
              id="order-notes"
              name="notes"
              rows={4}
              required
              label={t('form.notes')}
              placeholder={t('form.notesPlaceholder')}
              value={draft.notes}
              onChange={(event) => update({ notes: event.target.value })}
              error={errorFor('notes')}
            />

            {turnstileActive && (
              <div className="rounded-xl border border-line bg-sheet p-3 text-sm text-soft">
                <p className="flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="size-4" />
                  {t('form.securityCheck')}
                </p>
                <div
                  className="cf-turnstile mt-2"
                  data-sitekey={turnstileSiteKey}
                  data-callback="onOrderTurnstileSuccess"
                />
              </div>
            )}

            <p className="text-sm text-soft">
              {t('form.privacyNote')}{' '}
              <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
                {tFooter('privacy')}
              </Link>
            </p>
          </div>
        )}

        {formError && (
          <p
            role="alert"
            data-testid="order-form-error"
            className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
          >
            {formError}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
          {draft.step > 1 && (
            <button
              type="button"
              onClick={() => goToStep((draft.step - 1) as OrderStep)}
              className={buttonStyles({ variant: 'secondary' })}
            >
              <MovingIcon icon={ArrowLeft} to="left" />
              {t('back')}
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className={cn(buttonStyles(), 'ml-auto disabled:opacity-60')}
          >
            {draft.step < LAST_STEP ? (
              <>
                {t('next')}
                <MovingIcon icon={ArrowRight} />
              </>
            ) : (
              <>
                <Send aria-hidden="true" className="size-4" />
                {t(submitting ? 'submitting' : 'submit')}
              </>
            )}
          </button>
        </div>
      </form>

      <OrderSummary
        draft={draft}
        showPrices={showPrices}
        onCurrencyChange={(currency) => update({ currency })}
      />
    </div>
  );
}

/** Loads Cloudflare's spam check and hands over the token it returns. */
function useTurnstile(active: boolean, onToken: (token: string) => void) {
  React.useEffect(() => {
    if (!active) return;

    const w = window as Window & {
      onOrderTurnstileSuccess?: (token: string) => void;
    };
    w.onOrderTurnstileSuccess = onToken;

    if (!document.getElementById('cf-turnstile-script')) {
      const script = document.createElement('script');
      script.id = 'cf-turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      document.head.appendChild(script);
    }

    return () => {
      delete w.onOrderTurnstileSuccess;
    };
  }, [active, onToken]);
}
