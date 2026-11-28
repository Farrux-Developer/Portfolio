'use client';

import * as React from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { siteConfig, type WorkCaseStudy } from '@/config';
import { cn } from '@/lib/utils';

type CategoryFilter = 'All' | WorkCaseStudy['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Full-Stack',
  'AI & DevTools',
  'Commercial Web',
  'Design System',
];

export function WorkCatalog() {
  const t = useTranslations('work');
  const [selected, setSelected] = React.useState<CategoryFilter>('All');

  const items = React.useMemo(() => {
    if (selected === 'All') return siteConfig.work;
    return siteConfig.work.filter((item) => item.category === selected);
  }, [selected]);

  return (
    <div>
      {/* Accessible Category Filter Tabs */}
      <div
        role="tablist"
        aria-label={t('filterAll')}
        className="flex flex-wrap gap-2 border-b border-zinc-200 pb-6 dark:border-zinc-800"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          const count =
            category === 'All'
              ? siteConfig.work.length
              : siteConfig.work.filter((item) => item.category === category)
                  .length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={cn(
                'inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                active
                  ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-900 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white'
              )}
            >
              <span>{category === 'All' ? t('filterAll') : category}</span>
              <span className="font-mono text-[11px] opacity-70 tabular-nums">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Balanced 2-Column Case Study Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {items.map((project, index) => {
          const isDarkSurface = index % 2 === 1;
          return (
            <article
              key={project.slug}
              className={cn(
                'flex flex-col justify-between overflow-hidden rounded-3xl border transition-colors',
                isDarkSurface
                  ? 'border-zinc-800 bg-[#111111] text-white'
                  : 'border-zinc-200 bg-white text-zinc-950 dark:border-zinc-800 dark:bg-[#141418] dark:text-white'
              )}
            >
              <div>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block overflow-hidden border-b border-current/10"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                    <Image
                      src={project.desktopImage}
                      alt={`${project.title} live website screenshot`}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 768px) 100vw, 560px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                <div className="p-6 sm:p-8">
                  <p
                    className={cn(
                      'font-mono text-xs',
                      isDarkSurface
                        ? 'text-zinc-400'
                        : 'text-zinc-500 dark:text-zinc-400'
                    )}
                  >
                    {project.category} · {project.year}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p
                    className={cn(
                      'mt-2 text-sm font-medium',
                      isDarkSurface
                        ? 'text-zinc-200'
                        : 'text-zinc-700 dark:text-zinc-300'
                    )}
                  >
                    {t(`cases.${project.slug}.tagline`)}
                  </p>
                  <p
                    className={cn(
                      'mt-3 text-sm leading-relaxed',
                      isDarkSurface
                        ? 'text-zinc-300'
                        : 'text-zinc-600 dark:text-zinc-400'
                    )}
                  >
                    {t(`cases.${project.slug}.summary`)}
                  </p>
                </div>
              </div>

              <div className="border-t border-current/10 px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
                <p
                  className={cn(
                    'font-mono text-xs',
                    isDarkSurface
                      ? 'text-zinc-400'
                      : 'text-zinc-500 dark:text-zinc-400'
                  )}
                >
                  {project.techStack.join(' · ')}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/work/${project.slug}`}
                    className={cn(
                      'inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors',
                      isDarkSurface
                        ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                        : 'bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200'
                    )}
                  >
                    <span>{t('readCase')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors',
                      isDarkSurface
                        ? 'border-zinc-700 text-zinc-200 hover:border-zinc-400'
                        : 'border-zinc-300 text-zinc-800 hover:border-zinc-950 dark:border-zinc-700 dark:text-zinc-200'
                    )}
                  >
                    <span>{t('liveSite')}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex min-h-[40px] items-center gap-1.5 px-2 text-xs font-medium underline underline-offset-4',
                      isDarkSurface
                        ? 'text-zinc-300 decoration-zinc-600 hover:text-white'
                        : 'text-zinc-700 decoration-zinc-300 hover:text-zinc-950 dark:text-zinc-300'
                    )}
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('sourceCode')}</span>
                    <span className="sr-only"> ({project.title})</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
