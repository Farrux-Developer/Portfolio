import * as React from 'react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { ButtonLink, buttonStyles } from '@/components/ui/button';
import { siteConfig } from '@/config';
import { cn } from '@/lib/utils';

export type Receipt = {
  referenceId: string;
  telegramDelivered: boolean;
  emailDelivered: boolean;
  recipientEmail: string;
  mailtoHref: string;
  orderBriefText: string;
};

export function OrderReceipt({
  receipt,
  onReset,
}: {
  receipt: Receipt;
  onReset: () => void;
}) {
  const t = useTranslations('order.success');
  const [copied, setCopied] = React.useState(false);
  const delivered = receipt.emailDelivered || receipt.telegramDelivered;
  const StatusIcon = delivered ? CheckCircle2 : Mail;

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(receipt.orderBriefText);
      setCopied(true);
      toast.success(t('copiedToast'));
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(t('copyFailed'));
    }
  };

  return (
    <div
      data-testid="order-receipt"
      className="mx-auto max-w-2xl rounded-3xl border border-line bg-card p-6 text-ink shadow-raised sm:p-12"
    >
      <StatusIcon
        aria-hidden="true"
        className={cn(
          'size-10',
          delivered ? 'text-emerald-700 dark:text-emerald-400' : 'text-accent'
        )}
        strokeWidth={1.5}
      />
      <p className="mt-5 text-soft">{t(delivered ? 'kicker' : 'undelivered.kicker')}</p>
      <h2 className="mt-1 text-heading font-bold">
        {t(delivered ? 'title' : 'undelivered.title')}
      </h2>

      <div className="mt-6 rounded-2xl border border-line bg-sheet p-5">
        <p className="text-sm text-soft">{t('referenceLabel')}</p>
        <p
          data-testid="order-reference-id"
          className="mt-1 font-mono text-xl font-bold tracking-wider tabular-nums"
        >
          {receipt.referenceId}
        </p>
      </div>

      <p className="mt-6 leading-relaxed text-soft">
        {t(delivered ? 'body' : 'undelivered.body')}
      </p>
      {delivered && (
        <p className="mt-2 text-sm text-soft">
          {t(receipt.emailDelivered ? 'emailNote' : 'telegramNote')}
        </p>
      )}

      <div className="mt-6 rounded-2xl border border-line bg-sheet p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3 text-sm">
          <h3 className="font-semibold">{t('orderSummary')}</h3>
          <p className="text-soft">{receipt.recipientEmail}</p>
        </div>
        <pre
          tabIndex={0}
          className="mt-3 max-h-56 overflow-y-auto font-mono text-xs leading-relaxed whitespace-pre-wrap text-strong"
        >
          {receipt.orderBriefText}
        </pre>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={receipt.mailtoHref}>
          <Mail aria-hidden="true" className="size-4" />
          {t('sendEmailBtn')}
        </ButtonLink>
        <button
          type="button"
          onClick={copyBrief}
          className={buttonStyles({ variant: 'secondary' })}
        >
          {copied ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          {t(copied ? 'copiedBtn' : 'copyBriefBtn')}
        </button>
        <ButtonLink href={siteConfig.socials.telegramDm} variant="secondary">
          <Send aria-hidden="true" className="size-4" />
          {t('messageTelegramBtn')}
        </ButtonLink>
        <button
          type="button"
          onClick={onReset}
          className={buttonStyles({ variant: 'secondary' })}
        >
          {t('newOrder')}
        </button>
        <ButtonLink href="/" variant="secondary">
          {t('backHome')}
        </ButtonLink>
      </div>
    </div>
  );
}
