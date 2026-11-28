import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import {
  getServiceConfigBySlug,
  getWorkCaseBySlug,
  siteConfig,
  type LocaleCode,
} from '@/config';
import {
  buildBreadcrumbSchema,
  buildCanonicalAlternates,
  buildServiceSchema,
} from '@/lib/seo';

export function generateStaticParams() {
  return siteConfig.services.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';
  const service = getServiceConfigBySlug(slug);
  if (!service) return {};

  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: 'services',
  });

  return {
    title: t(`items.${service.slug}.title`),
    description: t(`items.${service.slug}.summary`),
    alternates: buildCanonicalAlternates(
      resolvedLocale,
      `/services/${service.slug}`
    ),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  const service = getServiceConfigBySlug(slug);
  if (!service) {
    notFound();
  }

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('services');
  const tWork = await getTranslations('work');
  const deliverables = t.raw(`items.${service.slug}.deliverables`) as string[];
  const matchedCase = getWorkCaseBySlug(service.caseStudySlug);

  const structuredData = [
    buildServiceSchema({
      locale: resolvedLocale,
      slug: service.slug,
      name: t(`items.${service.slug}.title`),
      description: t(`items.${service.slug}.summary`),
    }),
    buildBreadcrumbSchema(
      [
        { name: 'Home', path: '/' },
        { name: t('kicker'), path: '/services' },
        { name: t(`items.${service.slug}.title`), path: `/services/${service.slug}` },
      ],
      resolvedLocale
    ),
  ];

  return (
    <div className="border-b border-zinc-200/80 bg-white py-14 sm:py-20 dark:border-zinc-800/80 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('backToServices')}</span>
        </Link>

        <header className="mt-8 border-b border-zinc-200 pb-10 dark:border-zinc-800">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {t('kicker')}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            {t(`items.${service.slug}.title`)}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium text-zinc-700 dark:text-zinc-300">
            {t(`items.${service.slug}.tagline`)}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t(`items.${service.slug}.summary`)}
          </p>

          <div className="mt-8">
            <Link
              href={`/order?type=${service.slug}&from=${service.caseStudySlug}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>{t('orderSimilar')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#111111]">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t('deliverablesLabel')}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-zinc-800 sm:text-base dark:text-zinc-200">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-900">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#141418]">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t('forWhomLabel')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {t(`items.${service.slug}.forWhom`)}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#141418]">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t('stackLabel')}
                </h2>
                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {service.stack.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {matchedCase && (
            <aside className="rounded-3xl border border-zinc-800 bg-[#111111] p-6 text-white sm:p-8 lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {t('matchedCaseLabel')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold">
                {matchedCase.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-300">
                {tWork(`cases.${matchedCase.slug}.tagline`)}
              </p>

              <Link
                href={`/work/${matchedCase.slug}`}
                className="group mt-5 block overflow-hidden rounded-2xl border border-zinc-800"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={matchedCase.desktopImage}
                    alt={`${matchedCase.title} preview`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/work/${matchedCase.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <span>{tWork('readCase')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/order?type=${service.slug}&from=${matchedCase.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-400"
                >
                  <span>{t('readyToStartLabel')}</span>
                </Link>
              </div>
            </aside>
          )}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
