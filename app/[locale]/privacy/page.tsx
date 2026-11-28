import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import type { LocaleCode } from '@/config';
import { buildCanonicalAlternates } from '@/lib/seo';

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
    title: tMeta('privacyTitle'),
    description: tMeta('privacyDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/privacy'),
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('privacy');
  const sections = t.raw('sections') as { title: string; body: string }[];

  return (
    <div className="border-b border-zinc-200/80 bg-white py-16 sm:py-24 dark:border-zinc-800/80 dark:bg-[#09090B]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {t('kicker')} · {t('updated')}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          {t('heading')}
        </h1>

        <div className="mt-10 space-y-6">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 dark:border-zinc-800 dark:bg-[#111111]"
            >
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {section.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
