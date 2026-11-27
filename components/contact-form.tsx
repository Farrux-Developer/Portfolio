'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactSchema, type ContactFormValues } from '@/lib/portfolio';
import { useLanguage } from '@/components/language-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export function ContactForm({ initialSpec = '' }: { initialSpec?: string }) {
  const { t } = useLanguage();
  const [serverState, setServerState] = React.useState<{
    status: 'idle' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      message: initialSpec,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerState({ status: 'idle' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setServerState({
          status: 'error',
          message: data.message || t.contactPage.errorFallback,
        });
        return;
      }

      setServerState({
        status: 'success',
        message: `${t.contactPage.successPrefix}, ${values.name}. ${t.contactPage.responsePromise}`,
      });
      reset({ name: '', email: '', message: '' });
    } catch {
      setServerState({
        status: 'error',
        message: t.contactPage.errorFallback,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div>
        <Label htmlFor="contact-name">{t.contactPage.nameLabel}</Label>
        <Input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder={t.contactPage.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          {...register('name')}
          className="mt-2"
        />
        {errors.name && (
          <p
            id="contact-name-error"
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.name.message}</span>
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="contact-email">{t.contactPage.emailLabel}</Label>
        <Input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder={t.contactPage.emailPlaceholder}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          {...register('email')}
          className="mt-2"
        />
        {errors.email && (
          <p
            id="contact-email-error"
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.email.message}</span>
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="contact-message">{t.contactPage.messageLabel}</Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder={t.contactPage.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          {...register('message')}
          className="mt-2"
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message.message}</span>
          </p>
        )}
      </div>

      {serverState.status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverState.message}</span>
        </div>
      )}

      {serverState.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-800 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverState.message}</span>
        </div>
      )}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t.contactPage.sending}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {t.contactPage.submit}
            </>
          )}
        </Button>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t.contactPage.responsePromise}
        </p>
      </div>
    </form>
  );
}
