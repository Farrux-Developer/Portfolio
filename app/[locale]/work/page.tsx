import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import type { LocaleCode } from '@/config';
import { buildBreadcrumbSchema, buildCanonicalAlternates } from '@/lib/seo';
import { WorkCatalog } from '@/components/work-catalog';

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
    title: tMeta('workTitle'),
    description: tMeta('workDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/work'),
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('work');
  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: t('kicker'), path: '/work' },
    ],
    resolvedLocale
  );

  return (
    <div className="border-b border-zinc-200/80 bg-[#FCFBF9] py-16 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D0D10]">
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

        <WorkCatalog />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  );
}
