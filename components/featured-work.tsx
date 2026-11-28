import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { siteConfig } from '@/config';

export async function FeaturedWork() {
  const t = await getTranslations('work');
  const featured = siteConfig.work.filter((item) => item.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="perf-section border-b border-zinc-200/80 bg-[#FCFBF9] py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              {t('kicker')}
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl dark:text-white"
            >
              {t('headingBefore')}
              <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
                {t('headingItalic')}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {t('subheading')}
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-950 md:self-auto dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:border-zinc-500"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* CORE-CODE alternating white-paper and obsidian case containers */}
        <div className="mt-12 space-y-10">
          {featured.map((project, index) => {
            const isDarkSurface = index % 2 === 1;
            const highlights = t.raw(
              `cases.${project.slug}.highlights`
            ) as string[];

            return (
              <article
                key={project.slug}
                className={`overflow-hidden rounded-3xl border p-6 sm:p-10 transition-colors ${
                  isDarkSurface
                    ? 'border-zinc-800 bg-[#111111] text-white'
                    : 'border-zinc-200 bg-white text-zinc-950 dark:border-zinc-800 dark:bg-[#16161A] dark:text-white'
                }`}
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="min-w-0 lg:col-span-6">
                    <p
                      className={`font-mono text-xs ${
                        isDarkSurface
                          ? 'text-zinc-400'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {project.category} · {project.year}
                    </p>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>

                    <p
                      className={`mt-2 text-sm font-medium ${
                        isDarkSurface
                          ? 'text-zinc-200'
                          : 'text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {t(`cases.${project.slug}.tagline`)}
                    </p>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isDarkSurface
                          ? 'text-zinc-300'
                          : 'text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {t(`cases.${project.slug}.summary`)}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm">
                      {highlights.slice(0, 3).map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-2.5 ${
                            isDarkSurface
                              ? 'text-zinc-300'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <p
                      className={`mt-6 font-mono text-xs ${
                        isDarkSurface
                          ? 'text-zinc-400'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {project.techStack.join(' · ')}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${project.slug}`}
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition-colors ${
                          isDarkSurface
                            ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                            : 'bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200'
                        }`}
                      >
                        <span>{t('readCase')}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                          isDarkSurface
                            ? 'border-zinc-700 text-zinc-200 hover:border-zinc-400'
                            : 'border-zinc-300 text-zinc-800 hover:border-zinc-950 dark:border-zinc-700 dark:text-zinc-200'
                        }`}
                      >
                        <span>{t('liveSite')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[42px] items-center gap-1.5 px-2 text-sm font-medium underline underline-offset-4 ${
                          isDarkSurface
                            ? 'text-zinc-300 decoration-zinc-600 hover:text-white'
                            : 'text-zinc-700 decoration-zinc-300 hover:text-zinc-950 dark:text-zinc-300'
                        }`}
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>{t('sourceCode')}</span>
                        <span className="sr-only"> ({project.title})</span>
                      </a>
                    </div>
                  </div>

                  {/* Verified real desktop screenshot of live site */}
                  <div className="min-w-0 lg:col-span-6">
                    <Link
                      href={`/work/${project.slug}`}
                      className={`group block overflow-hidden rounded-2xl border ${
                        isDarkSurface
                          ? 'border-zinc-800 bg-zinc-950'
                          : 'border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950'
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={project.desktopImage}
                          alt={`${project.title} live website screenshot`}
                          fill
                          priority={index === 0}
                          sizes="(max-width: 1024px) 100vw, 560px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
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
