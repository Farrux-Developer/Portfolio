import { ArrowRight, Building2, Cpu, CreditCard, Database, Layout } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { siteConfig, type ServiceItemConfig } from '@/config';

const ICON_MAP: Record<ServiceItemConfig['iconName'], typeof Layout> = {
  layout: Layout,
  building: Building2,
  cpu: Cpu,
  creditCard: CreditCard,
  database: Database,
};

export async function ServicesBento({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
} = {}) {
  const t = await getTranslations('services');
  const HeadingTag = headingAs;
  const CardTitleTag = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="perf-section border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {t('kicker')}
          </p>
          <HeadingTag
            id="services-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl dark:text-white"
          >
            {t('headingBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {t('headingItalic')}
            </span>
          </HeadingTag>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t('subheading')}
          </p>
        </div>

        {/* Asymmetric Swiss Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {siteConfig.services.map((svc, idx) => {
            const Icon = ICON_MAP[svc.iconName];
            const isHeroService = idx < 2;
            const spanClass = isHeroService ? 'md:col-span-3' : 'md:col-span-2';
            const isContrastDark = idx === 1;

            return (
              <article
                key={svc.slug}
                className={`${spanClass} flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-colors duration-150 ${
                  isContrastDark
                    ? 'border-zinc-800 bg-[#111111] text-white'
                    : 'border-zinc-200 bg-[#FCFBF9] text-zinc-950 dark:border-zinc-800 dark:bg-[#111111] dark:text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isContrastDark
                          ? 'border-zinc-800 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isContrastDark
                          ? 'text-zinc-400'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {t('fromCaseLabel')}: {svc.caseStudySlug.toUpperCase()}
                    </span>
                  </div>

                  <CardTitleTag className="mt-6 font-display text-xl font-bold tracking-tight">
                    {t(`items.${svc.slug}.title`)}
                  </CardTitleTag>
                  <p
                    className={`mt-2 text-sm font-medium ${
                      isContrastDark
                        ? 'text-zinc-200'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {t(`items.${svc.slug}.tagline`)}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isContrastDark
                        ? 'text-zinc-400'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {t(`items.${svc.slug}.summary`)}
                  </p>
                </div>

                <div className="mt-8 border-t border-current/10 pt-5">
                  <p
                    className={`font-mono text-xs ${
                      isContrastDark
                        ? 'text-zinc-400'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {svc.stack.join(' · ')}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/services/${svc.slug}`}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 ${
                        isContrastDark
                          ? 'text-white decoration-zinc-600 hover:decoration-white'
                          : 'text-zinc-950 decoration-zinc-300 hover:decoration-zinc-950 dark:text-white dark:decoration-zinc-700'
                      }`}
                    >
                      <span>{t('exploreService')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      href={`/order?type=${svc.slug}&from=${svc.caseStudySlug}`}
                      className={`inline-flex min-h-[36px] items-center rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isContrastDark
                          ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                          : 'bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200'
                      }`}
                    >
                      {t('orderSimilar')}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
