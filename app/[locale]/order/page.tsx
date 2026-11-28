import { Suspense } from 'react';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import type { LocaleCode } from '@/config';
import { buildBreadcrumbSchema, buildCanonicalAlternates } from '@/lib/seo';
import { OrderWizard } from '@/components/order-wizard';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';
  const tMeta = await getTranslations({
    locale: resolvedLocale,
    namespace: 'meta',
  });

  return {
    title: tMeta('orderTitle'),
    description: tMeta('orderDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/order'),
  };
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('order');
  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: t('kicker'), path: '/order' },
    ],
    resolvedLocale
  );

  return (
    <div className="border-b border-zinc-200/80 bg-[#FCFBF9] py-14 sm:py-20 dark:border-zinc-800/80 dark:bg-[#0D0D10]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {t('kicker')}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            {t('headingBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {t('headingItalic')}
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t('subheading')}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="min-h-[680px] animate-pulse rounded-3xl border border-zinc-200 bg-white lg:col-span-8 dark:border-zinc-800 dark:bg-[#141418]" />
              <div className="min-h-[420px] animate-pulse rounded-3xl border border-zinc-200 bg-[#FCFBF9] lg:col-span-4 dark:border-zinc-800 dark:bg-[#111111]" />
            </div>
          }
        >
          <OrderWizard />
        </Suspense>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  );
}
