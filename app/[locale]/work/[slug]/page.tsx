import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getWorkCaseBySlug, siteConfig, type LocaleCode } from '@/config';
import {
  buildBreadcrumbSchema,
  buildCanonicalAlternates,
  buildWorkCaseSchema,
} from '@/lib/seo';

export function generateStaticParams() {
  return siteConfig.work.map((item) => ({ slug: item.slug }));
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
  const project = getWorkCaseBySlug(slug);
  if (!project) return {};

  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: 'work',
  });

  return {
    title: `${project.title} — ${t(`cases.${project.slug}.tagline`)}`,
    description: t(`cases.${project.slug}.summary`),
    alternates: buildCanonicalAlternates(resolvedLocale, `/work/${project.slug}`),
  };
}

export default async function WorkCasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  const project = getWorkCaseBySlug(slug);
  if (!project) {
    notFound();
  }

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('work');
  const highlights = t.raw(`cases.${project.slug}.highlights`) as string[];

  const currentIndex = siteConfig.work.findIndex(
    (item) => item.slug === project.slug
  );
  const prevProject =
    siteConfig.work[
      (currentIndex - 1 + siteConfig.work.length) % siteConfig.work.length
    ];
  const nextProject =
    siteConfig.work[(currentIndex + 1) % siteConfig.work.length];

  const structuredData = [
    buildWorkCaseSchema({
      locale: resolvedLocale,
      project,
      description: t(`cases.${project.slug}.summary`),
    }),
    buildBreadcrumbSchema(
      [
        { name: 'Home', path: '/' },
        { name: t('kicker'), path: '/work' },
        { name: project.title, path: `/work/${project.slug}` },
      ],
      resolvedLocale
    ),
  ];

  return (
    <article className="border-b border-zinc-200/80 bg-white py-14 sm:py-20 dark:border-zinc-800/80 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/work"
          className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('backToWork')}</span>
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-zinc-200 pb-10 dark:border-zinc-800">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {project.category} · {project.year}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-zinc-700 dark:text-zinc-300">
            {t(`cases.${project.slug}.tagline`)}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t(`cases.${project.slug}.summary`)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/order?type=${project.serviceMatch}&from=${project.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>{t('orderSimilar')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <span>{t('liveSite')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{t('sourceCode')}</span>
            </a>
          </div>
        </header>

        {/* Live Desktop & Mobile Screenshots */}
        <section aria-label="Visual previews" className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <p className="mb-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t('desktopPreview')}
            </p>
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.desktopImage}
                  alt={`${project.title} desktop screenshot`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 740px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="mb-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t('mobilePreview')}
            </p>
            <div className="mx-auto max-w-[280px] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="relative aspect-[390/844] w-full">
                <Image
                  src={project.mobileImage}
                  alt={`${project.title} mobile screenshot`}
                  fill
                  sizes="280px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problem & Approach */}
        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#111111]">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {t('problemLabel')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              {t(`cases.${project.slug}.problem`)}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#111111] p-6 text-white sm:p-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
              {t('solutionLabel')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {t(`cases.${project.slug}.solution`)}
            </p>
          </div>
        </section>

        {/* Architecture Highlights + Code Snippet */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 sm:p-8 lg:col-span-6 dark:border-zinc-800 dark:bg-[#141418]">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {t('architectureLabel')}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-950 dark:bg-white"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t('stackLabel')}
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111111] p-6 text-white sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {t('codeLabel')}
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                {project.codeFile}
              </span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200">
              <code>{project.codeSnippet}</code>
            </pre>
          </div>
        </section>

        {/* Previous / Next Case Study */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2 dark:border-zinc-800"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="flex flex-col rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-5 transition-colors hover:border-zinc-950 dark:border-zinc-800 dark:bg-[#111111] dark:hover:border-zinc-600"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('prevCase')}</span>
            </span>
            <span className="mt-2 font-display text-lg font-bold text-zinc-950 dark:text-white">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="flex flex-col items-end rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-5 text-right transition-colors hover:border-zinc-950 dark:border-zinc-800 dark:bg-[#111111] dark:hover:border-zinc-600"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span>{t('nextCase')}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 font-display text-lg font-bold text-zinc-950 dark:text-white">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </article>
  );
}
